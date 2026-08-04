// Persistent bottom-left EN | ES language switcher, injected on every page
// (including the custom home page, which doesn't load viz.js).
// Also the single source of truth for MI_ES_PAGES — the English paths that
// have a built /es/ translation. viz.js reads window.MI_ES_PAGES from here.
// Add each new /es/ slug to this list.
window.MI_ES_PAGES = [
  "/methodology/",
  "/data/","/", "/about/", "/death-vs-country/", "/leading-causes/", "/death-vs-funding/", "/death-vs-news/", "/anomalies/", "/death-vs-county/", "/funding-deaths-news/", "/causes-by-country/", "/dangerous-countries/", "/atlas/", "/stroke/", "/diabetes/", "/copd/", "/alzheimers/", "/drug-overdose/", "/suicide/", "/motor-vehicle/", "/firearm-deaths/", "/homicide/", "/robbery/", "/burglary/", "/rape/", "/drug-offenses/", "/motor-vehicle-theft/", "/aggravated-assault/", "/incarceration/", "/heart-disease/", "/cancer/", "/death-vs-tobacco/", "/death-vs-obesity/", "/death-vs-air-pollution/", "/death-vs-loneliness/", "/death-vs-alcohol/", "/death-vs-sleep/", "/death-vs-education/", "/death-vs-medical-spend/", "/death-vs-medical-error/", "/death-vs-income/", "/death-vs-treatment/", "/death-vs-flu/", "/death-vs-vaccination/", "/death-vs-gender/", "/death-vs-rural/", "/death-vs-children/", "/death-vs-maternal/", "/death-vs-state/", "/death-vs-season/", "/death-vs-time-of-day/", "/death-vs-day-of-week/", "/death-vs-infant/", "/death-vs-holidays/", "/death-vs-wildfire-smoke/", "/death-vs-heat/", "/death-vs-end-of-life/", "/death-vs-federal-spending/", "/death-vs-earnings/", "/death-vs-pharma/", "/death-vs-taxes/", "/death-vs-insurance/", "/death-vs-value-of-life/", "/death-vs-mode/", "/death-vs-insurance-status/", "/death-vs-pedestrian/", "/death-vs-workplace/", "/death-vs-population-growth/", "/death-vs-money-vs-media/", "/death-vs-1900/", "/death-vs-births/", "/death-vs-decade/", "/death-vs-excess/", "/death-vs-dalys/", "/death-vs-abortion/", "/death-vs-zip/", "/cancer-subtypes/", "/overdose-subtypes/", "/firearm-dissected/", "/heart-disease-subtypes/", "/policy-reversibility/", "/twenty-year-obituary/", "/replacement/", "/diseases/", "/crime/", "/cite/", "/coverage/", "/all/", "/death-vs/", "/press/"];

(function () {
  var loc = (document.documentElement.getAttribute("lang") || "en").slice(0, 2);
  var isES = loc === "es";
  var path = location.pathname;
  var has = function (p) { return window.MI_ES_PAGES.indexOf(p) !== -1; };
  // other-language destination: the twin if it exists, else that language's home
  var enHref = isES ? (path.replace(/^\/es/, "") || "/") : path;
  var esHref = isES ? path : (has(path) ? "/es" + path : "/es/");

  function opt(label, href, on, lang, title) {
    return '<a href="' + href + '" lang="' + lang + '" title="' + title + '"' +
      (on ? ' aria-current="true"' : '') +
      ' style="display:inline-flex;align-items:center;font-family:var(--grotesque,sans-serif);' +
      'font-size:12px;letter-spacing:0.05em;text-decoration:none;padding:5px 10px;border-radius:999px;' +
      'font-weight:' + (on ? "700" : "600") + ';' +
      'color:' + (on ? "var(--accent,#B83530)" : "var(--ink-medium,#5a544c)") + ';' +
      (on ? "background:rgba(195,58,52,0.10);" : "") + '">' + label + "</a>";
  }

  function inject() {
    if (document.getElementById("miLangSwitch")) return;
    var box = document.createElement("div");
    box.id = "miLangSwitch";
    box.setAttribute("role", "group");
    box.setAttribute("aria-label", "Language / Idioma");
    box.style.cssText =
      "position:fixed;left:16px;bottom:16px;z-index:60;display:inline-flex;align-items:center;gap:2px;" +
      "background:var(--paper-warm,#F4EFE6);border:1px solid var(--line,#C6BEAF);border-radius:999px;" +
      "padding:4px 5px;box-shadow:0 6px 18px rgba(30,27,24,0.12);";
    box.innerHTML =
      opt("EN", enHref, !isES, "en", "English") +
      '<span aria-hidden="true" style="color:var(--line,#C6BEAF);font-size:11px;">/</span>' +
      opt("ES", esHref, isES, "es", "Español");
    document.body.appendChild(box);
  }

  if (document.body) inject();
  else document.addEventListener("DOMContentLoaded", inject);
})();
