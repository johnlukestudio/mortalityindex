// ------------------------------------------------------------------
// MortalityIndex, shared rendering primitives
// ------------------------------------------------------------------
const tooltip = document.getElementById("tooltip");

// ---------- i18n ----------
const MI_LOCALE = (typeof document !== "undefined"
  ? (document.documentElement.getAttribute("lang") || "en").slice(0, 2) : "en");
// English paths that have a built /es/ translation. Single source lives in
// lang-switch.js (window.MI_ES_PAGES); fall back to a minimal set if absent.
const MI_ES_PAGES = new Set((typeof window !== "undefined" && window.MI_ES_PAGES) || ["/", "/about/", "/death-vs-country/"]);
function t(s) {
  if (MI_LOCALE === "es" && typeof window !== "undefined" && window.MI_ES && window.MI_ES[s] != null) return window.MI_ES[s];
  return s;
}
// Localize a cause/datum display name. Cause objects carry a stable `id`
// (heart, cancer, …); on /es/ pages we swap in MI_CAUSE_ES[id]. Anything
// without a known id falls through to its authored .name (English pages, and
// page-authored datasets that are already in the page's language).
function locName(d) {
  if (MI_LOCALE === "es" && d && d.id && typeof window !== "undefined" &&
      window.MI_CAUSE_ES && window.MI_CAUSE_ES[d.id] != null) return window.MI_CAUSE_ES[d.id];
  return d ? d.name : "";
}
// Localize an internal link: point to /es/ only when a translation exists,
// otherwise leave the English URL (graceful during incremental rollout).
function locHref(h) {
  if (MI_LOCALE === "en" || !h || h[0] !== "/") return h;
  if (h.indexOf("/es/") === 0 || h === "/es") return h;
  return MI_ES_PAGES.has(h) ? "/es" + h : h;
}
// The equivalent path in the other language, for the switcher.
function otherLocaleHref() {
  const p = (typeof location !== "undefined" ? location.pathname : "/");
  return /^\/es(\/|$)/.test(p) ? (p.replace(/^\/es/, "") || "/") : "/es" + p;
}
// Show the language switcher only when the other-language page exists.
function hasOtherLocale() {
  const p = (typeof location !== "undefined" ? location.pathname : "/");
  return /^\/es(\/|$)/.test(p) ? true : MI_ES_PAGES.has(p);
}

function fmt$(m) {
  if (m === 0) return "$0M";
  return "$" + d3.format(",")(m) + "M";
}
function fmt$full(n) {
  return "$" + d3.format(",.0f")(n);
}

// ---------- Site nav ----------
// activeKey is either "home", "death-vs", "death-vs:<sub>", "deep-dives", "deep-dives:<sub>"
const NAV_DEATH_VS = [
  {
    stacked: [
      {
        label: "The narrative gap",
        items: [
          { key: "funding",       label: "Funding",            href: "/death-vs-funding/",       desc: "what we fund vs what kills us" },
          { key: "news",          label: "News Coverage",      href: "/death-vs-news/",          desc: "what the media shows vs what kills" },
          { key: "money-vs-media",label: "Money vs Media",     href: "/death-vs-money-vs-media/", desc: "3-way: deaths, $, coverage" },
          { key: "treatment",     label: "Treatment Cost",     href: "/death-vs-treatment/",     desc: "research dollars vs patient cost" },
          { key: "vaccination",   label: "Vaccination",        href: "/death-vs-vaccination/",   desc: "4M lives saved, 1.5M still lost" },
          { key: "flu",           label: "Flu",                href: "/death-vs-flu/",           desc: "12\u201352k US deaths a year, 15 seasons" },
          { key: "anomalies",     label: "The Anomalies",      href: "/anomalies/",              desc: "every cause ranked by mismatch" }
        ]
      },
      {
        label: "History",
        items: [
          { key: "1900",              label: "1900 vs Today",     href: "/death-vs-1900/",              desc: "infections then, chronic now" },
          { key: "excess",            label: "Excess Mortality",  href: "/death-vs-excess/",            desc: "still above pre-COVID baseline" }
        ]
      }
    ]
  },
  {
    stacked: [
      {
        label: "Quiet killers",
        items: [
          { key: "air-pollution",   label: "Air Pollution",    href: "/death-vs-air-pollution/",   desc: "~107k US PM2.5 deaths a year" },
          { key: "alcohol",         label: "Alcohol",          href: "/death-vs-alcohol/",         desc: "178k US deaths, CDC ARDI" },
          { key: "obesity",         label: "Obesity",          href: "/death-vs-obesity/",         desc: "42.4% adults, ~300k excess deaths" },
          { key: "loneliness",      label: "Loneliness",       href: "/death-vs-loneliness/",      desc: "29% mortality risk, Holt-Lunstad" },
          { key: "medical-error",   label: "Medical Error",    href: "/death-vs-medical-error/",   desc: "80k-250k US estimates" },
          { key: "tobacco",         label: "Tobacco",          href: "/death-vs-tobacco/",         desc: "480k US deaths, still #1 preventable" },
          { key: "sleep",           label: "Sleep Deprivation",href: "/death-vs-sleep/",           desc: "short sleep and mortality" }
        ]
      }
    ]
  },
  {
    stacked: [
      {
        label: "Economic footprint",
        items: [
          { key: "medical-spend",    label: "Medical Spend",      href: "/death-vs-medical-spend/",    desc: "dollars spent dying" },
          { key: "value-of-life",    label: "Value of a Life",    href: "/death-vs-value-of-life/",    desc: "the economic cost of each cause" },
          { key: "earnings",         label: "Lost Earnings",      href: "/death-vs-earnings/",         desc: "working years forgone, by cause" },
          { key: "taxes",            label: "Tax Revenue Lost",   href: "/death-vs-taxes/",            desc: "the Treasury hole each cause leaves" },
          { key: "end-of-life",      label: "End-of-Life Care",   href: "/death-vs-end-of-life/",      desc: "Medicare in the final 12 months" },
          { key: "federal-spending", label: "Federal Spending",   href: "/death-vs-federal-spending/", desc: "research $ vs the rest of the budget" },
          { key: "pharma",           label: "Pharma Revenue",     href: "/death-vs-pharma/",           desc: "who profits from each cause" },
          { key: "workplace",        label: "Workplace",          href: "/death-vs-workplace/",        desc: "5,283 US on-the-job deaths, BLS CFOI" },
          { key: "insurance",        label: "Insurance",          href: "/death-vs-insurance/",        desc: "what the actuaries actually pay" },
          { key: "dalys",            label: "DALYs",              href: "/death-vs-dalys/",            desc: "suffering, not just death" }
        ]
      }
    ]
  },
  {
    stacked: [
      {
        label: "Demographics",
        items: [
          { key: "births",            label: "New Births",        href: "/death-vs-births/",            desc: "lives starting vs ending" },
          { key: "abortion",          label: "Abortion",          href: "/death-vs-abortion/",          desc: "1.03M vs 3.6M (US 2023)" },
          { key: "population-growth", label: "Population Growth", href: "/death-vs-population-growth/", desc: "net change after every death" },
          { key: "decade",            label: "The Decade",        href: "/death-vs-decade/",            desc: "2015\u20132024: deaths, population, growth" },
          { key: "gender",            label: "Gender",            href: "/death-vs-gender/",            desc: "men and women die from different things" },
          { key: "replacement",       label: "Replacement Map",   href: "/replacement/",                desc: "fertility above and below 2.1" },
          { key: "atlas",             label: "The Atlas",         href: "/atlas/",                      desc: "seven global overlays, one map" }
        ]
      },
      {
        label: "Who dies young",
        items: [
          { key: "children",          label: "Children",          href: "/death-vs-children/",          desc: "firearms #1 killer 1-19 since 2020" },
          { key: "maternal",          label: "Maternal",          href: "/death-vs-maternal/",          desc: "worst in developed world" },
          { key: "infant",            label: "Infant",            href: "/death-vs-infant/",            desc: "5.6 per 1k, 2x OECD peer avg" }
        ]
      }
    ]
  },
  {
    stacked: [
      {
        label: "Geography",
        items: [
          { key: "country",           label: "Country",           href: "/death-vs-country/",           desc: "Japan 85y vs Nigeria 55y, the world gap" },
          { key: "county",            label: "County",            href: "/death-vs-county/",            desc: "Summit CO 86.8y vs Oglala Lakota 66.8y" },
          { key: "state",             label: "State",             href: "/death-vs-state/",             desc: "MS 1,107 vs HI 648 per 100k" },
          { key: "zip",               label: "ZIP Code",          href: "/death-vs-zip/",               desc: "30-year gaps inside US cities" },
          { key: "rural",             label: "Rural vs Urban",    href: "/death-vs-rural/",             desc: "rural 20% higher mortality" }
        ]
      },
      {
        label: "Inequality",
        items: [
          { key: "income",            label: "Income",            href: "/death-vs-income/",            desc: "Chetty: 14.6-year gap, top 1% vs bottom" },
          { key: "education",         label: "Education",         href: "/death-vs-education/",         desc: "BA = +5 years of life at 25" },
          { key: "insurance-status",  label: "Insurance Status",  href: "/death-vs-insurance-status/",  desc: "~30k uninsured deaths a year" }
        ]
      }
    ]
  },
  {
    stacked: [
      {
        label: "Time patterns",
        items: [
          { key: "time-of-day",     label: "Time of Day",      href: "/death-vs-time-of-day/",     desc: "when Americans actually die" },
          { key: "day-of-week",     label: "Day of Week",      href: "/death-vs-day-of-week/",     desc: "Monday MI spike, Sat MVC peak" },
          { key: "season",          label: "Season",           href: "/death-vs-season/",          desc: "winter peaks, spring suicide" },
          { key: "holidays",        label: "Holidays",         href: "/death-vs-holidays/",        desc: "NYE, July 4, Thanksgiving spikes" }
        ]
      },
      {
        label: "Climate",
        items: [
          { key: "heat",              label: "Heat",              href: "/death-vs-heat/",              desc: "#1 weather killer in the US" },
          { key: "wildfire-smoke",    label: "Wildfire Smoke",    href: "/death-vs-wildfire-smoke/",    desc: "~6k US deaths a year" }
        ]
      },
      {
        label: "Transport",
        items: [
          { key: "pedestrian",        label: "Pedestrian",        href: "/death-vs-pedestrian/",        desc: "7,522 deaths, 40-year high" },
          { key: "mode",              label: "Mode of Transport", href: "/death-vs-mode/",              desc: "motorcycle vs airline: 3,000x gap" }
        ]
      }
    ]
  }
];

const NAV_DEEP_DIVES = [
  {
    stacked: [
      {
        label: "Subtype dissections",
        items: [
          { key: "cancer",              label: "Cancer Subtypes",       href: "/cancer-subtypes/",       desc: "inside the 619k cancer deaths" },
          { key: "heart-subtypes",      label: "Heart Disease Subtypes",href: "/heart-disease-subtypes/",desc: "695k heart deaths, broken open" },
          { key: "overdose-subtypes",   label: "Overdose Subtypes",     href: "/overdose-subtypes/",     desc: "fentanyl, meth, cocaine, benzos" },
          { key: "firearm-dissected",   label: "Firearm Deaths",        href: "/firearm-dissected/",     desc: "58% suicide, 38% homicide" }
        ]
      }
    ]
  },
  {
    stacked: [
      {
        label: "Cross-cutting analyses",
        items: [
          { key: "anomalies",              label: "The Anomalies",        href: "/anomalies/",                desc: "every cause ranked by mismatch" },
          { key: "twenty-year-obituary",   label: "The 20-Year Obituary", href: "/twenty-year-obituary/",     desc: "US causes 2004 vs 2022, ranked" },
          { key: "policy-reversibility",   label: "Policy Reversibility", href: "/policy-reversibility/",     desc: "curves that bent on a signed law" }
        ]
      }
    ]
  },
  {
    stacked: [
      {
        label: "Maps and scope",
        items: [
          { key: "dangerous-countries", label: "Most Dangerous Countries", href: "/dangerous-countries/", desc: "homicide + road deaths, per nation" },
          { key: "causes-by-country",   label: "Causes by Country",        href: "/causes-by-country/",   desc: "what kills you, by income level" },
          { key: "leading-causes",      label: "Leading Cause by State",   href: "/leading-causes/",      desc: "heart disease in 41, cancer in 10" },
          { key: "replacement",  label: "The Replacement Map", href: "/replacement/", desc: "which populations are shrinking" },
          { key: "atlas",        label: "The Atlas",           href: "/atlas/",       desc: "7 overlays on one world map" },
          { key: "coverage",     label: "Data Coverage",       href: "/coverage/",    desc: "every source, every known gap" }
        ]
      }
    ]
  }
];

// Per-crime deep-dive pages. Same pattern as NAV_DISEASES.
// Only pages that actually exist are listed here; this array grows as more crimes are sourced.
// Firearm deaths and Drug overdose are cross-listed from Diseases, same page, surfaced under both sections
// because they have strong crime framings (gun homicide, drug offenses).
const NAV_CRIMES = [
  {
    label: "Violent crime",
    items: [
      { key: "homicide",           label: "Homicide",           href: "/homicide/",           desc: "19,800 US deaths · 4\u20138\u00d7 peer countries" },
      { key: "aggravated-assault", label: "Aggravated assault", href: "/aggravated-assault/", desc: "NM 587 vs ME 55 · 10.7\u00d7 state gap · UCR 2024" },
      { key: "robbery",            label: "Robbery",            href: "/robbery/",            desc: "DC 481 vs ID 7 · 69\u00d7 state gap · UCR 2024" },
      { key: "rape",               label: "Rape / sexual assault", href: "/rape/",            desc: "AK 122 vs DE 15.7 · reported rates, UCR 2024" },
      { key: "firearm-deaths",     label: "Firearm deaths",     href: "/firearm-deaths/",     desc: "47k · homicide + suicide + accidents · cross-listed" }
    ]
  },
  {
    label: "Property crime",
    items: [
      { key: "burglary",             label: "Burglary",             href: "/burglary/",             desc: "~270 per 100k · down ~84% since 1980" },
      { key: "motor-vehicle-theft",  label: "Motor-vehicle theft",  href: "/motor-vehicle-theft/",  desc: "~283 per 100k · +29% from 2019 · Hyundai-Kia surge" }
    ]
  },
  {
    // Stacked column: two smaller groups share the third column.
    stacked: [
      {
        label: "Drugs",
        items: [
          { key: "drug-offenses",      label: "Drug offenses",      href: "/drug-offenses/",      desc: "~1.5M arrests/yr · ~85% possession" },
          { key: "drug-overdose",      label: "Drug overdose",      href: "/drug-overdose/",      desc: "105k · T36\u2013T50 · fentanyl era" }
        ]
      },
      {
        label: "System & enforcement",
        items: [
          { key: "incarceration",      label: "Incarceration rate", href: "/incarceration/",      desc: "542 per 100k · highest of any major democracy" }
        ]
      }
    ]
  }
];

// Per-disease deep-dive pages. Each page has a US state map + world map + narrative.
const NAV_DISEASES = [
  {
    label: "Chronic disease",
    items: [
      { key: "heart-disease",   label: "Heart disease",       href: "/heart-disease/",   desc: "702k · ICD I20\u2013I25 · #1 in 43 states" },
      { key: "cancer",          label: "Cancer",              href: "/cancer/",          desc: "609k · ICD C00\u2013D48 · #1 in 8 states" },
      { key: "cancer-subtypes", label: "Cancer Subtypes",     href: "/cancer-subtypes/", desc: "inside the 619k cancer deaths" },
      { key: "stroke",          label: "Stroke",              href: "/stroke/",          desc: "162k · ICD I60\u2013I69 · highest in the Stroke Belt" },
      { key: "alzheimers",      label: "Alzheimer's",         href: "/alzheimers/",      desc: "120k · ICD G30 · fastest-rising killer" },
      { key: "diabetes",        label: "Diabetes",            href: "/diabetes/",        desc: "103k · ICD E10\u2013E14 · quiet pandemic" },
      { key: "copd",            label: "COPD",                href: "/copd/",            desc: "148k · long-term lung disease · the smoking legacy" }
    ]
  },
  {
    label: "Injury & violence",
    items: [
      { key: "drug-overdose",   label: "Drug overdose",     href: "/drug-overdose/",   desc: "105k · T36–T50 · the fentanyl era" },
      { key: "suicide",         label: "Suicide",           href: "/suicide/",         desc: "49k · X60–X84 · highest in the Mountain West" },
      { key: "firearm-deaths",  label: "Firearm deaths",    href: "/firearm-deaths/",  desc: "47k · W32–W34, X72–X74 · the US anomaly" },
      { key: "motor-vehicle",   label: "Motor-vehicle",     href: "/motor-vehicle/",   desc: "43k · V01–V99 · rural roads kill more" }
    ]
  }
];

function renderNav(activeKey) {
  const [topKey, subKey] = (activeKey || "").split(":");
  const el = document.getElementById("sitenav");
  if (!el) return;

  function dropdown(dKey, dLabel, dLanding, groups, megaCols) {
    // megaCols: null = simple vertical dropdown, 2 = 2-col mega, 3 = 3-col mega.
    // A group may carry { stacked: [sub-groups] } to stack multiple labeled
    // sub-groups inside a single mega column.
    const isMega = megaCols != null;
    const megaClass = isMega ? ` mega mega-${megaCols}` : "";
    const open = topKey === dKey;
    const menuId = `navmenu-${dKey}`;
    const itemLink = it => `
      <a class="navmenu-item${subKey === it.key ? " active" : ""}" role="menuitem" href="${locHref(it.href)}">
        <span class="navmenu-item-label">${t(it.label)}</span>
        <span class="navmenu-item-desc">${t(it.desc)}</span>
      </a>
    `;
    const groupBlock = g => `
      ${g.label ? `<div class="navmenu-group-label">${t(g.label)}</div>` : ""}
      ${(g.items || []).map(itemLink).join("")}
    `;
    const column = g => `
      <div class="navmenu-column">
        ${g.stacked ? g.stacked.map(groupBlock).join("") : groupBlock(g)}
      </div>
    `;
    const body = isMega
      ? `<div class="navmenu-grid">${groups.map(column).join("")}</div>`
      : groups.map(g => g.stacked ? g.stacked.map(groupBlock).join("") : groupBlock(g)).join("");
    return `
      <div class="nav-dropdown${open ? " active" : ""}${isMega ? " mega" : ""}" data-key="${dKey}">
        <button class="navlink dropbtn" aria-haspopup="true" aria-expanded="false" aria-controls="${menuId}">
          ${dLabel} <span class="caret" aria-hidden="true">▾</span>
        </button>
        <div class="navmenu${megaClass}" id="${menuId}" role="menu">
          ${dLanding ? `<a class="navmenu-landing" role="menuitem" href="${locHref(dLanding)}">${t("All comparisons")} <span aria-hidden="true">→</span></a>` : ""}
          ${body}
        </div>
      </div>
    `;
  }

  const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad|iPod/i.test(navigator.platform || "");
  const kbdLabel = isMac ? "\u2318K" : "Ctrl K";
  // (Language switcher: lang-switch.js fills every [data-lang-slot], and adds a
  // floating bottom-left widget on desktop.)
  el.innerHTML = `
    <a class="brand" href="${locHref("/")}" aria-label="MortalityIndex home"><img class="brand-logo" src="/mi-logo.svg" alt="MortalityIndex" width="172" height="36" /></a>
    <div class="navlinks">
      <a class="navlink${topKey === "home" ? " active" : ""}" href="${locHref("/")}">${t("Home")}</a>
      ${dropdown("death-vs", t("Death vs"), "/death-vs/", NAV_DEATH_VS, 6)}
      ${dropdown("diseases", t("Diseases"), "/diseases/", NAV_DISEASES, 2)}
      ${dropdown("crime", t("Crime"), "/crime/", NAV_CRIMES, 3)}
      ${dropdown("deep-dives", t("Deep Dives"), null, NAV_DEEP_DIVES, 3)}
      <div class="nav-lang" data-lang-slot></div>
    </div>
    <button class="nav-search-btn" aria-label="Search the site" data-nav-search>
      <svg class="nav-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="7"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
      </svg>
      <span>${t("Search")}</span>
      <span class="nav-search-kbd">${kbdLabel}</span>
    </button>
    <button class="nav-hamburger" aria-label="Toggle navigation" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  `;

  // Dropdown behavior (click to open, click outside to close, Esc to close)
  const dropdowns = el.querySelectorAll(".nav-dropdown");
  dropdowns.forEach(dd => {
    const btn = dd.querySelector(".dropbtn");
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = dd.classList.contains("open");
      dropdowns.forEach(other => {
        other.classList.remove("open");
        other.querySelector(".dropbtn").setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        dd.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
  document.addEventListener("click", () => {
    dropdowns.forEach(dd => {
      dd.classList.remove("open");
      dd.querySelector(".dropbtn").setAttribute("aria-expanded", "false");
    });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      dropdowns.forEach(dd => dd.classList.remove("open"));
      el.classList.remove("mobile-open");
    }
  });

  // Mobile hamburger
  const burger = el.querySelector(".nav-hamburger");
  if (burger) {
    burger.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = el.classList.toggle("mobile-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Wire up the site search (modal + keyboard shortcuts)
  mountSiteSearch();
  const searchBtn = el.querySelector("[data-nav-search]");
  if (searchBtn) {
    searchBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openSiteSearch();
    });
  }
}

// ---------- Site-wide search (cmd+K / ctrl+K / slash) ----------
// Extra search terms (synonyms, plurals, natural-language phrases) that should
// match a page even when they don't appear in the label or one-line desc.
// Keyed by href so adding a new page is a one-line change here.
const SEARCH_ALIASES = {
  // Death vs pages
  "/death-vs-children/":          "child mortality pediatric kids teens youth minors school age gun violence",
  "/death-vs-infant/":            "infant mortality baby babies newborn neonatal infants sids crib death",
  "/death-vs-maternal/":          "maternal mortality pregnancy childbirth mothers birth complications eclampsia",
  "/death-vs-1900/":              "historical causes of death 1900 life expectancy infections polio tuberculosis",
  "/death-vs-decade/":            "trends over time decade change historical",
  "/death-vs-obesity/":           "weight bmi overweight metabolic fat",
  "/death-vs-loneliness/":        "social isolation lonely solitude mental health",
  "/death-vs-alcohol/":           "drinking booze liver cirrhosis drunk dui alcoholism",
  "/death-vs-tobacco/":           "smoking cigarettes nicotine vaping e-cigarette",
  "/death-vs-air-pollution/":     "pm2.5 smog particulate emissions pollution",
  "/death-vs-wildfire-smoke/":    "wildfire smoke pm2.5 air quality fires",
  "/death-vs-heat/":              "heat wave heatwave hot weather extreme heat climate",
  "/death-vs-sleep/":             "insomnia sleep deprivation sleeplessness",
  "/death-vs-medical-error/":     "preventable medical mistake iatrogenic hospital error malpractice",
  "/death-vs-pedestrian/":        "walking pedestrians crosswalk hit by car",
  "/death-vs-mode/":              "transportation car crash motor vehicle bike bicycle plane airplane travel",
  "/death-vs-workplace/":         "job work occupational osha worker injury fatality",
  "/death-vs-insurance/":         "health insurance uninsured coverage",
  "/death-vs-insurance-status/":  "uninsured health insurance status coverage",
  "/death-vs-income/":            "poverty poor wealth low income inequality",
  "/death-vs-education/":         "schooling degree high school college educated",
  "/death-vs-state/":             "state by state map geography",
  "/death-vs-county/":            "county map geography local",
  "/death-vs-zip/":               "zip code neighborhood map geography",
  "/death-vs-rural/":             "rural urban countryside city town",
  "/death-vs-day-of-week/":       "weekday weekend monday friday saturday",
  "/death-vs-time-of-day/":       "hour clock morning evening night",
  "/death-vs-season/":            "summer winter spring fall autumn seasonal",
  "/death-vs-holidays/":          "christmas new year thanksgiving holiday",
  "/death-vs-excess/":            "excess mortality covid coronavirus pandemic expected deaths",
  "/death-vs-dalys/":             "disability adjusted life years burden of disease",
  "/death-vs-end-of-life/":       "hospice medicare last year of life dying",
  "/death-vs-earnings/":          "lost lifetime earnings economic cost productivity",
  "/death-vs-taxes/":             "tax revenue lost government fiscal",
  "/death-vs-pharma/":            "pharma drug company revenue per death profit big pharma",
  "/death-vs-federal-spending/":  "federal budget spending government priorities",
  "/death-vs-flu/":               "influenza flu pneumonia respiratory",
  "/death-vs-abortion/":          "abortion pregnancy termination",
  "/death-vs-gender/":            "gender male female sex men women",
  "/death-vs-news/":              "media coverage news attention press",
  "/death-vs-funding/":           "nih research funding grants government money",
  "/death-vs-vaccination/":       "vaccine vax immunization shot jab mrna",
  "/death-vs-births/":            "births fertility baby birth rate",
  "/death-vs-population-growth/": "population growth demographics",
  "/death-vs-money-vs-media/":    "money media attention coverage funding",
  "/death-vs-medical-spend/":     "medical spending healthcare cost per capita",
  "/death-vs-treatment/":         "treatment access care availability",
  "/death-vs-value-of-life/":     "value of statistical life vsl worth",

  // Diseases
  "/cancer/":                     "tumor oncology malignant neoplasm carcinoma",
  "/cancer-subtypes/":            "lung breast colon prostate pancreatic cancer types",
  "/heart-disease/":              "heart attack coronary cardiac cvd cardiovascular",
  "/heart-disease-subtypes/":     "heart attack coronary cardiac cvd cardiovascular",
  "/stroke/":                     "brain stroke cerebrovascular cva",
  "/alzheimers/":                 "dementia memory loss cognitive decline",
  "/diabetes/":                   "sugar insulin glucose type 1 type 2",
  "/drug-overdose/":              "opioid fentanyl heroin cocaine meth drugs overdose od",
  "/overdose-subtypes/":          "opioid fentanyl heroin cocaine meth methamphetamine drugs",
  "/suicide/":                    "self harm suicidal mental health",
  "/copd/":                       "lung chronic bronchitis emphysema smoker breathing",

  // Firearms / crime
  "/firearm-deaths/":             "gun shooting firearm suicide homicide rifle handgun",
  "/firearm-dissected/":          "gun shooting firearm suicide homicide rifle handgun",
  "/homicide/":                   "murder killing manslaughter homicide",
  "/robbery/":                    "robbery mugging theft violent",
  "/aggravated-assault/":         "assault violent attack aggravated",
  "/rape/":                       "rape sexual assault sa sex crime",
  "/burglary/":                   "break in home invasion burglary",
  "/motor-vehicle-theft/":        "car theft stolen vehicle",
  "/motor-vehicle/":              "car crash auto accident traffic",
  "/drug-offenses/":              "drug crime possession dealing trafficking",
  "/incarceration/":              "prison jail incarcerated inmates mass incarceration",

  // Deep dives and other
  "/twenty-year-obituary/":       "20 year trends what changed winners losers causes",
  "/policy-reversibility/":       "policy intervention reversible fixable",
  "/anomalies/":                  "anomaly outlier unexpected",
  "/atlas/":                      "map geography atlas",
  "/replacement/":                "replacement births fertility demographic",
  "funding-vs-death.html":           "funding research nih dollars per death",
  "funding-vs-treatment.html":       "funding treatment research dollars"
};

// Builds a flat index of every page from the nav arrays + a few extras,
// renders a modal with live filtering, arrow-key navigation, Enter to go.
function buildSearchIndex() {
  const idx = [];
  const push = (section, label, href, desc) => {
    if (!label || !href) return;
    const aliases = SEARCH_ALIASES[href] || "";
    idx.push({ section, label, href, desc: desc || "", aliases });
  };

  // Top-level landing pages and anchors that aren't inside a nav dropdown
  push("Site", "Home", "/", "Live world death counter and site overview");
  push("Site", "All pages", "/all/", "Every page on MortalityIndex, one list");
  push("Site", "All comparisons", "/death-vs/", "Every 'Death vs' lens, one page");
  push("Site", "All diseases", "/diseases/", "Per-cause deep dives, ranked by US deaths");
  push("Site", "All crime", "/crime/", "Every crime page, ranked");
  push("Site", "Data Coverage", "/coverage/", "Every source, every known gap");
  push("Site", "Cite MortalityIndex", "/cite/", "APA, MLA, Chicago, BibTeX for the site or any page");

  const walkGroup = (section, g) => {
    if (g.stacked) { g.stacked.forEach(sg => walkGroup(section, sg)); return; }
    (g.items || []).forEach(it => push(section, it.label, it.href, it.desc));
  };
  (typeof NAV_DEATH_VS !== "undefined" ? NAV_DEATH_VS : []).forEach(g => walkGroup("Death vs", g));
  (typeof NAV_DISEASES !== "undefined" ? NAV_DISEASES : []).forEach(g => walkGroup("Diseases", g));
  (typeof NAV_CRIMES   !== "undefined" ? NAV_CRIMES   : []).forEach(g => walkGroup("Crime", g));
  (typeof NAV_DEEP_DIVES !== "undefined" ? NAV_DEEP_DIVES : []).forEach(g => walkGroup("Deep dives", g));

  // De-duplicate by href (keep first occurrence, which will typically be the
  // most specific section label)
  const seen = new Set();
  return idx.filter(r => {
    if (seen.has(r.href)) return false;
    seen.add(r.href);
    return true;
  });
}

function filterSearchIndex(query, index) {
  const q = (query || "").trim().toLowerCase();
  if (!q) return index.slice(0, 60);
  const tokens = q.split(/\s+/).filter(Boolean);
  const scored = [];
  index.forEach(r => {
    const aliases = (r.aliases || "").toLowerCase();
    const hay = (r.label + " " + r.desc + " " + r.section + " " + aliases).toLowerCase();
    // All tokens must match somewhere
    if (!tokens.every(t => hay.includes(t))) return;
    let score = 0;
    const label = r.label.toLowerCase();
    const desc = r.desc.toLowerCase();
    tokens.forEach(t => {
      if (label === t) score += 100;
      else if (label.startsWith(t)) score += 40;
      else if (label.includes(" " + t) || label.includes("-" + t)) score += 25;
      else if (label.includes(t)) score += 15;
      else if (desc.includes(t)) score += 5;
      else if (aliases.includes(t)) score += 8;
    });
    scored.push({ ...r, score });
  });
  scored.sort((a, b) => b.score - a.score || a.label.localeCompare(b.label));
  return scored.slice(0, 60);
}

let __searchState = { mounted: false, index: [], activeIdx: 0, results: [] };

function mountSiteSearch() {
  if (__searchState.mounted) return;
  __searchState.mounted = true;
  __searchState.index = buildSearchIndex();

  const modal = document.createElement("div");
  modal.className = "search-modal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-label", "Site search");
  modal.innerHTML = `
    <div class="search-dialog" role="document">
      <div class="search-input-wrap">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <input type="text" class="search-input" placeholder="Search: funding, heat, alcohol, firearm, 1900…" autocomplete="off" spellcheck="false" aria-label="Search" />
        <span class="search-close-kbd">Esc</span>
      </div>
      <div class="search-results" role="listbox"></div>
      <div class="search-hint">
        <span><kbd>&uarr;</kbd><kbd>&darr;</kbd> navigate</span>
        <span><kbd>&crarr;</kbd> open</span>
        <span><kbd>Esc</kbd> close</span>
        <span style="margin-left:auto"><a href="/all/" style="color:var(--muted)">All pages</a></span>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  const input = modal.querySelector(".search-input");
  const resultsEl = modal.querySelector(".search-results");

  function render() {
    const rows = __searchState.results;
    if (!rows.length) {
      resultsEl.innerHTML = `
        <div class="search-empty">
          No pages match. Try a different keyword, or browse
          <a href="/all/">all pages</a>.
        </div>
      `;
      return;
    }
    resultsEl.innerHTML = rows.map((r, i) => `
      <a class="search-result${i === __searchState.activeIdx ? " active" : ""}"
         href="${r.href}" role="option" data-idx="${i}">
        <div class="search-result-top">
          <span class="search-result-label">${r.label}</span>
          <span class="search-result-section">${r.section}</span>
        </div>
        ${r.desc ? `<div class="search-result-desc">${r.desc}</div>` : ""}
      </a>
    `).join("");

    const active = resultsEl.querySelector(".search-result.active");
    if (active && typeof active.scrollIntoView === "function") {
      try { active.scrollIntoView({ block: "nearest" }); } catch (_) { /* older browsers / jsdom */ }
    }
  }

  function update() {
    __searchState.results = filterSearchIndex(input.value, __searchState.index);
    __searchState.activeIdx = 0;
    render();
  }

  input.addEventListener("input", update);

  resultsEl.addEventListener("mouseover", e => {
    const r = e.target.closest(".search-result");
    if (!r) return;
    const idx = parseInt(r.dataset.idx, 10);
    if (!Number.isNaN(idx) && idx !== __searchState.activeIdx) {
      __searchState.activeIdx = idx;
      render();
    }
  });

  modal.addEventListener("click", e => {
    if (e.target === modal) closeSiteSearch();
  });

  input.addEventListener("keydown", e => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (__searchState.results.length) {
        __searchState.activeIdx = (__searchState.activeIdx + 1) % __searchState.results.length;
        render();
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (__searchState.results.length) {
        __searchState.activeIdx = (__searchState.activeIdx - 1 + __searchState.results.length) % __searchState.results.length;
        render();
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      const pick = __searchState.results[__searchState.activeIdx];
      if (pick) window.location.href = pick.href;
    } else if (e.key === "Escape") {
      e.preventDefault();
      closeSiteSearch();
    }
  });

  // Global keyboard: cmd+k / ctrl+k / slash to open (when not already typing)
  document.addEventListener("keydown", e => {
    const tag = (e.target && e.target.tagName) || "";
    const typing = tag === "INPUT" || tag === "TEXTAREA" || (e.target && e.target.isContentEditable);
    if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      openSiteSearch();
    } else if (e.key === "/" && !typing) {
      e.preventDefault();
      openSiteSearch();
    }
  });

  window.__renderSiteSearch = render;
  window.__updateSiteSearch = update;
  window.__siteSearchModal = modal;
  window.__siteSearchInput = input;

  // Initial list (empty query = show first 60 pages alphabetized within relevance ordering)
  update();
}

function openSiteSearch() {
  const modal = window.__siteSearchModal;
  const input = window.__siteSearchInput;
  if (!modal || !input) return;
  modal.classList.add("open");
  input.value = "";
  __searchState.activeIdx = 0;
  if (window.__updateSiteSearch) window.__updateSiteSearch();
  setTimeout(() => input.focus(), 10);
}

function closeSiteSearch() {
  const modal = window.__siteSearchModal;
  if (!modal) return;
  modal.classList.remove("open");
}

// ---------- Lateral nav ("see another comparison" footer row) ----------
function renderLateralNav(containerId, currentKey) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const allItems = NAV_DEATH_VS.flatMap(g => {
    if (g.stacked) return g.stacked.flatMap(sg => sg.items || []);
    return g.items || [];
  });
  const others = allItems.filter(i => i.key !== currentKey);
  el.innerHTML = `
    <div class="lateral-label">${t("See another comparison")}</div>
    <div class="lateral-chips">
      ${others.map(i => `<a class="lateral-chip" href="${locHref(i.href)}">${t("Death vs")} <strong>${t(i.label)}</strong></a>`).join("")}
    </div>
  `;
}

// ---------- Shared footer (large site footer: page index, sources, signature) ----------
// Single source of truth for the entire site footer.
// Used on every page; keep page entries in sync with actual .html files.
const FOOTER_SECTIONS = [
  {
    label: "Deep dives",
    tag: "Cross-cause and subtype analyses",
    items: [
      { label: "The Anomalies",           href: "/anomalies/",              desc: "Every cause ranked by coverage mismatch" },
      { label: "The 20-Year Obituary",    href: "/twenty-year-obituary/",   desc: "US causes 2004 vs 2022, ranked by change" },
      { label: "Policy Reversibility",    href: "/policy-reversibility/",   desc: "Mortality curves that bent on a signed law" },
      { label: "Cancer Subtypes",         href: "/cancer-subtypes/",        desc: "Inside the 619,000 US cancer deaths" },
      { label: "Heart Disease Subtypes",  href: "/heart-disease-subtypes/", desc: "695k heart deaths, broken open by ICD-10" },
      { label: "Overdose Subtypes",       href: "/overdose-subtypes/",      desc: "Fentanyl, meth, cocaine, benzos by drug class" },
      { label: "Firearm Deaths",          href: "/firearm-dissected/",      desc: "58% suicide, 38% homicide, 1% accident" },
      { label: "The Replacement Map",     href: "/replacement/",            desc: "Fertility above and below 2.1" },
      { label: "The Atlas",               href: "/atlas/",                  desc: "Global overlays on one world map" },
      { label: "Data Coverage",           href: "/coverage/",               desc: "Every source, every known gap" }
    ]
  },
  {
    label: "The gaps",
    tag: "What we talk about vs what kills us",
    items: [
      { label: "The Anomalies",      href: "/anomalies/",            desc: "Every cause ranked by coverage mismatch" },
      { label: "Death vs News",      href: "/death-vs-news/",        desc: "Share of deaths vs share of coverage" },
      { label: "Death vs Funding",   href: "/death-vs-funding/",     desc: "Research dollars per American life lost" },
      { label: "Money vs Media",     href: "/death-vs-money-vs-media/", desc: "The 3-way map: deaths, $, coverage" },
      { label: "Death vs Treatment", href: "/death-vs-treatment/",   desc: "Research $ vs per-patient cost" },
      { label: "Death vs Medical Spend", href: "/death-vs-medical-spend/", desc: "Total US spend per cause" },
      { label: "Death vs Value of Life", href: "/death-vs-value-of-life/", desc: "Statistical value of a life, per cause" },
      { label: "Death vs Lost Earnings", href: "/death-vs-earnings/",      desc: "Working years lost by cause" },
      { label: "Death vs Taxes",         href: "/death-vs-taxes/",         desc: "Treasury revenue forgone" },
      { label: "Death vs End-of-Life",   href: "/death-vs-end-of-life/",   desc: "Medicare in the last 12 months" },
      { label: "Death vs Federal Spending", href: "/death-vs-federal-spending/", desc: "NIH $48B vs the rest of the budget" },
      { label: "Death vs Pharma",        href: "/death-vs-pharma/",        desc: "Who profits from each cause" },
      { label: "Death vs Workplace",     href: "/death-vs-workplace/",     desc: "BLS CFOI on-the-job deaths" },
      { label: "Death vs Insurance",     href: "/death-vs-insurance/",     desc: "$82B life insurance payouts" },
      { label: "Death vs DALYs",         href: "/death-vs-dalys/",         desc: "Suffering + death combined" }
    ]
  },
  {
    label: "Diseases: chronic",
    tag: "Per-cause deep dives",
    items: [
      { label: "All diseases",        href: "/diseases/",         desc: "Every cause as a card, ranked by US deaths" },
      { label: "Heart disease",       href: "/heart-disease/",    desc: "The #1 killer in 43 states + DC" },
      { label: "Cancer",              href: "/cancer/",           desc: "#1 killer in 8 Western & Northern states" },
      { label: "Stroke",              href: "/stroke/",           desc: "The Stroke Belt and global burden" },
      { label: "Alzheimer's",         href: "/alzheimers/",       desc: "The fastest-rising cause of death" },
      { label: "Diabetes",            href: "/diabetes/",         desc: "103,000 US deaths, quietly" },
      { label: "COPD",                href: "/copd/",             desc: "Long-term lung disease, mapped" }
    ]
  },
  {
    label: "Diseases: injury & cancer",
    tag: "Injury, violence, subtypes",
    items: [
      { label: "Drug overdose",       href: "/drug-overdose/",        desc: "Appalachia, the coasts, fentanyl" },
      { label: "Suicide",             href: "/suicide/",              desc: "Mountain West cluster, global gap" },
      { label: "Firearm deaths",      href: "/firearm-deaths/",       desc: "Why the US is the outlier" },
      { label: "Motor-vehicle",       href: "/motor-vehicle/",        desc: "Rural roads kill more than urban" },
      { label: "Cancer Subtypes",     href: "/cancer-subtypes/",      desc: "Inside the 619,000 US cancer deaths" },
      { label: "Death vs Vaccination", href: "/death-vs-vaccination/", desc: "4 to 19 shots, 87% under-5 mortality drop" },
      { label: "Death vs Flu",        href: "/death-vs-flu/",        desc: "15 seasons: 12k to 52k US deaths a year" }
    ]
  },
  {
    label: "Population & overview",
    tag: "Who we are, site-wide",
    items: [
      { label: "Death vs Births",     href: "/death-vs-births/",            desc: "US 3.1M deaths vs 3.6M births" },
      { label: "Death vs Gender",     href: "/death-vs-gender/",            desc: "Men and women die from different things" },
      { label: "Death vs Population Growth", href: "/death-vs-population-growth/", desc: "Natural increase vs immigration" },
      { label: "Death vs The Decade", href: "/death-vs-decade/",            desc: "2015–2024: deaths, population, growth" },
      { label: "Death vs Abortion",   href: "/death-vs-abortion/",          desc: "1.03M US abortions / 73M worldwide" },
      { label: "The Replacement Map", href: "/replacement/",                desc: "Fertility above and below 2.1" },
      { label: "The Atlas",           href: "/atlas/",                      desc: "Global overlays: mortality, pollution, wealth" },
      { label: "All crimes",          href: "/crime/",                      desc: "Crime pages index" },
      { label: "Home",                href: "/",                      desc: "Live world death counter" },
      { label: "All comparisons",     href: "/death-vs/",                   desc: "Every 'Death vs' lens, one page" }
    ]
  },
  {
    label: "Quiet killers",
    tag: "Under-covered causes",
    items: [
      { label: "Death vs Air Pollution",  href: "/death-vs-air-pollution/",  desc: "~107,000 US PM2.5 deaths a year" },
      { label: "Death vs Alcohol",        href: "/death-vs-alcohol/",        desc: "178,000 US deaths, CDC ARDI" },
      { label: "Death vs Obesity",        href: "/death-vs-obesity/",        desc: "42% adults, ~300,000 excess deaths" },
      { label: "Death vs Loneliness",     href: "/death-vs-loneliness/",     desc: "29% mortality risk" },
      { label: "Death vs Medical Error",  href: "/death-vs-medical-error/",  desc: "80k to 250k estimated US deaths" },
      { label: "Death vs Tobacco",        href: "/death-vs-tobacco/",        desc: "480k deaths, still #1 preventable" },
      { label: "Death vs Sleep",          href: "/death-vs-sleep/",          desc: "Sleep deprivation and mortality" }
    ]
  },
  {
    label: "Geography & inequality",
    tag: "Where and who",
    items: [
      { label: "Death vs County",         href: "/death-vs-county/",         desc: "Summit CO 86.8y vs Oglala Lakota 66.8y" },
      { label: "Death vs State",          href: "/death-vs-state/",          desc: "MS 1,107 vs HI 648 per 100k" },
      { label: "Death vs ZIP Code",       href: "/death-vs-zip/",            desc: "30-year gaps inside US cities" },
      { label: "Death vs Rural",          href: "/death-vs-rural/",          desc: "Rural 20% higher mortality" },
      { label: "Death vs Income",         href: "/death-vs-income/",         desc: "14.6-year top-1% vs bottom-1% gap" },
      { label: "Death vs Education",      href: "/death-vs-education/",      desc: "BA = +5 years of life at age 25" },
      { label: "Death vs Insurance Status", href: "/death-vs-insurance-status/", desc: "~30k annual uninsured deaths" }
    ]
  },
  {
    label: "Who dies young & history",
    tag: "Children, mothers, time",
    items: [
      { label: "Death vs Children",       href: "/death-vs-children/",       desc: "Firearms #1 killer of US kids" },
      { label: "Death vs Maternal",       href: "/death-vs-maternal/",       desc: "Worst maternal mortality in OECD" },
      { label: "Death vs Infant",         href: "/death-vs-infant/",         desc: "5.6 per 1,000, 2x OECD average" },
      { label: "Death vs 1900",           href: "/death-vs-1900/",           desc: "Infections then, chronic now" },
      { label: "Death vs Excess",         href: "/death-vs-excess/",         desc: "Still above pre-COVID baseline" },
      { label: "Death vs Time of Day",    href: "/death-vs-time-of-day/",    desc: "When Americans die" },
      { label: "Death vs Day of Week",    href: "/death-vs-day-of-week/",    desc: "Monday MI spike" },
      { label: "Death vs Season",         href: "/death-vs-season/",         desc: "Winter peak, spring suicide" },
      { label: "Death vs Holidays",       href: "/death-vs-holidays/",       desc: "NYE, July 4, Thanksgiving" }
    ]
  },
  {
    label: "Climate & transport",
    tag: "Exposure and motion",
    items: [
      { label: "Death vs Heat",            href: "/death-vs-heat/",            desc: "#1 US weather killer" },
      { label: "Death vs Wildfire Smoke",  href: "/death-vs-wildfire-smoke/",  desc: "~6,000 US deaths a year" },
      { label: "Death vs Pedestrian",      href: "/death-vs-pedestrian/",      desc: "7,522 deaths, 40-year high" },
      { label: "Death vs Mode",            href: "/death-vs-mode/",            desc: "Motorcycle vs airline: 3,000x gap" }
    ]
  }
];

const FOOTER_SOURCES = [
  {
    label: "Mortality & cause of death",
    items: [
      { label: "CDC / NCHS, National Vital Statistics System", href: "https://www.cdc.gov/nchs/nvss/" },
      { label: "CDC, Leading Causes of Death",                 href: "https://www.cdc.gov/nchs/fastats/leading-causes-of-death.htm" },
      { label: "CDC, Mortality in the US, 2023",               href: "https://www.cdc.gov/nchs/products/databriefs/db521.htm" },
      { label: "WHO, Global Health Estimates",                 href: "https://www.who.int/data/global-health-estimates" },
      { label: "IHME, Global Burden of Disease",               href: "https://www.healthdata.org/research-analysis/gbd" },
      { label: "SEER, NCI cancer statistics",                  href: "https://seer.cancer.gov/statfacts/" }
    ]
  },
  {
    label: "Funding, spending, economic value",
    items: [
      { label: "NIH RePORTER, categorical spending",           href: "https://report.nih.gov/funding/categorical-spending" },
      { label: "ProPublica, Nonprofit Explorer (Form 990)",    href: "https://projects.propublica.org/nonprofits/" },
      { label: "CMS, National Health Expenditure Accounts",    href: "https://www.cms.gov/data-research/statistics-trends-and-reports/national-health-expenditure-data" },
      { label: "US DOT, Value of a Statistical Life",          href: "https://www.transportation.gov/office-policy/transportation-policy/revised-departmental-guidance-valuation-travel-time-economic" },
      { label: "HRSA, Vaccine Injury Compensation Program",    href: "https://www.hrsa.gov/vaccine-compensation/data" }
    ]
  },
  {
    label: "Media coverage",
    items: [
      { label: "Shen et al. 2018, Death: Reality vs Reported", href: "https://owenshen24.github.io/charting-death/" },
      { label: "Our World in Data, News vs what kills us",     href: "https://ourworldindata.org/does-the-news-reflect-what-we-die-from" },
      { label: "GTI, Global Terrorism Index",                  href: "https://www.visionofhumanity.org/resources/global-terrorism-index/" },
      { label: "International Shark Attack File",               href: "https://www.floridamuseum.ufl.edu/shark-attacks/" }
    ]
  },
  {
    label: "Population & demography",
    items: [
      { label: "UN, World Population Prospects 2024",          href: "https://population.un.org/wpp/" },
      { label: "CDC, National Center for Health Statistics",   href: "https://www.cdc.gov/nchs/" },
      { label: "Guttmacher Institute, abortion statistics",    href: "https://www.guttmacher.org/united-states/abortion" },
      { label: "Our World in Data",                             href: "https://ourworldindata.org/" }
    ]
  }
];

function renderFooter(opts = {}) {
  const el = document.getElementById("sitefooter");
  if (!el) return;

  const section = (s) => `
    <div class="sf-col">
      <div class="sf-col-label">${t(s.label)}</div>
      ${s.tag ? `<div class="sf-col-tag">${t(s.tag)}</div>` : ""}
      <ul class="sf-list">
        ${s.items.map(i => `
          <li>
            <a href="${locHref(i.href)}"${i.href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${t(i.label)}</a>
            ${i.desc ? `<span class="sf-desc">${t(i.desc)}</span>` : ""}
          </li>
        `).join("")}
      </ul>
    </div>
  `;

  const tagline = `
    <div class="sf-about">
      <a class="sf-brand" href="/" aria-label="MortalityIndex home"><img class="sf-brand-logo" src="/mi-logo.svg" alt="MortalityIndex" width="200" height="42" /></a>
      <p class="sf-mission">${t("A research project on the gap between what the news, research funding, and public attention focus on and what actually ends human lives. Every chart is sourced to primary public data, CDC, WHO, UN, NIH, IHME, SEER. No advocacy, no synthesized numbers. If the data isn't there, the chart isn't either.")}</p>
    </div>
  `;

  const pageIndex = `
    <div class="sf-section">
      <div class="sf-section-head">${t("Every page on MortalityIndex")}</div>
      <div class="sf-grid">
        ${FOOTER_SECTIONS.map(section).join("")}
      </div>
    </div>
  `;

  const sources = `
    <div class="sf-section">
      <div class="sf-section-head">${t("Primary data sources")}</div>
      <div class="sf-grid sf-grid-sources">
        ${FOOTER_SOURCES.map(section).join("")}
      </div>
      <p class="sf-sources-note">${t("MortalityIndex is not affiliated with any of the agencies or institutions above. Each chart on the site cites the specific release, table, or study it draws from. All figures are directionally current as of the most recent public release; many are from calendar-year 2023 releases (latest complete US vital statistics).")}</p>
    </div>
  `;

  const bottom = `
    <div class="sf-bottom">
      <div class="sf-bottom-left">
        <span class="sf-copyright">&copy; ${new Date().getFullYear()} MortalityIndex</span>
        <span class="sf-sep">·</span>
        <span>${t("Built by")} <a class="sf-signature" href="https://johnluke.com/work/mortality-index" target="_blank" rel="noopener">JOHNLUKE</a></span>
        <span class="sf-sep">·</span>
        <span>${t("Data-journalism project, not medical advice")}</span>
      </div>
      <div class="sf-bottom-right">
        <a href="/">${t("Home")}</a>
        <span class="sf-sep">·</span>
        <a href="/about/">${t("Manifesto")}</a>
        <span class="sf-sep">·</span>
        <a href="/all/">${t("All pages")}</a>
        <span class="sf-sep">·</span>
        <a href="/death-vs/">${t("All comparisons")}</a>
        <span class="sf-sep">·</span>
        <a href="/diseases/">${t("Diseases")}</a>
        <span class="sf-sep">·</span>
        <a href="/atlas/">${t("Atlas")}</a>
        <span class="sf-sep">·</span>
        <a href="/cite/">${t("Cite")}</a>
      </div>
    </div>
  `;

  const madeBy = `
    <div class="sf-madeby">
      <a href="https://johnluke.com/work/mortality-index" target="_blank" rel="noopener" aria-label="Built by John Luke Studio">
        <svg class="sf-madeby-logo" xmlns="http://www.w3.org/2000/svg" width="53" height="53" viewBox="0 0 53 53" fill="none" aria-hidden="true">
          <path d="M29.0752 7.51074H34.3993V44.4133H29.0752V7.51074Z" fill="currentColor"/>
          <path d="M18.2969 7.51074H23.621V44.4133H18.2969V7.51074Z" fill="currentColor"/>
          <path d="M45.1791 44.4124H39.8555V33.0596H45.1791V44.4124Z" fill="currentColor"/>
          <path d="M12.8344 44.4124H7.51074V33.0596H12.8344V44.4124Z" fill="currentColor"/>
        </svg>
      </a>
    </div>
  `;

  // Minimal footer — logo, a compact link row, one-line credit.
  const year = new Date().getFullYear();
  const links = [
    ["/", "Home"], ["/about/", "Manifesto"], ["/death-vs/", "Comparisons"],
    ["/diseases/", "Diseases"], ["/crime/", "Crime"], ["/atlas/", "Atlas"],
    ["/anomalies/", "Anomalies"], ["/all/", "All pages"], ["/cite/", "Sources"],
  ];
  el.innerHTML = `
    <div class="sf-min">
      <div class="sf-min-top">
        <a class="sf-brand" href="${locHref("/")}" aria-label="MortalityIndex home"><img class="sf-brand-logo" src="/mi-logo.svg" alt="MortalityIndex" width="180" height="38" /></a>
        <nav class="sf-min-links" aria-label="Footer">
          ${links.map(([h, l]) => `<a href="${locHref(h)}">${t(l)}</a>`).join("")}
        </nav>
      </div>
      <div class="sf-min-bottom">
        <span class="sf-min-note">&copy; ${year} MortalityIndex &middot; ${t("Primary data: CDC, WHO, UN, NIH, IHME · A data-journalism project, not medical advice.")}</span>
        <span data-lang-slot></span>
        <a class="sf-min-studio" href="https://johnluke.com/work/mortality-index" target="_blank" rel="noopener" aria-label="Built by John Luke Studio">
          ${t("Built by")}
          <svg viewBox="0 0 53 53" fill="none" aria-hidden="true">
            <path d="M29.0752 7.51074H34.3993V44.4133H29.0752V7.51074Z" fill="currentColor"/>
            <path d="M18.2969 7.51074H23.621V44.4133H18.2969V7.51074Z" fill="currentColor"/>
            <path d="M45.1791 44.4124H39.8555V33.0596H45.1791V44.4124Z" fill="currentColor"/>
            <path d="M12.8344 44.4124H7.51074V33.0596H12.8344V44.4124Z" fill="currentColor"/>
          </svg>
        </a>
      </div>
    </div>
  `;

  // Auto-inject structured data on first footer render (covers every page)
  renderStructuredData();
}

// ---------- JSON-LD structured data (SEO) ----------
// Emits schema.org markup for: Organization + WebSite (global, with SearchAction),
// BreadcrumbList (based on nav depth), and WebPage/Article for the current page.
// Auto-runs from renderFooter() so every page gets it without per-page wiring.
function renderStructuredData(opts = {}) {
  if (document.querySelector('script[data-schema="mortalityindex"]')) return; // idempotent

  const SITE = "https://mortalityindex.com";
  const title = (document.querySelector("title")?.textContent || "MortalityIndex").trim();
  const description = document.querySelector('meta[name="description"]')?.content?.trim() || "";
  const canonical = document.querySelector('link[rel="canonical"]')?.href
    || (SITE + location.pathname);
  const ogImage = document.querySelector('meta[property="og:image"]')?.content || (SITE + "/og.png");
  const isHome = /\/(index\.html)?$/.test(location.pathname);

  const organization = {
    "@type": "Organization",
    "@id": SITE + "/#organization",
    "name": "MortalityIndex",
    "url": SITE + "/",
    "logo": { "@type": "ImageObject", "url": SITE + "/og.png" },
    "description": "A research project on the gap between what the news, research funding, and public attention focus on, and what actually ends human lives.",
    "sameAs": ["https://johnluke.com/work/mortality-index"]
  };

  const website = {
    "@type": "WebSite",
    "@id": SITE + "/#website",
    "url": SITE + "/",
    "name": "MortalityIndex",
    "description": "What we talk about vs what actually kills us. CDC, WHO, UN, NIH, IHME and SEER data on causes of death vs news coverage, research funding, and attention.",
    "publisher": { "@id": SITE + "/#organization" },
    "inLanguage": "en-US"
  };

  const page = {
    "@type": isHome ? "WebSite" : "WebPage",
    "@id": canonical + "#webpage",
    "url": canonical,
    "name": title,
    "description": description,
    "isPartOf": { "@id": SITE + "/#website" },
    "inLanguage": "en-US",
    "image": ogImage
  };

  // Article schema for deep-dive data pages (heuristic: has h1 + chart-cards)
  const hasCharts = document.querySelectorAll(".chart-card").length >= 2;
  const h1 = document.querySelector("h1")?.textContent?.trim();
  let article = null;
  if (!isHome && hasCharts && h1) {
    article = {
      "@type": "Article",
      "@id": canonical + "#article",
      "headline": title.length > 110 ? title.slice(0, 107) + "..." : title,
      "description": description,
      "url": canonical,
      "mainEntityOfPage": { "@id": canonical + "#webpage" },
      "image": ogImage,
      "author": {
        "@type": "Person",
        "name": "JOHNLUKE",
        "url": "https://johnluke.com/work/mortality-index"
      },
      "publisher": { "@id": SITE + "/#organization" },
      "datePublished": "2026-01-01",
      "dateModified": new Date().toISOString().slice(0, 10),
      "articleSection": "Data journalism",
      "about": opts.about || [
        { "@type": "Thing", "name": "Causes of death" },
        { "@type": "Thing", "name": "Public health" },
        { "@type": "Thing", "name": "Media bias" }
      ]
    };
  }

  // Breadcrumbs: Home > (hub) > current page
  const parts = location.pathname.split("/").filter(Boolean);
  const pageName = (parts[parts.length - 1] || "/").replace(".html", "");
  const breadcrumbItems = [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE + "/" }
  ];
  if (pageName.startsWith("death-vs") && pageName !== "death-vs") {
    breadcrumbItems.push({
      "@type": "ListItem", "position": 2, "name": "All comparisons", "item": SITE + "/death-vs/"
    });
    breadcrumbItems.push({ "@type": "ListItem", "position": 3, "name": h1 || title, "item": canonical });
  } else if (!isHome) {
    breadcrumbItems.push({ "@type": "ListItem", "position": 2, "name": h1 || title, "item": canonical });
  }
  const breadcrumbs = breadcrumbItems.length > 1 ? {
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbItems
  } : null;

  const graph = [organization, website, page];
  if (article) graph.push(article);
  if (breadcrumbs) graph.push(breadcrumbs);

  const payload = { "@context": "https://schema.org", "@graph": graph };

  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.dataset.schema = "mortalityindex";
  script.textContent = JSON.stringify(payload, null, 2);
  document.head.appendChild(script);
}

// ---------- Bubble chart (used by home + cancer subtypes + 2-col dive pages) ----------
// opts.columns: optional array of column keys in left-to-right order.
//   Defaults to the full 3-column layout. Pass e.g. ["deaths","funding"] for a
//   Deaths|Funding variant on death-vs-funding.html.
function renderBubbles(svgEl, dataset, opts = {}) {
  const svg = d3.select(svgEl);
  const containerWidth = svgEl.clientWidth;
  // Phones get their own drawing at true size: one labelled row per cause,
  // names on the left, the last column's values on the right.
  const small = containerWidth > 0 && containerWidth < 560;
  const W = small ? containerWidth : Math.max(680, containerWidth);
  const mobile = W < 760;

  const ALL_COLUMNS = [
    { key: "funding",  label: t("Funding"),       unit: opts.fundingUnit || t("US funding, approx $M/yr (NIH + charities)"), valueOf: d => d.funding,   fmt: d => fmt$(d.funding) },
    { key: "deaths",   label: t("Deaths"),        unit: opts.deathUnit   || t("US deaths, 2023 (CDC)"),                       valueOf: d => d.deaths,    fmt: d => d3.format(",")(d.deaths) },
    { key: "news",     label: t("News coverage"), unit: opts.newsUnit    || t("Share of coverage (Shen 2018 + est.)"),        valueOf: d => d.newsShare, fmt: d => d.newsShare.toFixed(1) + "%" }
  ];
  const byKey = Object.fromEntries(ALL_COLUMNS.map(c => [c.key, c]));
  const columnKeys = opts.columns && opts.columns.length ? opts.columns : ALL_COLUMNS.map(c => c.key);
  const columns = columnKeys.map(k => byKey[k]).filter(Boolean);
  const N = columns.length;
  // Datum display-name resolver. Defaults to locName() (main causes via MI_CAUSE_ES);
  // pages with their own taxonomy (e.g. cancer subtypes) pass opts.nameOf to override.
  const nameOf = (typeof opts.nameOf === "function") ? opts.nameOf : locName;

  svg.selectAll("*").remove();

  // Column x-positions. Pull 2-col positions slightly in from the edges so outside labels fit.
  const cx = small && N > 1
    ? columns.map((_, i) => N === 2 ? [W * 0.42, W - 82][i] : [W * 0.36, (W * 0.36 + W - 66) / 2, W - 66][i])
    : (N === 2)
    ? [W * 0.30, W * 0.70]
    : (N === 1)
      ? [W * 0.50]
      : [W * 0.18, W * 0.5, W * 0.82];

  const maxR = small ? (N === 3 ? 26 : 38) : mobile ? 48 : 72;
  const pitch = r => small ? Math.max(2 * r, 25) : 2 * r;
  const minR = 3;
  const scales = columns.map(col => {
    const maxV = d3.max(dataset, col.valueOf);
    return v => {
      if (!maxV || v <= 0) return minR * 0.6;
      const r = Math.sqrt(v / maxV) * maxR;
      return Math.max(r, minR);
    };
  });

  const sortKey = { deaths: "deaths", funding: "funding", news: "newsShare" }[opts.sort || "deaths"];
  const ordered = [...dataset].sort((a, b) => b[sortKey] - a[sortKey]);

  const positions = {};
  ordered.forEach(d => { positions[d.id] = {}; });

  const headerY = small ? 20 : 46;
  const startY = headerY + (small ? 28 : 70);

  // Pre-compute radii so H can match the actual stack height (no mobile dead space).
  const columnRadii = columns.map((col, ci) => ordered.map(d => scales[ci](col.valueOf(d))));
  const naturalTotalH = Math.max(
    ...columnRadii.map(radii => d3.sum(radii, pitch) + (radii.length - 1) * 4)
  );

  // 2-col layouts are shorter because bubbles stack denser and there's no middle col pressure.
  const maxH = mobile ? (N === 2 ? 1300 : 1500) : (N === 2 ? 950 : 1100);
  const H = opts.height || Math.min(maxH, Math.ceil(startY + naturalTotalH + 40));
  svg.attr("viewBox", `0 0 ${W} ${H}`).attr("width", "100%").attr("height", H);

  const endY = H - 40;

  columns.forEach((col, ci) => {
    const radii = columnRadii[ci];
    const totalH = d3.sum(radii, pitch) + (radii.length - 1) * 4;
    const available = endY - startY;
    const scale = Math.min(1, available / totalH);
    let y = startY;
    ordered.forEach((d, i) => {
      const r = radii[i] * scale, half = pitch(radii[i]) * scale / 2;
      y += half;
      positions[d.id][ci] = { y, r };
      y += half + 4 * scale;
    });
  });

  const g = svg.append("g");
  columns.forEach((col, ci) => {
    g.append("text").attr("class", "col-header").classed("small", small)
      .attr("x", small && ci === 0 ? cx[ci] + 24 : cx[ci]).attr("y", headerY)
      .attr("text-anchor", small && ci === 0 ? "end" : "middle")
      .text(small && col.key === "news" ? t("News") : col.label);
    if (!small) g.append("text").attr("class", "col-unit").attr("x", cx[ci]).attr("y", headerY + 16).attr("text-anchor", "middle").text(col.unit);
  });

  // Connecting lines: one cubic Bezier per adjacent column pair, concatenated.
  if (N >= 2) {
    const linesG = g.append("g").attr("class", "links");
    dataset.forEach(d => {
      const pts = columns.map((_, ci) => positions[d.id][ci]);
      linesG.append("path").attr("class", "link-line").attr("data-id", d.id).attr("d", bubbleLinkPath(cx, pts)).attr("stroke", d.color);
    });
  }

  const circlesG = g.append("g").attr("class", "circles");
  columns.forEach((col, ci) => {
    const isFirst  = ci === 0;
    const isLast   = ci === N - 1;
    const isMiddle = !isFirst && !isLast; // only possible when N >= 3
    ordered.forEach(d => {
      const p = positions[d.id][ci];
      const isDrillable = d.drill;
      const bubble = circlesG.append("g")
        .attr("class", "bubble" + (isDrillable ? " drillable" : ""))
        .attr("data-id", d.id)
        .attr("transform", `translate(${cx[ci]}, ${p.y})`)
        .on("mouseenter", (ev) => { if (!opts.pinned) highlight(svgEl, d.id); showTip(ev, d, col, ci, dataset, nameOf); })
        .on("mousemove", (ev) => moveTip(ev))
        .on("mouseleave", () => { if (!opts.pinned) unhighlight(svgEl); hideTip(); })
        .on("click", () => {
          if (isDrillable && opts.onDrill) { opts.onDrill(d); }
          else {
            opts.pinned = (opts.pinned === d.id) ? null : d.id;
            if (opts.pinned) highlight(svgEl, d.id); else unhighlight(svgEl);
          }
        });
      bubble.append("circle")
        .attr("r", p.r)
        .attr("fill", d.color)
        .attr("fill-opacity", 0.85)
        .attr("stroke", "#fff")
        .attr("stroke-opacity", isDrillable ? 0.6 : 0.15)
        .attr("stroke-width", isDrillable ? 2 : 1)
        .attr("stroke-dasharray", isDrillable ? "3 3" : null);

      if (small) {
        if (isFirst) {
          const name = nameOf(d), words = name.split(" ");
          let lines = [name];
          if (name.length > 15 && words.length > 1) {
            let best = Infinity;
            for (let i = 1; i < words.length; i++) {
              const pair = [words.slice(0, i).join(" "), words.slice(i).join(" ")];
              const len = Math.max(pair[0].length, pair[1].length);
              if (len < best) { best = len; lines = pair; }
            }
          }
          const text = bubble.append("text").attr("class", "label-text").attr("text-anchor", "end");
          lines.forEach((ln, i) => text.append("tspan").attr("x", -(maxR + 6)).attr("dy", i ? "1.05em" : (0.35 - (lines.length - 1) * 0.52) + "em").text(ln));
        } else if (isLast) {
          bubble.append("text").attr("class", "label-text").attr("x", p.r + 6).attr("dy", "0.35em").text(col.fmt(d));
        }
        return;
      }
      if (p.r > 14) {
        // Label placement:
        //   first column  → outside-left, right-anchored
        //   last column   → outside-right, left-anchored
        //   middle column → inside (3-col layouts only)
        let labelX, anchor, nameFill, valueFill, nameY, valueY;
        if (isMiddle) {
          const centerTextFill = isLightColor(d.color) ? "#111" : "#fff";
          labelX = 0; anchor = "middle";
          nameFill = valueFill = centerTextFill;
          nameY = 3; valueY = 15;
        } else if (isFirst) {
          labelX = -(p.r + 8); anchor = "end";
          nameFill = "#c9cdd6"; valueFill = undefined;
          nameY = -1; valueY = 12;
        } else {
          labelX = p.r + 8; anchor = "start";
          nameFill = "#c9cdd6"; valueFill = undefined;
          nameY = -1; valueY = 12;
        }
        // Inside a bubble, only write what fits; the outer columns and the tooltip carry the rest.
        const chord = 2 * p.r - 10, inside = !isMiddle ? "" : isLightColor(d.color) ? " inside dark" : " inside";
        if (isMiddle && Math.max(nameOf(d).length * 5.8, String(col.fmt(d)).length * 5.6) > chord) return;
        bubble.append("text").attr("class", "label-text" + inside).attr("x", labelX).attr("y", nameY).attr("text-anchor", anchor).attr("fill", nameFill).text(nameOf(d));
        bubble.append("text").attr("class", "label-text value" + inside).attr("x", labelX).attr("y", valueY).attr("text-anchor", anchor).attr("fill", valueFill).text(col.fmt(d));
      }
    });
  });

  moveBubbles(svgEl, { cx, positions, order: ordered.map(d => d.id), layout: [W, H, columnKeys.join()].join("|") });
}

function bubbleLinkPath(cx, pts) {
  let d = "";
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1], midX = (cx[i] + cx[i + 1]) / 2;
    d += `M ${cx[i] + a.r},${a.y} C ${midX},${a.y} ${midX},${b.y} ${cx[i + 1] - b.r},${b.y} `;
  }
  return d.trim();
}

// When a chart is re-sorted, each cause travels from its old rank to its new one.
// First draws, resizes and reduced-motion visitors get the final state directly.
function moveBubbles(svgEl, next) {
  const prev = svgEl.__bubbles;
  if (prev && prev.raf) cancelAnimationFrame(prev.raf);
  const state = svgEl.__bubbles = { layout: next.layout, y: {}, raf: 0 };
  next.order.forEach(id => { state.y[id] = next.cx.map((_, ci) => next.positions[id][ci].y); });

  if (!prev || prev.layout !== next.layout) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (next.order.every(id => prev.y[id] && prev.y[id].every((y, ci) => Math.abs(y - state.y[id][ci]) < 0.5))) return;

  const DURATION = 1100, STAGGER = 28;
  const total = DURATION + STAGGER * (next.order.length - 1);
  const links = new Map();
  svgEl.querySelectorAll(".link-line").forEach(el => links.set(el.dataset.id, el));
  const groups = new Map();
  svgEl.querySelectorAll(".bubble").forEach(el => {
    if (!groups.has(el.dataset.id)) groups.set(el.dataset.id, []);
    groups.get(el.dataset.id).push(el);
  });
  const items = next.order.map((id, i) => ({
    id, delay: i * STAGGER, from: prev.y[id] || state.y[id], to: state.y[id],
    r: next.cx.map((_, ci) => next.positions[id][ci].r), els: groups.get(id) || [], link: links.get(id)
  }));

  function draw(elapsed) {
    items.forEach(it => {
      const k = d3.easeCubicInOut(Math.min(1, Math.max(0, (elapsed - it.delay) / DURATION)));
      const pts = it.to.map((y, ci) => ({ y: it.from[ci] + (y - it.from[ci]) * k, r: it.r[ci] }));
      state.y[it.id] = pts.map(p => p.y);
      it.els.forEach((el, ci) => {
        el.setAttribute("transform", `translate(${next.cx[ci]}, ${pts[ci].y})`);
        // Labels step back while their bubble is passing others, then return.
        const far = Math.min(1, Math.abs(it.to[ci] - it.from[ci]) / 60);
        const fade = k < 1 ? String(1 - far * Math.min(1, 1.6 * Math.sin(Math.PI * k))) : "";
        el.querySelectorAll("text").forEach(label => { label.style.opacity = fade; });
      });
      if (it.link) it.link.setAttribute("d", bubbleLinkPath(next.cx, pts));
    });
  }
  const t0 = performance.now();
  draw(0);
  (function step() {
    const elapsed = performance.now() - t0;
    draw(elapsed);
    state.raf = elapsed < total ? requestAnimationFrame(step) : 0;
  })();
}

function isLightColor(hex) {
  const c = hex.replace("#", "");
  const r = parseInt(c.slice(0, 2), 16);
  const g = parseInt(c.slice(2, 4), 16);
  const b = parseInt(c.slice(4, 6), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) > 160;
}

function highlight(svgEl, id) {
  d3.select(svgEl).selectAll(".bubble").classed("faded", function() { return this.dataset.id !== id; });
  d3.select(svgEl).selectAll(".link-line").classed("faded", function() { return this.dataset.id !== id; });
  d3.select(svgEl).selectAll(".link-line").classed("active", function() { return this.dataset.id === id; });
}
function unhighlight(svgEl) {
  d3.select(svgEl).selectAll(".bubble").classed("faded", false);
  d3.select(svgEl).selectAll(".link-line").classed("faded", false).classed("active", false);
}

function showTip(ev, d, col, ci, dataset, nameOf) {
  const dName = (typeof nameOf === "function") ? nameOf(d) : locName(d);
  const rankDeaths = [...dataset].sort((a,b) => b.deaths - a.deaths).findIndex(x => x.id === d.id) + 1;
  const rankFund   = [...dataset].sort((a,b) => b.funding - a.funding).findIndex(x => x.id === d.id) + 1;
  const rankNews   = [...dataset].sort((a,b) => b.newsShare - a.newsShare).findIndex(x => x.id === d.id) + 1;
  const mismatchLabel = d.mismatch > 0.3
    ? `${t("Over-covered by")} ${Math.pow(10, d.mismatch).toFixed(1)}×`
    : d.mismatch < -0.3
      ? `${t("Under-covered")} (${(1 / Math.pow(10, d.mismatch)).toFixed(1)}× ${t("less coverage than deaths")})`
      : t("Roughly proportional");
  tooltip.innerHTML = `
    <h4 style="color:${d.color}">${dName}</h4>
    <div class="row"><span>${t("Deaths")}</span><span>${d3.format(",")(d.deaths)}</span></div>
    <div class="row"><span>${t("Funding")}</span><span>${fmt$(d.funding)}</span></div>
    <div class="row"><span>${t("News share")}</span><span>${d.newsShare.toFixed(1)}%</span></div>
    <div class="row muted"><span>${t("Rank · Deaths")}</span><span>#${rankDeaths}</span></div>
    <div class="row muted"><span>${t("Rank · Funding")}</span><span>#${rankFund}</span></div>
    <div class="row muted"><span>${t("Rank · News")}</span><span>#${rankNews}</span></div>
    <div class="mismatch" style="color:${d.mismatch > 0 ? "#c62828" : "#2e7d32"}">${mismatchLabel}</div>
    ${d.note ? `<div class="muted" style="margin-top:6px; font-size:11px;">${d.note}</div>` : ""}
    ${d.drill ? `<div class="drill">${t("Click to explore subtypes →")}</div>` : ""}
  `;
  tooltip.style.opacity = 1;
  moveTip(ev);
}
function moveTip(ev) {
  if (!tooltip) return;
  const pad = 16;
  let x = ev.clientX + pad, y = ev.clientY + pad;
  const rect = tooltip.getBoundingClientRect();
  if (x + rect.width > window.innerWidth) x = ev.clientX - rect.width - pad;
  if (y + rect.height > window.innerHeight) y = ev.clientY - rect.height - pad;
  tooltip.style.left = x + "px";
  tooltip.style.top = y + "px";
}
function hideTip() { if (tooltip) tooltip.style.opacity = 0; }

// ---------- Carousel ----------
function initCarousel(rootId, stats) {
  const root = document.getElementById(rootId);
  if (!root) return;
  const track = root.querySelector(".carousel-track");
  const dotsWrap = root.querySelector(".carousel-dots");
  const prevBtn = root.querySelector(".carousel-arrow.prev");
  const nextBtn = root.querySelector(".carousel-arrow.next");

  track.innerHTML = "";
  dotsWrap.innerHTML = "";
  stats.forEach((s, i) => {
    const slide = document.createElement("div");
    slide.className = "carousel-slide";
    if (s.color) slide.style.setProperty("--stat-color", s.color);
    slide.innerHTML = `
      <div class="stat-num">${s.num}</div>
      <div class="stat-body">
        <div class="stat-label">${s.label}</div>
        <div class="stat-head">${s.head}</div>
        <div class="stat-detail">${s.detail}</div>
      </div>`;
    track.appendChild(slide);
    const dot = document.createElement("button");
    dot.className = "carousel-dot" + (i === 0 ? " active" : "");
    dot.setAttribute("aria-label", "Go to stat " + (i + 1));
    dot.addEventListener("click", () => goTo(i, true));
    dotsWrap.appendChild(dot);
  });

  let idx = 0;
  let timer = null;
  function goTo(i, userInitiated) {
    idx = (i + stats.length) % stats.length;
    track.style.transform = `translateX(-${idx * 100}%)`;
    dotsWrap.querySelectorAll(".carousel-dot").forEach((d, di) => d.classList.toggle("active", di === idx));
    if (userInitiated) resetTimer();
  }
  function resetTimer() {
    clearInterval(timer);
    timer = setInterval(() => goTo(idx + 1, false), 6500);
  }
  prevBtn.addEventListener("click", () => goTo(idx - 1, true));
  nextBtn.addEventListener("click", () => goTo(idx + 1, true));
  root.addEventListener("mouseenter", () => clearInterval(timer));
  root.addEventListener("mouseleave", resetTimer);
  resetTimer();
}

// ---------- Horizontal dual-bar chart (deaths vs other metric, log-scaled) ----------
// items: [{ id, name, color, left, right }], units: { left, right }, fmt: { left, right }
function renderDualBars(containerId, items, opts = {}) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = "";

  const fmtL = opts.fmt?.left  || (v => d3.format(",")(v));
  const fmtR = opts.fmt?.right || (v => d3.format(",")(v));

  const maxL = d3.max(items, d => d.left);
  const maxR = d3.max(items, d => d.right);
  const minL = d3.min(items, d => d.left)  || 1;
  const minR = d3.min(items, d => d.right) || 1;
  const logL = v => {
    if (!v) return 0;
    const lo = Math.log10(minL), hi = Math.log10(maxL);
    return 6 + ((Math.log10(v) - lo) / (hi - lo)) * 92;
  };
  const logR = v => {
    if (!v) return 0;
    const lo = Math.log10(minR), hi = Math.log10(maxR);
    return 6 + ((Math.log10(v) - lo) / (hi - lo)) * 92;
  };

  // Header row
  const header = document.createElement("div");
  header.className = "dual-header";
  header.innerHTML = `
    <div class="dual-header-name"></div>
    <div class="dual-header-side left">${opts.units?.left || t("Deaths")}</div>
    <div class="dual-header-side right">${opts.units?.right || t("Other")}</div>
  `;
  container.appendChild(header);

  items.forEach(d => {
    const row = document.createElement("div");
    row.className = "dual-row";
    row.innerHTML = `
      <div class="dual-name" style="color:${d.color}">${locName(d)}</div>
      <div class="dual-bar-wrap left">
        <div class="dual-bar" style="width:${logL(d.left)}%; background:${d.color}; margin-left:auto;"></div>
        <span class="dual-value">${fmtL(d.left)}</span>
      </div>
      <div class="dual-bar-wrap right">
        <div class="dual-bar" style="width:${logR(d.right)}%; background:${d.color};"></div>
        <span class="dual-value">${fmtR(d.right)}</span>
      </div>
    `;
    container.appendChild(row);
  });
}

// ---------- Cohort comparison (stacked horizontal bars) ----------
// Top bar is an abstract "cohort" (e.g. US births); bottom is deaths segmented by cause.
function renderCohortBar(svgEl, opts) {
  const svg = d3.select(svgEl);
  svg.selectAll("*").remove();
  const containerWidth = svgEl.clientWidth || 1100;
  const W = Math.max(600, containerWidth);
  const rowH = 72;
  const gap = 28;
  const labelW = 150;
  const barOffset = labelW + 20;
  const barW = W - barOffset - 24;
  const H = rowH * 2 + gap + 120;
  svg.attr("viewBox", `0 0 ${W} ${H}`).attr("width", "100%").attr("height", H);

  const rowMax = Math.max(
    opts.rows[0].value || d3.sum(opts.rows[0].segments || [], s => s.value),
    opts.rows[1].value || d3.sum(opts.rows[1].segments || [], s => s.value)
  );

  opts.rows.forEach((row, ri) => {
    const y = 46 + ri * (rowH + gap);
    const totalVal = row.value || d3.sum(row.segments || [], s => s.value);
    const barTotal = (totalVal / rowMax) * barW;

    // Label block (right-aligned into label column)
    svg.append("text").attr("class", "cb-label").attr("x", labelW).attr("y", y + 10).attr("text-anchor", "end").text(row.label);
    svg.append("text").attr("class", "cb-sublabel").attr("x", labelW).attr("y", y + 30).attr("text-anchor", "end").text(row.sublabel || "");
    svg.append("text").attr("class", "cb-value").attr("x", labelW).attr("y", y + 58).attr("text-anchor", "end").text(row.valueLabel || d3.format(",")(totalVal));

    if (row.segments && row.segments.length) {
      let x = barOffset;
      row.segments.forEach(seg => {
        const w = (seg.value / rowMax) * barW;
        svg.append("rect").attr("x", x).attr("y", y).attr("width", w).attr("height", rowH)
          .attr("fill", seg.color).attr("fill-opacity", 0.88)
          .attr("stroke", "#16181d").attr("stroke-width", 1);
        if (w > 60) {
          svg.append("text").attr("x", x + 8).attr("y", y + 18).attr("class", "cb-seg-label").text(seg.name);
          svg.append("text").attr("x", x + 8).attr("y", y + 34).attr("class", "cb-seg-value").text(d3.format(",")(seg.value));
        } else if (w > 12) {
          svg.append("text").attr("x", x + w / 2).attr("y", y + rowH + 14).attr("class", "cb-seg-label tiny").attr("text-anchor", "middle").text(seg.name);
        }
        x += w;
      });
    } else {
      svg.append("rect").attr("x", barOffset).attr("y", y).attr("width", barTotal).attr("height", rowH)
        .attr("fill", row.color || "#3b82f6").attr("fill-opacity", 0.88);
      svg.append("text").attr("x", barOffset + 12).attr("y", y + rowH / 2 + 4).attr("class", "cb-seg-label").text(row.barText || "");
    }
  });

  // Caption below
  if (opts.caption) {
    svg.append("text").attr("x", barOffset).attr("y", H - 20).attr("class", "cb-caption").text(opts.caption);
  }
}

// ---------- Waterfall chart (for population-growth page) ----------
// steps: [{ name, sublabel, value, color }]  value is signed; cumulative running total is drawn
function renderWaterfall(svgEl, steps) {
  const svg = d3.select(svgEl);
  svg.selectAll("*").remove();
  const containerWidth = svgEl.clientWidth || 1100;
  const W = Math.max(640, containerWidth);
  const H = 560;
  svg.attr("viewBox", `0 0 ${W} ${H}`).attr("width", "100%").attr("height", H);

  const margin = { top: 40, right: 30, bottom: 110, left: 80 };
  const chartH = H - margin.top - margin.bottom;

  let running = 0;
  const processed = steps.map(s => {
    const start = running;
    running += s.value;
    return { ...s, start, end: running, isTotal: s.isTotal };
  });

  const values = processed.flatMap(s => [s.start, s.end]);
  let maxV = d3.max(values);
  let minV = Math.min(d3.min(values), 0);
  const pad = (maxV - minV) * 0.08;
  maxV += pad; minV -= pad;
  const y = v => margin.top + chartH * (1 - (v - minV) / (maxV - minV));

  const stepW = (W - margin.left - margin.right) / processed.length;
  const barW = stepW * 0.62;

  // Gridlines
  const grid = svg.append("g").attr("class", "wf-grid");
  const ticks = d3.ticks(minV, maxV, 6);
  ticks.forEach(t => {
    grid.append("line").attr("x1", margin.left).attr("x2", W - margin.right).attr("y1", y(t)).attr("y2", y(t)).attr("stroke", "#1b1e24");
    grid.append("text").attr("x", margin.left - 10).attr("y", y(t) + 4).attr("text-anchor", "end").attr("class", "wf-tick").text(d3.format(",")(t));
  });
  // Zero line
  svg.append("line").attr("x1", margin.left).attr("x2", W - margin.right).attr("y1", y(0)).attr("y2", y(0))
    .attr("stroke", "#3c4150").attr("stroke-dasharray", "3 3");

  processed.forEach((s, i) => {
    const cx = margin.left + i * stepW + stepW / 2;
    const startY = s.isTotal ? y(0) : y(s.start);
    const endY = s.isTotal ? y(s.end) : y(s.end);
    const top = Math.min(startY, endY);
    const bot = Math.max(startY, endY);
    const h = Math.max(bot - top, 2);

    svg.append("rect")
      .attr("x", cx - barW / 2).attr("y", top).attr("width", barW).attr("height", h)
      .attr("fill", s.color).attr("fill-opacity", 0.88)
      .attr("stroke", "#16181d").attr("stroke-width", 1);

    // Value label
    const isPositive = s.value >= 0;
    const labelY = s.isTotal ? top - 8 : (isPositive ? top - 8 : bot + 16);
    const valText = s.isTotal
      ? d3.format(",")(Math.round(s.end))
      : (isPositive ? "+" : "") + d3.format(",")(Math.round(s.value));
    svg.append("text").attr("x", cx).attr("y", labelY).attr("text-anchor", "middle")
      .attr("class", "wf-value").attr("fill", s.color).text(valText);

    // X-axis name
    const nameLines = s.name.split(" / ");
    nameLines.forEach((line, li) => {
      svg.append("text").attr("x", cx).attr("y", H - margin.bottom + 22 + li * 14)
        .attr("text-anchor", "middle").attr("class", "wf-name").text(line);
    });
    if (s.sublabel) {
      svg.append("text").attr("x", cx).attr("y", H - margin.bottom + 22 + nameLines.length * 14 + 4)
        .attr("text-anchor", "middle").attr("class", "wf-sublabel").text(s.sublabel);
    }

    // Connector line to the next bar
    if (i < processed.length - 1 && !processed[i + 1].isTotal) {
      const nextCx = margin.left + (i + 1) * stepW + stepW / 2;
      svg.append("line")
        .attr("x1", cx + barW / 2).attr("x2", nextCx - barW / 2)
        .attr("y1", y(s.end)).attr("y2", y(s.end))
        .attr("stroke", "#4b5161").attr("stroke-dasharray", "3 3");
    }
  });
}

// ---------- Mismatch bar chart ----------
function renderMismatch(containerId, dataset) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = "";
  const sorted = [...dataset].sort((a, b) => b.mismatch - a.mismatch);
  const maxAbs = d3.max(sorted, d => Math.abs(d.mismatch));
  sorted.forEach(d => {
    const pct = Math.abs(d.mismatch) / maxAbs;
    const width = pct * 48;
    const positive = d.mismatch >= 0;
    const ratio = Math.pow(10, d.mismatch);
    const times = x => x >= 100 ? d3.format(",")(Math.round(x)) : x.toFixed(1);
    const side = s => t(s).replace(" (coverage)", "");
    const scoreLabel = ratio >= 1 ? `${times(ratio)}× ${side("over (coverage)")}` : `${times(1 / ratio)}× ${side("under (coverage)")}`;
    const row = document.createElement("div");
    row.className = "mismatch-row";
    row.innerHTML = `
      <div class="name" style="color:${d.color}">${locName(d)}</div>
      <div class="mismatch-bar-container" style="position:relative;">
        <div style="position:absolute; left:50%; top:0; width:1px; height:100%; background:var(--line);"></div>
        <div class="mismatch-bar" style="
          position:absolute;
          ${positive ? `left:50%; width:${width}%;` : `right:50%; width:${width}%;`}
          background: ${positive ? 'var(--accent)' : 'var(--ink)'};
          justify-content: ${positive ? 'flex-start' : 'flex-end'};
          padding: 0 6px;
        "></div>
        <span class="mismatch-label" aria-hidden="true">${locName(d)}</span>
      </div>
      <div class="score">${scoreLabel}</div>
    `;
    container.appendChild(row);
  });

  // The in-bar name sits inside its bar when it fits and just past the end of
  // the bar, in ink, when it does not. (Phones hide it: the name is already in
  // the left column.)
  const placeLabels = () => container.querySelectorAll(".mismatch-bar-container").forEach(track => {
    const bar = track.querySelector(".mismatch-bar");
    const label = track.querySelector(".mismatch-label");
    const positive = bar.style.left !== "";
    const fits = label.offsetWidth + 12 <= bar.offsetWidth;
    const offset = `calc(50% + ${fits ? 6 : bar.offsetWidth + 6}px)`;
    label.classList.toggle("is-outside", !fits);
    label.style[positive ? "left" : "right"] = offset;
  });
  placeLabels();
  if (container.__labelObserver) container.__labelObserver.disconnect();
  if (typeof ResizeObserver !== "undefined") {
    container.__labelObserver = new ResizeObserver(placeLabels);
    container.__labelObserver.observe(container);
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(placeLabels);
}


/* ============================================================
   Source citation layer
   One registry of primary datasets, an auto-linker that turns the plain
   "Source: ..." notes already on the page into links to the dataset itself,
   and renderFigureMeta() for figures that also want download + cite controls.
   Self-runs on load, so every figure that names a source gets linked.
   ============================================================ */
var MI_SOURCES = [
  { kw: ["CDC WONDER"], name: "CDC WONDER, Underlying Cause of Death", url: "https://wonder.cdc.gov/ucd-icd10.html" },
  { kw: ["NCHS"], name: "CDC / National Center for Health Statistics", url: "https://www.cdc.gov/nchs/deaths.htm" },
  { kw: ["WHO Road Safety", "Road Safety"], name: "WHO Global Status Report on Road Safety 2023", url: "https://www.who.int/teams/social-determinants-of-health/safety-and-mobility/global-status-report-on-road-safety-2023" },
  { kw: ["WHO GHO", "WHO Mortality", "WHO"], name: "WHO Mortality Database / Global Health Observatory", url: "https://platform.who.int/mortality" },
  { kw: ["IHME", "Global Burden of Disease", "GBD"], name: "IHME Global Burden of Disease", url: "https://vizhub.healthdata.org/gbd-results/" },
  { kw: ["Our World in Data", "OWID"], name: "Our World in Data", url: "https://ourworldindata.org/causes-of-death" },
  { kw: ["NHTSA", "FARS"], name: "NHTSA Fatality Analysis Reporting System", url: "https://www-fars.nhtsa.dot.gov/" },
  { kw: ["NIH"], name: "NIH Estimates of Funding for Research Categories (RCDC)", url: "https://report.nih.gov/funding/categorical-spending" },
  { kw: ["SEER"], name: "NCI SEER Cancer Statistics", url: "https://seer.cancer.gov/statfacts/" },
  { kw: ["UNODC"], name: "UNODC Intentional Homicide statistics", url: "https://dataunodc.un.org/dp-intentional-homicide-victims" },
  { kw: ["UN WPP", "World Population Prospects", "WPP"], name: "UN World Population Prospects 2024", url: "https://population.un.org/wpp/" },
  { kw: ["World Bank", "WDI"], name: "World Bank World Development Indicators", url: "https://data.worldbank.org/" },
  { kw: ["World Prison Brief"], name: "World Prison Brief (ICPR, Birkbeck)", url: "https://www.prisonstudies.org/" },
  { kw: ["BJS"], name: "US Bureau of Justice Statistics", url: "https://bjs.ojp.gov/" },
  { kw: ["FBI UCR", "NIBRS", "UCR"], name: "FBI Uniform Crime Reporting / Crime Data Explorer", url: "https://cde.ucr.cjis.gov/" },
  { kw: ["Vera Institute", "Vera"], name: "Vera Institute of Justice", url: "https://www.vera.org/publications" },
  { kw: ["Shen 2018", "Shen"], name: "Owen Shen, causes of death vs. media coverage (2018)", url: "https://owenshen24.github.io/charting-death/" },
  { kw: ["American Heart Association", "AHA"], name: "American Heart Association", url: "https://www.heart.org/" },
  { kw: ["American Cancer Society", "ACS"], name: "American Cancer Society", url: "https://www.cancer.org/research.html" },
  { kw: ["CDC"], name: "US Centers for Disease Control and Prevention", url: "https://www.cdc.gov/" }
];

function miEscape(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/* Turn a source string into HTML with each recognised dataset name linked once. */
function miLinkSources(str) {
  if (!str) return "";
  var text = str;
  var slots = [];
  MI_SOURCES.forEach(function (s) {
    for (var i = 0; i < s.kw.length; i++) {
      var kw = s.kw[i].replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      var re = new RegExp("(^|[^A-Za-z0-9])(" + kw + ")(?![A-Za-z0-9])");
      var m = re.exec(text);
      if (m) {
        var tok = " " + slots.length + "";
        slots.push('<a href="' + s.url + '" target="_blank" rel="noopener" title="' + miEscape(s.name) + '">' + miEscape(m[2]) + "</a>");
        text = text.slice(0, m.index + m[1].length) + tok + text.slice(m.index + m[1].length + m[2].length);
        break;
      }
    }
  });
  text = miEscape(text);
  slots.forEach(function (a, i) { text = text.replace(" " + i + "", a); });
  return text;
}

/* Linkify the plain source notes already sitting on the page. Only touches
   pure-text, not-yet-linked elements, so it can never clobber real markup. */
function miAutolinkSources(root) {
  root = root || document;
  var nodes = Array.prototype.slice.call(
    root.querySelectorAll(".lc-src, .peer-source, .chart-src, .dx-stat .src, .embed-credit .src, [data-mi-source]"));
  Array.prototype.forEach.call(root.querySelectorAll(".sub, .lede.small, figcaption"), function (el) {
    var tx = (el.textContent || "").trim();
    if (/^(Source|Fuente)\b/i.test(tx)) nodes.push(el);
  });
  nodes.forEach(function (el) {
    if (!el || el.__miLinked) return;
    if (el.querySelector && el.querySelector("a")) { el.__miLinked = true; return; }
    for (var i = 0; i < el.childNodes.length; i++) { if (el.childNodes[i].nodeType === 1) return; }
    var linked = miLinkSources(el.textContent);
    if (linked && linked.indexOf("<a ") !== -1) { el.innerHTML = linked; el.__miLinked = true; }
  });
}

/* ---- per-figure meta: linked source + downloads + cite-this ---- */
function miPermalink(anchor) {
  var base = (location.origin && location.origin !== "null")
    ? location.origin + location.pathname
    : "https://mortalityindex.com" + location.pathname;
  return base + (anchor ? "#" + anchor : "");
}
function miPageTitle() {
  return (document.title || "").replace(/\s*[—-]\s*MortalityIndex\s*$/, "").trim();
}
function miCitation(anchor) {
  return 'John Luke, "' + miPageTitle() + '," MortalityIndex, ' + miPermalink(anchor) + '.';
}

function renderFigureMeta(target, opts) {
  opts = opts || {};
  var el = typeof target === "string" ? document.getElementById(target) : target;
  if (!el) return;
  var T = function (s) { return typeof t === "function" ? t(s) : s; };
  var parts = [];
  if (opts.source) parts.push('<span class="fm-src">' + T("Source:") + " " + miLinkSources(opts.source) + "</span>");
  var dl = [];
  if (opts.csv) dl.push('<a href="' + opts.csv + '" download>CSV</a>');
  if (opts.json) dl.push('<a href="' + opts.json + '" download>JSON</a>');
  if (dl.length) parts.push('<span class="fm-dl">' + T("Download:") + " " + dl.join(" &middot; ") + "</span>");
  parts.push('<button type="button" class="fm-cite-btn">' + T("Cite this") + "</button>");

  var wrap = document.createElement("div");
  wrap.className = "fig-meta";
  wrap.innerHTML = parts.join('<span class="fm-dot">&middot;</span>') +
    '<div class="fig-cite" hidden>' +
      '<div class="fig-cite-row"><span class="fig-cite-label">' + T("Citation") + '</span><code class="fig-cite-text"></code></div>' +
      '<div class="fig-cite-row"><span class="fig-cite-label">' + T("Permalink") + '</span><code class="fig-cite-perma"></code></div>' +
      '<button type="button" class="fig-cite-copy">' + T("Copy citation") + "</button>" +
    "</div>";
  el.appendChild(wrap);

  wrap.querySelector(".fig-cite-text").textContent = miCitation(opts.anchor);
  wrap.querySelector(".fig-cite-perma").textContent = miPermalink(opts.anchor);
  wrap.querySelector(".fm-cite-btn").addEventListener("click", function () {
    var p = wrap.querySelector(".fig-cite"); p.hidden = !p.hidden;
  });
  wrap.querySelector(".fig-cite-copy").addEventListener("click", async function () {
    var txt = wrap.querySelector(".fig-cite-text").textContent + "\n" + wrap.querySelector(".fig-cite-perma").textContent;
    try { await navigator.clipboard.writeText(txt); } catch (e) { try { document.execCommand("copy"); } catch (e2) {} }
    var b = this, o = b.textContent; b.textContent = T("Copied"); setTimeout(function () { b.textContent = o; }, 1500);
  });
}

/* run the auto-linker now and again after late-rendering charts inject notes */
if (typeof document !== "undefined") {
  var miRunAutolink = function () { try { miAutolinkSources(); } catch (e) {} };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", miRunAutolink);
  else miRunAutolink();
  window.addEventListener("load", function () { setTimeout(miRunAutolink, 900); });
}


/* ============================================================
   Bars: labels that do not fit move just past their bar, and bars
   grow in the first time their card scrolls into view.
   ============================================================ */
(function miBars() {
  if (typeof document === "undefined" || typeof MutationObserver === "undefined") return;
  function fit() {
    const bars = [...document.querySelectorAll(".fpd-bar-container > .fpd-bar:only-child")];
    bars.forEach(b => { b.classList.remove("spill"); b.querySelectorAll(".no-room").forEach(s => s.classList.remove("no-room")); });
    bars.map(b => {
      const s = b.querySelector("span");
      return [b, s && s.textContent.trim() && s.offsetWidth + 16 > b.clientWidth, s, s ? s.offsetWidth : 0];
    }).forEach(([b, over, s, w]) => {
      if (!over) return;
      const room = b.parentNode.clientWidth - b.offsetWidth;
      b.classList.add("spill");
      s.classList.toggle("no-room", w + 16 > room);
    });
  }
  let queued = false;
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; fit(); }); } };
  function start() {
    queue();
    window.addEventListener("resize", queue);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(queue);
    new MutationObserver(ms => {
      if (ms.some(m => [...m.addedNodes].some(n => n.nodeType === 1 && (n.matches(".fpd-row") || n.querySelector(".fpd-row"))))) queue();
    }).observe(document.body, { childList: true, subtree: true });
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add("grow"); io.unobserve(e.target);
      setTimeout(() => e.target.classList.remove("grow"), 1200);
    }), { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".chart-card").forEach(c => io.observe(c));
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
