// EN | ES language switcher, on every page. Two forms:
//   - inline, inside every [data-lang-slot] (the mobile menu and the footer)
//   - floating bottom-left, desktop only, hidden while the footer is on screen
// Styles for both live in styles.css.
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
    return '<a href="' + href + '" lang="' + lang + '" hreflang="' + lang + '" title="' + title + '"' +
      (on ? ' aria-current="true"' : '') + '>' + label + "</a>";
  }

  function fill(el) {
    el.classList.add("lang-switch");
    el.setAttribute("role", "group");
    el.setAttribute("aria-label", "Language / Idioma");
    el.innerHTML = opt("EN", enHref, !isES, "en", "English") +
      '<span class="lang-sep" aria-hidden="true">/</span>' +
      opt("ES", esHref, isES, "es", "Español");
  }

  function inject() {
    if (document.getElementById("miLangSwitch")) return;
    Array.prototype.forEach.call(document.querySelectorAll("[data-lang-slot]"), fill);

    var box = document.createElement("div");
    box.id = "miLangSwitch";
    fill(box);
    document.body.appendChild(box);

    // The footer has its own switch, so the floating one steps aside for it.
    var foot = document.querySelector("#sitefooter, .p-foot");
    if (foot && "IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        box.classList.toggle("is-hidden", entries[entries.length - 1].isIntersecting);
      }).observe(foot);
    }
  }

  // Wait for the full document: the nav and footer slots are rendered by viz.js,
  // which loads after this file.
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", inject);
  else inject();
})();
