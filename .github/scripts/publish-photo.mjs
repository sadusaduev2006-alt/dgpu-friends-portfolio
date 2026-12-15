import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const MAX_IMAGE_BYTES = 2 * 1024 * 1024;
const allowedCategories = new Map([
  ["Вместе", "together"],
  ["Учёба", "study"],
  ["Портреты", "portraits"],
  ["Разное", "other"],
]);
const imageTypes = new Map([
  ["image/jpeg", { extension: "jpg", signature: (bytes) => bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff }],
  ["image/png", { extension: "png", signature: (bytes) => bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) }],
  ["image/webp", { extension: "webp", signature: (bytes) => bytes.length >= 12 && bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP" }],
]);

export class SubmissionError extends Error {
  constructor(message) {
    super(message);
    this.name = "SubmissionError";
  }
}

function issueField(body, label) {
  const marker = `### ${label}`;
  const start = body.indexOf(marker);
  if (start === -1) return "";

  const valueStart = start + marker.length;
  const remaining = body.slice(valueStart).replace(/^\s*\n/, "");
  const nextHeading = remaining.search(/\n### /);
  return (nextHeading === -1 ? remaining : remaining.slice(0, nextHeading)).trim();
}

export function parsePhotoSubmission(issue, comment) {
  if (!issue?.title?.startsWith("[Фото]")) return null;

  const matches = [...(comment?.body || "").matchAll(
    /https:\/\/github\.com\/user-attachments\/assets\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})(?![a-z0-9-])/gi,
  )];
  const attachmentUrls = [...new Set(matches.map((match) => match[0]))];
  if (attachmentUrls.length === 0) return null;
  if (attachmentUrls.length !== 1) {
    throw new SubmissionError("Прикрепи к заявке только одну фотографию.");
  }

  const caption = issueField(issue.body || "", "Подпись к фото");
  const categoryName = issueField(issue.body || "", "Раздел галереи");
  const consent = issueField(issue.body || "", "Согласие на публикацию");
  if (!caption || caption.length > 80 || /[\r\n]/.test(caption)) {
    throw new SubmissionError("Укажи подпись к фотографии длиной до 80 символов.");
  }

  const category = allowedCategories.get(categoryName);
  if (!category) {
    throw new SubmissionError("Выбери один из разделов: «Вместе», «Учёба» или «Портреты».");
  }

  if (!/\[\s*x\s*\]\s*Я имею право делиться этой фотографией и получил\(а\) согласие людей на снимке на её публикацию\./i.test(consent)) {
    throw new SubmissionError("Подтверди, что у тебя есть согласие на публикацию фотографии.");
  }

  return {
    url: attachmentUrls[0],
    caption,
    category,
    submissionId: String(issue.number),
  };
}

export function getImageExtension(contentType, bytes) {
  const type = imageTypes.get(contentType.toLowerCase().split(";")[0].trim());
  if (!type || !type.signature(bytes)) {
    throw new SubmissionError("Поддерживаются только настоящие изображения JPG, PNG и WebP.");
  }
  return type.extension;
}

async function downloadImage(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(20_000) });
  if (!response.ok) throw new Error(`Image download failed with HTTP ${response.status}.`);

  const contentType = response.headers.get("content-type") || "";
  const declaredLength = Number(response.headers.get("content-length"));
  if (Number.isFinite(declaredLength) && declaredLength > MAX_IMAGE_BYTES) {
    throw new SubmissionError("Размер фото превышает 2 МБ.");
  }

  const chunks = [];
  let totalBytes = 0;
  const reader = response.body?.getReader();
  if (!reader) throw new Error("Image response has no body.");
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    totalBytes += value.byteLength;
    if (totalBytes > MAX_IMAGE_BYTES) {
      await reader.cancel();
      throw new SubmissionError("Размер фото превышает 2 МБ.");
    }
    chunks.push(Buffer.from(value));
  }

  const bytes = Buffer.concat(chunks);
  return { bytes, extension: getImageExtension(contentType, bytes) };
}

function apiUrl(path) {
  const [owner, repo] = (process.env.GITHUB_REPOSITORY || "").split("/");
  if (!owner || !repo) throw new Error("GITHUB_REPOSITORY is not configured.");
  const [filePath, query] = path.split("?", 2);
  const encodedPath = filePath.split("/").map(encodeURIComponent).join("/");
  return `https://api.github.com/repos/${owner}/${repo}/contents/${encodedPath}${query ? `?${query}` : ""}`;
}

async function githubRequest(path, options = {}) {
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error("GITHUB_TOKEN is not configured.");

  return fetch(apiUrl(path), {
    ...options,
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "X-GitHub-Api-Version": "2022-11-28",
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers,
    },
  });
}

async function getRepositoryFile(path) {
  const response = await githubRequest(`${path}?ref=main`);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Could not read ${path}: HTTP ${response.status}.`);
  const data = await response.json();
  return {
    sha: data.sha,
    content: typeof data.content === "string"
      ? Buffer.from(data.content.replace(/\s/g, ""), "base64").toString("utf8")
      : null,
  };
}

async function putRepositoryFile(path, content, message, sha) {
  const response = await githubRequest(path, {
    method: "PUT",
    body: JSON.stringify({
      message,
      content: Buffer.from(content).toString("base64"),
      branch: "main",
      ...(sha ? { sha } : {}),
    }),
  });
  return response;
}

async function addPhotoToManifest(entry) {
  const path = "assets/community-photos.json";
  for (let attempt = 0; attempt < 6; attempt += 1) {
    const current = await getRepositoryFile(path);
    if (!current) throw new Error("The photo manifest is missing from the repository.");
    if (current.content === null) throw new Error("The photo manifest is too large to read.");

    const photos = JSON.parse(current.content);
    if (!Array.isArray(photos)) throw new Error("The photo manifest is not a list.");
    if (photos.some((photo) => photo.submissionId === entry.submissionId || photo.issueNumber === entry.issueNumber)) {
      return false;
    }

    const response = await putRepositoryFile(
      path,
      `${JSON.stringify([...photos, entry], null, 2)}\n`,
      `Publish photo from issue #${entry.issueNumber}`,
      current.sha,
    );
    if (response.ok) return true;

    if (response.status !== 409 && response.status !== 422) {
      throw new Error(`Could not update the photo manifest: HTTP ${response.status}.`);
    }
    await new Promise((resolve) => setTimeout(resolve, 250 * (attempt + 1)));
  }
  throw new Error("Could not update the photo manifest after concurrent submissions.");
}

async function saveImage(path, bytes, issueNumber) {
  for (let attempt = 0; attempt < 6; attempt += 1) {
    if (await getRepositoryFile(path)) return;

    const response = await putRepositoryFile(
      path,
      bytes,
      `Add photo from issue #${issueNumber}`,
    );
    if (response.ok) return;

    if (response.status !== 409 && response.status !== 422) {
      throw new Error(`Could not save the photo: HTTP ${response.status}.`);
    }
    await new Promise((resolveDelay) => setTimeout(resolveDelay, 250 * (attempt + 1)));
  }
  throw new Error("Could not save the photo after concurrent submissions.");
}

async function createIssueComment(issueNumber, body) {
  const [owner, repo] = (process.env.GITHUB_REPOSITORY || "").split("/");
  const response = await fetch(`https://api.github.com/repos/${owner}/${repo}/issues/${issueNumber}/comments`, {
    method: "POST",
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      "Content-Type": "application/json",
      "X-GitHub-Api-Version": "2022-11-28",
    },
    body: JSON.stringify({ body }),
  });
  if (!response.ok) throw new Error(`Could not reply to the photo submission: HTTP ${response.status}.`);
}

async function main() {
  const eventPath = process.env.GITHUB_EVENT_PATH;
  if (!eventPath) throw new Error("GITHUB_EVENT_PATH is not configured.");
  const event = JSON.parse(await readFile(eventPath, "utf8"));
  const issue = event.issue;
  const comment = event.comment;
  if (!issue || !comment) return;

  let submission;
  try {
    submission = parsePhotoSubmission(issue, comment);
    if (!submission) return;

    const { bytes, extension } = await downloadImage(submission.url);
    const imagePath = `assets/community-photos/issue-${issue.number}-comment-${comment.id}.${extension}`;
    await saveImage(imagePath, bytes, issue.number);

    const published = await addPhotoToManifest({
      src: imagePath,
      alt: submission.caption,
      caption: submission.caption,
      category: submission.category,
      issueNumber: issue.number,
      submissionId: submission.submissionId,
    });
    if (!published) return;

    await createIssueComment(
      issue.number,
      "Фото опубликовано в галерее. Оно появится на сайте после обновления GitHub Pages (обычно это занимает несколько минут).",
    );
  } catch (error) {
    console.error("Photo submission failed:", error);
    if (error instanceof SubmissionError) {
      await createIssueComment(issue.number, `Не удалось опубликовать фото: ${error.message}`);
    }
    throw error;
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
