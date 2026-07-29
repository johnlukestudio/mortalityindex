// ------------------------------------------------------------------
// Country-level CRIME rates.
//
// homicide: intentional homicides per 100,000 population
//   source: UNODC (2025) via Our World in Data, indicator 1035032
//           https://ourworldindata.org/grapher/homicide-rate-unodc
//   year: most recent available per country (typically 2022–2024).
//   countries with data older than 2018 are excluded.
//
// incarceration: prison population rate per 100,000 (includes sentenced + pretrial)
//   source: Institute for Crime & Justice Policy Research (2026), World Prison Brief,
//           republished via OWID indicator 1146607
//           https://ourworldindata.org/grapher/prison-population-rate
//   year: most recent available per country (2018–2026); includes pre-trial detainees.
//
// robbery, aggravated_assault, burglary, motor_vehicle_theft,
// rape, drug_trafficking, sourced and populated in later passes.
//
// Keys inside .values are ISO 3166-1 numeric codes (matching world-atlas topojson).
// ------------------------------------------------------------------

const CRIME_WORLD = {
  homicide: {
    label: "Homicide rate (per 100,000)",
    year: "2018–2024 (most recent per country)",
    source: "UNODC 2025 via OWID",
    values: {
  "004": {
    "name": "Afghanistan",
    "rate": 4.03
  },
  "008": {
    "name": "Albania",
    "rate": 1.76
  },
  "012": {
    "name": "Algeria",
    "rate": 1.16
  },
  "016": {
    "name": "American Samoa",
    "rate": 0
  },
  "020": {
    "name": "Andorra",
    "rate": 2.58
  },
  "028": {
    "name": "Antigua and Barbuda",
    "rate": 10.72
  },
  "032": {
    "name": "Argentina",
    "rate": 4.49
  },
  "051": {
    "name": "Armenia",
    "rate": 2.21
  },
  "036": {
    "name": "Australia",
    "rate": 0.85
  },
  "040": {
    "name": "Austria",
    "rate": 0.88
  },
  "031": {
    "name": "Azerbaijan",
    "rate": 1.99
  },
  "044": {
    "name": "Bahamas",
    "rate": 32.2
  },
  "048": {
    "name": "Bahrain",
    "rate": 0.2
  },
  "050": {
    "name": "Bangladesh",
    "rate": 2.34
  },
  "052": {
    "name": "Barbados",
    "rate": 15.23
  },
  "112": {
    "name": "Belarus",
    "rate": 2.38
  },
  "056": {
    "name": "Belgium",
    "rate": 1.08
  },
  "084": {
    "name": "Belize",
    "rate": 28.06
  },
  "060": {
    "name": "Bermuda",
    "rate": 6.18
  },
  "064": {
    "name": "Bhutan",
    "rate": 2.47
  },
  "068": {
    "name": "Bolivia",
    "rate": 4.42
  },
  "070": {
    "name": "Bosnia and Herzegovina",
    "rate": 1.22
  },
  "072": {
    "name": "Botswana",
    "rate": 11.37
  },
  "076": {
    "name": "Brazil",
    "rate": 20.58
  },
  "100": {
    "name": "Bulgaria",
    "rate": 1.09
  },
  "120": {
    "name": "Cameroon",
    "rate": 6.76
  },
  "124": {
    "name": "Canada",
    "rate": 1.98
  },
  "132": {
    "name": "Cape Verde",
    "rate": 6.99
  },
  "136": {
    "name": "Cayman Islands",
    "rate": 4.37
  },
  "152": {
    "name": "Chile",
    "rate": 6.35
  },
  "156": {
    "name": "China",
    "rate": 0.5
  },
  "170": {
    "name": "Colombia",
    "rate": 24.91
  },
  "188": {
    "name": "Costa Rica",
    "rate": 17.75
  },
  "191": {
    "name": "Croatia",
    "rate": 0.67
  },
  "192": {
    "name": "Cuba",
    "rate": 4.46
  },
  "196": {
    "name": "Cyprus",
    "rate": 0.96
  },
  "203": {
    "name": "Czechia",
    "rate": 0.77
  },
  "208": {
    "name": "Denmark",
    "rate": 0.84
  },
  "212": {
    "name": "Dominica",
    "rate": 28.43
  },
  "214": {
    "name": "Dominican Republic",
    "rate": 10.92
  },
  "218": {
    "name": "Ecuador",
    "rate": 45.72
  },
  "222": {
    "name": "El Salvador",
    "rate": 7.9
  },
  "233": {
    "name": "Estonia",
    "rate": 1.54
  },
  "748": {
    "name": "Eswatini",
    "rate": 12.51
  },
  "242": {
    "name": "Fiji",
    "rate": 2.06
  },
  "246": {
    "name": "Finland",
    "rate": 0.98
  },
  "250": {
    "name": "France",
    "rate": 1.35
  },
  "254": {
    "name": "French Guiana",
    "rate": 13.39
  },
  "268": {
    "name": "Georgia",
    "rate": 2.03
  },
  "276": {
    "name": "Germany",
    "rate": 0.91
  },
  "288": {
    "name": "Ghana",
    "rate": 1.83
  },
  "292": {
    "name": "Gibraltar",
    "rate": 0
  },
  "300": {
    "name": "Greece",
    "rate": 0.84
  },
  "308": {
    "name": "Grenada",
    "rate": 13.67
  },
  "316": {
    "name": "Guam",
    "rate": 4.33
  },
  "320": {
    "name": "Guatemala",
    "rate": 23.37
  },
  "328": {
    "name": "Guyana",
    "rate": 19.12
  },
  "332": {
    "name": "Haiti",
    "rate": 41.15
  },
  "340": {
    "name": "Honduras",
    "rate": 31.44
  },
  "344": {
    "name": "Hong Kong",
    "rate": 0.38
  },
  "348": {
    "name": "Hungary",
    "rate": 0.72
  },
  "352": {
    "name": "Iceland",
    "rate": 1.29
  },
  "356": {
    "name": "India",
    "rate": 2.82
  },
  "360": {
    "name": "Indonesia",
    "rate": 0.3
  },
  "372": {
    "name": "Ireland",
    "rate": 0.65
  },
  "376": {
    "name": "Israel",
    "rate": 1.63
  },
  "380": {
    "name": "Italy",
    "rate": 0.57
  },
  "388": {
    "name": "Jamaica",
    "rate": 49.3
  },
  "392": {
    "name": "Japan",
    "rate": 0.23
  },
  "400": {
    "name": "Jordan",
    "rate": 0.99
  },
  "398": {
    "name": "Kazakhstan",
    "rate": 2.55
  },
  "404": {
    "name": "Kenya",
    "rate": 4.87
  },
  "414": {
    "name": "Kuwait",
    "rate": 0.25
  },
  "428": {
    "name": "Latvia",
    "rate": 2.5
  },
  "422": {
    "name": "Lebanon",
    "rate": 2.24
  },
  "438": {
    "name": "Liechtenstein",
    "rate": 5.12
  },
  "440": {
    "name": "Lithuania",
    "rate": 2.63
  },
  "442": {
    "name": "Luxembourg",
    "rate": 1.53
  },
  "446": {
    "name": "Macao",
    "rate": 0.56
  },
  "458": {
    "name": "Malaysia",
    "rate": 0.73
  },
  "462": {
    "name": "Maldives",
    "rate": 0.62
  },
  "470": {
    "name": "Malta",
    "rate": 0.56
  },
  "478": {
    "name": "Mauritania",
    "rate": 1.0
  },
  "480": {
    "name": "Mauritius",
    "rate": 2.27
  },
  "484": {
    "name": "Mexico",
    "rate": 24.86
  },
  "583": {
    "name": "Micronesia (country)",
    "rate": 0.91
  },
  "498": {
    "name": "Moldova",
    "rate": 2.54
  },
  "496": {
    "name": "Mongolia",
    "rate": 5.64
  },
  "499": {
    "name": "Montenegro",
    "rate": 0.79
  },
  "500": {
    "name": "Montserrat",
    "rate": 0
  },
  "504": {
    "name": "Morocco",
    "rate": 1.67
  },
  "104": {
    "name": "Myanmar",
    "rate": 2.58
  },
  "516": {
    "name": "Namibia",
    "rate": 11.21
  },
  "524": {
    "name": "Nepal",
    "rate": 2.13
  },
  "528": {
    "name": "Netherlands",
    "rate": 0.69
  },
  "554": {
    "name": "New Zealand",
    "rate": 1.46
  },
  "558": {
    "name": "Nicaragua",
    "rate": 11.35
  },
  "566": {
    "name": "Nigeria",
    "rate": 15.75
  },
  "807": {
    "name": "North Macedonia",
    "rate": 1.53
  },
  "578": {
    "name": "Norway",
    "rate": 0.72
  },
  "512": {
    "name": "Oman",
    "rate": 0.14
  },
  "586": {
    "name": "Pakistan",
    "rate": 4.33
  },
  "585": {
    "name": "Palau",
    "rate": 11.23
  },
  "275": {
    "name": "Palestine",
    "rate": 0.62
  },
  "591": {
    "name": "Panama",
    "rate": 12.47
  },
  "600": {
    "name": "Paraguay",
    "rate": 6.78
  },
  "604": {
    "name": "Peru",
    "rate": 8.6
  },
  "608": {
    "name": "Philippines",
    "rate": 4.35
  },
  "616": {
    "name": "Poland",
    "rate": 0.8
  },
  "620": {
    "name": "Portugal",
    "rate": 0.72
  },
  "630": {
    "name": "Puerto Rico",
    "rate": 15.08
  },
  "634": {
    "name": "Qatar",
    "rate": 0.07
  },
  "642": {
    "name": "Romania",
    "rate": 1.12
  },
  "643": {
    "name": "Russia",
    "rate": 7.82
  },
  "646": {
    "name": "Rwanda",
    "rate": 3.61
  },
  "659": {
    "name": "Saint Kitts and Nevis",
    "rate": 23.55
  },
  "662": {
    "name": "Saint Lucia",
    "rate": 39.04
  },
  "670": {
    "name": "Saint Vincent and the Grenadines",
    "rate": 41.16
  },
  "882": {
    "name": "Samoa",
    "rate": 6.26
  },
  "682": {
    "name": "Saudi Arabia",
    "rate": 0.94
  },
  "688": {
    "name": "Serbia",
    "rate": 1.31
  },
  "690": {
    "name": "Seychelles",
    "rate": 7.97
  },
  "694": {
    "name": "Sierra Leone",
    "rate": 2.22
  },
  "702": {
    "name": "Singapore",
    "rate": 0.07
  },
  "703": {
    "name": "Slovakia",
    "rate": 1.12
  },
  "705": {
    "name": "Slovenia",
    "rate": 0.57
  },
  "710": {
    "name": "South Africa",
    "rate": 43.72
  },
  "410": {
    "name": "South Korea",
    "rate": 0.48
  },
  "724": {
    "name": "Spain",
    "rate": 0.69
  },
  "144": {
    "name": "Sri Lanka",
    "rate": 3.31
  },
  "740": {
    "name": "Suriname",
    "rate": 6.52
  },
  "752": {
    "name": "Sweden",
    "rate": 1.15
  },
  "756": {
    "name": "Switzerland",
    "rate": 0.6
  },
  "762": {
    "name": "Tajikistan",
    "rate": 0.89
  },
  "834": {
    "name": "Tanzania",
    "rate": 3.75
  },
  "776": {
    "name": "Tonga",
    "rate": 0.95
  },
  "780": {
    "name": "Trinidad and Tobago",
    "rate": 40.44
  },
  "788": {
    "name": "Tunisia",
    "rate": 4.69
  },
  "792": {
    "name": "Turkey",
    "rate": 3.23
  },
  "796": {
    "name": "Turks and Caicos Islands",
    "rate": 76.34
  },
  "798": {
    "name": "Tuvalu",
    "rate": 0
  },
  "800": {
    "name": "Uganda",
    "rate": 8.97
  },
  "804": {
    "name": "Ukraine",
    "rate": 3.78
  },
  "784": {
    "name": "United Arab Emirates",
    "rate": 0.69
  },
  "826": {
    "name": "United Kingdom",
    "rate": 1.12
  },
  "840": {
    "name": "United States",
    "rate": 5.76
  },
  "858": {
    "name": "Uruguay",
    "rate": 11.25
  },
  "860": {
    "name": "Uzbekistan",
    "rate": 1.4
  },
  "548": {
    "name": "Vanuatu",
    "rate": 0.33
  },
  "336": {
    "name": "Vatican",
    "rate": 0
  },
  "862": {
    "name": "Venezuela",
    "rate": 12.65
  },
  "716": {
    "name": "Zimbabwe",
    "rate": 6.76
  }
}
  },
  incarceration: {
    label: "Prison population rate (per 100,000)",
    year: "2018–2026 (most recent per country)",
    source: "World Prison Brief via OWID",
    note: "Includes sentenced prisoners plus pre-trial detainees. US appears at 542 on the world map vs 360 on the US state map because BJS state rates exclude local jails; WPB includes them. WPB is the canonical cross-country source.",
    values: {
    "004": {"name": "Afghanistan", "rate": 54},
    "008": {"name": "Albania", "rate": 196},
    "012": {"name": "Algeria", "rate": 217},
    "016": {"name": "American Samoa", "rate": 538},
    "020": {"name": "Andorra", "rate": 71},
    "024": {"name": "Angola", "rate": 65},
    "028": {"name": "Antigua and Barbuda", "rate": 400},
    "031": {"name": "Azerbaijan", "rate": 264},
    "032": {"name": "Argentina", "rate": 284},
    "036": {"name": "Australia", "rate": 170},
    "040": {"name": "Austria", "rate": 104},
    "044": {"name": "Bahamas", "rate": 336},
    "050": {"name": "Bangladesh", "rate": 46},
    "051": {"name": "Armenia", "rate": 83},
    "052": {"name": "Barbados", "rate": 240},
    "056": {"name": "Belgium", "rate": 113},
    "060": {"name": "Bermuda", "rate": 200},
    "068": {"name": "Bolivia", "rate": 252},
    "072": {"name": "Botswana", "rate": 161},
    "076": {"name": "Brazil", "rate": 416},
    "084": {"name": "Belize", "rate": 302},
    "090": {"name": "Solomon Islands", "rate": 74},
    "092": {"name": "British Virgin Islands", "rate": 426},
    "096": {"name": "Brunei", "rate": 143},
    "100": {"name": "Bulgaria", "rate": 99},
    "104": {"name": "Myanmar", "rate": 183},
    "108": {"name": "Burundi", "rate": 90},
    "112": {"name": "Belarus", "rate": 345},
    "116": {"name": "Cambodia", "rate": 320},
    "120": {"name": "Cameroon", "rate": 118},
    "124": {"name": "Canada", "rate": 90},
    "132": {"name": "Cape Verde", "rate": 467},
    "136": {"name": "Cayman Islands", "rate": 280},
    "140": {"name": "Central African Republic", "rate": 52},
    "144": {"name": "Sri Lanka", "rate": 180},
    "148": {"name": "Chad", "rate": 56},
    "152": {"name": "Chile", "rate": 329},
    "156": {"name": "China", "rate": 119},
    "158": {"name": "Taiwan", "rate": 270},
    "170": {"name": "Colombia", "rate": 199},
    "174": {"name": "Comoros", "rate": 46},
    "175": {"name": "Mayotte", "rate": 204},
    "178": {"name": "Congo", "rate": 27},
    "180": {"name": "Democratic Republic of Congo", "rate": 46},
    "184": {"name": "Cook Islands", "rate": 156},
    "188": {"name": "Costa Rica", "rate": 345},
    "191": {"name": "Croatia", "rate": 115},
    "192": {"name": "Cuba", "rate": 794},
    "196": {"name": "Cyprus", "rate": 114},
    "203": {"name": "Czechia", "rate": 179},
    "204": {"name": "Benin", "rate": 144},
    "208": {"name": "Denmark", "rate": 69},
    "212": {"name": "Dominica", "rate": 356},
    "214": {"name": "Dominican Republic", "rate": 219},
    "218": {"name": "Ecuador", "rate": 196},
    "222": {"name": "El Salvador", "rate": 1659},
    "231": {"name": "Ethiopia", "rate": 99},
    "233": {"name": "Estonia", "rate": 118},
    "234": {"name": "Faroe Islands", "rate": 24},
    "242": {"name": "Fiji", "rate": 248},
    "246": {"name": "Finland", "rate": 54},
    "250": {"name": "France", "rate": 126},
    "254": {"name": "French Guiana", "rate": 321},
    "258": {"name": "French Polynesia", "rate": 200},
    "262": {"name": "Djibouti", "rate": 74},
    "266": {"name": "Gabon", "rate": 226},
    "268": {"name": "Georgia", "rate": 285},
    "270": {"name": "Gambia", "rate": 22},
    "276": {"name": "Germany", "rate": 71},
    "288": {"name": "Ghana", "rate": 41},
    "292": {"name": "Gibraltar", "rate": 273},
    "300": {"name": "Greece", "rate": 98},
    "304": {"name": "Greenland", "rate": 294},
    "308": {"name": "Grenada", "rate": 324},
    "312": {"name": "Guadeloupe", "rate": 247},
    "316": {"name": "Guam", "rate": 530},
    "320": {"name": "Guatemala", "rate": 123},
    "324": {"name": "Guinea", "rate": 38},
    "328": {"name": "Guyana", "rate": 288},
    "332": {"name": "Haiti", "rate": 59},
    "340": {"name": "Honduras", "rate": 188},
    "344": {"name": "Hong Kong", "rate": 139},
    "348": {"name": "Hungary", "rate": 196},
    "352": {"name": "Iceland", "rate": 35},
    "356": {"name": "India", "rate": 37},
    "360": {"name": "Indonesia", "rate": 96},
    "364": {"name": "Iran", "rate": 228},
    "368": {"name": "Iraq", "rate": 179},
    "372": {"name": "Ireland", "rate": 101},
    "376": {"name": "Israel", "rate": 217},
    "380": {"name": "Italy", "rate": 108},
    "383": {"name": "Kosovo", "rate": 99},
    "384": {"name": "Cote d'Ivoire", "rate": 94},
    "388": {"name": "Jamaica", "rate": 124},
    "392": {"name": "Japan", "rate": 33},
    "398": {"name": "Kazakhstan", "rate": 163},
    "400": {"name": "Jordan", "rate": 194},
    "404": {"name": "Kenya", "rate": 100},
    "410": {"name": "South Korea", "rate": 115},
    "414": {"name": "Kuwait", "rate": 101},
    "417": {"name": "Kyrgyzstan", "rate": 112},
    "418": {"name": "Laos", "rate": 166},
    "422": {"name": "Lebanon", "rate": 141},
    "426": {"name": "Lesotho", "rate": 117},
    "428": {"name": "Latvia", "rate": 175},
    "430": {"name": "Liberia", "rate": 60},
    "434": {"name": "Libya", "rate": 269},
    "438": {"name": "Liechtenstein", "rate": 20},
    "440": {"name": "Lithuania", "rate": 156},
    "442": {"name": "Luxembourg", "rate": 91},
    "446": {"name": "Macao", "rate": 185},
    "450": {"name": "Madagascar", "rate": 95},
    "454": {"name": "Malawi", "rate": 78},
    "458": {"name": "Malaysia", "rate": 244},
    "462": {"name": "Maldives", "rate": 225},
    "466": {"name": "Mali", "rate": 48},
    "470": {"name": "Malta", "rate": 119},
    "474": {"name": "Martinique", "rate": 298},
    "478": {"name": "Mauritania", "rate": 57},
    "480": {"name": "Mauritius", "rate": 215},
    "484": {"name": "Mexico", "rate": 188},
    "492": {"name": "Monaco", "rate": 81},
    "496": {"name": "Mongolia", "rate": 166},
    "498": {"name": "Moldova", "rate": 255},
    "499": {"name": "Montenegro", "rate": 168},
    "504": {"name": "Morocco", "rate": 267},
    "508": {"name": "Mozambique", "rate": 63},
    "516": {"name": "Namibia", "rate": 318},
    "520": {"name": "Nauru", "rate": 345},
    "524": {"name": "Nepal", "rate": 93},
    "528": {"name": "Netherlands", "rate": 64},
    "531": {"name": "Curacao", "rate": 262},
    "533": {"name": "Aruba", "rate": 233},
    "534": {"name": "Sint Maarten (Dutch part)", "rate": 196},
    "540": {"name": "New Caledonia", "rate": 186},
    "548": {"name": "Vanuatu", "rate": 68},
    "554": {"name": "New Zealand", "rate": 199},
    "558": {"name": "Nicaragua", "rate": 332},
    "562": {"name": "Niger", "rate": 55},
    "566": {"name": "Nigeria", "rate": 33},
    "578": {"name": "Norway", "rate": 54},
    "580": {"name": "Northern Mariana Islands", "rate": 304},
    "585": {"name": "Palau", "rate": 367},
    "586": {"name": "Pakistan", "rate": 45},
    "591": {"name": "Panama", "rate": 533},
    "598": {"name": "Papua New Guinea", "rate": 57},
    "600": {"name": "Paraguay", "rate": 259},
    "604": {"name": "Peru", "rate": 299},
    "608": {"name": "Philippines", "rate": 151},
    "616": {"name": "Poland", "rate": 191},
    "620": {"name": "Portugal", "rate": 121},
    "626": {"name": "East Timor", "rate": 55},
    "630": {"name": "Puerto Rico", "rate": 177},
    "634": {"name": "Qatar", "rate": 69},
    "638": {"name": "Reunion", "rate": 170},
    "642": {"name": "Romania", "rate": 129},
    "643": {"name": "Russia", "rate": 300},
    "646": {"name": "Rwanda", "rate": 620},
    "659": {"name": "Saint Kitts and Nevis", "rate": 296},
    "660": {"name": "Anguilla", "rate": 240},
    "662": {"name": "Saint Lucia", "rate": 310},
    "670": {"name": "Saint Vincent and the Grenadines", "rate": 361},
    "674": {"name": "San Marino", "rate": 44},
    "678": {"name": "Sao Tome and Principe", "rate": 129},
    "682": {"name": "Saudi Arabia", "rate": 140},
    "686": {"name": "Senegal", "rate": 76},
    "688": {"name": "Serbia", "rate": 177},
    "690": {"name": "Seychelles", "rate": 392},
    "694": {"name": "Sierra Leone", "rate": 52},
    "702": {"name": "Singapore", "rate": 178},
    "703": {"name": "Slovakia", "rate": 149},
    "704": {"name": "Vietnam", "rate": 135},
    "705": {"name": "Slovenia", "rate": 69},
    "706": {"name": "Somalia", "rate": 16},
    "710": {"name": "South Africa", "rate": 260},
    "716": {"name": "Zimbabwe", "rate": 150},
    "724": {"name": "Spain", "rate": 121},
    "728": {"name": "South Sudan", "rate": 58},
    "740": {"name": "Suriname", "rate": 134},
    "748": {"name": "Eswatini", "rate": 369},
    "752": {"name": "Sweden", "rate": 92},
    "756": {"name": "Switzerland", "rate": 77},
    "762": {"name": "Tajikistan", "rate": 145},
    "764": {"name": "Thailand", "rate": 395},
    "768": {"name": "Togo", "rate": 59},
    "776": {"name": "Tonga", "rate": 516},
    "780": {"name": "Trinidad and Tobago", "rate": 276},
    "788": {"name": "Tunisia", "rate": 267},
    "792": {"name": "Turkey", "rate": 468},
    "795": {"name": "Turkmenistan", "rate": 576},
    "800": {"name": "Uganda", "rate": 150},
    "804": {"name": "Ukraine", "rate": 116},
    "807": {"name": "North Macedonia", "rate": 142},
    "818": {"name": "Egypt", "rate": 113},
    "826": {"name": "United Kingdom", "rate": 139.3},
    "831": {"name": "Guernsey", "rate": 124},
    "832": {"name": "Jersey", "rate": 169},
    "833": {"name": "Isle of Man", "rate": 186},
    "834": {"name": "Tanzania", "rate": 41},
    "840": {"name": "United States", "rate": 542},
    "850": {"name": "United States Virgin Islands", "rate": 251},
    "854": {"name": "Burkina Faso", "rate": 37},
    "858": {"name": "Uruguay", "rate": 449},
    "860": {"name": "Uzbekistan", "rate": 85},
    "862": {"name": "Venezuela", "rate": 199},
    "882": {"name": "Samoa", "rate": 179},
    "887": {"name": "Yemen", "rate": 14},
    "894": {"name": "Zambia", "rate": 137}
    }
  }
};
