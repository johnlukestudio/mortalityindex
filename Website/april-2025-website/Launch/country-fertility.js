// ------------------------------------------------------------------
// Country fertility + projection dataset
// Source: UN World Population Prospects 2024 (medium variant).
// TFR = 2023 total fertility rate (births per woman, period).
// pop2023 and pop2100 in millions. Replacement rate ≈ 2.1.
// Keys are ISO 3166-1 numeric codes (as strings) to match world-atlas topojson ids.
// ------------------------------------------------------------------
const REPLACEMENT_TFR = 2.1;

const countryFertility = {
  // --- East Asia (collapsing) ---
  "410": { name: "South Korea",     region: "East Asia",         tfr: 0.72, pop2023: 51.7,  pop2100: 21.0  },
  "158": { name: "Taiwan",          region: "East Asia",         tfr: 0.87, pop2023: 23.4,  pop2100: 11.5  },
  "156": { name: "China",           region: "East Asia",         tfr: 1.02, pop2023: 1410.7, pop2100: 633.0 },
  "392": { name: "Japan",           region: "East Asia",         tfr: 1.26, pop2023: 124.4, pop2100: 76.9  },
  "496": { name: "Mongolia",        region: "East Asia",         tfr: 2.80, pop2023: 3.4,   pop2100: 4.2   },
  "408": { name: "North Korea",     region: "East Asia",         tfr: 1.78, pop2023: 26.1,  pop2100: 20.4  },

  // --- Southeast Asia ---
  "702": { name: "Singapore",       region: "Southeast Asia",    tfr: 0.97, pop2023: 5.9,   pop2100: 4.3   },
  "704": { name: "Vietnam",         region: "Southeast Asia",    tfr: 1.94, pop2023: 98.9,  pop2100: 74.5  },
  "764": { name: "Thailand",        region: "Southeast Asia",    tfr: 1.30, pop2023: 71.8,  pop2100: 40.8  },
  "458": { name: "Malaysia",        region: "Southeast Asia",    tfr: 1.59, pop2023: 34.3,  pop2100: 31.5  },
  "608": { name: "Philippines",     region: "Southeast Asia",    tfr: 2.74, pop2023: 117.3, pop2100: 142.5 },
  "360": { name: "Indonesia",       region: "Southeast Asia",    tfr: 2.14, pop2023: 277.5, pop2100: 296.6 },
  "104": { name: "Myanmar",         region: "Southeast Asia",    tfr: 2.14, pop2023: 54.6,  pop2100: 52.1  },
  "116": { name: "Cambodia",        region: "Southeast Asia",    tfr: 2.28, pop2023: 16.9,  pop2100: 19.0  },
  "418": { name: "Laos",            region: "Southeast Asia",    tfr: 2.37, pop2023: 7.6,   pop2100: 8.7   },

  // --- South Asia ---
  "356": { name: "India",           region: "South Asia",        tfr: 1.98, pop2023: 1428.6, pop2100: 1533.0 },
  "586": { name: "Pakistan",        region: "South Asia",        tfr: 3.32, pop2023: 240.5, pop2100: 486.6 },
  "050": { name: "Bangladesh",      region: "South Asia",        tfr: 1.91, pop2023: 173.0, pop2100: 139.0 },
  "144": { name: "Sri Lanka",       region: "South Asia",        tfr: 1.99, pop2023: 21.9,  pop2100: 14.8  },
  "524": { name: "Nepal",           region: "South Asia",        tfr: 1.85, pop2023: 30.9,  pop2100: 25.7  },
  "004": { name: "Afghanistan",     region: "South Asia",        tfr: 4.47, pop2023: 42.2,  pop2100: 74.1  },

  // --- Middle East & North Africa ---
  "364": { name: "Iran",            region: "Middle East",       tfr: 1.69, pop2023: 89.2,  pop2100: 64.2  },
  "368": { name: "Iraq",            region: "Middle East",       tfr: 3.29, pop2023: 45.5,  pop2100: 80.4  },
  "682": { name: "Saudi Arabia",    region: "Middle East",       tfr: 2.43, pop2023: 36.9,  pop2100: 40.7  },
  "887": { name: "Yemen",           region: "Middle East",       tfr: 3.67, pop2023: 34.4,  pop2100: 58.1  },
  "760": { name: "Syria",           region: "Middle East",       tfr: 2.69, pop2023: 23.2,  pop2100: 27.0  },
  "400": { name: "Jordan",          region: "Middle East",       tfr: 2.68, pop2023: 11.3,  pop2100: 12.9  },
  "422": { name: "Lebanon",         region: "Middle East",       tfr: 2.06, pop2023: 5.4,   pop2100: 4.5   },
  "376": { name: "Israel",          region: "Middle East",       tfr: 2.89, pop2023: 9.2,   pop2100: 17.8  },
  "784": { name: "United Arab Emirates", region: "Middle East",  tfr: 1.20, pop2023: 9.5,   pop2100: 8.0   },
  "512": { name: "Oman",            region: "Middle East",       tfr: 2.61, pop2023: 4.7,   pop2100: 5.8   },
  "634": { name: "Qatar",           region: "Middle East",       tfr: 1.75, pop2023: 2.7,   pop2100: 3.3   },
  "414": { name: "Kuwait",          region: "Middle East",       tfr: 2.08, pop2023: 4.3,   pop2100: 4.6   },
  "792": { name: "Turkey",          region: "Middle East",       tfr: 1.62, pop2023: 85.8,  pop2100: 61.0  },
  "818": { name: "Egypt",           region: "North Africa",      tfr: 2.85, pop2023: 112.7, pop2100: 193.1 },
  "434": { name: "Libya",           region: "North Africa",      tfr: 2.48, pop2023: 6.9,   pop2100: 7.3   },
  "788": { name: "Tunisia",         region: "North Africa",      tfr: 2.04, pop2023: 12.5,  pop2100: 10.0  },
  "012": { name: "Algeria",         region: "North Africa",      tfr: 2.74, pop2023: 45.6,  pop2100: 53.6  },
  "504": { name: "Morocco",         region: "North Africa",      tfr: 2.31, pop2023: 37.8,  pop2100: 41.1  },

  // --- Sub-Saharan Africa (highest fertility) ---
  "729": { name: "Sudan",           region: "Sub-Saharan Africa", tfr: 4.54, pop2023: 48.1,  pop2100: 105.7 },
  "231": { name: "Ethiopia",        region: "Sub-Saharan Africa", tfr: 3.79, pop2023: 126.5, pop2100: 294.7 },
  "706": { name: "Somalia",         region: "Sub-Saharan Africa", tfr: 6.07, pop2023: 18.1,  pop2100: 74.4  },
  "404": { name: "Kenya",           region: "Sub-Saharan Africa", tfr: 3.32, pop2023: 55.1,  pop2100: 119.7 },
  "800": { name: "Uganda",          region: "Sub-Saharan Africa", tfr: 4.53, pop2023: 48.6,  pop2100: 125.9 },
  "834": { name: "Tanzania",        region: "Sub-Saharan Africa", tfr: 4.63, pop2023: 67.4,  pop2100: 205.0 },
  "710": { name: "South Africa",    region: "Sub-Saharan Africa", tfr: 2.24, pop2023: 60.4,  pop2100: 73.0  },
  "566": { name: "Nigeria",         region: "Sub-Saharan Africa", tfr: 5.14, pop2023: 223.8, pop2100: 477.4 },
  "562": { name: "Niger",           region: "Sub-Saharan Africa", tfr: 6.68, pop2023: 27.2,  pop2100: 117.5 },
  "466": { name: "Mali",            region: "Sub-Saharan Africa", tfr: 5.80, pop2023: 23.3,  pop2100: 80.6  },
  "148": { name: "Chad",            region: "Sub-Saharan Africa", tfr: 5.98, pop2023: 18.2,  pop2100: 66.3  },
  "686": { name: "Senegal",         region: "Sub-Saharan Africa", tfr: 3.97, pop2023: 17.8,  pop2100: 38.3  },
  "288": { name: "Ghana",           region: "Sub-Saharan Africa", tfr: 3.53, pop2023: 34.1,  pop2100: 67.7  },
  "384": { name: "Cote d'Ivoire",   region: "Sub-Saharan Africa", tfr: 4.30, pop2023: 28.9,  pop2100: 68.6  },
  "180": { name: "DR Congo",        region: "Sub-Saharan Africa", tfr: 6.07, pop2023: 102.3, pop2100: 431.1 },
  "024": { name: "Angola",          region: "Sub-Saharan Africa", tfr: 5.20, pop2023: 36.7,  pop2100: 118.9 },
  "508": { name: "Mozambique",      region: "Sub-Saharan Africa", tfr: 4.39, pop2023: 33.9,  pop2100: 105.6 },
  "120": { name: "Cameroon",        region: "Sub-Saharan Africa", tfr: 4.45, pop2023: 28.6,  pop2100: 84.7  },
  "716": { name: "Zimbabwe",        region: "Sub-Saharan Africa", tfr: 3.51, pop2023: 16.7,  pop2100: 35.5  },
  "450": { name: "Madagascar",      region: "Sub-Saharan Africa", tfr: 3.79, pop2023: 30.3,  pop2100: 67.4  },
  "894": { name: "Zambia",          region: "Sub-Saharan Africa", tfr: 4.27, pop2023: 20.6,  pop2100: 71.5  },
  "454": { name: "Malawi",          region: "Sub-Saharan Africa", tfr: 3.76, pop2023: 20.9,  pop2100: 49.8  },

  // --- Europe (sub-replacement almost everywhere) ---
  "826": { name: "United Kingdom",  region: "Europe",            tfr: 1.49, pop2023: 67.7,  pop2100: 71.9  },
  "250": { name: "France",          region: "Europe",            tfr: 1.68, pop2023: 64.8,  pop2100: 62.0  },
  "276": { name: "Germany",         region: "Europe",            tfr: 1.46, pop2023: 83.3,  pop2100: 69.0  },
  "380": { name: "Italy",           region: "Europe",            tfr: 1.24, pop2023: 58.9,  pop2100: 37.0  },
  "724": { name: "Spain",           region: "Europe",            tfr: 1.19, pop2023: 47.5,  pop2100: 31.2  },
  "620": { name: "Portugal",        region: "Europe",            tfr: 1.44, pop2023: 10.2,  pop2100: 7.2   },
  "528": { name: "Netherlands",     region: "Europe",            tfr: 1.43, pop2023: 17.6,  pop2100: 16.6  },
  "056": { name: "Belgium",         region: "Europe",            tfr: 1.55, pop2023: 11.7,  pop2100: 12.2  },
  "372": { name: "Ireland",         region: "Europe",            tfr: 1.54, pop2023: 5.1,   pop2100: 5.4   },
  "208": { name: "Denmark",         region: "Europe",            tfr: 1.50, pop2023: 5.9,   pop2100: 6.3   },
  "752": { name: "Sweden",          region: "Europe",            tfr: 1.45, pop2023: 10.6,  pop2100: 11.8  },
  "578": { name: "Norway",          region: "Europe",            tfr: 1.40, pop2023: 5.5,   pop2100: 6.1   },
  "246": { name: "Finland",         region: "Europe",            tfr: 1.32, pop2023: 5.5,   pop2100: 4.8   },
  "616": { name: "Poland",          region: "Europe",            tfr: 1.26, pop2023: 41.0,  pop2100: 23.2  },
  "203": { name: "Czechia",         region: "Europe",            tfr: 1.45, pop2023: 10.5,  pop2100: 8.4   },
  "040": { name: "Austria",         region: "Europe",            tfr: 1.41, pop2023: 9.0,   pop2100: 8.9   },
  "756": { name: "Switzerland",     region: "Europe",            tfr: 1.39, pop2023: 8.8,   pop2100: 10.1  },
  "300": { name: "Greece",          region: "Europe",            tfr: 1.32, pop2023: 10.3,  pop2100: 6.8   },
  "642": { name: "Romania",         region: "Europe",            tfr: 1.71, pop2023: 19.0,  pop2100: 12.2  },
  "348": { name: "Hungary",         region: "Europe",            tfr: 1.52, pop2023: 9.6,   pop2100: 7.1   },
  "643": { name: "Russia",          region: "Europe",            tfr: 1.50, pop2023: 144.4, pop2100: 113.5 },
  "804": { name: "Ukraine",         region: "Europe",            tfr: 0.99, pop2023: 36.7,  pop2100: 18.6  },
  "112": { name: "Belarus",         region: "Europe",            tfr: 1.39, pop2023: 9.5,   pop2100: 6.4   },

  // --- Americas ---
  "840": { name: "United States",   region: "Americas",          tfr: 1.62, pop2023: 334.9, pop2100: 394.5 },
  "124": { name: "Canada",          region: "Americas",          tfr: 1.31, pop2023: 39.6,  pop2100: 51.2  },
  "484": { name: "Mexico",          region: "Americas",          tfr: 1.82, pop2023: 128.5, pop2100: 116.0 },
  "076": { name: "Brazil",          region: "Americas",          tfr: 1.62, pop2023: 216.4, pop2100: 161.8 },
  "032": { name: "Argentina",       region: "Americas",          tfr: 1.94, pop2023: 45.8,  pop2100: 53.5  },
  "152": { name: "Chile",           region: "Americas",          tfr: 1.17, pop2023: 19.6,  pop2100: 14.8  },
  "170": { name: "Colombia",        region: "Americas",          tfr: 1.64, pop2023: 52.1,  pop2100: 44.5  },
  "604": { name: "Peru",            region: "Americas",          tfr: 2.17, pop2023: 34.4,  pop2100: 33.7  },
  "862": { name: "Venezuela",       region: "Americas",          tfr: 2.22, pop2023: 28.8,  pop2100: 25.2  },
  "218": { name: "Ecuador",         region: "Americas",          tfr: 1.99, pop2023: 18.2,  pop2100: 17.3  },
  "068": { name: "Bolivia",         region: "Americas",          tfr: 2.54, pop2023: 12.4,  pop2100: 14.6  },
  "600": { name: "Paraguay",        region: "Americas",          tfr: 2.43, pop2023: 6.9,   pop2100: 8.1   },
  "858": { name: "Uruguay",         region: "Americas",          tfr: 1.42, pop2023: 3.4,   pop2100: 3.4   },
  "192": { name: "Cuba",            region: "Americas",          tfr: 1.50, pop2023: 11.2,  pop2100: 6.2   },
  "214": { name: "Dominican Republic", region: "Americas",       tfr: 2.25, pop2023: 11.2,  pop2100: 11.5  },
  "332": { name: "Haiti",           region: "Americas",          tfr: 2.79, pop2023: 11.7,  pop2100: 13.1  },
  "320": { name: "Guatemala",       region: "Americas",          tfr: 2.35, pop2023: 17.8,  pop2100: 24.2  },
  "340": { name: "Honduras",        region: "Americas",          tfr: 2.31, pop2023: 10.6,  pop2100: 12.0  },

  // --- Oceania ---
  "036": { name: "Australia",       region: "Oceania",           tfr: 1.63, pop2023: 26.6,  pop2100: 37.5  },
  "554": { name: "New Zealand",     region: "Oceania",           tfr: 1.56, pop2023: 5.2,   pop2100: 6.5   },
  "598": { name: "Papua New Guinea", region: "Oceania",          tfr: 3.22, pop2023: 10.3,  pop2100: 20.8  }
};

// Enrich with derived fields
Object.entries(countryFertility).forEach(([iso, c]) => {
  c.iso = iso;
  c.replacementGap = c.tfr - REPLACEMENT_TFR;           // negative = below replacement
  c.replacementPct = c.tfr / REPLACEMENT_TFR;           // 1.0 = exactly replacing
  c.popChange = c.pop2100 - c.pop2023;                  // millions
  c.popChangePct = (c.pop2100 / c.pop2023 - 1) * 100;   // percent change by 2100
});

// Sorted lookup helpers
const countryList = Object.values(countryFertility);
const shrinkingCountries = [...countryList].filter(c => c.popChangePct < 0).sort((a, b) => a.popChangePct - b.popChangePct);
const growingCountries   = [...countryList].filter(c => c.popChangePct > 0).sort((a, b) => b.popChangePct - a.popChangePct);
