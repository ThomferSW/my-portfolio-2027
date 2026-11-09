const root = document.documentElement;
root.classList.add("js");

const reducedMotionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

/* Theme preference */
const themeButton = document.querySelector(".theme-toggle");
let savedTheme = null;
try {
  savedTheme = localStorage.getItem("portfolio-theme");
} catch {
  // Theme selection still works for the current page when storage is unavailable.
}

function setTheme(theme) {
  if (theme === "dark") root.dataset.theme = "dark";
  else delete root.dataset.theme;
  const darkIsActive = theme === "dark";
  themeButton.setAttribute("aria-label", darkIsActive ? "Activer le thème clair" : "Activer le thème sombre");
  themeButton.querySelector(".theme-label").textContent = darkIsActive ? "Clair" : "Sombre";
  themeButton.querySelector(".theme-icon").textContent = darkIsActive ? "☼" : "◐";
  document.querySelector('meta[name="theme-color"]').content = darkIsActive ? "#141a16" : "#f4f3ed";
}

setTheme(savedTheme === "light" || savedTheme === "dark"
  ? savedTheme
  : (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));

themeButton.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  setTheme(nextTheme);
  try {
    localStorage.setItem("portfolio-theme", nextTheme);
  } catch {
    // Theme selection remains active until the page is closed.
  }
});

/* Mobile navigation with Escape and focus return support. */
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#liens-navigation");

function setMenuOpen(isOpen) {
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.querySelector(".menu-label").textContent = isOpen ? "Fermer" : "Menu";
  navLinks.classList.toggle("is-open", isOpen);
}

menuButton.addEventListener("click", () => {
  setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenuOpen(false);
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".navigation")) setMenuOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuButton.focus();
  }
});

window.matchMedia("(min-width: 42.01rem)").addEventListener("change", (event) => {
  if (event.matches) setMenuOpen(false);
});

/* Highlight the current section in the main navigation. */
const navAnchors = document.querySelectorAll(".nav-links a");
const sectionObserver = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    for (const link of navAnchors) {
      const current = link.hash === `#${entry.target.id}`;
      if (current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }
}, { rootMargin: "-42% 0px -52% 0px" });

document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));

/* Project content is kept as data and rendered with text nodes. */
const projects = [
  {
    title: "ChocoVentory",
    category: "Web",
    description: "Une application de gestion de stock de chocolats : base de données relationnelle, gestion des marques et catégories, formulaire d’ajout et tri côté interface.",
    tools: ["PHP", "MySQL", "JavaScript"],
    index: "01",
  },
  {
    title: "SAÉ À table",
    category: "Design",
    description: "Exploration UX autour du tri de recettes selon les restrictions alimentaires : persona, parcours utilisateur et zoning d’une fonctionnalité pensée pour simplifier le choix.",
    tools: ["UX", "FigJam"],
    index: "02",
  },
  {
    title: "Making-of pour TF1",
    category: "Vidéo",
    description: "Making-of vertical au format 9:16 destiné aux réseaux sociaux. Une expérience de tournage et de narration visuelle avec stabilisateur DJI Ronin et Canon EOS R100.",
    tools: ["Tournage", "DJI Ronin", "Canon EOS R100"],
    index: "03",
  },
  {
    title: "Refonte du site OGI77",
    category: "Web",
    description: "Refonte d’un site réalisée à partir de maquettes Figma pendant mon stage : intégration de pages, navigation responsive et composants interactifs.",
    tools: ["HTML", "CSS", "JavaScript", "Figma"],
    index: "04",
  },
  {
    title: "Audit d’accessibilité OGI77",
    category: "Accessibilité",
    description: "Évaluation de l’expérience utilisateur, de l’accessibilité selon le RGAA et WCAG, du référencement et de la qualité technique, suivie de pistes d’amélioration.",
    tools: ["RGAA", "WCAG", "UX"],
    index: "05",
  },
  {
    title: "Marathon des Sables Handisport",
    category: "Web",
    description: "Site vitrine multipage réalisé en équipe de quatre pour le projet MDSH 2027, avec une parallaxe en CSS sur la page d’accueil.",
    tools: ["HTML", "CSS", "JavaScript", "Équipe"],
    index: "06",
  },
  {
    title: "TutoBrico",
    category: "Web",
    description: "Mini-blog de bricolage en PHP structuré en modèle, vues et contrôleurs, avec une base de données MySQL utilisée via PDO.",
    tools: ["PHP", "MySQL", "PDO"],
    index: "07",
  },
  {
    title: "Internet Facile",
    category: "Web",
    description: "Site WordPress qui combine des blocs Gutenberg, une grille d’événements intégrée en HTML et CSS et une typographie intégrée au site.",
    tools: ["WordPress", "HTML", "CSS"],
    index: "08",
    link: "https://internet-facile.ferreira.projetsmmichamps.fr",
  },
  {
    title: "DATA'SOUND",
    category: "Design",
    description: "Concept de datavisualisation autour des sorties musicales et des genres, avec l’API Discogs et un curseur pour explorer les années 1970 à 2020.",
    tools: ["Figma", "API Discogs", "Datavisualisation"],
    index: "09",
  },
  {
    title: "Application anti-gaspillage",
    category: "Design",
    description: "Prototype d’application mobile fictive imaginé en groupe pour sensibiliser au gaspillage alimentaire.",
    tools: ["Figma", "Prototypage"],
    index: "10",
  },
  {
    title: "Livret A5",
    category: "Design",
    description: "Conception puis impression d’un livret au format A5 dans le cadre d’un projet individuel.",
    tools: ["InDesign", "Photoshop"],
    index: "11",
  },
];

const projectGrid = document.querySelector("#project-grid");
const projectCount = document.querySelector("#project-count");
const filterButtons = document.querySelectorAll(".filter-button");

function renderProjects(category) {
  const visibleProjects = category === "Tous"
    ? projects
    : projects.filter((project) => project.category === category);

  projectGrid.replaceChildren();
  for (const project of visibleProjects) {
    const card = document.createElement("li");
    const article = document.createElement("article");
    article.className = "project-card";

    const topLine = document.createElement("div");
    topLine.className = "project-card-top";
    const number = document.createElement("span");
    number.className = "project-number";
    number.textContent = `PROJET ${project.index}`;
    const categoryLabel = document.createElement("span");
    categoryLabel.className = "project-category";
    categoryLabel.textContent = project.category;
    topLine.append(number, categoryLabel);

    const title = document.createElement("h3");
    title.textContent = project.title;
    const description = document.createElement("p");
    description.textContent = project.description;

    const bottomLine = document.createElement("div");
    bottomLine.className = "project-card-bottom";
    const tags = document.createElement("ul");
    tags.className = "project-tags";
    for (const tool of project.tools.slice(0, 3)) {
      const tag = document.createElement("li");
      tag.textContent = tool;
      tags.append(tag);
    }
    const detailsButton = document.createElement("button");
    detailsButton.className = "project-open";
    detailsButton.type = "button";
    detailsButton.dataset.projectIndex = project.index;
    detailsButton.setAttribute("aria-label", `Voir le détail du projet ${project.title}`);
    detailsButton.textContent = "Détails ↗";
    bottomLine.append(tags, detailsButton);

    article.append(topLine, title, description, bottomLine);
    card.append(article);
    projectGrid.append(card);
  }

  const count = visibleProjects.length;
  projectCount.textContent = `${count} projet${count > 1 ? "s" : ""} affiché${count > 1 ? "s" : ""}.`;
}

for (const button of filterButtons) {
  button.addEventListener("click", () => {
    for (const otherButton of filterButtons) {
      otherButton.setAttribute("aria-pressed", String(otherButton === button));
    }
    renderProjects(button.dataset.filter);
  });
}

renderProjects("Tous");

/* Native dialog provides modal focus management; return focus to its opener on close. */
const projectDialog = document.querySelector("#project-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogCategory = document.querySelector("#dialog-category");
const dialogDescription = document.querySelector("#dialog-description");
const dialogTools = document.querySelector("#dialog-tools-list");
const dialogIndex = document.querySelector("#dialog-index");
const dialogLink = document.querySelector("#dialog-link");
let dialogOpener = null;

projectGrid.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-project-index]");
  if (!trigger) return;
  const project = projects.find((item) => item.index === trigger.dataset.projectIndex);
  if (!project) return;

  dialogOpener = trigger;
  dialogTitle.textContent = project.title;
  dialogCategory.textContent = project.category;
  dialogDescription.textContent = project.description;
  dialogIndex.textContent = `PROJET ${project.index}`;
  dialogTools.replaceChildren();
  for (const tool of project.tools) {
    const tag = document.createElement("li");
    tag.textContent = tool;
    dialogTools.append(tag);
  }
  dialogLink.replaceChildren();
  if (project.link) {
    const link = document.createElement("a");
    link.className = "button button-dark";
    link.href = project.link;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.append(document.createTextNode("Visiter le site "));
    const newTabNote = document.createElement("span");
    newTabNote.className = "sr-only";
    newTabNote.textContent = "(nouvel onglet)";
    link.append(newTabNote);
    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";
    link.append(arrow);
    dialogLink.append(link);
  }
  projectDialog.showModal();
});

projectDialog.addEventListener("click", (event) => {
  if (event.target === projectDialog || event.target.closest("[data-close-dialog]")) {
    projectDialog.close();
  }
});

projectDialog.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    event.preventDefault();
    projectDialog.close();
  }
});

projectDialog.addEventListener("close", () => {
  dialogOpener?.focus();
});

/* Respect the operating-system motion preference and offer an explicit override. */
const motionButton = document.querySelector(".motion-toggle");
const motionStatus = document.querySelector("#motion-status");
let reduceMotion = reducedMotionPreference.matches;

function applyMotionPreference() {
  root.classList.toggle("reduce-motion", reduceMotion);
  motionButton.setAttribute("aria-pressed", String(reduceMotion));
  motionButton.querySelector(".motion-label").textContent = reduceMotion
    ? "Animations réduites"
    : "Réduire les animations";
}

applyMotionPreference();
motionButton.addEventListener("click", () => {
  reduceMotion = !reduceMotion;
  applyMotionPreference();
  motionStatus.textContent = reduceMotion ? "Animations réduites." : "Animations autorisées.";
});

reducedMotionPreference.addEventListener("change", (event) => {
  reduceMotion = event.matches;
  applyMotionPreference();
});

/* Contact form validation reports errors beside their fields, then opens an email draft. */
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const formFields = [...contactForm.querySelectorAll("input, textarea")];

function updateFieldError(field) {
  const error = document.querySelector(`#${field.id}-error`);
  field.removeAttribute("aria-invalid");
  error.textContent = "";
  if (field.validity.valueMissing) error.textContent = "Ce champ est obligatoire.";
  else if (field.validity.typeMismatch) error.textContent = "Saisissez une adresse e-mail valide.";
  if (error.textContent) field.setAttribute("aria-invalid", "true");
  return !error.textContent;
}

for (const field of formFields) {
  field.addEventListener("input", () => {
    updateFieldError(field);
    formStatus.textContent = "";
  });
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  let firstInvalidField = null;
  for (const field of formFields) {
    if (!updateFieldError(field) && !firstInvalidField) firstInvalidField = field;
  }
  if (firstInvalidField) {
    formStatus.textContent = "Vérifiez les champs signalés avant de continuer.";
    firstInvalidField.focus();
    return;
  }

  const values = new FormData(contactForm);
  const subject = `Message portfolio de ${values.get("nom")}`;
  const body = `${values.get("message")}\n\nRépondre à : ${values.get("email")}`;
  formStatus.textContent = "Votre application de messagerie va s’ouvrir avec le message préparé.";
  window.location.href = `mailto:thomfer06@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
