/**
 * PUSAT DATA KONTEN & PATH GAMBAR MUSEUM SETU BABAKAN
 * Bahasa: Inggris (EN) & Jerman (DE)
 */

const MUSEUM_DATA = {
  collections: [
    {
      id: "col-01",
      category: "acara-adat",
      image: "assets/images/acara-adat/palang.png",
      placeholderLabel: "PALANG PINTU",
      en: {
        categoryLabel: "Traditional Customs",
        title: "Palang Pintu Ceremony",
        period: "Wedding Tradition • Betawi",
        description: "Threshold wedding ritual featuring pantun poetry exchanges, Beksi silat martial arts, and Sike recitation welcoming the groom."
      },
      de: {
        categoryLabel: "Traditionelle Bräuche",
        title: "Palang-Pintu-Zeremonie",
        period: "Hochzeitstradition • Betawi",
        description: "Hochzeitsritual an der Türschwelle mit Pantun-Versen, Beksi-Silat-Kampfkunst und Sike-Rezitation zur Begrüßung des Bräutigams."
      }
    },
    {
      id: "col-02",
      category: "pakaian-adat",
      image: "assets/images/pakaian-adat/Pakaian-2.png",
      placeholderLabel: "DANDANAN CARE HAJI",
      en: {
        categoryLabel: "Traditional Attire",
        title: "Dandanan Care Haji Attire",
        period: "Ceremonial Costume • Betawi",
        description: "Traditional formal Betawi attire showcasing gold-embroidery details and cultural acculturation."
      },
      de: {
        categoryLabel: "Traditionelle Kleidung",
        title: "Dandanan-Care-Haji-Tracht",
        period: "Festkleidung • Betawi",
        description: "Traditionelle festliche Betawi-Kleidung mit Goldstickereien und kultureller Verschmelzung."
      }
    },
    {
      id: "col-03",
      category: "tarian",
      image: "assets/images/tarian/Tari-Adat.png",
      placeholderLabel: "TARI TOPENG BETAWI",
      en: {
        categoryLabel: "Dance Arts",
        title: "Tari Topeng Betawi",
        period: "Performing Arts • Folk Dance",
        description: "Traditional Betawi mask dance archive portraying character archetypes, musical accompaniment, and community heritage."
      },
      de: {
        categoryLabel: "Tanzkunst",
        title: "Tari Topeng Betawi",
        period: "Darstellende Kunst • Volkstanz",
        description: "Archiv des traditionellen Betawi-Maskentanzes mit Charaktertypen, Musikbegleitung und kulturellem Erbe."
      }
    },
    {
      id: "col-04",
      category: "makanan",
      image: "assets/images/makanan/Kerak-Telor.jpeg",
      placeholderLabel: "KERAK TELOR",
      en: {
        categoryLabel: "Cuisine",
        title: "Kerak Telor",
        period: "Culinary Heritage • Betawi",
        description: "Signature Betawi savory glutinous rice and egg dish roasted over charcoal with spiced serundeng topping."
      },
      de: {
        categoryLabel: "Kulinarik",
        title: "Kerak Telor",
        period: "Kulinarisches Erbe • Betawi",
        description: "Typisches Betawi-Gericht aus Klebreis und Ei, über Holzkohle gebraten und mit gewürztem Serundeng verfeinert."
      }
    },
    {
      id: "col-05",
      category: "museum",
      image: "assets/images/museum/Museum-2.png",
      placeholderLabel: "MUSEUM INTERIOR",
      en: {
        categoryLabel: "Architecture & Artifacts",
        title: "Setu Babakan Exhibition Space",
        period: "Permanent Archive • South Jakarta",
        description: "Exhibition hall documenting Betawi history, traditional architectural motifs, and cultural artifacts."
      },
      de: {
        categoryLabel: "Architektur & Artefakte",
        title: "Ausstellungsraum Setu Babakan",
        period: "Dauerausstellung • Süd-Jakarta",
        description: "Ausstellungsbereich zur Dokumentation der Betawi-Geschichte, traditioneller Bauornamente und Artefakte."
      }
    },
    {
      id: "col-06",
      category: "acara-adat",
      image: "assets/images/acara-adat/sun.png",
      placeholderLabel: "SUNATAN PROCESSION",
      en: {
        categoryLabel: "Traditional Customs",
        title: "Sunatan Festive Procession",
        period: "Life-Cycle Rite • Betawi",
        description: "Visual record of Betawi coming-of-age celebrations accompanied by festive music and neighborhood traditions."
      },
      de: {
        categoryLabel: "Traditionelle Bräuche",
        title: "Festzug zur Sunatan-Feier",
        period: "Lebenszyklus-Ritus • Betawi",
        description: "Visuelle Dokumentation der traditionellen Betawi-Feierlichkeiten mit festlicher Musik und Gemeinschaftsbrauch."
      }
    }
  ],

  gallery: [
    {
      id: "gal-01",
      category: "museum",
      image: "assets/images/museum/Museum.png",
      placeholderLabel: "MUSEUM SETU BABAKAN",
      en: {
        categoryLabel: "Museum",
        title: "Setu Babakan Museum Grounds",
        caption: "Documentation of the museum complex and Betawi cultural village surroundings in South Jakarta."
      },
      de: {
        categoryLabel: "Museum",
        title: "Gelände des Museums Setu Babakan",
        caption: "Dokumentation des Museumskomplexes und des Betawi-Kulturdorfs in Süd-Jakarta."
      }
    },
    {
      id: "gal-02",
      category: "acara-adat",
      image: "assets/images/acara-adat/acara1.png",
      placeholderLabel: "BETAWI CEREMONY",
      en: {
        categoryLabel: "Traditional Customs",
        title: "Betawi Cultural Ceremony",
        caption: "Outdoor documentation of traditional Betawi ceremonies preserved by local elders and artists."
      },
      de: {
        categoryLabel: "Traditionelle Bräuche",
        title: "Betawi-Kulturzeremonie",
        caption: "Aufnahmen traditioneller Betawi-Zeremonien im Freien, gepflegt von Ältesten und Künstlern."
      }
    },
    {
      id: "gal-03",
      category: "tarian",
      image: "assets/images/tarian/Tari2.png",
      placeholderLabel: "BETAWI DANCE",
      en: {
        categoryLabel: "Dance Arts",
        title: "Traditional Betawi Dance Showcase",
        caption: "Dancers performing classic Betawi choreography in traditional costumes and live accompaniment."
      },
      de: {
        categoryLabel: "Tanzkunst",
        title: "Vorführung traditioneller Betawi-Tänze",
        caption: "Tänzerinnen und Tänzer bei klassischen Betawi-Choreografien in festlichen Trachten."
      }
    },
    {
      id: "gal-04",
      category: "pakaian-adat",
      image: "assets/images/pakaian-adat/Pakaian-3.png",
      placeholderLabel: "BETAWI ATTIRE DETAIL",
      en: {
        categoryLabel: "Traditional Attire",
        title: "Traditional Betawi Garment Detail",
        caption: "Educational showcase of traditional Betawi textiles, cut, and ceremonial styling."
      },
      de: {
        categoryLabel: "Traditionelle Kleidung",
        title: "Detail traditioneller Betawi-Kleidung",
        caption: "Bildungsansicht traditioneller Betawi-Textilien, Schnitte und festlicher Gestaltung."
      }
    },
    {
      id: "gal-05",
      category: "makanan",
      image: "assets/images/makanan/kue1.png",
      placeholderLabel: "BETAWI TRADITIONAL CAKES",
      en: {
        categoryLabel: "Cuisine",
        title: "Traditional Betawi Cakes & Sweets",
        caption: "Assortment of traditional Betawi pastries and snacks served during family and cultural gatherings."
      },
      de: {
        categoryLabel: "Kulinarik",
        title: "Traditionelles Betawi-Gebäck",
        caption: "Auswahl traditioneller Betawi-Süßspeisen und Gebäckstücke bei Familien- und Kulturfesten."
      }
    },
    {
      id: "gal-06",
      category: "museum",
      image: "assets/images/museum/Maps.png",
      placeholderLabel: "SETU BABAKAN MAP",
      en: {
        categoryLabel: "Museum",
        title: "Setu Babakan Area & Access Map",
        caption: "Site map and visitor orientation across the Setu Babakan cultural zone."
      },
      de: {
        categoryLabel: "Museum",
        title: "Übersichtsplan Setu Babakan",
        caption: "Lageplan und Besucherorientierung im Kulturgebiet Setu Babakan."
      }
    }
  ]
};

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

function getCurrentLang() {
  try {
    return localStorage.getItem("setuBabakanLanguage") || localStorage.getItem("museum_lang") || "en";
  } catch (e) {
    return "en";
  }
}

function getLocalizedItem(item, lang) {
  const localized = item[lang] || item.en;
  return {
    ...item,
    categoryLabel: localized.categoryLabel,
    title: localized.title,
    period: localized.period || "",
    description: localized.description || "",
    caption: localized.caption || localized.description || ""
  };
}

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
    const active = btn.dataset.lang === lang;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  try {
    localStorage.setItem("museum_lang", lang);
    localStorage.setItem("setuBabakanLanguage", lang);
  } catch (e) {}

  renderDynamicSections(lang);
}

let currentCollectionFilter = "all";
let currentGalleryFilter = "all";

function renderDynamicSections(lang = getCurrentLang()) {
  const isSubPage = window.location.pathname.includes("/pages/");
  const basePath = isSubPage ? "../" : "";

  const homeCollectionGrid = document.getElementById("home-collection-grid");
  if (homeCollectionGrid && typeof MUSEUM_DATA !== "undefined") {
    const featured = MUSEUM_DATA.collections.slice(0, 4).map(item => getLocalizedItem(item, lang));
    homeCollectionGrid.innerHTML = featured.map(item => createCollectionCard(item, basePath)).join("");
  }

  const fullCollectionGrid = document.getElementById("full-collection-grid");
  if (fullCollectionGrid && typeof MUSEUM_DATA !== "undefined") {
    const filtered = currentCollectionFilter === "all"
      ? MUSEUM_DATA.collections
      : MUSEUM_DATA.collections.filter(c => c.category === currentCollectionFilter);
    const items = filtered.map(item => getLocalizedItem(item, lang));
    fullCollectionGrid.innerHTML = items.map(item => createCollectionCard(item, basePath)).join("");
  }

  const homeGalleryGrid = document.getElementById("home-gallery-grid");
  if (homeGalleryGrid && typeof MUSEUM_DATA !== "undefined") {
    const preview = MUSEUM_DATA.gallery.slice(0, 3).map(item => getLocalizedItem(item, lang));
    homeGalleryGrid.innerHTML = preview.map((item, idx) => createGalleryCard(item, idx, basePath)).join("");
    bindLightboxEvents(preview, basePath);
  }

  const fullGalleryGrid = document.getElementById("full-gallery-grid");
  if (fullGalleryGrid && typeof MUSEUM_DATA !== "undefined") {
    const filteredGallery = currentGalleryFilter === "all"
      ? MUSEUM_DATA.gallery
      : MUSEUM_DATA.gallery.filter(g => g.category === currentGalleryFilter);
    const activeGalleryItems = filteredGallery.map(item => getLocalizedItem(item, lang));
    fullGalleryGrid.innerHTML = activeGalleryItems.map((item, idx) => createGalleryCard(item, idx, basePath)).join("");
    bindLightboxEvents(activeGalleryItems, basePath);
  }

  if (typeof attachPlaceholderFallbacks === "function") {
    attachPlaceholderFallbacks();
  }
}

function initCollectionsAndGallery() {
  document.querySelectorAll("[data-collection-filter]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-collection-filter]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentCollectionFilter = btn.dataset.collectionFilter;
      renderDynamicSections(getCurrentLang());
    });
  });

  document.querySelectorAll("[data-gallery-filter]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-gallery-filter]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentGalleryFilter = btn.dataset.galleryFilter;
      renderDynamicSections(getCurrentLang());
    });
  });

  renderDynamicSections(getCurrentLang());
}

function createCollectionCard(item, basePath) {
  return `
    <article class="collection-card">
      <div class="img-frame ratio-portrait" data-placeholder-label="${item.placeholderLabel}">
        <img src="${basePath}${item.image}" alt="${item.title}" loading="lazy">
      </div>
      <div class="collection-meta">
        <span>${item.categoryLabel} — ${item.period}</span>
        <h4>${item.title}</h4>
        <p>${item.description}</p>
      </div>
    </article>
  `;
}

function createGalleryCard(item, index, basePath) {
  return `
    <figure class="gallery-item" data-lightbox-index="${index}">
      <div class="img-frame ratio-landscape" data-placeholder-label="${item.placeholderLabel}">
        <img src="${basePath}${item.image}" alt="${item.title}" loading="lazy">
      </div>
      <figcaption class="gallery-caption">
        <h4>${item.title}</h4>
        <span>${item.categoryLabel}</span>
      </figcaption>
    </figure>
  `;
}

function bindLightboxEvents(items, basePath) {
  const lightbox = document.getElementById("gallery-lightbox");
  if (!lightbox) return;

  const lbImg = document.getElementById("lightbox-img");
  const lbTitle = document.getElementById("lightbox-title");
  const lbCaption = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");

  let currentIndex = 0;

  function openLightbox(index) {
    currentIndex = index;
    const item = items[currentIndex];
    if (!item) return;

    lbImg.src = `${basePath}${item.image}`;
    lbImg.alt = item.title;
    lbTitle.textContent = item.title;
    lbCaption.textContent = item.caption;
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-lightbox-index]").forEach(el => {
    el.addEventListener("click", () => {
      openLightbox(parseInt(el.dataset.lightboxIndex, 10));
    });
  });

  if (closeBtn) closeBtn.onclick = closeLightbox;
  if (prevBtn) {
    prevBtn.onclick = () => openLightbox((currentIndex - 1 + items.length) % items.length);
  }
  if (nextBtn) {
    nextBtn.onclick = () => openLightbox((currentIndex + 1) % items.length);
  }

  lightbox.onclick = (e) => {
    if (e.target === lightbox) closeLightbox();
  };

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") prevBtn?.click();
    if (e.key === "ArrowRight") nextBtn?.click();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  if (typeof initNavigation === "function") initNavigation();
  initCollectionsAndGallery();
  if (typeof initInteractions === "function") initInteractions();

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      setLanguage(btn.dataset.lang);
    });
  });

  window.addEventListener("setuBabakanLanguageChanged", (e) => {
    if (e.detail && e.detail.language) {
      renderDynamicSections(e.detail.language);
    }
  });

  setLanguage(getCurrentLang());
});