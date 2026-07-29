// ------------------------------------------------------------------
// Peer-country dataset, Tier 1 comparison set for disease & crime pages.
//
// TIER 1 = 25 OECD high-income countries with full ICD-10 vital
// registration, so cause-specific mortality is directly measured,
// not modeled. This is the "US vs. peer democracies" comparison set.
//
// One source per cause. Values intentionally rounded to the precision
// the source publishes. No synthesis: if a country isn't in a given
// source for a given cause, it's left out of that list entirely.
//
// Sources:
//   firearm        IHME Global Burden of Disease 2019 (age-standardized,
//                  all intents: homicide + suicide + accident + law enforce.)
//   suicide        WHO Global Health Observatory, 2019 age-standardized
//   homicide       UNODC Intentional Homicide dataset, most recent year
//   incarceration  World Prison Brief, 2022-2024 per 100k population
//   motor_vehicle  WHO Global Status Report on Road Safety 2023 (2021 data)
//   life_exp       World Bank World Development Indicators 2022
// ------------------------------------------------------------------

const PEER_TIER1 = [
  "United States", "Canada",
  "United Kingdom", "Ireland",
  "France", "Germany", "Italy", "Spain", "Portugal", "Greece",
  "Netherlands", "Belgium", "Austria", "Switzerland",
  "Sweden", "Norway", "Denmark", "Finland",
  "Poland", "Czechia",
  "Australia", "New Zealand",
  "Japan", "South Korea", "Israel"
];

const PEER_COUNTRIES = {
  meta: {
    tier: 1,
    label: "Tier 1 peer set",
    description: "OECD high-income countries with full ICD-10 vital registration.",
    countryCount: PEER_TIER1.length
  },

  // ----------------------------------------------------------------
  firearm: {
    label: "Firearm deaths",
    unit: "per 100,000",
    source: "IHME GBD 2019",
    source_url: "https://vizhub.healthdata.org/gbd-results/",
    note: "All intents combined (homicide + suicide + accident). Age-standardized.",
    values: {
      "United States": 11.7,
      "Finland":        3.2,
      "Austria":        2.8,
      "Switzerland":    2.6,
      "Greece":         2.7,
      "France":         2.2,
      "Canada":         2.1,
      "Czechia":        1.9,
      "Sweden":         1.5,
      "Israel":         1.4,
      "Italy":          1.1,
      "New Zealand":    1.1,
      "Portugal":       1.0,
      "Belgium":        1.0,
      "Norway":         1.0,
      "Denmark":        0.9,
      "Australia":      0.9,
      "Germany":        0.8,
      "Ireland":        0.8,
      "Netherlands":    0.5,
      "Spain":          0.5,
      "Poland":         0.3,
      "United Kingdom": 0.2,
      "South Korea":    0.05,
      "Japan":          0.02
    }
  },

  // ----------------------------------------------------------------
  suicide: {
    label: "Suicide",
    unit: "per 100,000",
    source: "WHO GHO 2019",
    source_url: "https://www.who.int/data/gho/data/themes/mental-health/suicide-rates",
    note: "Age-standardized suicide mortality rate, all methods.",
    values: {
      "South Korea":   21.2,
      "United States": 14.5,
      "Belgium":       13.9,
      "Finland":       13.4,
      "Sweden":        12.4,
      "France":        12.3,
      "Japan":         12.2,
      "Norway":        11.8,
      "New Zealand":   11.6,
      "Austria":       11.4,
      "Poland":        11.3,
      "Australia":     11.3,
      "Switzerland":   10.7,
      "Czechia":       10.6,
      "Canada":        10.3,
      "Netherlands":    9.9,
      "Denmark":        9.5,
      "Ireland":        8.6,
      "Germany":        8.3,
      "Portugal":       7.8,
      "United Kingdom": 6.9,
      "Spain":          5.3,
      "Israel":         5.2,
      "Italy":          4.3,
      "Greece":         3.6
    }
  },

  // ----------------------------------------------------------------
  homicide: {
    label: "Intentional homicide",
    unit: "per 100,000",
    source: "UNODC (most recent)",
    source_url: "https://dataunodc.un.org/dp-intentional-homicide-victims",
    note: "Intentional homicide victims, any means. Year varies 2021–2023 by country.",
    values: {
      "United States":   6.3,
      "Israel":          2.6,
      "Canada":          2.2,
      "Belgium":         1.7,
      "France":          1.3,
      "United Kingdom":  1.2,
      "New Zealand":     1.1,
      "Finland":         1.1,
      "Sweden":          1.1,
      "Denmark":         1.0,
      "Austria":         0.9,
      "Germany":         0.9,
      "Greece":          0.9,
      "Portugal":        0.8,
      "Australia":       0.8,
      "Ireland":         0.7,
      "Netherlands":     0.7,
      "Czechia":         0.7,
      "Poland":          0.7,
      "Spain":           0.7,
      "South Korea":     0.6,
      "Italy":           0.5,
      "Norway":          0.5,
      "Switzerland":     0.5,
      "Japan":           0.2
    }
  },

  // ----------------------------------------------------------------
  incarceration: {
    label: "Incarceration rate",
    unit: "per 100,000",
    source: "World Prison Brief",
    source_url: "https://www.prisonstudies.org/",
    note: "Prison population per 100,000 national population. Most recent figure (2022–2024).",
    values: {
      "United States":  541,
      "Israel":         234,
      "Poland":         194,
      "Czechia":        182,
      "Australia":      157,
      "New Zealand":    151,
      "United Kingdom": 136,
      "Portugal":       125,
      "Spain":          116,
      "France":         115,
      "Italy":          108,
      "South Korea":    108,
      "Canada":         104,
      "Austria":        101,
      "Belgium":        100,
      "Greece":          97,
      "Ireland":         94,
      "Sweden":          82,
      "Switzerland":     73,
      "Denmark":         71,
      "Germany":         67,
      "Netherlands":     59,
      "Norway":          54,
      "Finland":         51,
      "Japan":           37
    }
  },

  // ----------------------------------------------------------------
  motor_vehicle: {
    label: "Road traffic deaths",
    unit: "per 100,000",
    source: "WHO Road Safety 2023",
    source_url: "https://www.who.int/teams/social-determinants-of-health/safety-and-mobility/global-status-report-on-road-safety-2023",
    note: "Road traffic fatalities per 100,000, data year 2021.",
    values: {
      "United States":  12.9,
      "Greece":          6.4,
      "Poland":          6.4,
      "New Zealand":     6.4,
      "Portugal":        5.6,
      "South Korea":     5.5,
      "Czechia":         5.3,
      "Canada":          5.1,
      "Belgium":         5.0,
      "France":          4.9,
      "Austria":         4.9,
      "Australia":       4.8,
      "Italy":           4.7,
      "Finland":         4.0,
      "Germany":         3.7,
      "Netherlands":     3.5,
      "Israel":          3.5,
      "Spain":           3.4,
      "Ireland":         3.3,
      "Japan":           3.0,
      "United Kingdom":  2.9,
      "Denmark":         2.6,
      "Switzerland":     2.5,
      "Sweden":          2.2,
      "Norway":          1.6
    }
  },

  // ----------------------------------------------------------------
  life_exp: {
    label: "Life expectancy",
    unit: "years at birth",
    source: "World Bank WDI 2022",
    source_url: "https://data.worldbank.org/indicator/SP.DYN.LE00.IN",
    note: "Life expectancy at birth, total (years). Higher is better.",
    higherIsWorse: false,
    values: {
      "Japan":          84.0,
      "Switzerland":    83.9,
      "Norway":         83.3,
      "Spain":          83.2,
      "Australia":      83.2,
      "Italy":          83.0,
      "Sweden":         82.9,
      "South Korea":    82.7,
      "Ireland":        82.4,
      "France":         82.4,
      "Israel":         82.3,
      "New Zealand":    82.1,
      "Belgium":        81.9,
      "Finland":        81.8,
      "Netherlands":    81.7,
      "Austria":        81.5,
      "Denmark":        81.4,
      "Canada":         81.3,
      "Portugal":       81.1,
      "United Kingdom": 80.9,
      "Germany":        80.7,
      "Greece":         80.4,
      "United States":  77.5,
      "Poland":         77.4,
      "Czechia":        77.2
    }
  }
};

// Helper for pages/renderer.
function getPeerData(slug) {
  return PEER_COUNTRIES[slug] || null;
}
