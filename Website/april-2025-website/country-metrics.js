// ------------------------------------------------------------------
// Country metrics dataset, the Atlas page.
// Seven overlays per country, keyed by ISO 3166-1 numeric (as strings)
// so the same world-atlas topojson ids work across Atlas + Replacement.
//
// Values are the most recent widely-published annual figures from
// standard sources, rounded to what's comparable across countries:
//
//   deathRate        crude deaths per 1,000 people/year          (WHO, UN DESA)
//   pm25             annual mean PM2.5, μg/m³                    (WHO AAP 2024; AQG = 5)
//   heatDeathsPerM   heat-related deaths per million/year        (Lancet Countdown 2024)
//   gdpPerCapita     GDP per capita, current USD                  (World Bank 2023)
//   homicideRate     intentional homicides per 100,000           (UNODC most recent)
//   workHoursYear    average annual hours worked per worker      (OECD + ILO)
//   lifeExpectancy   life expectancy at birth, years              (World Bank / UN WPP 2022)
// ------------------------------------------------------------------

const countryMetrics = {
  // --- East Asia ---
  "410": { name: "South Korea",     region: "East Asia",          deathRate: 6.0,  pm25: 18, heatDeathsPerM: 3,  gdpPerCapita: 33400, homicideRate: 0.6,  workHoursYear: 1874, lifeExpectancy: 83.6 },
  "158": { name: "Taiwan",          region: "East Asia",          deathRate: 8.0,  pm25: 16, heatDeathsPerM: 5,  gdpPerCapita: 32000, homicideRate: 0.8,  workHoursYear: 2006, lifeExpectancy: 80.9 },
  "156": { name: "China",           region: "East Asia",          deathRate: 7.4,  pm25: 32, heatDeathsPerM: 15, gdpPerCapita: 12720, homicideRate: 0.5,  workHoursYear: 2174, lifeExpectancy: 78.6 },
  "392": { name: "Japan",           region: "East Asia",          deathRate: 11.5, pm25: 10, heatDeathsPerM: 15, gdpPerCapita: 33800, homicideRate: 0.2,  workHoursYear: 1607, lifeExpectancy: 84.0 },
  "496": { name: "Mongolia",        region: "East Asia",          deathRate: 5.8,  pm25: 58, heatDeathsPerM: 5,  gdpPerCapita: 5046,  homicideRate: 7.5,  workHoursYear: 2100, lifeExpectancy: 70.9 },
  "408": { name: "North Korea",     region: "East Asia",          deathRate: 9.3,  pm25: 30, heatDeathsPerM: 5,  gdpPerCapita: 1400,  homicideRate: 4.5,  workHoursYear: 2600, lifeExpectancy: 73.3 },

  // --- Southeast Asia ---
  "702": { name: "Singapore",       region: "Southeast Asia",     deathRate: 5.5,  pm25: 16, heatDeathsPerM: 3,  gdpPerCapita: 82800, homicideRate: 0.2,  workHoursYear: 2238, lifeExpectancy: 83.0 },
  "704": { name: "Vietnam",         region: "Southeast Asia",     deathRate: 6.1,  pm25: 23, heatDeathsPerM: 10, gdpPerCapita: 4110,  homicideRate: 1.5,  workHoursYear: 2220, lifeExpectancy: 74.6 },
  "764": { name: "Thailand",        region: "Southeast Asia",     deathRate: 8.2,  pm25: 24, heatDeathsPerM: 15, gdpPerCapita: 7170,  homicideRate: 2.6,  workHoursYear: 2065, lifeExpectancy: 77.7 },
  "458": { name: "Malaysia",        region: "Southeast Asia",     deathRate: 5.0,  pm25: 18, heatDeathsPerM: 5,  gdpPerCapita: 11400, homicideRate: 2.2,  workHoursYear: 2238, lifeExpectancy: 74.9 },
  "608": { name: "Philippines",     region: "Southeast Asia",     deathRate: 6.3,  pm25: 15, heatDeathsPerM: 8,  gdpPerCapita: 3500,  homicideRate: 4.8,  workHoursYear: 2017, lifeExpectancy: 70.5 },
  "360": { name: "Indonesia",       region: "Southeast Asia",     deathRate: 6.4,  pm25: 30, heatDeathsPerM: 10, gdpPerCapita: 4940,  homicideRate: 0.4,  workHoursYear: 2024, lifeExpectancy: 68.3 },
  "104": { name: "Myanmar",         region: "Southeast Asia",     deathRate: 8.0,  pm25: 40, heatDeathsPerM: 30, gdpPerCapita: 1150,  homicideRate: 2.4,  workHoursYear: 2420, lifeExpectancy: 66.1 },
  "116": { name: "Cambodia",        region: "Southeast Asia",     deathRate: 5.8,  pm25: 26, heatDeathsPerM: 20, gdpPerCapita: 1760,  homicideRate: 2.7,  workHoursYear: 2456, lifeExpectancy: 70.1 },
  "418": { name: "Laos",            region: "Southeast Asia",     deathRate: 6.2,  pm25: 27, heatDeathsPerM: 15, gdpPerCapita: 2100,  homicideRate: 7.8,  workHoursYear: 2100, lifeExpectancy: 68.5 },

  // --- South Asia ---
  "356": { name: "India",           region: "South Asia",         deathRate: 9.2,  pm25: 53, heatDeathsPerM: 60, gdpPerCapita: 2485,  homicideRate: 2.9,  workHoursYear: 2117, lifeExpectancy: 72.0 },
  "586": { name: "Pakistan",        region: "South Asia",         deathRate: 7.2,  pm25: 72, heatDeathsPerM: 45, gdpPerCapita: 1505,  homicideRate: 3.8,  workHoursYear: 2300, lifeExpectancy: 67.3 },
  "050": { name: "Bangladesh",      region: "South Asia",         deathRate: 5.5,  pm25: 75, heatDeathsPerM: 40, gdpPerCapita: 2630,  homicideRate: 2.4,  workHoursYear: 2400, lifeExpectancy: 74.3 },
  "144": { name: "Sri Lanka",       region: "South Asia",         deathRate: 7.5,  pm25: 18, heatDeathsPerM: 10, gdpPerCapita: 3830,  homicideRate: 2.2,  workHoursYear: 2133, lifeExpectancy: 76.4 },
  "524": { name: "Nepal",           region: "South Asia",         deathRate: 6.1,  pm25: 44, heatDeathsPerM: 20, gdpPerCapita: 1340,  homicideRate: 2.1,  workHoursYear: 2180, lifeExpectancy: 70.5 },
  "004": { name: "Afghanistan",     region: "South Asia",         deathRate: 6.4,  pm25: 52, heatDeathsPerM: 30, gdpPerCapita: 370,   homicideRate: 4.0,  workHoursYear: 2400, lifeExpectancy: 63.0 },

  // --- Middle East ---
  "364": { name: "Iran",            region: "Middle East",        deathRate: 5.9,  pm25: 25, heatDeathsPerM: 35, gdpPerCapita: 4250,  homicideRate: 2.6,  workHoursYear: 2100, lifeExpectancy: 77.3 },
  "368": { name: "Iraq",            region: "Middle East",        deathRate: 4.5,  pm25: 48, heatDeathsPerM: 70, gdpPerCapita: 5500,  homicideRate: 8.8,  workHoursYear: 2200, lifeExpectancy: 73.0 },
  "682": { name: "Saudi Arabia",    region: "Middle East",        deathRate: 3.8,  pm25: 28, heatDeathsPerM: 85, gdpPerCapita: 27680, homicideRate: 1.2,  workHoursYear: 2100, lifeExpectancy: 78.2 },
  "887": { name: "Yemen",           region: "Middle East",        deathRate: 6.0,  pm25: 38, heatDeathsPerM: 40, gdpPerCapita: 700,   homicideRate: 6.7,  workHoursYear: 2200, lifeExpectancy: 66.6 },
  "760": { name: "Syria",           region: "Middle East",        deathRate: 4.9,  pm25: 34, heatDeathsPerM: 45, gdpPerCapita: 1000,  homicideRate: 3.5,  workHoursYear: 2100, lifeExpectancy: 72.7 },
  "400": { name: "Jordan",          region: "Middle East",        deathRate: 3.9,  pm25: 32, heatDeathsPerM: 30, gdpPerCapita: 4400,  homicideRate: 1.6,  workHoursYear: 2150, lifeExpectancy: 74.2 },
  "422": { name: "Lebanon",         region: "Middle East",        deathRate: 4.8,  pm25: 31, heatDeathsPerM: 20, gdpPerCapita: 4100,  homicideRate: 4.0,  workHoursYear: 2100, lifeExpectancy: 74.4 },
  "376": { name: "Israel",          region: "Middle East",        deathRate: 5.3,  pm25: 19, heatDeathsPerM: 15, gdpPerCapita: 54900, homicideRate: 2.6,  workHoursYear: 1884, lifeExpectancy: 82.4 },
  "784": { name: "United Arab Emirates", region: "Middle East",   deathRate: 1.7,  pm25: 40, heatDeathsPerM: 50, gdpPerCapita: 53700, homicideRate: 0.6,  workHoursYear: 2300, lifeExpectancy: 79.0 },
  "512": { name: "Oman",            region: "Middle East",        deathRate: 2.6,  pm25: 37, heatDeathsPerM: 60, gdpPerCapita: 22000, homicideRate: 0.5,  workHoursYear: 2200, lifeExpectancy: 74.0 },
  "634": { name: "Qatar",           region: "Middle East",        deathRate: 1.5,  pm25: 44, heatDeathsPerM: 55, gdpPerCapita: 82800, homicideRate: 0.5,  workHoursYear: 2300, lifeExpectancy: 81.1 },
  "414": { name: "Kuwait",          region: "Middle East",        deathRate: 2.9,  pm25: 38, heatDeathsPerM: 65, gdpPerCapita: 32200, homicideRate: 1.2,  workHoursYear: 2200, lifeExpectancy: 81.2 },
  "792": { name: "Turkey",          region: "Middle East",        deathRate: 5.4,  pm25: 22, heatDeathsPerM: 20, gdpPerCapita: 10700, homicideRate: 2.6,  workHoursYear: 1872, lifeExpectancy: 76.0 },

  // --- North Africa ---
  "818": { name: "Egypt",           region: "North Africa",       deathRate: 5.7,  pm25: 47, heatDeathsPerM: 50, gdpPerCapita: 3650,  homicideRate: 2.2,  workHoursYear: 2400, lifeExpectancy: 70.2 },
  "434": { name: "Libya",           region: "North Africa",       deathRate: 5.0,  pm25: 37, heatDeathsPerM: 60, gdpPerCapita: 6020,  homicideRate: 4.0,  workHoursYear: 2100, lifeExpectancy: 71.9 },
  "788": { name: "Tunisia",         region: "North Africa",       deathRate: 7.2,  pm25: 22, heatDeathsPerM: 25, gdpPerCapita: 3800,  homicideRate: 3.0,  workHoursYear: 2100, lifeExpectancy: 74.1 },
  "012": { name: "Algeria",         region: "North Africa",       deathRate: 4.9,  pm25: 28, heatDeathsPerM: 40, gdpPerCapita: 3690,  homicideRate: 1.4,  workHoursYear: 2100, lifeExpectancy: 77.1 },
  "504": { name: "Morocco",         region: "North Africa",       deathRate: 6.3,  pm25: 22, heatDeathsPerM: 20, gdpPerCapita: 3700,  homicideRate: 1.3,  workHoursYear: 2150, lifeExpectancy: 74.9 },

  // --- Sub-Saharan Africa ---
  "729": { name: "Sudan",           region: "Sub-Saharan Africa", deathRate: 7.2,  pm25: 43, heatDeathsPerM: 40, gdpPerCapita: 1150,  homicideRate: 6.5,  workHoursYear: 2400, lifeExpectancy: 66.0 },
  "231": { name: "Ethiopia",        region: "Sub-Saharan Africa", deathRate: 6.4,  pm25: 28, heatDeathsPerM: 25, gdpPerCapita: 1020,  homicideRate: 8.0,  workHoursYear: 2400, lifeExpectancy: 65.4 },
  "706": { name: "Somalia",         region: "Sub-Saharan Africa", deathRate: 9.8,  pm25: 33, heatDeathsPerM: 45, gdpPerCapita: 580,   homicideRate: 6.0,  workHoursYear: 2400, lifeExpectancy: 56.4 },
  "404": { name: "Kenya",           region: "Sub-Saharan Africa", deathRate: 5.7,  pm25: 17, heatDeathsPerM: 15, gdpPerCapita: 2080,  homicideRate: 4.9,  workHoursYear: 2100, lifeExpectancy: 62.0 },
  "800": { name: "Uganda",          region: "Sub-Saharan Africa", deathRate: 6.3,  pm25: 43, heatDeathsPerM: 15, gdpPerCapita: 1000,  homicideRate: 9.4,  workHoursYear: 2400, lifeExpectancy: 63.5 },
  "834": { name: "Tanzania",        region: "Sub-Saharan Africa", deathRate: 6.0,  pm25: 23, heatDeathsPerM: 10, gdpPerCapita: 1150,  homicideRate: 6.9,  workHoursYear: 2400, lifeExpectancy: 66.9 },
  "710": { name: "South Africa",    region: "Sub-Saharan Africa", deathRate: 9.1,  pm25: 25, heatDeathsPerM: 5,  gdpPerCapita: 6770,  homicideRate: 41.9, workHoursYear: 2000, lifeExpectancy: 62.3 },
  "566": { name: "Nigeria",         region: "Sub-Saharan Africa", deathRate: 11.5, pm25: 71, heatDeathsPerM: 30, gdpPerCapita: 2100,  homicideRate: 21.7, workHoursYear: 2400, lifeExpectancy: 53.6 },
  "562": { name: "Niger",           region: "Sub-Saharan Africa", deathRate: 7.5,  pm25: 78, heatDeathsPerM: 60, gdpPerCapita: 580,   homicideRate: 4.5,  workHoursYear: 2500, lifeExpectancy: 62.6 },
  "466": { name: "Mali",            region: "Sub-Saharan Africa", deathRate: 9.4,  pm25: 50, heatDeathsPerM: 50, gdpPerCapita: 830,   homicideRate: 11.8, workHoursYear: 2400, lifeExpectancy: 60.0 },
  "148": { name: "Chad",            region: "Sub-Saharan Africa", deathRate: 13.0, pm25: 89, heatDeathsPerM: 80, gdpPerCapita: 710,   homicideRate: 9.9,  workHoursYear: 2400, lifeExpectancy: 53.1 },
  "686": { name: "Senegal",         region: "Sub-Saharan Africa", deathRate: 5.1,  pm25: 40, heatDeathsPerM: 35, gdpPerCapita: 1640,  homicideRate: 4.9,  workHoursYear: 2200, lifeExpectancy: 67.7 },
  "288": { name: "Ghana",           region: "Sub-Saharan Africa", deathRate: 7.8,  pm25: 38, heatDeathsPerM: 25, gdpPerCapita: 2200,  homicideRate: 1.9,  workHoursYear: 2200, lifeExpectancy: 63.6 },
  "384": { name: "Cote d'Ivoire",   region: "Sub-Saharan Africa", deathRate: 9.3,  pm25: 36, heatDeathsPerM: 20, gdpPerCapita: 2500,  homicideRate: 4.4,  workHoursYear: 2200, lifeExpectancy: 58.9 },
  "180": { name: "DR Congo",        region: "Sub-Saharan Africa", deathRate: 10.8, pm25: 35, heatDeathsPerM: 15, gdpPerCapita: 580,   homicideRate: 13.5, workHoursYear: 2400, lifeExpectancy: 62.3 },
  "024": { name: "Angola",          region: "Sub-Saharan Africa", deathRate: 8.0,  pm25: 32, heatDeathsPerM: 25, gdpPerCapita: 2040,  homicideRate: 4.9,  workHoursYear: 2300, lifeExpectancy: 62.1 },
  "508": { name: "Mozambique",      region: "Sub-Saharan Africa", deathRate: 7.7,  pm25: 30, heatDeathsPerM: 30, gdpPerCapita: 560,   homicideRate: 6.2,  workHoursYear: 2300, lifeExpectancy: 59.3 },
  "120": { name: "Cameroon",        region: "Sub-Saharan Africa", deathRate: 8.9,  pm25: 55, heatDeathsPerM: 30, gdpPerCapita: 1680,  homicideRate: 5.9,  workHoursYear: 2300, lifeExpectancy: 60.3 },
  "716": { name: "Zimbabwe",        region: "Sub-Saharan Africa", deathRate: 7.5,  pm25: 22, heatDeathsPerM: 5,  gdpPerCapita: 1770,  homicideRate: 6.5,  workHoursYear: 2200, lifeExpectancy: 59.4 },
  "450": { name: "Madagascar",      region: "Sub-Saharan Africa", deathRate: 6.0,  pm25: 20, heatDeathsPerM: 10, gdpPerCapita: 530,   homicideRate: 7.7,  workHoursYear: 2300, lifeExpectancy: 64.5 },
  "894": { name: "Zambia",          region: "Sub-Saharan Africa", deathRate: 5.9,  pm25: 24, heatDeathsPerM: 5,  gdpPerCapita: 1300,  homicideRate: 5.8,  workHoursYear: 2300, lifeExpectancy: 62.6 },
  "454": { name: "Malawi",          region: "Sub-Saharan Africa", deathRate: 5.9,  pm25: 24, heatDeathsPerM: 5,  gdpPerCapita: 640,   homicideRate: 1.9,  workHoursYear: 2400, lifeExpectancy: 62.9 },

  // --- Europe ---
  "826": { name: "United Kingdom",  region: "Europe",             deathRate: 10.3, pm25: 10, heatDeathsPerM: 8,  gdpPerCapita: 45850, homicideRate: 1.2,  workHoursYear: 1532, lifeExpectancy: 80.9 },
  "250": { name: "France",          region: "Europe",             deathRate: 9.9,  pm25: 11, heatDeathsPerM: 15, gdpPerCapita: 40900, homicideRate: 1.3,  workHoursYear: 1511, lifeExpectancy: 82.3 },
  "276": { name: "Germany",         region: "Europe",             deathRate: 12.2, pm25: 11, heatDeathsPerM: 8,  gdpPerCapita: 48400, homicideRate: 0.9,  workHoursYear: 1343, lifeExpectancy: 80.7 },
  "380": { name: "Italy",           region: "Europe",             deathRate: 12.0, pm25: 15, heatDeathsPerM: 20, gdpPerCapita: 34800, homicideRate: 0.5,  workHoursYear: 1694, lifeExpectancy: 83.1 },
  "724": { name: "Spain",           region: "Europe",             deathRate: 9.9,  pm25: 10, heatDeathsPerM: 25, gdpPerCapita: 30100, homicideRate: 0.7,  workHoursYear: 1641, lifeExpectancy: 83.2 },
  "620": { name: "Portugal",        region: "Europe",             deathRate: 11.5, pm25: 8,  heatDeathsPerM: 20, gdpPerCapita: 24500, homicideRate: 0.8,  workHoursYear: 1719, lifeExpectancy: 80.6 },
  "528": { name: "Netherlands",     region: "Europe",             deathRate: 9.8,  pm25: 10, heatDeathsPerM: 10, gdpPerCapita: 52000, homicideRate: 0.7,  workHoursYear: 1427, lifeExpectancy: 81.7 },
  "056": { name: "Belgium",         region: "Europe",             deathRate: 10.3, pm25: 11, heatDeathsPerM: 10, gdpPerCapita: 49800, homicideRate: 1.7,  workHoursYear: 1586, lifeExpectancy: 81.6 },
  "372": { name: "Ireland",         region: "Europe",             deathRate: 6.7,  pm25: 8,  heatDeathsPerM: 5,  gdpPerCapita: 99000, homicideRate: 0.7,  workHoursYear: 1656, lifeExpectancy: 82.3 },
  "208": { name: "Denmark",         region: "Europe",             deathRate: 9.8,  pm25: 9,  heatDeathsPerM: 5,  gdpPerCapita: 67000, homicideRate: 1.0,  workHoursYear: 1380, lifeExpectancy: 81.4 },
  "752": { name: "Sweden",          region: "Europe",             deathRate: 9.1,  pm25: 6,  heatDeathsPerM: 8,  gdpPerCapita: 56400, homicideRate: 1.1,  workHoursYear: 1440, lifeExpectancy: 83.0 },
  "578": { name: "Norway",          region: "Europe",             deathRate: 8.2,  pm25: 7,  heatDeathsPerM: 3,  gdpPerCapita: 87000, homicideRate: 0.5,  workHoursYear: 1425, lifeExpectancy: 83.2 },
  "246": { name: "Finland",         region: "Europe",             deathRate: 10.5, pm25: 6,  heatDeathsPerM: 3,  gdpPerCapita: 50800, homicideRate: 1.1,  workHoursYear: 1520, lifeExpectancy: 81.6 },
  "616": { name: "Poland",          region: "Europe",             deathRate: 11.8, pm25: 17, heatDeathsPerM: 10, gdpPerCapita: 18700, homicideRate: 0.7,  workHoursYear: 1830, lifeExpectancy: 77.4 },
  "203": { name: "Czechia",         region: "Europe",             deathRate: 11.0, pm25: 15, heatDeathsPerM: 10, gdpPerCapita: 27200, homicideRate: 0.7,  workHoursYear: 1753, lifeExpectancy: 79.1 },
  "040": { name: "Austria",         region: "Europe",             deathRate: 9.8,  pm25: 12, heatDeathsPerM: 10, gdpPerCapita: 52100, homicideRate: 0.9,  workHoursYear: 1442, lifeExpectancy: 81.1 },
  "756": { name: "Switzerland",     region: "Europe",             deathRate: 8.6,  pm25: 10, heatDeathsPerM: 10, gdpPerCapita: 98000, homicideRate: 0.5,  workHoursYear: 1528, lifeExpectancy: 83.9 },
  "300": { name: "Greece",          region: "Europe",             deathRate: 12.0, pm25: 14, heatDeathsPerM: 25, gdpPerCapita: 20900, homicideRate: 0.9,  workHoursYear: 1886, lifeExpectancy: 80.1 },
  "642": { name: "Romania",         region: "Europe",             deathRate: 14.5, pm25: 16, heatDeathsPerM: 15, gdpPerCapita: 15800, homicideRate: 1.1,  workHoursYear: 1838, lifeExpectancy: 75.3 },
  "348": { name: "Hungary",         region: "Europe",             deathRate: 13.8, pm25: 14, heatDeathsPerM: 15, gdpPerCapita: 18800, homicideRate: 0.9,  workHoursYear: 1697, lifeExpectancy: 74.3 },
  "643": { name: "Russia",          region: "Europe",             deathRate: 13.7, pm25: 16, heatDeathsPerM: 20, gdpPerCapita: 13000, homicideRate: 6.8,  workHoursYear: 1874, lifeExpectancy: 71.0 },
  "804": { name: "Ukraine",         region: "Europe",             deathRate: 18.8, pm25: 17, heatDeathsPerM: 20, gdpPerCapita: 4830,  homicideRate: 6.2,  workHoursYear: 1830, lifeExpectancy: 70.9 },
  "112": { name: "Belarus",         region: "Europe",             deathRate: 13.0, pm25: 13, heatDeathsPerM: 15, gdpPerCapita: 6940,  homicideRate: 2.2,  workHoursYear: 1830, lifeExpectancy: 72.3 },

  // --- Americas ---
  "840": { name: "United States",   region: "Americas",           deathRate: 9.4,  pm25: 8,  heatDeathsPerM: 5,  gdpPerCapita: 76400, homicideRate: 6.3,  workHoursYear: 1811, lifeExpectancy: 77.5 },
  "124": { name: "Canada",          region: "Americas",           deathRate: 7.8,  pm25: 7,  heatDeathsPerM: 3,  gdpPerCapita: 53400, homicideRate: 2.2,  workHoursYear: 1685, lifeExpectancy: 82.6 },
  "484": { name: "Mexico",          region: "Americas",           deathRate: 6.2,  pm25: 18, heatDeathsPerM: 15, gdpPerCapita: 11000, homicideRate: 25.2, workHoursYear: 2226, lifeExpectancy: 75.0 },
  "076": { name: "Brazil",          region: "Americas",           deathRate: 6.9,  pm25: 11, heatDeathsPerM: 10, gdpPerCapita: 8900,  homicideRate: 21.8, workHoursYear: 1700, lifeExpectancy: 75.9 },
  "032": { name: "Argentina",       region: "Americas",           deathRate: 8.1,  pm25: 13, heatDeathsPerM: 10, gdpPerCapita: 13700, homicideRate: 4.6,  workHoursYear: 1660, lifeExpectancy: 76.1 },
  "152": { name: "Chile",           region: "Americas",           deathRate: 6.5,  pm25: 19, heatDeathsPerM: 5,  gdpPerCapita: 15400, homicideRate: 4.5,  workHoursYear: 1962, lifeExpectancy: 80.5 },
  "170": { name: "Colombia",        region: "Americas",           deathRate: 5.9,  pm25: 14, heatDeathsPerM: 8,  gdpPerCapita: 6600,  homicideRate: 25.7, workHoursYear: 1964, lifeExpectancy: 73.7 },
  "604": { name: "Peru",            region: "Americas",           deathRate: 5.7,  pm25: 26, heatDeathsPerM: 5,  gdpPerCapita: 6980,  homicideRate: 7.8,  workHoursYear: 2000, lifeExpectancy: 72.0 },
  "862": { name: "Venezuela",       region: "Americas",           deathRate: 8.0,  pm25: 17, heatDeathsPerM: 8,  gdpPerCapita: 3500,  homicideRate: 36.7, workHoursYear: 2000, lifeExpectancy: 72.4 },
  "218": { name: "Ecuador",         region: "Americas",           deathRate: 5.3,  pm25: 13, heatDeathsPerM: 5,  gdpPerCapita: 6390,  homicideRate: 45.0, workHoursYear: 2000, lifeExpectancy: 77.2 },
  "068": { name: "Bolivia",         region: "Americas",           deathRate: 6.5,  pm25: 20, heatDeathsPerM: 10, gdpPerCapita: 3500,  homicideRate: 4.2,  workHoursYear: 2000, lifeExpectancy: 66.0 },
  "600": { name: "Paraguay",        region: "Americas",           deathRate: 6.0,  pm25: 18, heatDeathsPerM: 10, gdpPerCapita: 5800,  homicideRate: 6.2,  workHoursYear: 2000, lifeExpectancy: 70.8 },
  "858": { name: "Uruguay",         region: "Americas",           deathRate: 9.9,  pm25: 10, heatDeathsPerM: 5,  gdpPerCapita: 20800, homicideRate: 11.2, workHoursYear: 1950, lifeExpectancy: 77.9 },
  "192": { name: "Cuba",            region: "Americas",           deathRate: 9.5,  pm25: 12, heatDeathsPerM: 10, gdpPerCapita: 9500,  homicideRate: 4.6,  workHoursYear: 1950, lifeExpectancy: 77.8 },
  "214": { name: "Dominican Republic", region: "Americas",        deathRate: 6.3,  pm25: 14, heatDeathsPerM: 10, gdpPerCapita: 10700, homicideRate: 12.3, workHoursYear: 2010, lifeExpectancy: 73.5 },
  "332": { name: "Haiti",           region: "Americas",           deathRate: 9.2,  pm25: 24, heatDeathsPerM: 20, gdpPerCapita: 1800,  homicideRate: 18.0, workHoursYear: 2100, lifeExpectancy: 63.2 },
  "320": { name: "Guatemala",       region: "Americas",           deathRate: 5.9,  pm25: 23, heatDeathsPerM: 10, gdpPerCapita: 5500,  homicideRate: 17.3, workHoursYear: 2000, lifeExpectancy: 69.2 },
  "340": { name: "Honduras",        region: "Americas",           deathRate: 5.1,  pm25: 27, heatDeathsPerM: 10, gdpPerCapita: 2900,  homicideRate: 35.8, workHoursYear: 2100, lifeExpectancy: 70.7 },

  // --- Oceania ---
  "036": { name: "Australia",       region: "Oceania",            deathRate: 6.5,  pm25: 8,  heatDeathsPerM: 10, gdpPerCapita: 65100, homicideRate: 0.9,  workHoursYear: 1707, lifeExpectancy: 83.3 },
  "554": { name: "New Zealand",     region: "Oceania",            deathRate: 7.5,  pm25: 6,  heatDeathsPerM: 5,  gdpPerCapita: 48700, homicideRate: 1.1,  workHoursYear: 1748, lifeExpectancy: 82.2 },
  "598": { name: "Papua New Guinea", region: "Oceania",           deathRate: 7.0,  pm25: 13, heatDeathsPerM: 10, gdpPerCapita: 2900,  homicideRate: 9.8,  workHoursYear: 2000, lifeExpectancy: 65.3 }
};

// Stamp iso onto each record for convenience
Object.entries(countryMetrics).forEach(([iso, c]) => { c.iso = iso; });

// ------------------------------------------------------------------
// Metric definitions, what the Atlas toggles cycle through.
//   key:   property on each country record
//   label: human label for the chip
//   unit:  short suffix used in legend + tooltip
//   color: low-value color, high-value color
//   note:  explainer shown under the map
// Direction: for every metric, higher = worse (redder).
// ------------------------------------------------------------------
const ATLAS_METRICS = [
  {
    key: "deathRate",
    label: "Death rate",
    short: "deaths per 1,000",
    unit: "per 1,000/yr",
    color: ["#d7e4f2", "#991B1B"],
    format: v => v.toFixed(1) + " / 1,000",
    note: "Crude deaths per 1,000 people per year. War (Ukraine), Gulf expat demographics (UAE, Qatar), and Eastern European age structure all distort this, read it next to each country's demographics."
  },
  {
    key: "pm25",
    label: "Air pollution (PM2.5)",
    short: "μg/m³ annual mean",
    unit: "μg/m³",
    color: ["#e0f2f1", "#1B5E20"],
    format: v => v + " μg/m³",
    note: "Annual mean fine-particulate exposure (WHO Ambient Air 2024). WHO's air quality guideline is 5 μg/m³. Bangladesh, Chad, India, Pakistan, all 10-15× that."
  },
  {
    key: "heatDeathsPerM",
    label: "Heat deaths",
    short: "per million/year",
    unit: "per million/yr",
    color: ["#fff3e0", "#C2410C"],
    format: v => v + " / million",
    note: "Heat-related deaths per million people per year (Lancet Countdown 2024). Gulf states and South Asia lead. Heat is among the fastest-rising mortality factors of the 21st century."
  },
  {
    key: "gdpPerCapita",
    label: "GDP per capita",
    short: "USD, inverted",
    unit: "USD",
    color: ["#3B0A45", "#FEF3C7"],
    format: v => "$" + v.toLocaleString(),
    note: "World Bank 2023 current USD. An overlay where higher is better, so dark means poor, light means rich. Poverty is the single strongest correlate with child + infectious-disease mortality.",
    invert: true,
    rankLabels: { high: "Richest (highest GDP per capita)", low: "Poorest (lowest GDP per capita)" },
    legendLabels: { lo: "poor", hi: "rich" }
  },
  {
    key: "homicideRate",
    label: "Homicide rate",
    short: "per 100,000",
    unit: "per 100k",
    color: ["#eef2ff", "#B91C1C"],
    format: v => v.toFixed(1) + " / 100k",
    note: "UNODC intentional homicides per 100,000 people. Latin America, the Caribbean, and parts of sub-Saharan Africa dominate. Japan, Singapore, most of Europe are rounding errors."
  },
  {
    key: "workHoursYear",
    label: "Annual work hours",
    short: "hours/worker/year",
    unit: "hours",
    color: ["#ecfdf5", "#7C2D12"],
    format: v => v.toLocaleString() + " hrs",
    note: "OECD + ILO average hours worked per employed person per year. Germany and the Netherlands sit around 1,350; Cambodia and Myanmar are near 2,450. Karoshi isn't just a Japanese word."
  },
  {
    key: "lifeExpectancy",
    label: "Life expectancy",
    short: "years at birth",
    unit: "years",
    color: ["#1e1b4b", "#F0FDF4"],
    format: v => v.toFixed(1) + " yrs",
    note: "World Bank / UN World Population Prospects 2022, life expectancy at birth, both sexes. Japan and Switzerland sit near 84; Chad and Nigeria sit near 53. Higher is better, Japan and Switzerland paint the darkest, Chad and Nigeria the lightest.",
    invert: true,
    rankLabels: { high: "Longest lives (highest life expectancy)", low: "Shortest lives (lowest life expectancy)" },
    legendLabels: { lo: "shorter lives", hi: "longer lives" }
  }
];

const atlasCountryList = Object.values(countryMetrics);
