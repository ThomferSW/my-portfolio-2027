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

/* ---------- Projets : données, affichage et filtres ---------- */

// Pour ajouter un projet, copiez un objet et renseignez le champ "lien"
const projets = [
  {
    titre: "Refonte du site OGI",
    categorie: "Web",
    description: "Audit du site existant (UX, accessibilité, SEO) puis refonte en HTML, CSS et JavaScript à partir de maquettes Figma.",
    outils: ["HTML", "CSS", "JavaScript", "Figma"],
    lien: "",
  },
  {
    titre: "Sites web de MMI",
    categorie: "Web",
    description: "Sites réalisés pendant les projets universitaires, du HTML et CSS jusqu’au PHP.",
    outils: ["HTML", "CSS", "JavaScript", "PHP"],
    lien: "",
  },
  {
    titre: "Application contre le gaspillage",
    categorie: "Design",
    description: "Prototype d’une application mobile fictive contre le gaspillage alimentaire, réalisé en groupe.",
    outils: ["Figma"],
    lien: "",
  },
  {
    titre: "Livret A5",
    categorie: "Design",
    description: "Livret conçu puis imprimé dans le cadre d’un projet individuel.",
    outils: ["InDesign", "Photoshop"],
    lien: "",
  },
  {
    titre: "Making-of pour TF1",
    categorie: "Vidéo",
    description: "Making-of vertical 9:16 pour les réseaux sociaux, tourné avec un DJI Ronin et un Canon EOS R100.",
    outils: ["DJI Ronin", "Canon EOS R100"],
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
          <span class="categorie-projet">${projet.categorie}</span>
          <h3>${projet.titre}</h3>
          <p>${projet.description}</p>
          <ul class="pastilles">${projet.outils.map((outil) => `<li>${outil}</li>`).join("")}</ul>
          ${projet.lien ? `<a class="lien-projet" href="${projet.lien}">Voir le projet<span class="sr-seulement"> ${projet.titre}</span></a>` : ""}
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
