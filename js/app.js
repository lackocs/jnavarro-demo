(function () {
  const STORAGE_KEY = "jnavarro-lang";
  const WA_NUMBER = "34609002200";
  const EMAIL = "jnavarroehijo@gmail.com";

  const i18n = {
    es: {
      skip: "Saltar al contenido",
      brandSub: "Ebanistería · Barcelona",
      navServices: "Servicios",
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
      proofRating: "113 reseñas en Google",
      proofAddressLabel: "Taller",
      proofHoursLabel: "Horario",
      proofHours: "L–V · 09:00–13:00 y 16:00–20:00",
      proofPhoneLabel: "WhatsApp",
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
      galleryKicker: "Referencias visuales",
      galleryTitle: "Madera, interiores y oficio",
      galleryLead: "Fotografías de archivo para mostrar el tipo de trabajo: vestidores, cocinas, parquet, baños y taller. No corresponden a obras concretas del taller.",
      gal1: "Armarios y vestidores a medida",
      gal2: "Cocinas a medida",
      gal3: "Puertas de interior y parquet",
      gal4: "Baños a medida",
      gal5: "Interiores de madera",
      gal6: "Oficio de taller",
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
      calcLead: "Elige tipo de trabajo, acabado, alcance y barrio. Te preparamos un resumen para enviarlo por WhatsApp o correo. El presupuesto final lo confirma el taller tras la medición.",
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
      optOak: "Roble natural",
      optWalnut: "Nogal",
      optLacquer: "Lacado mate",
      optMelamine: "Melamina premium",
      optCompact: "Compacto",
      optMedium: "Estancia media",
      optLarge: "Proyecto amplio",
      calcScopeHint: "Una orientación de tamaño. Las medidas exactas se toman en la visita.",
      calcBarrioLabel: "Barrio (opcional)",
      calcBarrioPh: "Ej. El Carmel, Gràcia, Eixample",
      calcSummaryKicker: "Resumen de orientación",
      calcNote: "Esto no es un precio. Sirve para pedir presupuesto con los datos ya ordenados.",
      calcError: "Elige una opción para continuar.",
      calcBack: "Atrás",
      calcNext: "Continuar",
      calcFinish: "Ver resumen",
      calcSendWa: "Enviar por WhatsApp",
      calcSendMail: "Enviar por correo",
      faqKicker: "Preguntas",
      faqTitle: "Antes de pedir visita",
      faq1q: "¿Hacéis visitas de medición en Barcelona?",
      faq1a: "Sí. El proceso empieza con visita y medición en Barcelona. Puedes pedirla por WhatsApp al 609 00 22 00 o por teléfono. El taller confirma disponibilidad y condiciones al contactar.",
      faq2q: "¿Cuánto tarda un trabajo a medida?",
      faq2a: "Depende del tipo de proyecto, el acabado y el alcance. El plazo se concreta en el presupuesto cerrado, después de la visita y la medición.",
      faq3q: "¿Qué materiales y acabados se pueden elegir?",
      faq3a: "En la calculadora puedes indicar una preferencia: roble natural, nogal, lacado mate o melamina premium. El material y el acabado definitivos se acuerdan con el taller en el presupuesto.",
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
      hoursOpen: "Abierto ahora",
      hoursClosed: "Cerrado ahora",
      summaryProject: "Proyecto",
      summaryFinish: "Acabado",
      summaryScope: "Alcance",
      summaryBarrio: "Barrio",
      summaryBarrioEmpty: "Por indicar",
      waIntro: "Hola, quiero pedir presupuesto para un trabajo de ebanistería.",
      waProject: "Proyecto",
      waFinish: "Acabado",
      waScope: "Alcance",
      waBarrio: "Barrio",
      mailSubject: "Presupuesto · Ebanisteria J. Navarro e Hijo",
      pageTitle: "Ebanisteria J. Navarro e Hijo · Carpintería a medida en Barcelona",
      pageDesc: "Taller de ebanistería y carpintería a medida en El Carmel, Horta-Guinardó, Barcelona. Armarios, cocinas, puertas, parquet, reformas y restauración. 5,0 ★ · 113 reseñas en Google."
    },
    ca: {
      skip: "Saltar al contingut",
      brandSub: "Ebenisteria · Barcelona",
      navServices: "Serveis",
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
      proofRating: "113 ressenyes a Google",
      proofAddressLabel: "Taller",
      proofHoursLabel: "Horari",
      proofHours: "Dl–Dv · 09:00–13:00 i 16:00–20:00",
      proofPhoneLabel: "WhatsApp",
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
      galleryKicker: "Referències visuals",
      galleryTitle: "Fusta, interiors i ofici",
      galleryLead: "Fotografies d'arxiu per mostrar el tipus de treball: vestidors, cuines, parquet, banys i taller. No corresponen a obres concretes del taller.",
      gal1: "Armaris i vestidors a mida",
      gal2: "Cuines a mida",
      gal3: "Portes d'interior i parquet",
      gal4: "Banys a mida",
      gal5: "Interiors de fusta",
      gal6: "Ofici de taller",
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
      calcLead: "Tria el tipus de treball, l'acabat, l'abast i el barri. Et preparem un resum per enviar-lo per WhatsApp o correu. El pressupost final el confirma el taller després del mesurament.",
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
      optOak: "Roure natural",
      optWalnut: "Noguer",
      optLacquer: "Lacat mat",
      optMelamine: "Melamina premium",
      optCompact: "Compacte",
      optMedium: "Estança mitjana",
      optLarge: "Projecte ampli",
      calcScopeHint: "Una orientació de mida. Les mides exactes es prenen a la visita.",
      calcBarrioLabel: "Barri (opcional)",
      calcBarrioPh: "Ex. El Carmel, Gràcia, Eixample",
      calcSummaryKicker: "Resum d'orientació",
      calcNote: "Això no és un preu. Serveix per demanar pressupost amb les dades ja ordenades.",
      calcError: "Tria una opció per continuar.",
      calcBack: "Enrere",
      calcNext: "Continuar",
      calcFinish: "Veure resum",
      calcSendWa: "Enviar per WhatsApp",
      calcSendMail: "Enviar per correu",
      faqKicker: "Preguntes",
      faqTitle: "Abans de demanar visita",
      faq1q: "Feu visites de mesurament a Barcelona?",
      faq1a: "Sí. El procés comença amb visita i mesurament a Barcelona. La pots demanar per WhatsApp al 609 00 22 00 o per telèfon. El taller confirma disponibilitat i condicions en contactar.",
      faq2q: "Quant triga un treball a mida?",
      faq2a: "Depèn del tipus de projecte, l'acabat i l'abast. El termini es concreta en el pressupost tancat, després de la visita i el mesurament.",
      faq3q: "Quins materials i acabats es poden triar?",
      faq3a: "A la calculadora pots indicar una preferència: roure natural, noguer, lacat mat o melamina premium. El material i l'acabat definitius s'acorden amb el taller en el pressupost.",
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
      hoursOpen: "Obert ara",
      hoursClosed: "Tancat ara",
      summaryProject: "Projecte",
      summaryFinish: "Acabat",
      summaryScope: "Abast",
      summaryBarrio: "Barri",
      summaryBarrioEmpty: "Per indicar",
      waIntro: "Hola, vull demanar pressupost per a un treball d'ebenisteria.",
      waProject: "Projecte",
      waFinish: "Acabat",
      waScope: "Abast",
      waBarrio: "Barri",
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
      oak: { es: "Roble natural", ca: "Roure natural" },
      walnut: { es: "Nogal", ca: "Noguer" },
      lacquer: { es: "Lacado mate", ca: "Lacat mat" },
      melamine: { es: "Melamina premium", ca: "Melamina premium" }
    },
    scope: {
      compact: { es: "Compacto", ca: "Compacte" },
      medium: { es: "Estancia media", ca: "Estança mitjana" },
      large: { es: "Proyecto amplio", ca: "Projecte ampli" }
    }
  };

  let lang = localStorage.getItem(STORAGE_KEY) === "ca" ? "ca" : "es";
  let step = 1;
  const form = document.getElementById("calc-form");
  const nextBtn = document.getElementById("calc-next");
  const backBtn = document.getElementById("calc-back");
  const errorEl = document.getElementById("calc-error");
  const summaryEl = document.getElementById("calc-summary");
  const summaryList = document.getElementById("calc-summary-list");
  const sendEl = document.getElementById("calc-send");
  const waLink = document.getElementById("calc-whatsapp");
  const mailLink = document.getElementById("calc-email");
  const nav = document.getElementById("nav");
  const menuToggle = document.querySelector(".menu-toggle");
  const hoursStatus = document.getElementById("hours-status");

  function t(key) {
    return i18n[lang][key] || i18n.es[key] || key;
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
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
      if (key === "contactHours") {
        el.innerHTML = value.replace(/\n/g, "<br>");
      } else {
        el.textContent = value;
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    updateMenuLabel();
    updateHours();
    updateHeroWhatsapp();
    if (step === 4) renderSummary();
    updateCalcButtons();
  }

  function updateHeroWhatsapp() {
    const heroWa = document.querySelector(".hero-ctas .btn-brass");
    if (!heroWa) return;
    heroWa.href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(t("waIntro"));
  }

  function updateMenuLabel() {
    if (!menuToggle) return;
    const open = nav.classList.contains("is-open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? t("menuClose") : t("menuOpen"));
  }

  function selected(name) {
    const input = form.querySelector('input[name="' + name + '"]:checked');
    return input ? input.value : "";
  }

  function currentValues() {
    return {
      project: selected("project"),
      finish: selected("finish"),
      scope: selected("scope"),
      barrio: (form.barrio.value || "").trim()
    };
  }

  function stepIsValid(current) {
    if (current === 1) return Boolean(selected("project"));
    if (current === 2) return Boolean(selected("finish"));
    if (current === 3) return Boolean(selected("scope"));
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
    backBtn.hidden = step === 1;
    errorEl.hidden = true;
    if (step === 4) {
      renderSummary();
      summaryEl.hidden = false;
      sendEl.hidden = false;
      nextBtn.hidden = true;
    } else {
      summaryEl.hidden = true;
      sendEl.hidden = true;
      nextBtn.hidden = false;
    }
    updateCalcButtons();
  }

  function updateCalcButtons() {
    nextBtn.textContent = step === 3 ? t("calcFinish") : t("calcNext");
    backBtn.textContent = t("calcBack");
  }

  function labelFor(group, value) {
    return maps[group][value] ? maps[group][value][lang] : value;
  }

  function renderSummary() {
    const values = currentValues();
    const barrio = values.barrio || t("summaryBarrioEmpty");
    const rows = [
      [t("summaryProject"), labelFor("project", values.project)],
      [t("summaryFinish"), labelFor("finish", values.finish)],
      [t("summaryScope"), labelFor("scope", values.scope)],
      [t("summaryBarrio"), barrio]
    ];
    summaryList.innerHTML = rows
      .map(function (row) {
        return "<div><dt>" + escapeHtml(row[0]) + "</dt><dd>" + escapeHtml(row[1]) + "</dd></div>";
      })
      .join("");

    const message = [
      t("waIntro"),
      t("waProject") + ": " + labelFor("project", values.project),
      t("waFinish") + ": " + labelFor("finish", values.finish),
      t("waScope") + ": " + labelFor("scope", values.scope),
      t("waBarrio") + ": " + barrio
    ].join("\n");

    waLink.href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(message);
    mailLink.href =
      "mailto:" +
      EMAIL +
      "?subject=" +
      encodeURIComponent(t("mailSubject")) +
      "&body=" +
      encodeURIComponent(message);
  }

  function madridNow() {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Madrid",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).formatToParts(new Date());
    const get = function (type) {
      return parts.find(function (part) {
        return part.type === type;
      }).value;
    };
    return {
      weekday: get("weekday"),
      minutes: Number(get("hour")) * 60 + Number(get("minute"))
    };
  }

  function updateHours() {
    if (!hoursStatus) return;
    const now = madridNow();
    const weekdayOpen = ["Mon", "Tue", "Wed", "Thu", "Fri"].indexOf(now.weekday) !== -1;
    const morning = now.minutes >= 9 * 60 && now.minutes < 13 * 60;
    const afternoon = now.minutes >= 16 * 60 && now.minutes < 20 * 60;
    hoursStatus.textContent = weekdayOpen && (morning || afternoon) ? t("hoursOpen") : t("hoursClosed");
  }

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLanguage(btn.getAttribute("data-lang"));
    });
  });

  if (menuToggle) {
    menuToggle.addEventListener("click", function () {
      nav.classList.toggle("is-open");
      updateMenuLabel();
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        updateMenuLabel();
      });
    });
  }

  nextBtn.addEventListener("click", function () {
    if (!stepIsValid(step)) {
      errorEl.hidden = false;
      return;
    }
    showStep(Math.min(4, step + 1));
  });

  backBtn.addEventListener("click", function () {
    showStep(Math.max(1, step - 1));
  });

  form.addEventListener("change", function () {
    errorEl.hidden = true;
    if (step === 4) renderSummary();
  });

  form.barrio.addEventListener("input", function () {
    if (step === 4) renderSummary();
  });

  setLanguage(lang);
  showStep(1);
})();
