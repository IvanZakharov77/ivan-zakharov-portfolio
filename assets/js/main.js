const gallery = document.querySelector("#gallery");
const galleryImage = document.querySelector("#gallery-image");
const galleryStage = document.querySelector(".gallery-stage");
const galleryZoom = document.querySelector("#gallery-zoom");
const galleryCaption = document.querySelector("#gallery-caption");
const galleryClose = document.querySelector("#gallery-close");
const galleryPrevious = document.querySelector("#gallery-prev");
const galleryNext = document.querySelector("#gallery-next");
const galleryDescription = document.querySelector("#gallery-description");
const gallerySummaryDe = document.querySelector("#gallery-summary-de");
const galleryFeatures = document.querySelector("#gallery-features");
const galleryFeaturesTitle = document.querySelector("#gallery-features-title");
const galleryVisit = document.querySelector("#gallery-visit");
const galleryCase = document.querySelector("#gallery-case");
const projectGrid = document.querySelector("#projects");
const filterStatus = document.querySelector("#filter-status");
const filters = [...document.querySelectorAll("[data-filter]")];
const languages = [...document.querySelectorAll("[data-language]")];
const menu = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");

let language = "en";
let activeFilter = "all";
let openProject;
let slide = 0;

function message(key) {
  return translations[language][key];
}

function localized(value) {
  return Array.isArray(value) ? value[language === "sq" ? 1 : 0] : value;
}

function create(tag, className, content) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (content) element.textContent = content;
  return element;
}

function externalLink(url, className, label) {
  const link = create("a", className, label);
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

function imagePath(project, filename) {
  return `assets/images/${project.category}/${filename}.webp`;
}

function imageLabel(project, image) {
  return Array.isArray(image.label)
    ? localized(image.label)
    : `${localized(project.title)} · ${message(image.label)}`;
}

function buildCard(project) {
  const title = localized(project.title);
  const card = create("article", "project");
  card.dataset.category = project.category;
  card.dataset.project = project.id;

  const cover = create("button", "project-cover");
  cover.type = "button";
  cover.setAttribute("aria-label", `${message("view")} · ${title}`);
  cover.setAttribute("aria-haspopup", "dialog");
  cover.addEventListener("click", () => showProject(project));
  const image = create("img");
  const firstImage = project.images[0];
  image.alt = imageLabel(project, firstImage);
  image.loading = "lazy";
  image.decoding = "async";
  image.src = imagePath(project, project.cover || firstImage.filename);
  const arrow = create("span", "project-open-icon", "↗");
  arrow.setAttribute("aria-hidden", "true");
  cover.append(image, arrow);

  const summary = create("div", "project-summary");
  const category = message(project.category);
  const type = project.type ? `${category} · ${localized(project.type)}` : category;
  summary.append(
    create("p", "project-meta", type),
    create("h3", "", title),
    create("p", "", localized(project.description))
  );
  const actions = create("div", "project-actions");
  const view = create("button", "", message("view"));
  view.type = "button";
  view.setAttribute("aria-label", `${message("view")} · ${title}`);
  view.setAttribute("aria-haspopup", "dialog");
  view.addEventListener("click", () => showProject(project));
  actions.append(view);
  if (project.url) {
    const visit = externalLink(project.url, "", `${message("visit")} ↗`);
    visit.setAttribute("aria-label", `${message("visit")} · ${title}`);
    actions.append(visit);
  }
  summary.append(actions);
  card.append(cover, summary);
  return card;
}

function applyFilter() {
  filters.forEach(button => button.setAttribute("aria-pressed", button.dataset.filter === activeFilter));
  let visible = 0;
  for (const card of projectGrid.children) {
    card.hidden = activeFilter !== "all" && card.dataset.category !== activeFilter;
    if (!card.hidden) visible++;
  }
  filterStatus.textContent = `${message("projectCount")} · ${visible}`;
}

function setLanguage(next, persist = true) {
  language = Object.hasOwn(translations, next) ? next : "en";
  document.documentElement.lang = language;
  document.title = `Ivan Zakharov · ${message("role")}`;
  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    const value = message(key);
    if (!value) return;
    if (key === "selected") {
      element.replaceChildren(value.slice(0, -1), create("span", "accent", "."));
    } else {
      element.textContent = value;
    }
  });
  document.querySelectorAll("[data-label]").forEach(element => {
    element.setAttribute("aria-label", message(element.dataset.label));
  });
  document.querySelectorAll("[data-alt]").forEach(element => {
    element.alt = message(element.dataset.alt);
  });
  languages.forEach(button => button.setAttribute("aria-pressed", button.dataset.language === language));
  projectGrid.replaceChildren(...projects.map(buildCard));
  applyFilter();
  if (persist) {
    try { localStorage.setItem("portfolio-language", language); } catch {}
  }
}

function updateGallery() {
  const image = openProject.images[slide];
  const label = imageLabel(openProject, image);
  galleryStage.classList.toggle("is-long", Boolean(image.fullPage));
  galleryStage.classList.toggle("is-mobile-page", image.fullPage === "mobile");
  if (image.fullPage) {
    galleryStage.tabIndex = 0;
    galleryStage.setAttribute("role", "region");
    galleryStage.setAttribute("aria-label", label);
  } else {
    galleryStage.removeAttribute("tabindex");
    galleryStage.removeAttribute("role");
    galleryStage.removeAttribute("aria-label");
  }
  galleryStage.scrollTop = 0;
  galleryImage.alt = label;
  galleryImage.src = imagePath(openProject, image.filename);
  galleryCaption.textContent = `${label} · ${slide + 1} / ${openProject.images.length}`;
}

function setGalleryFullscreen(fullscreen) {
  gallery.classList.toggle("is-fullscreen", fullscreen);
  galleryZoom.setAttribute("aria-pressed", fullscreen);
  galleryZoom.setAttribute("aria-label", message(fullscreen ? "shrink" : "expand"));
}

function setGalleryLink(link, url) {
  link.hidden = !url;
  if (url) link.href = url;
  else link.removeAttribute("href");
}

function showProject(project) {
  openProject = project;
  slide = 0;
  const title = localized(project.title);
  document.querySelector("#gallery-title").textContent = title;
  document.querySelector("#gallery-category").textContent = message(project.category);
  galleryDescription.textContent = localized(project.description);
  gallerySummaryDe.textContent = project.summaryDe || "";
  gallerySummaryDe.hidden = !project.summaryDe;
  const features = project.features || [];
  galleryFeatures.hidden = !features.length;
  galleryFeaturesTitle.hidden = !features.length;
  galleryFeatures.replaceChildren(...features.map(feature => create("li", "", localized(feature))));
  setGalleryLink(galleryVisit, project.url);
  setGalleryLink(galleryCase, project.caseUrl);
  galleryPrevious.hidden = galleryNext.hidden = project.images.length < 2;
  setGalleryFullscreen(project.category !== "web");
  updateGallery();
  gallery.showModal();
  gallery.scrollTop = 0;
}

function moveSlide(offset) {
  const count = openProject.images.length;
  if (count < 2) return;
  slide = (slide + offset + count) % count;
  updateGallery();
}

function setMenu(open) {
  navigation.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
}

languages.forEach(button => button.addEventListener("click", () => setLanguage(button.dataset.language)));
filters.forEach(button => button.addEventListener("click", () => {
  activeFilter = button.dataset.filter;
  applyFilter();
}));
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
navigation.addEventListener("click", event => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !gallery.open && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});
galleryClose.addEventListener("click", () => gallery.close());
galleryZoom.addEventListener("click", () => setGalleryFullscreen(!gallery.classList.contains("is-fullscreen")));
galleryPrevious.addEventListener("click", () => moveSlide(-1));
galleryNext.addEventListener("click", () => moveSlide(1));
gallery.addEventListener("keydown", event => {
  if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
  event.preventDefault();
  moveSlide(event.key === "ArrowRight" ? 1 : -1);
});
gallery.addEventListener("click", event => {
  if (event.target !== gallery) return;
  const rect = gallery.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) gallery.close();
});
galleryImage.addEventListener("error", () => {
  galleryCaption.textContent = message("imageError");
});

let initialLanguage = "en";
try { initialLanguage = localStorage.getItem("portfolio-language") || "en"; } catch {}
setLanguage(initialLanguage, false);
