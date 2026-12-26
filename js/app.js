(function () {
  const STORAGE_KEY = "jnavarro-lang";
  const WA_NUMBER = "34609002200";
  const EMAIL = "jnavarroehijo@gmail.com";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const i18n = {
    es: {
      skip: "Saltar al contenido",
      brandSub: "Ebanistería · Barcelona",
      navServices: "Servicios",
      navStudio: "Acabados",
      navGallery: "Galería",
      navProcess: "Proceso",
      navCalc: "Calculadora",
      navContact: "Contacto",
      menuOpen: "Abrir menú",
      menuClose: "Cerrar menú",
      trustReviews: "113 reseñas en Google",
      heroKicker: "Taller de ebanistería en El Carmel",
      heroTitle: "La madera, medida para tu casa.",
      heroLead: "Armarios, cocinas, puertas, parquet y restauración. Oficio de carpintería a medida desde Carrer de Beatriu, 8, en Horta-Guinardó.",
      ctaWhatsapp: "Pedir presupuesto por WhatsApp",
      ctaCalc: "Calcular proyecto",
      scrollHint: "Descubrir",
      metricRating: "Valoración en Google",
      metricReviews: "Reseñas verificadas",
      metricServices: "Especialidades",
      metricArea: "Zona de servicio",
      servicesKicker: "Oficio",
      servicesTitle: "Trabajos de ebanistería y carpintería a medida",
      servicesLead: "Siete servicios del taller, pensados para casas de Barcelona: desde un armario hasta una reforma completa.",
      svc1Title: "Armarios a medida y vestidores",
      svc1Text: "Almacenaje hecho a la medida del hueco, con distribución pensada para el uso diario.",
      svc2Title: "Cocinas y baños a medida",
      svc2Text: "Mobiliario de cocina y baño ajustado al espacio, al uso y al acabado que elijas.",
      svc3Title: "Puertas de interior y parquet",
      svc3Text: "Puertas interiores y suelos de madera para renovar el paso y el ambiente de la casa.",
      svc4Title: "Reformas integrales",
      svc4Text: "Carpintería y madera integradas en una reforma completa de la vivienda.",
      svc5Title: "Dormitorios y comedores a medida",
      svc5Text: "Muebles de dormitorio y comedor diseñados para las medidas reales de cada estancia.",
      svc6Title: "Restauración de muebles y sillas",
      svc6Text: "Recuperación de piezas de madera: muebles, sillas y elementos que merecen seguir en casa.",
      svc7Title: "Reparaciones en general",
      svc7Text: "Ajustes, reparaciones y trabajos de carpintería para el día a día del hogar.",
      studioKicker: "Finish Studio",
      studioTitle: "Elige tu madera y acabado",
      studioLead: "Prueba cuatro acabados táctiles y llévalos al presupuesto. El material definitivo se confirma con el taller.",
      studioMood: "Ambiente",
      studioUse: "Usar este acabado en mi presupuesto",
      finishOak: "Roble Natural",
      finishWalnut: "Nogal Americano",
      finishLacquer: "Lacado Mate",
      finishAsh: "Fresno Humo",
      studioOakText: "Tono cálido y veta visible. Encaja en armarios, cocinas y piezas de uso diario.",
      studioWalnutText: "Más profundo y oscuro. Aporta presencia a dormitorios, comedores y piezas singulares.",
      studioLacquerText: "Superficie mate y uniforme. Útil cuando se busca un frente limpio y contemporáneo.",
      studioAshText: "Gris cálido con veta suave. Encaja en puertas, parquet y armarios de línea actual.",
      studioOakTag1: "Veta natural",
      studioOakTag2: "Uso diario",
      studioOakTag3: "Armarios y cocinas",
      studioWalnutTag1: "Tono profundo",
      studioWalnutTag2: "Presencia visual",
      studioWalnutTag3: "Dormitorio y comedor",
      studioLacquerTag1: "Mate uniforme",
      studioLacquerTag2: "Fácil de combinar",
      studioLacquerTag3: "Cocinas y baños",
      studioAshTag1: "Veta suave",
      studioAshTag2: "Tono ahumado",
      studioAshTag3: "Puertas y parquet",
      baKicker: "Comparador",
      baTitle: "De un espacio estándar a un ambiente de madera",
      baLead: "Arrastra el control para comparar. Son fotografías de archivo, no la misma obra.",
      baRange: "Comparar antes y después",
      baBefore: "Estándar",
      baAfter: "Madera a medida",
      galleryKicker: "Referencias visuales",
      galleryTitle: "Madera, interiores y oficio",
      galleryLead: "Fotografías de archivo para mostrar el tipo de trabajo: vestidores, cocinas, parquet, baños y taller. No corresponden a obras concretas del taller.",
      filterAll: "Todos",
      filterWardrobes: "Armarios",
      filterKitchens: "Cocinas",
      filterDoors: "Puertas y Parquet",
      filterBaths: "Baños",
      filterWorkshop: "Taller",
      gal1: "Armarios y vestidores a medida",
      gal2: "Cocinas a medida",
      gal3: "Puertas de interior y parquet",
      gal4: "Baños a medida",
      gal5: "Interiores de madera",
      gal6: "Oficio de taller",
      gal7: "Vestidor con almacenaje a medida",
      gal8: "Cocina y parquet",
      lightboxWa: "Pedir algo similar por WhatsApp",
      lightboxClose: "Cerrar",
      lightboxPrev: "Anterior",
      lightboxNext: "Siguiente",
      processKicker: "Cómo trabajamos",
      processTitle: "Tres pasos, de la visita a la instalación",
      step1Title: "Visita y medición en Barcelona",
      step1Text: "Concertamos la visita, tomamos medidas reales y vemos el espacio tal como es.",
      step2Title: "Diseño y presupuesto cerrado",
      step2Text: "Definimos el trabajo, el acabado y un presupuesto claro antes de fabricar.",
      step3Title: "Fabricación en taller e instalación limpia",
      step3Text: "Se fabrica en taller y se instala en casa con el cuidado que pide un trabajo a medida.",
      calcKicker: "Orientación",
      calcTitle: "Calcula tu proyecto",
      calcLead: "Elige tipo de trabajo, acabado, medidas aproximadas y barrio. El resumen se actualiza al momento. El presupuesto final lo confirma el taller tras la medición.",
      calcStep1: "1. Tipo de proyecto",
      calcStep2: "2. Acabado preferido",
      calcStep3: "3. Tamaño o alcance aproximado",
      calcStep4: "4. Barrio en Barcelona",
      optWardrobe: "Armario a medida",
      optKitchen: "Cocina o baño",
      optDoors: "Puertas y parquet",
      optBedroom: "Dormitorio o comedor",
      optReno: "Reforma integral",
      optRestore: "Restauración",
      optCompact: "Compacto",
      optMedium: "Estancia media",
      optLarge: "Proyecto amplio",
      calcRangeMin: "Compacto",
      calcRangeMax: "Proyecto amplio",
      calcScopeHint: "Una orientación de tamaño. Las medidas exactas se toman en la visita.",
      calcBarrioLabel: "Barrio (opcional)",
      calcBarrioPh: "Ej. El Carmel, Gràcia, Eixample",
      liveSummaryKicker: "Resumen de tu solicitud",
      calcNote: "Esto no es un precio ni un plazo cerrado. Sirve para pedir presupuesto con los datos ya ordenados.",
      calcError: "Elige una opción para continuar.",
      calcBack: "Atrás",
      calcNext: "Continuar",
      calcFinish: "Ver barrio",
      calcSendWa: "Enviar por WhatsApp",
      calcSendMail: "Enviar por Email",
      faqKicker: "Preguntas",
      faqTitle: "Antes de pedir visita",
      faq1q: "¿Hacéis visitas de medición en Barcelona?",
      faq1a: "Sí. El proceso empieza con visita y medición en Barcelona. Puedes pedirla por WhatsApp al 609 00 22 00 o por teléfono. El taller confirma disponibilidad y condiciones al contactar.",
      faq2q: "¿Cuánto tarda un trabajo a medida?",
      faq2a: "Depende del tipo de proyecto, el acabado y el alcance. El plazo se concreta en el presupuesto cerrado, después de la visita y la medición.",
      faq3q: "¿Qué materiales y acabados se pueden elegir?",
      faq3a: "Puedes indicar una preferencia: roble natural, nogal americano, lacado mate o fresno humo. El material y el acabado definitivos se acuerdan con el taller en el presupuesto.",
      faq4q: "¿Hacéis reformas integrales?",
      faq4a: "Sí. El taller trabaja reformas integrales, además de cocinas, baños, armarios, puertas, parquet, dormitorios y comedores a medida.",
      faq5q: "¿Restauráis muebles y sillas?",
      faq5a: "Sí. El taller ofrece restauración de muebles y sillas, y también reparaciones en general. Envía fotos por WhatsApp para una primera orientación.",
      contactKicker: "Taller",
      contactTitle: "Ven, llama o escribe",
      contactLead: "Ebanisteria J. Navarro e Hijo · El Carmel, Horta-Guinardó, Barcelona.",
      contactAddressLabel: "Dirección",
      contactMobileLabel: "Móvil / WhatsApp",
      contactLandLabel: "Fijo",
      contactMailLabel: "Email",
      contactHoursLabel: "Horario",
      contactHours: "Lunes a Viernes · 09:00–13:00 y 16:00–20:00\nSábado y Domingo cerrado",
      contactCall: "Llamar 609 00 22 00",
      mapOpen: "Abrir en Google Maps",
      footerLine: "Carpintería y ebanistería a medida · El Carmel, Barcelona",
      footerNote: "5,0 ★ · 113 reseñas en Google. Fotografías de archivo, usadas como referencia visual.",
      mobileCall: "Llamar 609 00 22 00",
      statusOpen: "Abierto ahora en El Carmel",
      statusClosed: "Taller cerrado ahora · Respondemos por WhatsApp",
      summaryProject: "Proyecto",
      summaryFinish: "Acabado",
      summaryScope: "Medidas",
      summaryBarrio: "Barrio",
      summaryTime: "Plazo",
      summaryBarrioEmpty: "Por indicar",
      summaryEmpty: "—",
      timePrefix: "Orientativo",
      waIntro: "Hola, quiero pedir presupuesto para un trabajo de ebanistería.",
      waProject: "Proyecto",
      waFinish: "Acabado",
      waScope: "Alcance",
      waBarrio: "Barrio",
      waTime: "Plazo orientativo",
      waSimilar: "Hola, quiero pedir algo similar a esta referencia",
      waCatWardrobe: "armarios o vestidores a medida",
      waCatKitchen: "cocinas a medida",
      waCatDoors: "puertas de interior o parquet",
      waCatBath: "baños a medida",
      waCatWorkshop: "un trabajo de taller o restauración",
      mailSubject: "Presupuesto · Ebanisteria J. Navarro e Hijo",
      pageTitle: "Ebanisteria J. Navarro e Hijo · Carpintería a medida en Barcelona",
      pageDesc: "Taller de ebanistería y carpintería a medida en El Carmel, Horta-Guinardó, Barcelona. Armarios, cocinas, puertas, parquet, reformas y restauración. 5,0 ★ · 113 reseñas en Google."
    },
    ca: {
      skip: "Saltar al contingut",
      brandSub: "Ebenisteria · Barcelona",
      navServices: "Serveis",
      navStudio: "Acabats",
      navGallery: "Galeria",
      navProcess: "Procés",
      navCalc: "Calculadora",
      navContact: "Contacte",
      menuOpen: "Obrir menú",
      menuClose: "Tancar menú",
      trustReviews: "113 ressenyes a Google",
      heroKicker: "Taller d'ebenisteria a El Carmel",
      heroTitle: "La fusta, a mida de casa teva.",
      heroLead: "Armaris, cuines, portes, parquet i restauració. Ofici de fusteria a mida des del Carrer de Beatriu, 8, a Horta-Guinardó.",
      ctaWhatsapp: "Demanar pressupost per WhatsApp",
      ctaCalc: "Calcular projecte",
      scrollHint: "Descobrir",
      metricRating: "Valoració a Google",
      metricReviews: "Ressenyes verificades",
      metricServices: "Especialitats",
      metricArea: "Zona de servei",
      servicesKicker: "Ofici",
      servicesTitle: "Treballs d'ebenisteria i fusteria a mida",
      servicesLead: "Set serveis del taller, pensats per a cases de Barcelona: des d'un armari fins a una reforma completa.",
      svc1Title: "Armaris a mida i vestidors",
      svc1Text: "Emmagatzematge fet a la mida del buit, amb una distribució pensada per a l'ús diari.",
      svc2Title: "Cuines i banys a mida",
      svc2Text: "Mobiliari de cuina i bany ajustat a l'espai, a l'ús i a l'acabat que triïs.",
      svc3Title: "Portes d'interior i parquet",
      svc3Text: "Portes interiors i terres de fusta per renovar el pas i l'ambient de casa.",
      svc4Title: "Reformes integrals",
      svc4Text: "Fusteria i fusta integrades en una reforma completa de l'habitatge.",
      svc5Title: "Dormitoris i menjadors a mida",
      svc5Text: "Mobles de dormitori i menjador dissenyats per a les mides reals de cada estança.",
      svc6Title: "Restauració de mobles i cadires",
      svc6Text: "Recuperació de peces de fusta: mobles, cadires i elements que mereixen continuar a casa.",
      svc7Title: "Reparacions en general",
      svc7Text: "Ajustos, reparacions i treballs de fusteria per al dia a dia de la llar.",
      studioKicker: "Finish Studio",
      studioTitle: "Tria la teva fusta i acabat",
      studioLead: "Prova quatre acabats tàctils i porta'ls al pressupost. El material definitiu es confirma amb el taller.",
      studioMood: "Ambient",
      studioUse: "Fer servir aquest acabat al meu pressupost",
      finishOak: "Roure Natural",
      finishWalnut: "Noguer Americà",
      finishLacquer: "Lacat Mat",
      finishAsh: "Freixe Fum",
      studioOakText: "To càlid i veta visible. Encaixa en armaris, cuines i peces d'ús diari.",
      studioWalnutText: "Més profund i fosc. Aporta presència a dormitoris, menjadors i peces singulars.",
      studioLacquerText: "Superfície mat i uniforme. Útil quan es busca un front net i contemporani.",
      studioAshText: "Gris càlid amb veta suau. Encaixa en portes, parquet i armaris de línia actual.",
      studioOakTag1: "Veta natural",
      studioOakTag2: "Ús diari",
      studioOakTag3: "Armaris i cuines",
      studioWalnutTag1: "To profund",
      studioWalnutTag2: "Presència visual",
      studioWalnutTag3: "Dormitori i menjador",
      studioLacquerTag1: "Mat uniforme",
      studioLacquerTag2: "Fàcil de combinar",
      studioLacquerTag3: "Cuines i banys",
      studioAshTag1: "Veta suau",
      studioAshTag2: "To fumat",
      studioAshTag3: "Portes i parquet",
      baKicker: "Comparador",
      baTitle: "D'un espai estàndard a un ambient de fusta",
      baLead: "Arrossega el control per comparar. Són fotografies d'arxiu, no la mateixa obra.",
      baRange: "Comparar abans i després",
      baBefore: "Estàndard",
      baAfter: "Fusta a mida",
      galleryKicker: "Referències visuals",
      galleryTitle: "Fusta, interiors i ofici",
      galleryLead: "Fotografies d'arxiu per mostrar el tipus de treball: vestidors, cuines, parquet, banys i taller. No corresponen a obres concretes del taller.",
      filterAll: "Tots",
      filterWardrobes: "Armaris",
      filterKitchens: "Cuines",
      filterDoors: "Portes i Parquet",
      filterBaths: "Banys",
      filterWorkshop: "Taller",
      gal1: "Armaris i vestidors a mida",
      gal2: "Cuines a mida",
      gal3: "Portes d'interior i parquet",
      gal4: "Banys a mida",
      gal5: "Interiors de fusta",
      gal6: "Ofici de taller",
      gal7: "Vestidor amb emmagatzematge a mida",
      gal8: "Cuina i parquet",
      lightboxWa: "Demanar una cosa similar per WhatsApp",
      lightboxClose: "Tancar",
      lightboxPrev: "Anterior",
      lightboxNext: "Següent",
      processKicker: "Com treballem",
      processTitle: "Tres passos, de la visita a la instal·lació",
      step1Title: "Visita i mesurament a Barcelona",
      step1Text: "Concertem la visita, prenem mides reals i veiem l'espai tal com és.",
      step2Title: "Disseny i pressupost tancat",
      step2Text: "Definim el treball, l'acabat i un pressupost clar abans de fabricar.",
      step3Title: "Fabricació al taller i instal·lació neta",
      step3Text: "Es fabrica al taller i s'instal·la a casa amb la cura que demana un treball a mida.",
      calcKicker: "Orientació",
      calcTitle: "Calcula el teu projecte",
      calcLead: "Tria el tipus de treball, l'acabat, les mides aproximades i el barri. El resum s'actualitza a l'instant. El pressupost final el confirma el taller després del mesurament.",
      calcStep1: "1. Tipus de projecte",
      calcStep2: "2. Acabat preferit",
      calcStep3: "3. Mida o abast aproximat",
      calcStep4: "4. Barri a Barcelona",
      optWardrobe: "Armari a mida",
      optKitchen: "Cuina o bany",
      optDoors: "Portes i parquet",
      optBedroom: "Dormitori o menjador",
      optReno: "Reforma integral",
      optRestore: "Restauració",
      optCompact: "Compacte",
      optMedium: "Estança mitjana",
      optLarge: "Projecte ampli",
      calcRangeMin: "Compacte",
      calcRangeMax: "Projecte ampli",
      calcScopeHint: "Una orientació de mida. Les mides exactes es prenen a la visita.",
      calcBarrioLabel: "Barri (opcional)",
      calcBarrioPh: "Ex. El Carmel, Gràcia, Eixample",
      liveSummaryKicker: "Resum de la teva sol·licitud",
      calcNote: "Això no és un preu ni un termini tancat. Serveix per demanar pressupost amb les dades ja ordenades.",
      calcError: "Tria una opció per continuar.",
      calcBack: "Enrere",
      calcNext: "Continuar",
      calcFinish: "Veure barri",
      calcSendWa: "Enviar per WhatsApp",
      calcSendMail: "Enviar per correu",
      faqKicker: "Preguntes",
      faqTitle: "Abans de demanar visita",
      faq1q: "Feu visites de mesurament a Barcelona?",
      faq1a: "Sí. El procés comença amb visita i mesurament a Barcelona. La pots demanar per WhatsApp al 609 00 22 00 o per telèfon. El taller confirma disponibilitat i condicions en contactar.",
      faq2q: "Quant triga un treball a mida?",
      faq2a: "Depèn del tipus de projecte, l'acabat i l'abast. El termini es concreta en el pressupost tancat, després de la visita i el mesurament.",
      faq3q: "Quins materials i acabats es poden triar?",
      faq3a: "Pots indicar una preferència: roure natural, noguer americà, lacat mat o freixe fum. El material i l'acabat definitius s'acorden amb el taller en el pressupost.",
      faq4q: "Feu reformes integrals?",
      faq4a: "Sí. El taller treballa reformes integrals, a més de cuines, banys, armaris, portes, parquet, dormitoris i menjadors a mida.",
      faq5q: "Restaureu mobles i cadires?",
      faq5a: "Sí. El taller ofereix restauració de mobles i cadires, i també reparacions en general. Envia fotos per WhatsApp per a una primera orientació.",
      contactKicker: "Taller",
      contactTitle: "Vine, truca o escriu",
      contactLead: "Ebanisteria J. Navarro e Hijo · El Carmel, Horta-Guinardó, Barcelona.",
      contactAddressLabel: "Adreça",
      contactMobileLabel: "Mòbil / WhatsApp",
      contactLandLabel: "Fix",
      contactMailLabel: "Correu",
      contactHoursLabel: "Horari",
      contactHours: "Dilluns a Divendres · 09:00–13:00 i 16:00–20:00\nDissabte i Diumenge tancat",
      contactCall: "Trucar 609 00 22 00",
      mapOpen: "Obrir a Google Maps",
      footerLine: "Fusteria i ebenisteria a mida · El Carmel, Barcelona",
      footerNote: "5,0 ★ · 113 ressenyes a Google. Fotografies d'arxiu, usades com a referència visual.",
      mobileCall: "Trucar 609 00 22 00",
      statusOpen: "Obert ara a El Carmel",
      statusClosed: "Taller tancat ara · Responem per WhatsApp",
      summaryProject: "Projecte",
      summaryFinish: "Acabat",
      summaryScope: "Mides",
      summaryBarrio: "Barri",
      summaryTime: "Termini",
      summaryBarrioEmpty: "Per indicar",
      summaryEmpty: "—",
      timePrefix: "Orientatiu",
      waIntro: "Hola, vull demanar pressupost per a un treball d'ebenisteria.",
      waProject: "Projecte",
      waFinish: "Acabat",
      waScope: "Abast",
      waBarrio: "Barri",
      waTime: "Termini orientatiu",
      waSimilar: "Hola, vull demanar una cosa similar a aquesta referència",
      waCatWardrobe: "armaris o vestidors a mida",
      waCatKitchen: "cuines a mida",
      waCatDoors: "portes d'interior o parquet",
      waCatBath: "banys a mida",
      waCatWorkshop: "un treball de taller o restauració",
      mailSubject: "Pressupost · Ebanisteria J. Navarro e Hijo",
      pageTitle: "Ebanisteria J. Navarro e Hijo · Fusteria a mida a Barcelona",
      pageDesc: "Taller d'ebenisteria i fusteria a mida a El Carmel, Horta-Guinardó, Barcelona. Armaris, cuines, portes, parquet, reformes i restauració. 5,0 ★ · 113 ressenyes a Google."
    }
  };

  const maps = {
    project: {
      wardrobe: { es: "Armario a medida", ca: "Armari a mida" },
      kitchen: { es: "Cocina o baño", ca: "Cuina o bany" },
      doors: { es: "Puertas y parquet", ca: "Portes i parquet" },
      bedroom: { es: "Dormitorio o comedor", ca: "Dormitori o menjador" },
      renovation: { es: "Reforma integral", ca: "Reforma integral" },
      restore: { es: "Restauración", ca: "Restauració" }
    },
    finish: {
      oak: { es: "Roble Natural", ca: "Roure Natural" },
      walnut: { es: "Nogal Americano", ca: "Noguer Americà" },
      lacquer: { es: "Lacado Mate", ca: "Lacat Mat" },
      ash: { es: "Fresno Humo", ca: "Freixe Fum" }
    }
  };

  const timeframes = {
    wardrobe: ["2–4", "3–5", "4–6"],
    kitchen: ["4–6", "5–8", "7–10"],
    doors: ["2–4", "3–5", "4–7"],
    bedroom: ["3–5", "4–6", "5–8"],
    renovation: ["6–8", "8–10", "10–14"],
    restore: ["1–2", "2–3", "3–4"]
  };

  const finishDots = {
    oak: "#c4965c",
    walnut: "#5a3424",
    lacquer: "#e6dfd6",
    ash: "#9a9186"
  };

  let lang = localStorage.getItem(STORAGE_KEY) === "ca" ? "ca" : "es";
  let step = 1;
  let studioFinish = "oak";
  let lightboxIndex = 0;
  let counted = false;

  const form = document.getElementById("calc-form");
  const nextBtn = document.getElementById("calc-next");
  const backBtn = document.getElementById("calc-back");
  const errorEl = document.getElementById("calc-error");
  const waLink = document.getElementById("calc-whatsapp");
  const mailLink = document.getElementById("calc-email");
  const nav = document.getElementById("nav");
  const menuToggle = document.querySelector(".menu-toggle");
  const header = document.getElementById("site-header");
  const progress = document.getElementById("scroll-progress");
  const statusBadge = document.getElementById("status-badge");
  const statusText = document.getElementById("status-text");
  const statusClones = Array.from(document.querySelectorAll(".status-text-clone"));
  const contactBadge = document.getElementById("status-badge-contact");
  const heroBadge = document.getElementById("status-badge-hero");
  const studioPreview = document.getElementById("studio-preview");
  const baRange = document.getElementById("ba-range");
  const baBefore = document.getElementById("ba-before");
  const baHandle = document.getElementById("ba-handle");
  const baSlider = document.getElementById("ba-slider");
  const lightbox = document.getElementById("lightbox");
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
  const scopeRange = document.getElementById("scope-range");

  function t(key) {
    return i18n[lang][key] || i18n.es[key] || key;
  }

  function selected(name) {
    const input = form.querySelector('input[name="' + name + '"]:checked');
    return input ? input.value : "";
  }

  function scopeBucket() {
    const value = Number(scopeRange.value);
    if (value <= 3) return "compact";
    if (value <= 7) return "medium";
    return "large";
  }

  function scopeLabel() {
    const bucket = scopeBucket();
    if (bucket === "compact") return t("optCompact");
    if (bucket === "large") return t("optLarge");
    return t("optMedium");
  }

  function timeframeLabel() {
    const project = selected("project");
    if (!project || !timeframes[project]) return t("summaryEmpty");
    const index = scopeBucket() === "compact" ? 0 : scopeBucket() === "large" ? 2 : 1;
    const unit = lang === "ca" ? "setmanes" : "semanas";
    return t("timePrefix") + ": " + timeframes[project][index] + " " + unit;
  }

  function setLanguage(nextLang) {
    lang = nextLang === "ca" ? "ca" : "es";
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
    document.title = t("pageTitle");
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t("pageDesc"));

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const value = t(key);
      if (key === "contactHours") el.innerHTML = value.replace(/\n/g, "<br>");
      else el.textContent = value;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    document.getElementById("lightbox-close").setAttribute("aria-label", t("lightboxClose"));
    document.getElementById("lightbox-prev").setAttribute("aria-label", t("lightboxPrev"));
    document.getElementById("lightbox-next").setAttribute("aria-label", t("lightboxNext"));

    updateMenuLabel();
    updateHours();
    updateHeroWhatsapp();
    renderStudio(studioFinish);
    updateRangeLabel();
    renderLiveSummary();
    updateCalcButtons();
    if (!lightbox.hidden) renderLightbox();
  }

  function updateHeroWhatsapp() {
    const heroWa = document.querySelector(".hero-ctas .btn-brass");
    if (heroWa) heroWa.href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(t("waIntro"));
  }

  function updateMenuLabel() {
    if (!menuToggle) return;
    const open = nav.classList.contains("is-open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? t("menuClose") : t("menuOpen"));
    header.classList.toggle("is-open", open);
  }

  function madridNow() {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Madrid",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).formatToParts(new Date());
    const get = (type) => parts.find((part) => part.type === type).value;
    return { weekday: get("weekday"), minutes: Number(get("hour")) * 60 + Number(get("minute")) };
  }

  function isOpenNow() {
    const now = madridNow();
    const weekdayOpen = ["Mon", "Tue", "Wed", "Thu", "Fri"].indexOf(now.weekday) !== -1;
    const morning = now.minutes >= 9 * 60 && now.minutes < 13 * 60;
    const afternoon = now.minutes >= 16 * 60 && now.minutes < 20 * 60;
    return weekdayOpen && (morning || afternoon);
  }

  function updateHours() {
    const open = isOpenNow();
    const label = open ? t("statusOpen") : t("statusClosed");
    statusText.textContent = label;
    statusClones.forEach((node) => { node.textContent = label; });
    statusBadge.classList.toggle("is-open", open);
    if (contactBadge) contactBadge.classList.toggle("is-open", open);
    if (heroBadge) heroBadge.classList.toggle("is-open", open);
  }

  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 24);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
  }

  function setupReveals() {
    const nodes = document.querySelectorAll(".reveal, .reveal-mask");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const delay = Array.from(entry.target.parentElement.children).indexOf(entry.target) * 70;
        entry.target.style.transitionDelay = Math.min(delay, 280) + "ms";
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.16, rootMargin: "0px 0px -8% 0px" });
    nodes.forEach((node) => observer.observe(node));
  }

  function animateCounts() {
    if (counted) return;
    counted = true;
    document.querySelectorAll("[data-count]").forEach((el) => {
      const target = Number(el.getAttribute("data-count"));
      const decimals = Number(el.getAttribute("data-decimals") || 0);
      if (reduceMotion) {
        el.textContent = decimals ? target.toFixed(decimals).replace(".", ",") : String(target);
        return;
      }
      const start = performance.now();
      const duration = 1100;
      function tick(now) {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        const value = target * eased;
        el.textContent = decimals ? value.toFixed(decimals).replace(".", ",") : String(Math.round(value));
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  function setupCountObserver() {
    const strip = document.getElementById("metricas");
    if (!("IntersectionObserver" in window)) {
      animateCounts();
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        animateCounts();
        observer.disconnect();
      }
    }, { threshold: 0.4 });
    observer.observe(strip);
  }

  function renderStudio(finish) {
    studioFinish = finish;
    studioPreview.setAttribute("data-finish", finish);
    document.querySelectorAll(".swatch").forEach((btn) => {
      const active = btn.getAttribute("data-finish") === finish;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    const nameKey = { oak: "finishOak", walnut: "finishWalnut", lacquer: "finishLacquer", ash: "finishAsh" }[finish];
    const textKey = { oak: "studioOakText", walnut: "studioWalnutText", lacquer: "studioLacquerText", ash: "studioAshText" }[finish];
    document.getElementById("studio-finish-name").textContent = t(nameKey);
    document.getElementById("studio-finish-text").textContent = t(textKey);
    document.getElementById("studio-tag-1").textContent = t(textKey.replace("Text", "Tag1"));
    document.getElementById("studio-tag-2").textContent = t(textKey.replace("Text", "Tag2"));
    document.getElementById("studio-tag-3").textContent = t(textKey.replace("Text", "Tag3"));
  }

  function setBeforeAfter(value) {
    const pct = Math.max(0, Math.min(100, Number(value)));
    baRange.value = String(pct);
    baBefore.style.width = pct + "%";
    baHandle.style.left = pct + "%";
    const img = baBefore.querySelector("img");
    img.style.width = baSlider.clientWidth + "px";
  }

  function setupBeforeAfter() {
    setBeforeAfter(baRange.value);
    baRange.addEventListener("input", () => setBeforeAfter(baRange.value));
    window.addEventListener("resize", () => setBeforeAfter(baRange.value));
    let dragging = false;
    function fromEvent(event) {
      const rect = baSlider.getBoundingClientRect();
      const point = event.touches ? event.touches[0].clientX : event.clientX;
      setBeforeAfter(((point - rect.left) / rect.width) * 100);
    }
    function startDrag(event) {
      dragging = true;
      if (event.pointerId != null && baSlider.setPointerCapture) {
        try { baSlider.setPointerCapture(event.pointerId); } catch (err) {}
      }
      fromEvent(event);
    }
    baSlider.addEventListener("pointerdown", startDrag);
    baRange.addEventListener("pointerdown", startDrag);
    baSlider.addEventListener("pointermove", (event) => {
      if (dragging) fromEvent(event);
    });
    baRange.addEventListener("pointermove", (event) => {
      if (dragging) fromEvent(event);
    });
    function endDrag() { dragging = false; }
    baSlider.addEventListener("pointerup", endDrag);
    baRange.addEventListener("pointerup", endDrag);
    baSlider.addEventListener("pointercancel", endDrag);
  }

  function visibleGalleryItems() {
    return galleryItems.filter((item) => !item.classList.contains("is-hidden"));
  }

  function applyFilter(filter) {
    document.querySelectorAll(".filter-tab").forEach((tab) => {
      const active = tab.getAttribute("data-filter") === filter;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    galleryItems.forEach((item) => {
      const show = filter === "all" || item.getAttribute("data-category") === filter;
      if (reduceMotion) {
        item.classList.toggle("is-hidden", !show);
        item.classList.remove("is-filtering");
        return;
      }
      if (!show) {
        item.classList.add("is-filtering");
        window.setTimeout(() => {
          if (!item.classList.contains("is-filtering")) return;
          item.classList.add("is-hidden");
          item.classList.remove("is-filtering");
        }, 220);
        return;
      }
      item.classList.remove("is-hidden");
      item.classList.add("is-filtering");
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => item.classList.remove("is-filtering"));
      });
    });
  }

  function renderLightbox() {
    const items = visibleGalleryItems();
    if (!items.length) return;
    lightboxIndex = (lightboxIndex + items.length) % items.length;
    const item = items[lightboxIndex];
    const img = item.querySelector("img");
    const lightboxImage = document.getElementById("lightbox-image");
    lightboxImage.src = img.getAttribute("src");
    lightboxImage.alt = img.getAttribute("alt") || "";
    document.getElementById("lightbox-caption").textContent = t(item.getAttribute("data-caption-key"));
    const message = t("waSimilar") + ": " + t(item.getAttribute("data-wa-key")) + ".";
    document.getElementById("lightbox-wa").href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(message);
  }

  function openLightbox(item) {
    const items = visibleGalleryItems();
    lightboxIndex = Math.max(0, items.indexOf(item));
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    renderLightbox();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  function setupGallery() {
    document.querySelectorAll(".filter-tab").forEach((tab) => {
      tab.addEventListener("click", () => applyFilter(tab.getAttribute("data-filter")));
    });
    galleryItems.forEach((item) => item.addEventListener("click", () => openLightbox(item)));
    document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
    document.getElementById("lightbox-prev").addEventListener("click", () => { lightboxIndex -= 1; renderLightbox(); });
    document.getElementById("lightbox-next").addEventListener("click", () => { lightboxIndex += 1; renderLightbox(); });
    lightbox.addEventListener("click", (event) => { if (event.target === lightbox) closeLightbox(); });
    document.addEventListener("keydown", (event) => {
      if (lightbox.hidden) return;
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") { lightboxIndex -= 1; renderLightbox(); }
      if (event.key === "ArrowRight") { lightboxIndex += 1; renderLightbox(); }
    });
    let startX = 0;
    lightbox.addEventListener("touchstart", (event) => { startX = event.changedTouches[0].clientX; }, { passive: true });
    lightbox.addEventListener("touchend", (event) => {
      const dx = event.changedTouches[0].clientX - startX;
      if (Math.abs(dx) < 40) return;
      lightboxIndex += dx < 0 ? 1 : -1;
      renderLightbox();
    }, { passive: true });
  }

  function stepIsValid(current) {
    if (current === 1) return Boolean(selected("project"));
    if (current === 2) return Boolean(selected("finish"));
    return true;
  }

  function showStep(nextStep) {
    step = nextStep;
    form.querySelectorAll(".calc-step").forEach((fieldset) => {
      const active = Number(fieldset.getAttribute("data-step")) === step;
      fieldset.hidden = !active;
      fieldset.classList.toggle("is-active", active);
    });
    form.querySelectorAll("[data-step-dot]").forEach((dot) => {
      dot.classList.toggle("is-active", Number(dot.getAttribute("data-step-dot")) <= step);
    });
    document.getElementById("calc-step-label").textContent = step + " / 4";
    backBtn.hidden = step === 1;
    errorEl.hidden = true;
    updateCalcButtons();
    renderLiveSummary();
  }

  function updateCalcButtons() {
    nextBtn.textContent = step === 3 ? t("calcFinish") : t("calcNext");
    backBtn.textContent = t("calcBack");
    nextBtn.hidden = step === 4;
  }

  function updateRangeLabel() {
    document.getElementById("range-label").textContent = scopeLabel();
  }

  function renderLiveSummary() {
    const project = selected("project");
    const finish = selected("finish");
    const barrio = (form.barrio.value || "").trim();
    document.getElementById("sum-project").textContent = project ? maps.project[project][lang] : t("summaryEmpty");
    document.getElementById("sum-finish").querySelector("span").textContent = finish ? maps.finish[finish][lang] : t("summaryEmpty");
    document.getElementById("sum-dot").style.background = finish ? finishDots[finish] : "transparent";
    document.getElementById("sum-scope").textContent = scopeLabel() + " · " + scopeRange.value + "/10";
    document.getElementById("sum-barrio").textContent = barrio || t("summaryBarrioEmpty");
    document.getElementById("sum-time").textContent = timeframeLabel();

    const message = [
      t("waIntro"),
      t("waProject") + ": " + (project ? maps.project[project][lang] : t("summaryEmpty")),
      t("waFinish") + ": " + (finish ? maps.finish[finish][lang] : t("summaryEmpty")),
      t("waScope") + ": " + scopeLabel(),
      t("waBarrio") + ": " + (barrio || t("summaryBarrioEmpty")),
      t("waTime") + ": " + timeframeLabel().replace(t("timePrefix") + ": ", "")
    ].join("\n");
    waLink.href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(message);
    mailLink.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(t("mailSubject")) + "&body=" + encodeURIComponent(message);
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.getAttribute("data-lang")));
  });

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      nav.classList.toggle("is-open");
      updateMenuLabel();
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        updateMenuLabel();
      });
    });
  }

  document.querySelectorAll(".swatch").forEach((btn) => {
    btn.addEventListener("click", () => renderStudio(btn.getAttribute("data-finish")));
  });

  document.getElementById("use-finish").addEventListener("click", () => {
    const input = form.querySelector('input[name="finish"][value="' + studioFinish + '"]');
    if (input) input.checked = true;
    renderStudio(studioFinish);
    renderLiveSummary();
    document.getElementById("calculadora").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    if (selected("project")) showStep(2);
  });

  nextBtn.addEventListener("click", () => {
    if (!stepIsValid(step)) {
      errorEl.hidden = false;
      return;
    }
    showStep(Math.min(4, step + 1));
  });
  backBtn.addEventListener("click", () => showStep(Math.max(1, step - 1)));
  form.addEventListener("change", () => {
    errorEl.hidden = true;
    renderLiveSummary();
  });
  form.barrio.addEventListener("input", renderLiveSummary);
  scopeRange.addEventListener("input", () => {
    updateRangeLabel();
    renderLiveSummary();
  });

  window.addEventListener("scroll", onScroll, { passive: true });
  setupReveals();
  setupCountObserver();
  setupBeforeAfter();
  setupGallery();
  applyFilter("all");
  setLanguage(lang);
  showStep(1);
  onScroll();
  updateHours();
  setInterval(updateHours, 60000);
})();
