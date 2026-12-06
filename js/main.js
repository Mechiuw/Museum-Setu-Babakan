/**
 * MAIN ENTRY POINT — MUSEUM SETU BABAKAN
 */
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initCollectionsAndGallery();
  initInteractions();
});

const TRANSLATIONS = {
  en: {
    navHome: "Home",
    navAbout: "About Museum",
    navCulture: "Betawi Culture",
    navCollection: "Collection",
    navGallery: "Gallery",
    navVisitor: "Visitor Info",
    heroEyebrow: "Betawi Cultural Village • South Jakarta",
    heroTitle: "Preserving Memories, Celebrating Betawi Heritage",
    heroDesc: "A space for documentation, education, and preservation of Betawi history, performing arts, culinary traditions, and customs in Setu Babakan.",
    heroCta: "Explore Collection",
    aboutEyebrow: "Museum Introduction",
    aboutTitle: "Welcome to Setu Babakan Museum",
    aboutDesc: "Setu Babakan Museum serves as an information and documentation center recording the historical journey and rich traditions of Betawi.",
    aboutLink: "More About the Museum →",
    cultureEyebrow: "Heritage Exploration",
    cultureTitle: "Betawi Cultural Diversity",
    collectionEyebrow: "Archives & Artifacts",
    collectionTitle: "Featured Collection",
    galleryEyebrow: "Visual Documentation",
    galleryTitle: "Activities & Spaces Gallery",
    visitorEyebrow: "Plan Your Visit",
    visitorTitle: "Visitor Information"
  },
  de: {
    navHome: "Startseite",
    navAbout: "Über das Museum",
    navCulture: "Betawi-Kultur",
    navCollection: "Sammlung",
    navGallery: "Galerie",
    navVisitor: "Besucherinfo",
    heroEyebrow: "Betawi-Kulturdorf • Süd-Jakarta",
    heroTitle: "Erinnerungen bewahren, das Betawi-Erbe feiern",
    heroDesc: "Ein Raum für Dokumentation, Bildung und den Erhalt der Geschichte, Darstellenden Kunst, Kulinarik und Traditionen der Betawi in Setu Babakan.",
    heroCta: "Sammlung entdecken",
    aboutEyebrow: "Einführung ins Museum",
    aboutTitle: "Willkommen im Setu-Babakan-Museum",
    aboutDesc: "Das Setu-Babakan-Museum dient als Informations- und Dokumentationszentrum für die Geschichte und Traditionen der Betawi.",
    aboutLink: "Mehr über das Museum →",
    cultureEyebrow: "Kulturerbe entdecken",
    cultureTitle: "Vielfalt der Betawi-Kultur",
    collectionEyebrow: "Archive & Artefakte",
    collectionTitle: "Ausgewählte Sammlung",
    galleryEyebrow: "Visuelle Dokumentation",
    galleryTitle: "Galerie: Aktivitäten & Räume",
    visitorEyebrow: "Besuch planen",
    visitorTitle: "Besucherinformationen"
  }
};

function setLanguage(lang) {
  const dict = TRANSLATIONS[lang];
  if (!dict) return;

  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (key in dict) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  try {
    localStorage.setItem("museum_lang", lang);
  } catch (e) {}
}

document.addEventListener("DOMContentLoaded", () => {
  if (typeof initNavigation === "function") initNavigation();
  if (typeof initCollectionsAndGallery === "function") initCollectionsAndGallery();
  if (typeof initInteractions === "function") initInteractions();

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      setLanguage(btn.dataset.lang);
    });
  });

  let savedLang = "en";
  try {
    savedLang = localStorage.getItem("museum_lang") || "en";
  } catch (e) {}
  setLanguage(savedLang);
});