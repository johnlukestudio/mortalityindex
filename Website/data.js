// ------------------------------------------------------------------
// MortalityIndex, shared data
// funding is in $M/yr (NIH categorical + charitable + federal non-NIH research).
// deaths: US 2023 (CDC NVSS) unless noted. newsShare: % of coverage
// (Shen 2018 + post-2018 estimates).
// ------------------------------------------------------------------
const causes = [
  { id: "heart",    name: "Heart disease",       deaths: 683491, funding: 2500, newsShare: 2.5,  color: "#C62828", note: "NIH $1.6B + AHA research ~$900M", drill: false },
  { id: "cancer",   name: "Cancer",              deaths: 619876, funding: 9000, newsShare: 14,   color: "#AD1457", note: "NIH NCI $7.6B + ACS & cancer charities ~$1.4B", drill: true },
  { id: "stroke",   name: "Stroke",              deaths: 166852, funding: 470,  newsShare: 1.0,  color: "#6A1B9A", note: "NIH $372M + AHA stroke ~$100M", drill: false },
  { id: "copd",     name: "COPD / lower resp.",  deaths: 145357, funding: 120,  newsShare: 0.5,  color: "#283593", note: "COPD Foundation adds ~$20M", drill: false },
  { id: "alz",      name: "Alzheimer's",         deaths: 116022, funding: 4250, newsShare: 1.5,  color: "#1565C0", note: "NIH $3.7B + Alzheimer's Assoc/private ~$550M", drill: false },
  { id: "overdose", name: "Drug overdose",       deaths: 105007, funding: 915,  newsShare: 3,    color: "#00838F", note: "NIH substance abuse ~$860M + charities", drill: false },
  { id: "diabetes", name: "Diabetes",            deaths: 94445,  funding: 1600, newsShare: 1,    color: "#2E7D32", note: "NIH $1.2B + ADA + JDRF ~$400M", drill: false },
  { id: "covid",    name: "COVID-19",            deaths: 76446,  funding: 1300, newsShare: 6,    color: "#558B2F", note: "2023 deaths; post-pandemic funding", drill: false },
  { id: "kidney",   name: "Kidney disease",      deaths: 57937,  funding: 770,  newsShare: 0.2,  color: "#9E9D24", note: "NIH $697M + NKF ~$70M", drill: false },
  { id: "suicide",  name: "Suicide",             deaths: 49476,  funding: 240,  newsShare: 10.8, color: "#EF6C00", note: "NIH $211M + AFSP ~$30M", drill: false },
  { id: "firearm",  name: "Firearm deaths",      deaths: 46728,  funding: 70,   newsShare: 9,    color: "#D84315", note: "total; includes suicide+homicide by firearm", drill: false },
  { id: "pneu",     name: "Pneumonia / flu",     deaths: 42000,  funding: 435,  newsShare: 3,    color: "#4E342E", note: "NIH $385M + $50M charities", drill: false },
  { id: "mvc",      name: "Motor vehicle",       deaths: 40901,  funding: 1000, newsShare: 2.5,  color: "#5D4037", note: "NHTSA research ~$1B; no NIH", drill: false },
  { id: "homicide", name: "Homicide",            deaths: 24849,  funding: 130,  newsShare: 22.8, color: "#616161", note: "NIH $30M + NIJ research ~$100M", drill: false },
  { id: "hiv",      name: "HIV/AIDS",            deaths: 5000,   funding: 3500, newsShare: 2.4,  color: "#37474F", note: "NIH $3B + AmFAR + Gates ~$500M", drill: false },
  { id: "terror",   name: "Terrorism (US)",      deaths: 16,     funding: 500,  newsShare: 35.6, color: "#1A1A1A", note: "2023 US-only; $500M research subset of ~$50B counterterrorism ops", drill: false },
  { id: "plane",    name: "Plane crashes (US)",  deaths: 10,     funding: 200,  newsShare: 0.8,  color: "#0277BD", note: "FAA safety research ~$200M", drill: false },
  { id: "shark",    name: "Shark attacks (US)",  deaths: 2,      funding: 1,    newsShare: 0.6,  color: "#0288D1", note: "marine biology research adjacent ~$1M", drill: false }
];

// Cancer subtype data (SEER 2023 deaths estimates; NCI + charity funding; estimated share of cancer news coverage).
// Colors follow official awareness ribbon colors per cause.
const cancerSubtypes = [
  { id: "lung",        name: "Lung & bronchus",     deaths: 127070, funding: 620,  newsShare: 8,  color: "#D1D5DB" }, // pearl/white
  { id: "colorectal",  name: "Colorectal",          deaths: 52550,  funding: 330,  newsShare: 6,  color: "#1D4ED8" }, // dark blue
  { id: "pancreatic",  name: "Pancreatic",          deaths: 50550,  funding: 245,  newsShare: 4,  color: "#9333EA" }, // purple
  { id: "breast",      name: "Breast",              deaths: 43170,  funding: 1250, newsShare: 32, color: "#EC4899" }, // pink
  { id: "prostate",    name: "Prostate",            deaths: 34700,  funding: 330,  newsShare: 3,  color: "#60A5FA" }, // light blue
  { id: "liver",       name: "Liver",               deaths: 29380,  funding: 200,  newsShare: 1,  color: "#10B981" }, // emerald green
  { id: "leukemia",    name: "Leukemia",            deaths: 23710,  funding: 546,  newsShare: 6,  color: "#FB923C" }, // orange (LLS)
  { id: "lymphoma",    name: "Non-Hodgkin lymph.",  deaths: 20180,  funding: 265,  newsShare: 2,  color: "#84CC16" }, // lime green
  { id: "brain",       name: "Brain/nervous",       deaths: 18990,  funding: 300,  newsShare: 2,  color: "#6B7280" }, // gray
  { id: "bladder",     name: "Bladder",             deaths: 16710,  funding: 115,  newsShare: 1,  color: "#EAB308" }, // yellow
  { id: "esophageal",  name: "Esophageal",          deaths: 16120,  funding: 30,   newsShare: 0.5, color: "#A5B4FC" }, // periwinkle
  { id: "kidney",      name: "Kidney/renal",        deaths: 14890,  funding: 180,  newsShare: 1,  color: "#EA580C" }, // dark orange
  { id: "ovarian",     name: "Ovarian",             deaths: 13270,  funding: 110,  newsShare: 3,  color: "#0D9488" }, // teal
  { id: "uterine",     name: "Uterine (endom.)",    deaths: 13030,  funding: 45,   newsShare: 1,  color: "#FDBA74" }, // peach
  { id: "stomach",     name: "Stomach",             deaths: 11130,  funding: 30,   newsShare: 0.3, color: "#C7D2FE" }, // pale periwinkle
  { id: "melanoma",    name: "Melanoma (skin)",     deaths: 7990,   funding: 130,  newsShare: 4,  color: "#1F2937" }, // black
  { id: "thyroid",     name: "Thyroid",             deaths: 2120,   funding: 25,   newsShare: 0.5, color: "#06B6D4" }, // cyan (teal/pink/blue tricolor)
  { id: "pediatric",   name: "Childhood cancers",   deaths: 1800,   funding: 570,  newsShare: 14, color: "#FBBF24" }  // gold
];

// Treatment cost per patient (annual or lifetime, approx USD). Used on Funding vs Treatment page.
const treatmentCosts = {
  heart: 20000, cancer: 150000, stroke: 40000, copd: 6000, alz: 50000,
  overdose: 20000, diabetes: 9000, covid: 3000, kidney: 90000, suicide: 15000,
  firearm: 150000, pneu: 10000, mvc: 85000, homicide: 60000, hiv: 30000,
  terror: 100000, plane: 200000, shark: 75000
};
const treatmentNotes = {
  heart: "avg annual cost, CVD patient", cancer: "avg lifetime per patient",
  stroke: "avg first-year cost", copd: "avg annual cost", alz: "avg annual care cost",
  overdose: "avg treatment episode", diabetes: "avg annual cost", covid: "avg treatment course",
  kidney: "dialysis annual cost", suicide: "mental-health episode cost",
  firearm: "lifetime medical, survivor", pneu: "typical hospitalization",
  mvc: "serious injury, lifetime", homicide: "ER+rehab, attempted",
  hiv: "avg annual ART cost", terror: "survivor medical, approx",
  plane: "survivor trauma, approx", shark: "survivor surgery + recovery"
};

// Carousel disparity stats. Each slide gets its own color appropriate to the cause
// (awareness-ribbon color or a tone that matches the story's emotional register).
const disparityStats = [
  {
    num: "~18,000×",
    label: "Terrorism · Over-covered",
    head: "Terrorism gets roughly 18,000 times more newspaper coverage than its US death toll would warrant.",
    detail: "16 US terrorism deaths in 2023, against ~35% of major-paper coverage of causes of death. The clearest example of the availability heuristic shaping what we fear.",
    color: "#DC2626"
  },
  {
    num: "$700,000",
    label: "HIV/AIDS · Per-death funding",
    head: "HIV/AIDS raises about $700,000 per US death, more than any other disease.",
    detail: "About $3.5B/yr against ~5,000 annual US deaths. The legacy of 1980s activism built a funding engine that persists even as antiretrovirals turned HIV into a manageable condition. COPD, which kills 145,000 Americans a year, gets $830 per death.",
    color: "#F59E0B"
  },
  {
    num: "1 : 43",
    label: "Homicide · Over-covered",
    head: "Homicide receives 43 times more news coverage than its share of deaths.",
    detail: "About 0.9% of US deaths, but over 22% of mortality-related newspaper coverage. (Shen et al., 2018)",
    color: "#7C3AED"
  },
  {
    num: "30% / 2.5%",
    label: "Heart disease · Under-covered",
    head: "Heart disease causes ~30% of US deaths. It gets 2 to 3% of the coverage.",
    detail: "Roughly one in three Americans dies of it. It barely makes the news. No celebrity walkathons, no ribbon colors, no viral campaigns.",
    color: "#E11D48"
  },
  {
    num: "$1,500",
    label: "Firearms · Per-death funding",
    head: "US firearm-injury research spends about $1,500 per firearm death.",
    detail: "~$70M in combined research funding against 46,728 firearm deaths. For comparison, Alzheimer's research works out to roughly $37,000 per death.",
    color: "#EA580C"
  },
  {
    num: "3× / 4×",
    label: "Breast vs. lung cancer",
    head: "Lung cancer kills roughly 3× as many Americans as breast cancer. Breast cancer gets roughly 4× the attention.",
    detail: "~127k lung cancer deaths vs. ~43k breast cancer deaths (SEER 2023). Breast cancer dominates cancer news coverage and charitable giving. Lung cancer carries stigma; breast cancer has Pink October.",
    color: "#EC4899"
  },
  {
    num: "2,700×",
    label: "Shark attacks · Over-covered",
    head: "Shark attacks average 1 to 2 US deaths a year and get roughly 2,700 times more coverage than deaths warrant.",
    detail: "Vending machines, lightning, and falling out of bed all kill more Americans than sharks. Sharks have a summer news cycle.",
    color: "#0EA5E9"
  },
  {
    num: "$31M",
    label: "Terrorism · Per-death spending",
    head: "Federal counterterrorism spending per US terrorism death is in the tens of millions.",
    detail: "The ~$500M in terrorism research alone works out to roughly $31M per death, before counting the ~$50B/yr in operational counterterrorism. Heart disease research: about $3,650 per death.",
    color: "#991B1B"
  }
];

// ------------------------------------------------------------------
// Shared computations
// ------------------------------------------------------------------
function computeShares(arr) {
  const sumD = arr.reduce((s, d) => s + (d.deaths || 0), 0);
  const sumF = arr.reduce((s, d) => s + (d.funding || 0), 0);
  const sumN = arr.reduce((s, d) => s + (d.newsShare || 0), 0);
  arr.forEach(d => {
    d.deathShare = d.deaths / sumD;
    d.fundingShare = d.funding / sumF;
    d.newsShareNorm = d.newsShare / sumN;
    d.mismatch = Math.log10((d.newsShareNorm + 1e-6) / (d.deathShare + 1e-6));
  });
  return { sumD, sumF, sumN };
}

computeShares(causes);
computeShares(cancerSubtypes);

// ------------------------------------------------------------------
// Curated anomaly pairs shown on the home page.
// Returning visitors see a different pair on each load. Each entry is
// written prose, not auto-generated, so tone stays consistent.
// ------------------------------------------------------------------
const anomalyHighlights = {
  over: [
    {
      cause: "Terrorism",
      ratio: "~18,000&times;",
      body: "16 US deaths in 2023 against roughly <strong>35% of all mortality-related news coverage</strong>. The canonical case of the availability heuristic: vivid, horrifying, politically potent events crowd out the slow killers.",
      linkHref: "/anomalies/",
      linkText: "See the full over-covered leaderboard &rarr;"
    },
    {
      cause: "Homicide",
      ratio: "~18&times;",
      body: "24,849 US deaths a year, about 1% of mortality, command <strong>22% of mortality news coverage</strong>. Local-news economics do most of the work: homicide is cheap to cover, algorithmically sticky, and reliably holds attention.",
      linkHref: "/homicide/",
      linkText: "Open the Homicide page &rarr;"
    },
    {
      cause: "Suicide",
      ratio: "~4&times;",
      body: "Suicide kills about 49,000 Americans a year and draws roughly <strong>11% of mortality news coverage</strong>, four times its share of deaths. The share is real but the frame is narrow: most coverage is celebrity or teen-focused, not the older-male majority of the toll.",
      linkHref: "/suicide/",
      linkText: "Open the Suicide page &rarr;"
    },
    {
      cause: "Shark attacks",
      ratio: "~340&times;",
      body: "2 US deaths a year. Roughly <strong>0.6% of mortality news coverage</strong>, less than heart disease. By share-of-deaths math, sharks are covered hundreds of times their body count. By nobody-you-know-has-died-of-shark math, infinitely.",
      linkHref: "/anomalies/",
      linkText: "See the full over-covered leaderboard &rarr;"
    }
  ],
  under: [
    {
      cause: "COPD &amp; chronic lower respiratory",
      ratio: "~1/15",
      body: "145,000 US deaths a year. The <strong>4th-leading cause of death</strong> in America. Covered at roughly one-fifteenth of its share of deaths. No ribbon color, no celebrity spokesperson, no awareness month.",
      linkHref: "/copd/",
      linkText: "Open the COPD page &rarr;"
    },
    {
      cause: "Heart disease",
      ratio: "~1/14",
      body: "683,000 US deaths a year. <strong>The leading cause of death in America.</strong> Chronic, slow, and diffuse: about 2.5% of mortality news coverage against 30% of the deaths.",
      linkHref: "/heart-disease/",
      linkText: "Open the Heart Disease page &rarr;"
    },
    {
      cause: "Stroke",
      ratio: "~1/9",
      body: "167,000 US deaths a year. The <strong>5th-leading cause of death</strong>. About 1% of mortality news coverage, less than the share devoted to plane crashes that kill ten people a year.",
      linkHref: "/stroke/",
      linkText: "Open the Stroke page &rarr;"
    },
    {
      cause: "Alzheimer's",
      ratio: "~1/4",
      body: "116,000 US deaths a year. Fully funded by NIH and philanthropy, yet it lives in the <strong>news shadow</strong>. A quarter of the coverage its death share would warrant. The research community has moved past what the newsroom covers.",
      linkHref: "/alzheimers/",
      linkText: "Open the Alzheimer's page &rarr;"
    }
  ]
};

// Per-death funding (used on treatment + death pages)
causes.forEach(c => {
  c.perDeath = (c.funding * 1_000_000) / c.deaths;
  c.treatment = treatmentCosts[c.id];
  c.treatmentNote = treatmentNotes[c.id];
  c.ratio = c.perDeath / c.treatment;
});

// ------------------------------------------------------------------
// Death vs Medical Spend
// Annual total US spend attributable to each cause ($M/yr).
// Blends direct medical costs (hospitalization, treatment, long-term care)
// with major disease-associated spending where it's clearly tracked.
// These are order-of-magnitude figures, see methodology.
// ------------------------------------------------------------------
const medicalSpend = {
  heart:    219000, // AHA/CDC heart disease + CVD direct medical
  cancer:   209000, // NCI 2020 national cancer spending
  stroke:    56000, // AHA stroke medical
  copd:      49000, // CDC COPD direct costs
  alz:      345000, // Alzheimer's Assoc 2023 (includes long-term care)
  overdose:  35000, // SAMHSA / NIDA direct treatment
  diabetes: 413000, // ADA 2022 total direct+indirect
  covid:     50000, // estimated post-acute treatment, 2023
  kidney:   130000, // USRDS, mostly Medicare dialysis
  suicide:   70000, // mental-health crisis & suicide-related medical
  firearm:    1000, // Everytown: direct medical from firearm injury
  pneu:      40000, // hospitalization for pneumonia/flu
  mvc:       30000, // NHTSA medical-only slice of $340B total crash cost
  homicide:    500, // direct medical for homicide victims
  hiv:       30000, // US ART + HIV care direct medical
  terror:       50, // survivor medical
  plane:        20, // survivor medical
  shark:         5  // survivor surgery
};
causes.forEach(c => {
  c.medSpend = medicalSpend[c.id] || 0;
  c.spendPerDeath = c.medSpend * 1_000_000 / c.deaths;
});

// ------------------------------------------------------------------
// Death vs Value of a Life
// Uses US DOT Value of Statistical Life (VSL), updated 2024: ~$13.2M.
// Each cause's "economic cost" = deaths × VSL. Compare against what
// we actually spend on research to prevent those deaths.
// ------------------------------------------------------------------
const VSL = 13_200_000; // US DOT 2024 guidance

causes.forEach(c => {
  c.vslCost = c.deaths * VSL;               // $ per year (huge number)
  c.fundingPerVSLDollar = (c.funding * 1_000_000) / c.vslCost; // <1 means under-funded vs lives lost
});

// ------------------------------------------------------------------
// Death vs Births / Population Growth
// 2023 US demographic baselines (CDC + Census).
// ------------------------------------------------------------------
const populationContext = {
  year:             2023,
  totalDeaths:      3090582, // CDC NVSS, all-cause
  totalBirths:      3596017, // CDC NCHS, provisional
  netMigration:     1130000, // Census 2023 estimate (net international)
  naturalIncrease:   505435, // births − all-cause deaths
  totalGrowth:      1635435  // births − deaths + net migration
};

causes.forEach(c => {
  c.pctOfBirths     = c.deaths / populationContext.totalBirths;
  c.pctOfPopGrowth  = c.deaths / populationContext.totalGrowth;
});

// ------------------------------------------------------------------
// Death vs Lost Lifetime Earnings / Death vs Taxes / Death vs End of Life / DALYs
// Per-cause economic fields derived from CDC age-at-death distributions,
// BLS median earnings, KFF Medicare last-year-of-life estimates, and
// IHME Global Burden of Disease DALY tables. All figures rounded to the
// precision available in the underlying sources.
// ------------------------------------------------------------------
// meanAge        : mean age at death (CDC WONDER, all-cause weighted).
// ypll65         : years of potential life lost before age 65 per death (CDC WISQARS).
// eolSpend       : average medical spend in final year of life per decedent,
//                  USD (KFF Medicare decedents adjusted by cause type).
// dalysThousand  : annual US DALYs in thousands (IHME GBD, US extract).
// lifeInsShare   : approximate share of US life insurance death benefits ($82B
//                  annual payouts per LIMRA) attributable to this cause, 0-1.
// ------------------------------------------------------------------
const economicByCause = {
  heart:    { meanAge: 77, ypll65: 1.6, eolSpend:  80000, dalysThousand: 17000, lifeInsShare: 0.24 },
  cancer:   { meanAge: 73, ypll65: 4.0, eolSpend: 120000, dalysThousand: 15200, lifeInsShare: 0.22 },
  stroke:   { meanAge: 80, ypll65: 1.0, eolSpend:  72000, dalysThousand:  3500, lifeInsShare: 0.05 },
  copd:     { meanAge: 78, ypll65: 1.5, eolSpend:  68000, dalysThousand:  3200, lifeInsShare: 0.04 },
  alz:      { meanAge: 85, ypll65: 0.3, eolSpend: 140000, dalysThousand:  2900, lifeInsShare: 0.02 },
  overdose: { meanAge: 41, ypll65: 25 , eolSpend:  10000, dalysThousand:  4200, lifeInsShare: 0.03 },
  diabetes: { meanAge: 73, ypll65: 3.2, eolSpend:  92000, dalysThousand:  3100, lifeInsShare: 0.04 },
  covid:    { meanAge: 76, ypll65: 2.0, eolSpend:  90000, dalysThousand:  2600, lifeInsShare: 0.03 },
  kidney:   { meanAge: 77, ypll65: 1.8, eolSpend: 120000, dalysThousand:  1500, lifeInsShare: 0.02 },
  suicide:  { meanAge: 46, ypll65: 19 , eolSpend:   5000, dalysThousand:  1800, lifeInsShare: 0.02 },
  firearm:  { meanAge: 42, ypll65: 22 , eolSpend:   5000, dalysThousand:  1700, lifeInsShare: 0.02 },
  pneu:     { meanAge: 82, ypll65: 1.0, eolSpend:  60000, dalysThousand:   900, lifeInsShare: 0.01 },
  mvc:      { meanAge: 44, ypll65: 21 , eolSpend:  30000, dalysThousand:  1600, lifeInsShare: 0.02 },
  homicide: { meanAge: 33, ypll65: 32 , eolSpend:   5000, dalysThousand:   920, lifeInsShare: 0.01 },
  hiv:      { meanAge: 55, ypll65: 10 , eolSpend:  80000, dalysThousand:   300, lifeInsShare: 0.004 },
  terror:   { meanAge: 37, ypll65: 28 , eolSpend:  20000, dalysThousand:     1, lifeInsShare: 0.0001 },
  plane:    { meanAge: 45, ypll65: 20 , eolSpend:   5000, dalysThousand:     1, lifeInsShare: 0.0001 },
  shark:    { meanAge: 30, ypll65: 35 , eolSpend:  50000, dalysThousand:     0, lifeInsShare: 0.00001 }
};

// BLS Occupational Employment and Wage Statistics 2023 median earnings, $.
const MEDIAN_EARNINGS = 59500;
// Combined federal + state + payroll effective rate for the median earner
// (Congressional Budget Office + Tax Foundation, 2023 incidence).
const TAX_RATE_EFFECTIVE = 0.30;
// US life insurance industry, total death-benefit payouts (LIMRA 2023, rounded).
const LIFE_INS_PAYOUTS_BN = 82;

causes.forEach(c => {
  const e = economicByCause[c.id] || { meanAge: null, ypll65: 0, eolSpend: 0, dalysThousand: 0, lifeInsShare: 0 };
  c.meanAge       = e.meanAge;
  c.ypll65        = e.ypll65;
  // Lost earnings per death, and national aggregate lost earnings ($M/yr).
  c.lostEarningsPerDeath = e.ypll65 * MEDIAN_EARNINGS;
  c.lostEarnings  = c.deaths * c.lostEarningsPerDeath / 1_000_000;
  // Lost taxes per death and aggregate ($M/yr).
  c.lostTaxesPerDeath = c.lostEarningsPerDeath * TAX_RATE_EFFECTIVE;
  c.lostTaxes     = c.deaths * c.lostTaxesPerDeath / 1_000_000;
  // End-of-life per decedent and aggregate final-year medical spend ($M/yr).
  c.eolPerDeath   = e.eolSpend;
  c.eolTotal      = c.deaths * c.eolPerDeath / 1_000_000;
  // DALYs: annual US years lost (thousands).
  c.dalysThousand = e.dalysThousand;
  // Life-insurance payouts: approximate $M/yr and per-death.
  c.lifeInsPayout = e.lifeInsShare * LIFE_INS_PAYOUTS_BN * 1000; // $M/yr
  c.lifeInsPerDeath = c.lifeInsPayout * 1_000_000 / c.deaths;     // $/death
});

// ------------------------------------------------------------------
// Pharmaceutical revenue by therapeutic area (US, 2023)
// IQVIA Institute, US therapeutic-area invoice prices. These map to
// the top mortality categories roughly (cardio covers heart+stroke, etc).
// Units: $ billions / year, US only.
// ------------------------------------------------------------------
const pharmaRevenue = [
  { area: "Oncology",           rev: 103, causeIds: ["cancer"],            color: "#AD1457" },
  { area: "Diabetes",           rev:  85, causeIds: ["diabetes"],          color: "#2E7D32" },
  { area: "Autoimmune",         rev:  56, causeIds: [],                    color: "#7C3AED" },
  { area: "Cardiovascular",     rev:  42, causeIds: ["heart", "stroke"],   color: "#C62828" },
  { area: "Mental health",      rev:  35, causeIds: ["suicide"],           color: "#EF6C00" },
  { area: "Respiratory",        rev:  31, causeIds: ["copd", "pneu"],      color: "#283593" },
  { area: "HIV antivirals",     rev:  26, causeIds: ["hiv"],               color: "#37474F" },
  { area: "Neurology (Alz etc)",rev:  24, causeIds: ["alz"],               color: "#1565C0" },
  { area: "Opioid / addiction", rev:   8, causeIds: ["overdose"],          color: "#00838F" }
];

// ------------------------------------------------------------------
// Federal spending priorities vs mortality burden (FY2023)
// Sources: OMB Budget, NIH RePORTER, CRS Reports, Statista (pharma subsidies).
// Units: $ billions / year.
// ------------------------------------------------------------------
const federalSpending = [
  { label: "Defense (DoD budget)",              amount: 842, color: "#6B7280", note: "FY2023 enacted" },
  { label: "Social Security",                   amount:1356, color: "#1565C0", note: "FY2023 outlays" },
  { label: "Medicare",                          amount: 839, color: "#C62828", note: "FY2023 outlays" },
  { label: "Medicaid",                          amount: 616, color: "#2E7D32", note: "FY2023 federal share" },
  { label: "Net interest on debt",              amount: 659, color: "#EF6C00", note: "FY2023, rising fast" },
  { label: "K-12 + higher ed (federal)",        amount: 297, color: "#0891B2", note: "DoED + Pell + loans" },
  { label: "Veterans affairs",                  amount: 303, color: "#7C3AED", note: "VA medical + benefits" },
  { label: "NIH (all research)",                amount:  48, color: "#16A34A", note: "FY2023 appropriation" },
  { label: "CDC (all activities)",              amount:   9, color: "#DB2777", note: "FY2023 appropriation" },
  { label: "Farm subsidies",                    amount:  30, color: "#A16207", note: "USDA commodity + crop ins." },
  { label: "Fossil-fuel subsidies (est.)",      amount:  20, color: "#1F2937", note: "CRS + Oil Change Intl, est." },
  { label: "NIH heart disease research",        amount:   1.6, color: "#C62828", note: "RePORTER 'Heart Disease'" },
  { label: "NIH cancer research (NCI)",         amount:   7.6, color: "#AD1457", note: "NCI FY2023" },
  { label: "NIH Alzheimer's research",          amount:   3.7, color: "#1565C0", note: "NIH Alzheimer's line" },
  { label: "CDC firearm injury research",       amount:   0.025, color: "#D84315", note: "~$25M since reinstated 2020" }
];

// ------------------------------------------------------------------
// Workplace fatalities (BLS Census of Fatal Occupational Injuries, 2023)
// Rates per 100,000 full-time equivalents. Absolute counts.
// ------------------------------------------------------------------
const workplaceData = {
  totalDeaths: 5283,           // BLS CFOI 2023
  totalFTEs:   160_000_000,    // civilian workforce (rough)
  overallRate: 3.5,             // per 100k FTEs, 2023
  oshaBudget:  632,             // $M FY2023 (OSHA appropriation)
  byIndustry: [
    { name: "Transportation & warehousing", deaths: 1620, fatalRate: 13.0, color: "#EF6C00" },
    { name: "Construction",                 deaths: 1069, fatalRate:  9.6, color: "#A16207" },
    { name: "Agriculture, forestry, fishing",deaths: 545, fatalRate: 20.1, color: "#166534" },
    { name: "Manufacturing",                deaths:  403, fatalRate:  2.6, color: "#1E3A8A" },
    { name: "Professional & business svcs", deaths:  364, fatalRate:  1.6, color: "#7C3AED" },
    { name: "Retail trade",                 deaths:  296, fatalRate:  1.9, color: "#0891B2" },
    { name: "Government",                   deaths:  516, fatalRate:  2.3, color: "#6B7280" },
    { name: "Leisure & hospitality",        deaths:  283, fatalRate:  1.7, color: "#DB2777" },
    { name: "Mining, oil & gas extraction", deaths:  114, fatalRate: 16.7, color: "#1F2937" },
    { name: "Other services",               deaths:   73, fatalRate:  1.7, color: "#334155" }
  ],
  byEvent: [
    { name: "Transportation incidents",        deaths: 1942, color: "#EF6C00" },
    { name: "Falls, slips, trips",             deaths:  885, color: "#A16207" },
    { name: "Contact with objects/equipment",  deaths:  744, color: "#1E3A8A" },
    { name: "Violence (homicide + suicide at work)", deaths: 740, color: "#C62828" },
    { name: "Exposure (harmful substances)",   deaths:  663, color: "#7C3AED" },
    { name: "Fires & explosions",              deaths:  148, color: "#DB2777" }
  ]
};

// ------------------------------------------------------------------
// End-of-life concentration (Medicare beneficiaries, KFF 2021-2023)
// ------------------------------------------------------------------
const endOfLifeContext = {
  medicareShareLastYear:   0.25, // ~25% of lifetime Medicare $ in last year of life
  medicareShareLastMonth:  0.10, // ~10% in last month
  avgLastYearSpend:        80000,// $ per Medicare decedent, last 12 months of life
  medicareTotalAnnual:     839,  // $B/yr FY2023
  medicareDecedents:      2_900_000 // annual Medicare decedents
};

// ------------------------------------------------------------------
// Death vs Gender
// 2023 US deaths by leading cause, split male vs female.
// Sources:
//   - CDC NCHS Data Brief 521 (Mortality in the United States, 2023):
//     per-sex percentages and sex totals.
//   - CDC Heart Disease Facts: direct sex-specific counts for heart disease.
//   - CDC WISQARS / CDC Suicide Facts: suicide and homicide sex splits.
//   - Alzheimer's Association 2024 Facts & Figures: Alzheimer's sex split.
// Methodology: where CDC publishes direct counts by sex, we use those.
// Where CDC publishes percentages and sex totals in the same release,
// we multiply through. Numbers are rounded to the nearest hundred.
// Male 2023 total deaths: 1,614,000. Female 2023 total deaths: 1,477,000.
// ------------------------------------------------------------------
const genderTotals = {
  maleTotal:   1614000, // CDC NCHS DB521
  femaleTotal: 1477000, // CDC NCHS DB521
  year: 2023
};

const genderData = [
  { id: "heart",    name: "Heart disease",       male: 376000, female: 305000, color: "#C62828" },
  { id: "cancer",   name: "Cancer",              male: 321000, female: 292000, color: "#AD1457" },
  { id: "stroke",   name: "Stroke",              male:  71000, female:  92000, color: "#6A1B9A" },
  { id: "copd",     name: "COPD / lower resp.",  male:  68000, female:  78000, color: "#283593" },
  { id: "alz",      name: "Alzheimer's",         male:  41000, female:  75000, color: "#1565C0" },
  { id: "diabetes", name: "Diabetes",            male:  55000, female:  40000, color: "#2E7D32" },
  { id: "suicide",  name: "Suicide",             male:  39600, female:   9900, color: "#EF6C00" },
  { id: "homicide", name: "Homicide",            male:  18300, female:   4500, color: "#616161" }
];
// Pre-compute share of sex-specific deaths for each row.
genderData.forEach(d => {
  d.maleShare   = d.male   / genderTotals.maleTotal;
  d.femaleShare = d.female / genderTotals.femaleTotal;
  d.ratio       = d.male / d.female; // >1 = skews male, <1 = skews female
});
