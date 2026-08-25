const concepts = {
  "tout-avance": {
    number: "01 / 05",
    accent: "#247cff",
    title: "Tout avance.<br><em>Au même endroit.</em>",
    description: "Votre musique. Vos journées. Vos projets. Votre prochain poste. Réunissez ce qui vous fait avancer dans une expérience cohérente.",
    features: ["Musique et contenus", "Planning et priorités", "Projets et candidatures"]
  },
  "temps-clair": {
    number: "02 / 05",
    accent: "#75dbff",
    title: "Votre temps<br><em>devient clair.</em>",
    description: "Jour, semaine, mois ou année : choisissez la vue qui vous aide vraiment à décider et gardez vos priorités visibles.",
    features: ["Vues multiples", "Rappels et récurrences", "Météo si autorisée"]
  },
  carriere: {
    number: "03 / 05",
    accent: "#ff46ae",
    title: "Votre prochain poste<br><em>commence ici.</em>",
    description: "Centralisez vos offres, suivez chaque candidature et préparez vos prochaines étapes avec une validation humaine.",
    features: ["Recherche d’offres", "CRM et suivi", "Analyse ATS et entretien"]
  },
  equipe: {
    number: "04 / 05",
    accent: "#2fd68e",
    title: "Une équipe.<br><em>Un cap.</em>",
    description: "Tâches, rôles, priorités, commentaires et budget : rendez l’avancement visible du Kanban au Gantt.",
    features: ["Rôles et priorités", "Kanban et Gantt", "Budget et avancement"]
  },
  musique: {
    number: "05 / 05",
    accent: "#ffa62e",
    title: "Votre musique.<br><em>Votre espace.</em>",
    description: "Des couleurs pour vous repérer, des dossiers pour retrouver l’essentiel et une expérience pensée pour votre rythme.",
    features: ["Albums et playlists", "Radios favorites", "Enregistrements et dossiers"]
  }
};

const root = document.documentElement;
const header = document.querySelector("[data-header]");
const menuButton = document.querySelector("[data-menu-button]");
const navigation = document.querySelector("[data-nav]");
const tabs = [...document.querySelectorAll("[data-concept]")];
const video = document.querySelector("[data-video]");
const number = document.querySelector("[data-number]");
const title = document.querySelector("[data-title]");
const description = document.querySelector("[data-description]");
const featureList = document.querySelector("[data-features]");
const pdfLink = document.querySelector("[data-pdf]");
const imageLink = document.querySelector("[data-image]");

function setConcept(key, focusTab = false) {
  const concept = concepts[key];
  if (!concept) return;

  tabs.forEach((tab) => {
    const active = tab.dataset.concept === key;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
    if (active && focusTab) tab.focus();
  });

  root.style.setProperty("--accent", concept.accent);
  number.textContent = concept.number;
  title.innerHTML = concept.title;
  description.textContent = concept.description;
  featureList.innerHTML = concept.features.map((feature) => `<li>${feature}</li>`).join("");
  pdfLink.href = `assets/pdfs/${key}.pdf`;
  imageLink.href = `assets/images/${key}.png`;
  video.pause();
  video.poster = `assets/images/${key}.png`;
  video.querySelector("source").src = `assets/videos/${key}.mp4`;
  video.load();
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => setConcept(tab.dataset.concept));
  tab.addEventListener("keydown", (event) => {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
    if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = tabs.length - 1;
    setConcept(tabs[next].dataset.concept, true);
  });
});

menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
  navigation.classList.toggle("is-open", !open);
});

navigation.addEventListener("click", (event) => {
  if (!event.target.closest("a")) return;
  menuButton.setAttribute("aria-expanded", "false");
  navigation.classList.remove("is-open");
});

window.addEventListener("scroll", () => {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
}, { passive: true });

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
}

