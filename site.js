/* ARBEXEC public site — EN/ES language switch (same pattern as IEC's other
   public sites). English is the text in the HTML; Spanish lives in the
   dictionaries below (shared) and in each page's PAGE_I18N. A missing
   Spanish key falls back to the English in the page — never blank. */
(function () {
  var SHARED = {
    es: {
      "skip": "Saltar al contenido",
      "nav.home": "Inicio",
      "nav.workflow": "Flujo de trabajo",
      "nav.capture": "Captura",
      "nav.engines": "Motores",
      "nav.signin": "Iniciar sesión",
      "nav.why": "Por qué ARBEXEC",
      "nav.pilot": "Piloto",
      "nav.rules": "El reglamento",
      "nav.providers": "Para proveedores",
      "nav.demo": "Demostración",
      "nav.contact": "Contacto",
      "footer.rights": "© 2026 International Empire Consultants, Inc. ARBEXEC es un producto de IEC, Inc.",
      "cta.demo": "Solicitar una demostración",
      "cta.workflow": "Ver el flujo de trabajo"
    }
  };

  function dict(lang) {
    var d = {};
    var shared = SHARED[lang] || {};
    var page = (window.PAGE_I18N && window.PAGE_I18N[lang]) || {};
    for (var k in shared) d[k] = shared[k];
    for (var k2 in page) d[k2] = page[k2];
    return d;
  }

  function setLang(lang) {
    var d = dict(lang);
    document.documentElement.lang = lang === "es" ? "es" : "en";
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (lang === "en") {
        if (el.dataset.enHtml !== undefined) el.innerHTML = el.dataset.enHtml;
      } else if (d[key] !== undefined) {
        if (el.dataset.enHtml === undefined) el.dataset.enHtml = el.innerHTML;
        el.innerHTML = d[key];
      }
    });
    if (d["title"]) document.title = d["title"];
    var meta = document.querySelector('meta[name="description"]');
    if (meta) {
      if (meta.dataset.enContent === undefined) meta.dataset.enContent = meta.getAttribute("content");
      var page = location.pathname.split("/").pop() || "index.html";
      var metaEs = {
      "capture.html": "La capa de captura de ARBEXEC: revisión por lotes de la cohorte, detección de pago insuficiente y recodificación, clasificación de códigos de denegación y radar de plazos.",
      "contact.html": "Hable con IEC sobre ARBEXEC para su hospital o práctica.",
      "demo.html": "Vea ARBEXEC: un solo CNDA de IEC cubre todos los productos de IEC y abre una visita guiada. Sin demostración pública ni acceso de demostración.",
      "engines.html": "Los 29 motores con nombre de ARBEXEC, incluidos los cinco algoritmos añadidos el 12 de diciembre de 2026: verificación del QPA, optimización de ofertas, puntuación del comportamiento del pagador, detección de duplicados y minería de patrones de denegación.",
      "for-providers.html": "ARBEXEC para hospitales, sistemas de salud y prácticas médicas con disputas de pago fuera de la red.",
      "index.html": "ARBEXEC prepara casos federales de Resolución Independiente de Disputas (IDR) bajo la Ley Sin Sorpresas para hospitales y prácticas. IEC prepara y califica. IEC no presenta.",
      "pilot.html": "Estado del piloto de ARBEXEC: en piloto con organizaciones proveedoras, cero casos presentados hasta la fecha, solo datos sintéticos, preparación para el Gateway IDR del 15 de enero de 2027 con seguimiento.",
      "rules.html": "Las reglas federales de IDR que ARBEXEC aplica a cada reclamación, en lenguaje claro, cada una con su cita en 45 CFR 149.510.",
      "why.html": "Por qué funciona ARBEXEC: sin selección de favoritos, veredictos citados, plazos que controlan cada ventana, datos tras la puerta de acceso y cifras verificadas por personas.",
      "workflow.html": "El flujo de trabajo de ARBEXEC: admisión, elegibilidad citada, negociación abierta, armado del paquete, entrega a la entidad IDR certificada y seguimiento del resultado."
      };
      meta.setAttribute("content", lang === "es" && metaEs[page] ? metaEs[page] : meta.dataset.enContent);
    }
    document.querySelectorAll(".lang-toggle button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.lang === lang ? "true" : "false");
    });
    try { localStorage.setItem("arbexec-lang", lang); } catch (e) {}
  }

  document.querySelectorAll(".lang-toggle button").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.dataset.lang); });
  });

  var saved = "en";
  try { saved = localStorage.getItem("arbexec-lang") || "en"; } catch (e) {}
  if (saved === "es") setLang("es");
})();
