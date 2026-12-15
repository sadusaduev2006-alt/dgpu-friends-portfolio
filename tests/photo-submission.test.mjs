import test from "node:test";
import assert from "node:assert/strict";
import { getImageExtension, parsePhotoSubmission, SubmissionError } from "../.github/scripts/publish-photo.mjs";

const consent = "- [X] Я имею право делиться этой фотографией и получил(а) согласие людей на снимке на её публикацию.";
const issue = {
  number: 12,
  title: "[Фото] После пары",
  body: `### Подпись к фото
После пары

### Раздел галереи
Вместе

### Согласие на публикацию
${consent}`,
};
const comment = {
  id: 45,
  body: "![фото](https://github.com/user-attachments/assets/12345678-1234-1234-1234-123456789abc)",
};

test("parses a photo submission from the expected issue form", () => {
  assert.deepEqual(parsePhotoSubmission(issue, comment), {
    url: "https://github.com/user-attachments/assets/12345678-1234-1234-1234-123456789abc",
    caption: "После пары",
    category: "together",
    submissionId: "12",
  });
});

test("ignores comments without a GitHub image attachment", () => {
  assert.equal(parsePhotoSubmission(issue, { ...comment, body: "Спасибо!" }), null);
});

test("rejects multiple attachments and missing consent", () => {
  const twoPhotos = `${comment.body}\nhttps://github.com/user-attachments/assets/12345678-1234-1234-1234-123456789abd`;
  assert.throws(() => parsePhotoSubmission(issue, { ...comment, body: twoPhotos }), SubmissionError);
  assert.throws(
    () => parsePhotoSubmission({ ...issue, body: issue.body.replace(consent, "") }, comment),
    SubmissionError,
  );
});

test("accepts only image bytes matching an allowed image MIME type", () => {
  assert.equal(getImageExtension("image/jpeg", Buffer.from([0xff, 0xd8, 0xff, 0x00])), "jpg");
  assert.throws(() => getImageExtension("image/png", Buffer.from("not an image")), SubmissionError);
  assert.throws(() => getImageExtension("image/svg+xml", Buffer.from("<svg/>")), SubmissionError);
});
