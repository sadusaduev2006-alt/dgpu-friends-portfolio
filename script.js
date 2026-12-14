const photos = [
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
    src: "assets/5836967994330911555.jpg",
    alt: "Друзья вместе в аудитории",
    caption: "Перерыв между занятиями",
    category: "study",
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
const filterButtons = document.querySelectorAll(".filter-button");
const hero = document.querySelector(".hero");
const heroImage = document.querySelector("#hero-image");
const heroSlideCount = document.querySelector("#hero-slide-count");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const lightboxCaption = document.querySelector(".lightbox-caption");
let visiblePhotos = photos;
let currentPhoto = 0;
let currentHeroPhoto = 0;
let heroTimer;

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
    arrow.textContent = "↗";
    caption.append(title, arrow);
    button.append(image, caption);
    button.addEventListener("click", () => openLightbox(index));
    grid.append(button);
  });

  count.textContent = `${visiblePhotos.length} фото`;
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
renderPhotos();
startHeroAutoplay();
