const caseText = {
  en: {
    skip: "Skip to content", language: "Language", contact: "Contact",
    projectNav: "Project navigation", back: "All projects", visit: "Visit website",
    scope: "Scope of work", fullScope: "Website design and development",
    about: "About the project", interface: "Interface", visual: "Visual design",
    palette: "Colour and typography", typeface: "Interface typography",
    mobile: "Mobile experience", responsive: "Designed for smaller screens",
    next: "Next project", together: "Let’s work together.", missing: "Project unavailable",
    viewImages: "View project images", fullImage: "View full screenshot",
    viewDesktop: "Full desktop page", viewMobile: "Full mobile page",
    desktop: "Desktop homepage", mobileImage: "Mobile homepage",
    desktopDetail: "Desktop interface detail", mobileDetail: "Mobile interface detail",
    devicePair: "Desktop and mobile", craftioImage: "Craftio Design studio artwork",
    craftioPortfolio: "Examples from the Craftio Design catalogue",
    surface: "Feature colour", accent: "Accent", ink: "Text", paper: "Light surface",
    previous: "Previous image", forward: "Next image", close: "Close gallery"
  },
  sq: {
    skip: "Kalo te përmbajtja", language: "Gjuha", contact: "Kontakt",
    projectNav: "Navigimi i projekteve", back: "Të gjitha projektet", visit: "Vizito faqen",
    scope: "Puna e realizuar", fullScope: "Dizajn dhe zhvillim i faqes",
    about: "Rreth projektit", interface: "Ndërfaqja", visual: "Dizajni vizual",
    palette: "Ngjyrat dhe tipografia", typeface: "Tipografia e ndërfaqes",
    mobile: "Përvoja në celular", responsive: "Dizajn për ekrane më të vogla",
    next: "Projekti tjetër", together: "Le të punojmë së bashku.", missing: "Projekti nuk është i disponueshëm",
    viewImages: "Shiko imazhet e projektit", fullImage: "Shiko pamjen e plotë",
    viewDesktop: "Faqja e plotë në kompjuter", viewMobile: "Faqja e plotë në celular",
    desktop: "Kryefaqja në kompjuter", mobileImage: "Kryefaqja në celular",
    desktopDetail: "Detaj i ndërfaqes në kompjuter", mobileDetail: "Detaj i ndërfaqes në celular",
    devicePair: "Kompjuter dhe celular", craftioImage: "Imazhi i studios Craftio Design",
    craftioPortfolio: "Shembuj nga katalogu i Craftio Design",
    surface: "Ngjyra kryesore", accent: "Theks", ink: "Teksti", paper: "Sfond i çelët",
    previous: "Imazhi i mëparshëm", forward: "Imazhi tjetër", close: "Mbyll galerinë"
  }
};

const byId = id => document.getElementById(id);
const webProjects = projects.filter(project => project.category === "web");
const slug = new URLSearchParams(location.search).get("project");
const projectIndex = webProjects.findIndex(project => project.id === slug);
const project = webProjects[projectIndex];
const story = project && caseStudies[project.id];
const article = byId("case-study");
const viewer = byId("case-viewer");
const stage = byId("case-viewer-screen");
const viewerImage = byId("case-viewer-image");
const languages = [...document.querySelectorAll("[data-language]")];

let language = "en";
let imageIndex = 0;
const images = project ? [...project.images] : [];
if (story?.detail) images.push(story.detail);

const t = key => caseText[language][key];
const local = value => Array.isArray(value) ? value[language === "sq" ? 1 : 0] : value;
const asset = filename => `assets/images/web/${filename}.webp`;

function make(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function screenLabel(image) {
  const key = image.label === "mobile" ? "mobileImage" : image.label;
  const label = Array.isArray(key) ? local(key) : t(key);
  return `${local(project.title)} · ${label}`;
}

function screen(file, alt, eager = false) {
  const image = make("img");
  image.alt = alt;
  image.loading = eager ? "eager" : "lazy";
  image.decoding = "async";
  image.src = asset(file);
  return image;
}

function device(image, kind, eager = false) {
  const frame = make("div", `case-device case-${kind}`);
  if (kind === "desktop") {
    const address = project.url ? new URL(project.url).hostname : project.title;
    frame.append(make("div", "case-browser-bar", address));
  }
  frame.append(screen(image.filename, screenLabel(image), eager));
  return frame;
}

function imageButton(index, label) {
  const button = make("button", "case-image-link", label);
  button.type = "button";
  button.dataset.caseOpen = index;
  button.setAttribute("aria-haspopup", "dialog");
  return button;
}

function studioArtwork(eager = false) {
  const image = screen("craftio-hero", t("craftioImage"), eager);
  image.className = "case-craftio-artwork";
  return image;
}

function renderArtwork() {
  const hero = byId("case-hero-art");
  const detail = byId("case-detail");
  const mobile = byId("case-mobile-art");
  const full = byId("case-full-links");
  if (project.id === "craftio") {
    const composition = make("div", "case-craftio-composition");
    const name = make("div", "case-craftio-name", project.title);
    name.append(make("span", "", local(project.description)));
    composition.append(name, studioArtwork(true));
    hero.replaceChildren(composition);
    const examples = make("div", "case-craftio-grid");
    for (const id of ["diakom", "lirus", "connexa"]) {
      const example = webProjects.find(item => item.id === id);
      const link = make("a");
      link.href = `case.html?project=${id}`;
      link.append(screen(example.cover, local(example.title)));
      examples.append(link);
    }
    detail.replaceChildren(examples);
    mobile.replaceChildren(studioArtwork());
    byId("case-hero-label").textContent = t("craftioImage");
    full.replaceChildren();
    return;
  }
  const pair = make("div", "case-pair");
  pair.append(device(images[0], "desktop", true), device(images[1], "phone", true));
  hero.replaceChildren(pair);
  const detailIndex = story.detail ? images.length - 1 : 2;
  const caption = make("figcaption");
  caption.append(imageButton(detailIndex, t("fullImage")));
  detail.replaceChildren(device(images[detailIndex], "desktop"), caption);
  mobile.replaceChildren(device(images[1], "phone"), device(images[project.id === "sparkassen-eisdom" ? 2 : 3], "phone"));
  const fullButtons = images.flatMap((image, index) => {
    if (!image.fullPage) return [];
    const label = image.fullPage === "desktop" ? "viewDesktop" : "viewMobile";
    return [imageButton(index, t(label))];
  });
  full.replaceChildren(...fullButtons);
  byId("case-hero-label").textContent = t("devicePair");
}

function swatchForeground(hex) {
  const [r,g,b] = hex.slice(1).match(/../g).map(value => parseInt(value,16) / 255)
    .map(value => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4);
  return .2126 * r + .7152 * g + .0722 * b > .179 ? "#111111" : "#ffffff";
}

function renderPalette() {
  byId("case-swatches").replaceChildren(...story.palette.map((hex, index) => {
    const label = t(["surface", "accent", "ink", "paper"][index]);
    const swatch = make("li");
    swatch.style.setProperty("--swatch", hex);
    swatch.style.setProperty("--swatch-text", swatchForeground(hex));
    swatch.append(make("span", "", label), make("strong", "", hex));
    return swatch;
  }));
}

function render() {
  document.documentElement.lang = language;
  for (const element of document.querySelectorAll("[data-case-text]")) {
    element.textContent = t(element.dataset.caseText);
  }
  for (const element of document.querySelectorAll("[data-case-label]")) {
    element.setAttribute("aria-label", t(element.dataset.caseLabel));
  }
  languages.forEach(button => button.setAttribute("aria-pressed", button.dataset.language === language));
  if (!story) {
    byId("case-missing").hidden = false;
    return;
  }

  const title = local(story.title || project.title);
  const description = local(project.description);
  document.title = `${title} · Ivan Zakharov`;
  document.querySelector('meta[name="description"]').content = description;
  byId("case-title").textContent = title;
  byId("case-type").textContent = local(project.type);
  byId("case-description").textContent = description;
  byId("case-scope").textContent = story.scope ? local(story.scope) : t("fullScope");
  const visit = byId("case-visit");
  visit.hidden = !project.url;
  if (project.url) visit.href = project.url;
  byId("case-context-title").textContent = local(story.contextTitle);
  byId("case-context-copy").textContent = local(story.context);
  byId("case-german").hidden = !project.summaryDe;
  byId("case-german").textContent = project.summaryDe || "";
  byId("case-features").replaceChildren(...project.features.map(feature => make("li", "", local(feature))));
  byId("case-interface-title").textContent = local(story.interfaceTitle);
  byId("case-interface-copy").textContent = local(story.interfaceCopy);
  byId("case-visual-copy").textContent = local(story.visual);
  byId("case-mobile-copy").textContent = local(story.mobile);
  byId("case-font").textContent = local(story.fonts);

  document.body.style.setProperty("--case-canvas", story.palette[0]);
  document.body.style.setProperty("--case-paper", `color-mix(in srgb, ${story.palette[3]} 60%, #f3eff1)`);
  renderPalette();
  renderArtwork();

  const next = webProjects[(projectIndex + 1) % webProjects.length];
  byId("case-next").href = `case.html?project=${next.id}`;
  byId("case-next-title").textContent = local(caseStudies[next.id].title || next.title);
  byId("case-next-type").textContent = local(next.type);
  byId("case-next-image").src = asset(next.cover || next.images[0].filename);
  byId("case-missing").hidden = true;
  article.hidden = false;
}

function showImage(index) {
  imageIndex = (index + images.length) % images.length;
  const current = images[imageIndex];
  const label = screenLabel(current);
  stage.classList.toggle("is-long", Boolean(current.fullPage));
  stage.classList.toggle("is-mobile", current.fullPage === "mobile");
  stage.setAttribute("aria-label", label);
  viewerImage.alt = label;
  viewerImage.src = asset(current.filename);
  stage.scrollTop = 0;
  byId("case-image-caption").textContent = `${label} · ${imageIndex + 1} / ${images.length}`;
}

article.addEventListener("click", event => {
  const button = event.target.closest("[data-case-open]");
  if (!button) return;
  byId("case-previous").hidden = byId("case-forward").hidden = images.length < 2;
  showImage(Number(button.dataset.caseOpen));
  viewer.showModal();
});
byId("case-close").addEventListener("click", () => viewer.close());
byId("case-previous").addEventListener("click", () => showImage(imageIndex - 1));
byId("case-forward").addEventListener("click", () => showImage(imageIndex + 1));
viewer.addEventListener("keydown", event => {
  if (!["ArrowLeft","ArrowRight"].includes(event.key)) return;
  event.preventDefault();
  showImage(imageIndex + (event.key === "ArrowLeft" ? -1 : 1));
});

languages.forEach(button => button.addEventListener("click", () => {
  language = button.dataset.language;
  try { localStorage.setItem("portfolio-language", language); } catch {}
  render();
}));
try {
  if (localStorage.getItem("portfolio-language") === "sq") language = "sq";
} catch {}
render();
