// ------------------------------------------------------------------
// MortalityIndex — shared data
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
  const sumD = d3.sum(arr, d => d.deaths);
  const sumF = d3.sum(arr, d => d.funding);
  const sumN = d3.sum(arr, d => d.newsShare);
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

// Per-death funding (used on treatment + death pages)
causes.forEach(c => {
  c.perDeath = (c.funding * 1_000_000) / c.deaths;
  c.treatment = treatmentCosts[c.id];
  c.treatmentNote = treatmentNotes[c.id];
  c.ratio = c.perDeath / c.treatment;
});
