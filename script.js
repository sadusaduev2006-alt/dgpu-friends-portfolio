const photos = [
  {
    src: "assets/5836967994330911555.jpg",
    alt: "Друзья вместе в аудитории",
    caption: "Перерыв между занятиями",
    category: "study",
  },
  {
    src: "assets/926e1c80-9856-40dd-85b2-e84367f20119.jpg",
    alt: "Два друга фотографируются в университете",
    caption: "Обычный день, который запомнился",
    category: "study",
  },
  {
    src: "assets/47c082d3-7b99-47e2-b8d0-166f65e8a97c.jpg",
    alt: "Друзья фотографируются вместе",
    caption: "Всегда есть повод собраться",
    category: "together",
  },
  {
    src: "assets/7a8152bf-5cd3-4803-88f1-27b7ecb41889.jpg",
    alt: "Друзья стоят рядом в компьютерном классе",
    caption: "В стенах университета",
    category: "study",
  },
  {
    src: "assets/1e7939f7-efc9-4ea3-ade2-7cac0d2f0653.jpg",
    alt: "Друзья сидят рядом за партой",
    caption: "Вместе — значит хорошо",
    category: "study",
  },
  {
    src: "assets/01ff8269-a09e-41b2-bd0f-dae63ec62d52.jpg",
    alt: "Друзья делают совместное фото у зеркала",
    caption: "На память",
    category: "together",
  },
  {
    src: "assets/2452dcf7-bbba-4657-807f-7ae952f5a6da.jpg",
    alt: "Портрет друга в светлой рубашке",
    caption: "Мгновение между встречами",
    category: "portraits",
  },
  {
    src: "assets/db4605f3-205d-426e-9940-38ddd955c565.jpg",
    alt: "Друг за столом в кафе",
    caption: "Небольшая пауза и хорошая компания",
    category: "portraits",
  },
  {
    src: "assets/1cc300c7-25db-45e5-9f0f-b75ee4f3055f.jpg",
    alt: "Друг отдыхает в кресле",
    caption: "Спокойный вечер",
    category: "portraits",
  },
  {
    src: "assets/6b9f539b-9bdc-472f-8e5e-d987c6859620.jpg",
    alt: "Портрет друга в зеркале",
    caption: "Кадр из обычного дня",
    category: "portraits",
  },
  {
    src: "assets/3ced75c3-5a1a-450c-a692-85fa028dd02a.jpg",
    alt: "Друг в наушниках",
    caption: "На своей волне",
    category: "portraits",
  },
  {
    src: "assets/5472a255-44d1-49a1-a616-a5873096bd2b.jpg",
    alt: "Друзья вместе после спортивного события",
    caption: "Поддержка — это тоже дружба",
    category: "together",
  },
  {
    src: "assets/bd317aac-d8c7-4ede-a47a-41c3923a5141.jpg",
    alt: "Друзья разговаривают за столом",
    caption: "За разговорами время летит незаметно",
    category: "together",
  },
  {
    src: "assets/5836967994330911549.jpg",
    alt: "Портрет друга в чёрной куртке",
    caption: "Мгновение на память",
    category: "portraits",
  },
  {
    src: "assets/5836967994330911550.jpg",
    alt: "Друг на фоне ночного города",
    caption: "Вечерние огни и хорошее настроение",
    category: "portraits",
  },
  {
    src: "assets/5836967994330911551.jpg",
    alt: "Друзья сделали близкое совместное фото",
    caption: "Дружба — быть рядом",
    category: "together",
  },
  {
    src: "assets/5836967994330911553.jpg",
    alt: "Друзья вместе в белых рубашках",
    caption: "Вместе в любой день",
    category: "together",
  },
  {
    src: "assets/5836967994330911554.jpg",
    alt: "Друзья отдыхают и улыбаются",
    caption: "Поддержка и забота",
    category: "together",
  },
  {
    src: "assets/5836967994330911556.jpg",
    alt: "Друзья позируют в университетской аудитории",
    caption: "Университетские будни",
    category: "study",
  },
  {
    src: "assets/5836967994330911557.jpg",
    alt: "Друзья гуляют вечером по городу",
    caption: "Городские огни и общие истории",
    category: "together",
  },
  {
    src: "assets/5836967994330911558.jpg",
    alt: "Друзья фотографируются на улице",
    caption: "Солнечный день вместе",
    category: "together",
  },
  {
    src: "assets/5836967994330911559.jpg",
    alt: "Друзья проводят время вместе",
    caption: "Ещё один вечер в хорошей компании",
    category: "together",
  },
  {
    src: "assets/8b346d73-710f-4aa1-bb07-8900b8ee9430.jpg",
    alt: "Портрет друга в лифте",
    caption: "Кадр перед встречей",
    category: "portraits",
  },
  {
    src: "assets/6b30bdf8-ef4d-4021-be64-7e32c5264b2a.jpg",
    alt: "Два друга вместе в университетском коридоре",
    caption: "Рядом в любой день",
    category: "together",
  },
  {
    src: "assets/58882393-3ed6-43fc-b6b2-886928d82dad.jpg",
    alt: "Трое друзей фотографируются вместе",
    caption: "Все вместе — лучший кадр",
    category: "together",
  },
];

const grid = document.querySelector("#photo-grid");
const count = document.querySelector("#photo-count");
const photoLoadStatus = document.querySelector("#photo-load-status");
const filterButtons = document.querySelectorAll(".filter-button");
const hero = document.querySelector(".hero");
const heroImage = document.querySelector("#hero-image");
const heroSlideCount = document.querySelector("#hero-slide-count");
const memoryDialog = document.querySelector("#memory-dialog");
const memoryGate = document.querySelector(".memory-gate");
const memoryFormStage = document.querySelector(".memory-form-stage");
const memoryGateForm = document.querySelector("#memory-gate-form");
const memoryForm = document.querySelector("#memory-form");
const memoryList = document.querySelector("#memory-list");
const memoryStorageKey = "dgpu-friends-memories";
const photoGateDialog = document.querySelector("#photo-gate-dialog");
const photoGateForm = document.querySelector("#photo-gate-form");
const photoGateStage = document.querySelector(".photo-gate-stage");
const photoSubmitStage = document.querySelector(".photo-submit-stage");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const lightboxCaption = document.querySelector(".lightbox-caption");
let visiblePhotos = photos;
let currentPhoto = 0;
let currentHeroPhoto = 0;
let heroTimer;
let revealObserver;

function renderPhotos(filter = "all") {
  visiblePhotos = filter === "all" ? photos : photos.filter((photo) => photo.category === filter);
  grid.replaceChildren();

  visiblePhotos.forEach((photo, index) => {
    const button = document.createElement("button");
    button.className = "photo-card";
    button.type = "button";
    button.setAttribute("aria-label", `Открыть фотографию: ${photo.caption}`);

    const image = document.createElement("img");
    image.src = photo.src;
    image.alt = photo.alt;
    image.loading = "lazy";
    image.decoding = "async";

    const caption = document.createElement("span");
    caption.className = "photo-card-caption";
    const title = document.createElement("span");
    title.textContent = photo.caption;
    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗︎";
    caption.append(title, arrow);
    button.append(image, caption);
    observeReveal(button);
    button.addEventListener("click", () => openLightbox(index));
    grid.append(button);
  });

  count.textContent = `${visiblePhotos.length} фото`;
}

async function loadSubmittedPhotos() {
  try {
    const response = await fetch("assets/community-photos.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`Photo manifest request failed: ${response.status}`);

    const submittedPhotos = await response.json();
    if (!Array.isArray(submittedPhotos)) throw new TypeError("Photo manifest is not a list.");

    const safePhotos = submittedPhotos.filter((photo) =>
      photo
      && typeof photo.src === "string"
      && /^assets\/community-photos\/[A-Za-z0-9._-]+\.(?:jpe?g|png|webp)$/i.test(photo.src)
      && typeof photo.alt === "string"
      && typeof photo.caption === "string"
      && ["together", "study", "portraits", "other"].includes(photo.category),
    );
    if (safePhotos.length !== submittedPhotos.length) {
      throw new TypeError("Photo manifest contains an invalid entry.");
    }

    photos.push(...safePhotos);
    if (safePhotos.length === 0) return;

    const activeFilter = document.querySelector(".filter-button.is-active")?.dataset.filter || "all";
    renderPhotos(activeFilter);
    showHeroPhoto(currentHeroPhoto);
  } catch (error) {
    photoLoadStatus.hidden = false;
    photoLoadStatus.textContent = "Не удалось загрузить новые фотографии. Попробуйте обновить страницу.";
    console.error("Could not load submitted photos:", error);
  }
}

function openLightbox(index) {
  currentPhoto = index;
  updateLightbox();
  lightbox.showModal();
}

function updateLightbox() {
  const photo = visiblePhotos[currentPhoto];
  lightboxImage.src = photo.src;
  lightboxImage.alt = photo.alt;
  lightboxCaption.textContent = photo.caption;
}

function moveLightbox(direction) {
  currentPhoto = (currentPhoto + direction + visiblePhotos.length) % visiblePhotos.length;
  updateLightbox();
}

function showHeroPhoto(index) {
  currentHeroPhoto = (index + photos.length) % photos.length;
  const photo = photos[currentHeroPhoto];
  const nextImage = new Image();

  heroImage.classList.add("is-changing");
  nextImage.onload = () => {
    heroImage.src = photo.src;
    heroImage.alt = photo.alt;
    heroSlideCount.textContent = `${String(currentHeroPhoto + 1).padStart(2, "0")} / ${String(photos.length).padStart(2, "0")}`;
    requestAnimationFrame(() => heroImage.classList.remove("is-changing"));
  };
  nextImage.onerror = () => {
    heroImage.classList.remove("is-changing");
  };
  nextImage.src = photo.src;
}

function stopHeroAutoplay() {
  window.clearInterval(heroTimer);
}

function startHeroAutoplay() {
  stopHeroAutoplay();
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.hidden) return;
  heroTimer = window.setInterval(() => {
    showHeroPhoto(currentHeroPhoto + 1);
  }, 6000);
}

function observeReveal(element) {
  if (!revealObserver) return;
  element.classList.add("reveal");
  revealObserver.observe(element);
}

function setupRevealAnimations() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(
    ".intro-grid, .memory-strip, .gallery-heading, .gallery-toolbar, .friends-heading, .friend, .memories-heading, .memory-storage-note, .closing",
  ).forEach((element, index) => {
    element.style.setProperty("--reveal-delay", `${(index % 4) * 70}ms`);
    observeReveal(element);
  });
}

function setupHeroParallax() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let scheduled = false;

  const updateScrollParallax = () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      const bounds = hero.getBoundingClientRect();
      const offset = Math.max(-28, Math.min(28, -bounds.top * 0.07));
      heroImage.style.setProperty("--hero-parallax-y", `${offset}px`);
      scheduled = false;
    });
  };

  window.addEventListener("scroll", updateScrollParallax, { passive: true });
  hero.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    const bounds = hero.getBoundingClientRect();
    const offsetX = ((event.clientX - bounds.left) / bounds.width - 0.5) * -10;
    const offsetY = ((event.clientY - bounds.top) / bounds.height - 0.5) * -7;
    heroImage.style.setProperty("--hero-parallax-x", `${offsetX}px`);
    heroImage.style.setProperty("--hero-parallax-y", `${offsetY}px`);
  });
  hero.addEventListener("pointerleave", () => {
    heroImage.style.setProperty("--hero-parallax-x", "0px");
    updateScrollParallax();
  });
  updateScrollParallax();
}

function loadMemories() {
  try {
    const stored = JSON.parse(localStorage.getItem(memoryStorageKey) || "[]");
    if (!Array.isArray(stored)) throw new TypeError("Saved memories are not a list.");
    return stored.filter((entry) =>
      entry
      && typeof entry.name === "string"
      && typeof entry.title === "string"
      && typeof entry.text === "string"
      && typeof entry.date === "string",
    );
  } catch (error) {
    memoryList.replaceChildren();
    const message = document.createElement("p");
    message.className = "memory-error";
    message.textContent = "Не удалось прочитать сохранённые записи в этом браузере.";
    memoryList.append(message);
    console.error("Could not load saved memories:", error);
    return null;
  }
}

function renderMemories() {
  const memories = loadMemories();
  if (memories === null) return;
  memoryList.replaceChildren();

  if (memories.length === 0) {
    const empty = document.createElement("p");
    empty.className = "memory-empty";
    empty.textContent = "Пока здесь тихо. Добавь первое воспоминание.";
    memoryList.append(empty);
    return;
  }

  memories.slice().reverse().forEach((memory) => {
    const card = document.createElement("article");
    card.className = "memory-card";
    const title = document.createElement("h3");
    title.textContent = memory.title;
    const text = document.createElement("p");
    text.textContent = memory.text;
    const footer = document.createElement("div");
    footer.className = "memory-card-footer";
    const author = document.createElement("span");
    author.textContent = memory.name;
    const date = document.createElement("time");
    date.dateTime = memory.date;
    date.textContent = new Date(memory.date).toLocaleDateString("ru-RU");
    footer.append(author, date);
    card.append(title, text, footer);
    memoryList.append(card);
    observeReveal(card);
  });
}

document.querySelector("#open-memory-form").addEventListener("click", () => {
  memoryGate.hidden = false;
  memoryFormStage.hidden = true;
  memoryGateForm.reset();
  document.querySelector("#gate-message").textContent = "";
  memoryDialog.showModal();
});

document.querySelector(".memory-dialog-close").addEventListener("click", () => memoryDialog.close());

document.querySelector("#open-photo-gate").addEventListener("click", () => {
  photoGateStage.hidden = false;
  photoSubmitStage.hidden = true;
  photoGateForm.reset();
  document.querySelector("#photo-gate-message").textContent = "";
  photoGateDialog.showModal();
});

document.querySelector(".photo-dialog-close").addEventListener("click", () => photoGateDialog.close());

photoGateForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const answer = new FormData(photoGateForm).get("answer").trim().toLocaleLowerCase("ru-RU");
  if (answer !== "сувханов") {
    document.querySelector("#photo-gate-message").textContent = "Пока не угадал. Попробуй ещё раз.";
    return;
  }

  photoGateStage.hidden = true;
  photoSubmitStage.hidden = false;
  photoSubmitStage.querySelector("a").focus();
});

memoryGateForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const answer = new FormData(memoryGateForm).get("answer").trim().toLocaleLowerCase("ru-RU");
  if (answer !== "садуев") {
    document.querySelector("#gate-message").textContent = "Пока не угадал. Попробуй ещё раз.";
    return;
  }

  memoryGate.hidden = true;
  memoryFormStage.hidden = false;
  document.querySelector("#memory-name").focus();
});

memoryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const message = document.querySelector("#memory-message");
  const memories = loadMemories();
  if (memories === null) {
    message.textContent = "Не удалось сохранить запись: проверьте настройки браузера.";
    return;
  }

  if (memories.length >= 50) {
    message.textContent = "Достигнут лимит в 50 записей в этом браузере.";
    return;
  }

  const formData = new FormData(memoryForm);
  const entry = {
    name: formData.get("name").trim(),
    title: formData.get("title").trim(),
    text: formData.get("text").trim(),
    date: new Date().toISOString(),
  };

  try {
    localStorage.setItem(memoryStorageKey, JSON.stringify([...memories, entry]));
  } catch (error) {
    message.textContent = "Браузер не смог сохранить запись. Проверьте свободное место и настройки.";
    console.error("Could not save memory:", error);
    return;
  }

  memoryForm.reset();
  renderMemories();
  memoryDialog.close();
});

document.querySelector("#hero-prev").addEventListener("click", () => {
  showHeroPhoto(currentHeroPhoto - 1);
  startHeroAutoplay();
});
document.querySelector("#hero-next").addEventListener("click", () => {
  showHeroPhoto(currentHeroPhoto + 1);
  startHeroAutoplay();
});
hero.addEventListener("mouseenter", stopHeroAutoplay);
hero.addEventListener("mouseleave", startHeroAutoplay);
hero.addEventListener("focusin", stopHeroAutoplay);
hero.addEventListener("focusout", (event) => {
  if (!hero.contains(event.relatedTarget)) startHeroAutoplay();
});
document.addEventListener("visibilitychange", startHeroAutoplay);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    renderPhotos(button.dataset.filter);
  });
});

document.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
document.querySelector(".lightbox-prev").addEventListener("click", () => moveLightbox(-1));
document.querySelector(".lightbox-next").addEventListener("click", () => moveLightbox(1));

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});

document.addEventListener("keydown", (event) => {
  if (!lightbox.open) return;
  if (event.key === "ArrowLeft") moveLightbox(-1);
  if (event.key === "ArrowRight") moveLightbox(1);
});

document.querySelector("#year").textContent = new Date().getFullYear();
setupRevealAnimations();
setupHeroParallax();
renderPhotos();
renderMemories();
loadSubmittedPhotos();
startHeroAutoplay();
