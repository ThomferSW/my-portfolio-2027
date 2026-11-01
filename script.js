const racine = document.documentElement;
racine.classList.add("js");

const prefereMoinsDeMouvement = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Préférences d'accessibilité ---------- */

const messagePreferences = document.querySelector("#message-preferences");
let preferences = { echelle: 1, contraste: false, sansAnimation: prefereMoinsDeMouvement };

// On récupère les réglages enregistrés (le stockage peut être bloqué par le navigateur)
try {
  const preferencesEnregistrees = JSON.parse(localStorage.getItem("preferencesPortfolio"));
  if (preferencesEnregistrees) preferences = { ...preferences, ...preferencesEnregistrees };
} catch (erreur) {
  // Pas de stockage disponible : on garde les valeurs par défaut
}

function appliquerPreferences() {
  racine.style.setProperty("--echelle", preferences.echelle);
  racine.classList.toggle("contraste-fort", preferences.contraste);
  racine.classList.toggle("sans-animation", preferences.sansAnimation);

  document.querySelector('[data-action="contraste"]').setAttribute("aria-pressed", preferences.contraste);
  document.querySelector('[data-action="animation"]').setAttribute("aria-pressed", preferences.sansAnimation);

  try {
    localStorage.setItem("preferencesPortfolio", JSON.stringify(preferences));
  } catch (erreur) {
    // Enregistrement impossible : le réglage reste valable pour cette visite
  }
}

document.querySelectorAll("[data-action]").forEach((bouton) => {
  bouton.addEventListener("click", () => {
    const action = bouton.dataset.action;

    if (action === "plus") preferences.echelle = Math.min(1.4, +(preferences.echelle + 0.1).toFixed(1));
    if (action === "moins") preferences.echelle = Math.max(0.9, +(preferences.echelle - 0.1).toFixed(1));
    if (action === "contraste") preferences.contraste = !preferences.contraste;
    if (action === "animation") preferences.sansAnimation = !preferences.sansAnimation;

    appliquerPreferences();

    // Message vocal pour les lecteurs d'écran
    const messages = {
      plus: `Taille du texte : ${Math.round(preferences.echelle * 100)} %`,
      moins: `Taille du texte : ${Math.round(preferences.echelle * 100)} %`,
      contraste: preferences.contraste ? "Contraste renforcé activé" : "Contraste renforcé désactivé",
      animation: preferences.sansAnimation ? "Animations réduites" : "Animations activées",
    };
    messagePreferences.textContent = messages[action];
  });
});

appliquerPreferences();

/* ---------- Photo de profil ---------- */

const photoProfil = document.querySelector(".photo-profil");

// Si la photo est introuvable, on affiche le monogramme à la place
function afficherMonogramme() {
  const monogramme = document.createElement("p");
  monogramme.className = "monogramme";
  monogramme.setAttribute("aria-hidden", "true");
  monogramme.textContent = "TF";
  photoProfil.replaceWith(monogramme);
}

photoProfil.addEventListener("error", afficherMonogramme);
// L'erreur a pu se produire avant l'exécution du script
if (photoProfil.complete && photoProfil.naturalWidth === 0) afficherMonogramme();

/* ---------- Défilement : barre de progression et navbar ---------- */

const barreProgression = document.querySelector(".barre-progression");
const entete = document.querySelector(".entete");
let defilementPlanifie = false;

function mettreAJourDefilement() {
  const hauteurDefilable = racine.scrollHeight - window.innerHeight;
  const ratio = hauteurDefilable > 0 ? window.scrollY / hauteurDefilable : 0;

  barreProgression.style.transform = `scaleX(${ratio})`;
  entete.classList.toggle("defilee", window.scrollY > 20);
}

// requestAnimationFrame évite de recalculer à chaque pixel de défilement
window.addEventListener(
  "scroll",
  () => {
    if (defilementPlanifie) return;
    defilementPlanifie = true;
    requestAnimationFrame(() => {
      mettreAJourDefilement();
      defilementPlanifie = false;
    });
  },
  { passive: true }
);
mettreAJourDefilement();

/* ---------- Lien actif de la navbar ---------- */

const liensNavigation = document.querySelectorAll(".liens a");

const observateurSections = new IntersectionObserver(
  (entrees) => {
    entrees.forEach((entree) => {
      if (!entree.isIntersecting) return;

      liensNavigation.forEach((lien) => {
        const estActif = lien.getAttribute("href") === `#${entree.target.id}`;
        lien.classList.toggle("actif", estActif);

        if (estActif) lien.setAttribute("aria-current", "location");
        else lien.removeAttribute("aria-current");
      });
    });
  },
  // La section "active" est celle qui croise le milieu de l'écran
  { rootMargin: "-45% 0px -50% 0px" }
);

document.querySelectorAll("main section[id]").forEach((section) => observateurSections.observe(section));

/* ---------- Effet machine à écrire ---------- */

const elementMachine = document.querySelector(".machine");
const attendre = (duree) => new Promise((resolve) => setTimeout(resolve, duree));

async function ecrireEnBoucle() {
  const mots = elementMachine.dataset.mots.split("|");
  let indexMot = 0;

  while (true) {
    const mot = mots[indexMot];

    // Si les animations sont réduites, on affiche simplement le premier mot
    if (preferences.sansAnimation) {
      elementMachine.textContent = mots[0];
      indexMot = 0;
      await attendre(500);
      continue;
    }

    for (let lettres = 0; lettres <= mot.length; lettres++) {
      elementMachine.textContent = mot.slice(0, lettres);
      await attendre(90);
    }
    await attendre(1600);

    for (let lettres = mot.length; lettres >= 0; lettres--) {
      elementMachine.textContent = mot.slice(0, lettres);
      await attendre(45);
    }
    indexMot = (indexMot + 1) % mots.length;
  }
}
ecrireEnBoucle();

/* ---------- Lueur qui suit la souris sur les cartes ---------- */

document.addEventListener("pointermove", (evenement) => {
  const carte = evenement.target.closest(".carte");
  if (!carte) return;

  const zone = carte.getBoundingClientRect();
  carte.style.setProperty("--x", `${evenement.clientX - zone.left}px`);
  carte.style.setProperty("--y", `${evenement.clientY - zone.top}px`);
});

/* ---------- Menu d'accès rapides (clavier et lecteurs d'écran) ---------- */

document.querySelectorAll(".acces-rapides a").forEach((lien) => {
  lien.addEventListener("click", (evenement) => {
    const cible = document.querySelector(lien.getAttribute("href"));
    if (!cible) return;

    // On déplace vraiment le focus : le lecteur d'écran lit alors la cible
    evenement.preventDefault();
    cible.setAttribute("tabindex", "-1");
    cible.focus({ preventScroll: true });
    cible.scrollIntoView({ behavior: preferences.sansAnimation ? "auto" : "smooth" });
  });
});

/* ---------- Menu burger (mobile) ---------- */

const boutonMenu = document.querySelector(".bouton-menu");
const listeLiens = document.querySelector("#liens-navigation");

function basculerMenu(ouvrir) {
  listeLiens.classList.toggle("ouvert", ouvrir);
  boutonMenu.setAttribute("aria-expanded", ouvrir);
}

boutonMenu.addEventListener("click", () => {
  basculerMenu(boutonMenu.getAttribute("aria-expanded") !== "true");
});

// Le menu se ferme après un clic sur un lien ou en dehors de la navigation
listeLiens.addEventListener("click", (evenement) => {
  if (evenement.target.closest("a")) basculerMenu(false);
});
document.addEventListener("click", (evenement) => {
  if (!evenement.target.closest(".navigation")) basculerMenu(false);
});

// La touche Échap ferme le menu et ramène le focus sur le bouton
document.addEventListener("keydown", (evenement) => {
  if (evenement.key === "Escape" && listeLiens.classList.contains("ouvert")) {
    basculerMenu(false);
    boutonMenu.focus();
  }
});

// Si l'écran devient assez large, on referme le menu mobile
window.matchMedia("(min-width: 40.01rem)").addEventListener("change", (evenement) => {
  if (evenement.matches) basculerMenu(false);
});

/* ---------- Projets : données, affichage et filtres ---------- */

// Pour ajouter un projet, copiez un objet. Pour une capture : image: "images/mon-projet.jpg" et texteAlternatif: "ce que montre la capture"
const projets = [
  {
    titre: "Refonte du site OGI77",
    categorie: "Web",
    description: "Site complet en HTML, CSS et JavaScript à partir de maquettes Figma : carrousel accessible, menu burger et pages internes. Réalisé pendant mon stage.",
    outils: ["HTML", "CSS", "JavaScript", "Figma"],
    image: "",
    texteAlternatif: "",
    lien: "",
  },
  {
    titre: "Audit du site ogi77.fr",
    categorie: "Accessibilité",
    description: "Rapport d’audit sur l’UX, l’accessibilité (RGAA et WCAG), le SEO, la technique et le design, avec les points forts et les points à corriger.",
    outils: ["RGAA", "WCAG", "SEO"],
    image: "",
    texteAlternatif: "",
    lien: "",
  },
  {
    titre: "Site du Marathon des Sables Handisport",
    categorie: "Web",
    description: "Site vitrine de plusieurs pages pour le projet MDSH 2027, réalisé en équipe de 4, avec une parallaxe 3D en CSS pur sur l’accueil.",
    outils: ["HTML", "CSS", "JavaScript"],
    image: "",
    texteAlternatif: "",
    lien: "",
  },
  {
    titre: "ChocoVentory",
    categorie: "Web",
    description: "Gestion d’un stock de chocolats : base de données avec chocolats, marques et catégories, formulaire d’ajout et tri en JavaScript.",
    outils: ["PHP", "MySQL", "JavaScript"],
    image: "",
    texteAlternatif: "",
    lien: "",
  },
  {
    titre: "TutoBrico",
    categorie: "Web",
    description: "Mini-blog de bricolage en PHP, organisé en modèle, vues et contrôleurs, avec une base de données MySQL via PDO.",
    outils: ["PHP", "MySQL", "CSS"],
    image: "",
    texteAlternatif: "",
    lien: "",
  },
  {
    titre: "Internet Facile",
    categorie: "Web",
    description: "Site WordPress : compositions de blocs Gutenberg, grille de cartes d’événements en HTML et CSS, police intégrée avec @font-face.",
    outils: ["WordPress", "HTML", "CSS"],
    image: "",
    texteAlternatif: "",
    lien: "https://internet-facile.ferreira.projetsmmichamps.fr",
  },
  {
    titre: "DATA'SOUND",
    categorie: "Design",
    description: "Dataviz sur la musique avec l’API Discogs : nombre de sorties par genre, de 1970 à 2020, avec un curseur d’années. Projet en cours.",
    outils: ["Figma", "API Discogs"],
    image: "",
    texteAlternatif: "",
    lien: "",
  },
  {
    titre: "Tri par restriction alimentaire",
    categorie: "Design",
    description: "Projet UX : persona, user flow et zoning d’une fonctionnalité qui trie les recettes selon les restrictions alimentaires.",
    outils: ["FigJam"],
    image: "",
    texteAlternatif: "",
    lien: "",
  },
  {
    titre: "Application contre le gaspillage",
    categorie: "Design",
    description: "Prototype d’une application mobile fictive contre le gaspillage alimentaire, réalisé en groupe.",
    outils: ["Figma"],
    image: "",
    texteAlternatif: "",
    lien: "",
  },
  {
    titre: "Livret A5",
    categorie: "Design",
    description: "Livret conçu puis imprimé dans le cadre d’un projet individuel.",
    outils: ["InDesign", "Photoshop"],
    image: "",
    texteAlternatif: "",
    lien: "",
  },
  {
    titre: "Making-of pour TF1",
    categorie: "Vidéo",
    description: "Making-of vertical 9:16 pour les réseaux sociaux, tourné avec un DJI Ronin et un Canon EOS R100.",
    outils: ["DJI Ronin", "Canon EOS R100"],
    image: "",
    texteAlternatif: "",
    lien: "",
  },
];

const grilleProjets = document.querySelector("#grille-projets");
const comptesProjets = document.querySelector("#compte-projets");
const boutonsFiltre = document.querySelectorAll(".filtre");

function afficherProjets(categorie) {
  const projetsAffiches = categorie === "Tous" ? projets : projets.filter((projet) => projet.categorie === categorie);

  grilleProjets.innerHTML = projetsAffiches
    .map(
      (projet) => `
        <li class="carte carte-projet">
          ${projet.image ? `<img class="image-projet" src="${projet.image}" alt="${projet.texteAlternatif || `Capture d’écran du projet ${projet.titre}`}" width="1200" height="750" loading="lazy">` : ""}
          <span class="categorie-projet">${projet.categorie}</span>
          <h3>${projet.titre}</h3>
          <p class="resume-projet">${projet.description}</p>
          <ul class="pastilles">${projet.outils.map((outil) => `<li>${outil}</li>`).join("")}</ul>
          <button class="bouton bouton-secondaire" type="button" data-projet="${projets.indexOf(projet)}">Voir le détail<span class="sr-seulement"> du projet ${projet.titre}</span></button>
        </li>`
    )
    .join("");

  // Annonce le résultat du filtre aux lecteurs d'écran
  comptesProjets.textContent = `${projetsAffiches.length} projet${projetsAffiches.length > 1 ? "s" : ""} affiché${projetsAffiches.length > 1 ? "s" : ""}`;
}

boutonsFiltre.forEach((bouton) => {
  bouton.addEventListener("click", () => {
    boutonsFiltre.forEach((autre) => autre.setAttribute("aria-pressed", autre === bouton));
    afficherProjets(bouton.dataset.filtre);
  });
});

afficherProjets("Tous");

// Une capture introuvable (nom de fichier erroné) est retirée au lieu d'afficher une image cassée
grilleProjets.addEventListener("error", (evenement) => {
  if (evenement.target.matches(".image-projet")) evenement.target.remove();
}, true);

/* ---------- Fenêtre de détail d'un projet ---------- */

const fenetreProjet = document.querySelector("#fenetre-projet");
const imageFenetre = document.querySelector("#image-fenetre");
let boutonDeclencheur = null;

function ouvrirFenetre(bouton) {
  const projet = projets[bouton.dataset.projet];
  boutonDeclencheur = bouton;

  document.querySelector("#categorie-fenetre").textContent = projet.categorie;
  document.querySelector("#titre-fenetre").textContent = projet.titre;
  document.querySelector("#description-fenetre").textContent = projet.description;

  imageFenetre.hidden = !projet.image;
  if (projet.image) {
    imageFenetre.src = projet.image;
    imageFenetre.alt = projet.texteAlternatif || `Capture d’écran du projet ${projet.titre}`;
  }
  document.querySelector("#outils-fenetre").innerHTML = projet.outils.map((outil) => `<li>${outil}</li>`).join("");
  document.querySelector("#lien-fenetre").innerHTML = projet.lien
    ? `<a class="bouton bouton-principal" href="${projet.lien}">Visiter le site<span class="sr-seulement"> ${projet.titre}</span></a>`
    : "";

  // showModal() bloque le reste de la page et piège le focus dans la fenêtre
  racine.classList.add("fenetre-ouverte");
  fenetreProjet.showModal();
}

// Un seul écouteur pour toutes les cartes (délégation d'événements)
grilleProjets.addEventListener("click", (evenement) => {
  const bouton = evenement.target.closest("[data-projet]");
  if (bouton) ouvrirFenetre(bouton);
});

// Fermeture par le bouton ou par un clic sur le fond sombre (Échap est géré par le navigateur)
fenetreProjet.addEventListener("click", (evenement) => {
  if (evenement.target === fenetreProjet || evenement.target.closest("[data-fermer]")) fenetreProjet.close();
});

// À la fermeture, le focus revient sur le bouton qui a ouvert la fenêtre
fenetreProjet.addEventListener("close", () => {
  racine.classList.remove("fenetre-ouverte");
  if (boutonDeclencheur) boutonDeclencheur.focus();
});

// Si la capture ne se charge pas, on masque simplement l'image dans la fenêtre
imageFenetre.addEventListener("error", () => {
  imageFenetre.hidden = true;
});