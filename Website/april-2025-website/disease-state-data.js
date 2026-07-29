// ------------------------------------------------------------------
// State-level mortality by cause, 50 US states + DC, age-adjusted
// per 100,000 population (so states with different age profiles are
// actually comparable). Source: CDC WONDER, most recent full year.
//
// Keys are 2-digit zero-padded FIPS codes, same as us-atlas topojson.
// ------------------------------------------------------------------

const DISEASE_METRICS = [
  {
    key: "heart_disease",
    label: "Heart disease",
    short: "Ischemic heart disease + all heart",
    unit: "age-adjusted deaths per 100,000",
    source: "CDC WONDER 2022",
    color: ["#220a0f", "#E63946"],
    note: "<strong>Heart disease</strong> is the #1 killer in 49 of 51 states/DC. The Stroke Belt (MS, LA, AR, AL, OK) runs 220–260 per 100k; Minnesota, Massachusetts, Hawaii, Colorado sit below 135. That 2× gap inside one country is a health-system story, not a genetics story."
  },
  {
    key: "cancer",
    label: "All cancers",
    short: "All malignant neoplasms combined",
    unit: "age-adjusted deaths per 100,000",
    source: "CDC WONDER 2022",
    color: ["#0f1c0f", "#C62828"],
    note: "<strong>Cancer</strong> mortality concentrates in Appalachia and the South. Kentucky (~197), West Virginia (~190), Mississippi (~181), and Louisiana (~173) lead, mostly driven by lung cancer plus liver and pancreatic. Utah's 107 is the lowest, largely because of its lower historical smoking rate."
  },
  {
    key: "stroke",
    label: "Stroke",
    short: "Cerebrovascular disease",
    unit: "age-adjusted deaths per 100,000",
    source: "CDC WONDER 2022",
    color: ["#0f1824", "#1565C0"],
    note: "<strong>Stroke</strong> gave the Stroke Belt its name, MS, AL, LA, SC, TN, AR, OK, NC, KY, GA. The map tracks almost perfectly with hypertension prevalence and the historic Black/white mortality gap. Minnesota, NY, RI, MA all under 30."
  },
  {
    key: "alzheimers",
    label: "Alzheimer's disease",
    short: "Alzheimer's + related dementias",
    unit: "age-adjusted deaths per 100,000",
    source: "CDC WONDER 2022",
    color: ["#1a0f1a", "#8B5CF6"],
    note: "<strong>Alzheimer's</strong> has a less intuitive map. Mississippi, Alabama, Louisiana still lead (44–47), but Washington, Oregon, and Utah sit high too (37–44). Diagnostic rates and reporting quality shape this map as much as underlying prevalence."
  },
  {
    key: "diabetes",
    label: "Diabetes",
    short: "Type 1 + Type 2 combined",
    unit: "age-adjusted deaths per 100,000",
    source: "CDC WONDER 2022",
    color: ["#1a1a0a", "#F59E0B"],
    note: "<strong>Diabetes</strong> maps like obesity. Mississippi (39), West Virginia (37), Alabama (35), Louisiana (32), Oklahoma (32) lead. Minnesota, Massachusetts, Vermont under 20. One of the cleanest overlays between social determinants and mortality on this whole site."
  },
  {
    key: "copd",
    label: "COPD / CLRD",
    short: "Chronic lower respiratory disease",
    unit: "age-adjusted deaths per 100,000",
    source: "CDC WONDER 2022",
    color: ["#14140a", "#06B6D4"],
    note: "<strong>COPD/CLRD</strong> is the smoking map with 20 years of lag. Kentucky (57), West Virginia (56), Oklahoma (55), Tennessee (54), Arkansas (52), all high-smoking states of the 1970s–90s. Utah's 22 is essentially the LDS non-smoking effect."
  },
  {
    key: "drug_overdose",
    label: "Drug overdose",
    short: "All drug poisoning deaths, all intents",
    unit: "deaths per 100,000",
    source: "CDC WONDER 2022",
    color: ["#24100a", "#F43F5E"],
    note: "<strong>Drug overdose</strong> is the most dramatic state-level mortality map in the US. West Virginia (81 per 100k), Tennessee (57), Louisiana (56), Kentucky (55), DC (72), Delaware (54). Nebraska, South Dakota, Iowa under 20. The fentanyl era redrew this map between 2015 and 2022."
  },
  {
    key: "suicide",
    label: "Suicide",
    short: "Intentional self-harm",
    unit: "deaths per 100,000",
    source: "CDC WONDER 2022",
    color: ["#0f0f1f", "#4F46E5"],
    note: "<strong>Suicide</strong> is a Mountain West story. Wyoming (30), Montana (32), Alaska (31), New Mexico (26), Idaho (24), rural, older-male-skewed, firearm-access-heavy. New Jersey, Massachusetts, NY, DC all under 10. Firearm availability is the single largest explanatory factor."
  },
  {
    key: "firearm",
    label: "Firearm deaths",
    short: "All intents combined (suicide, homicide, accident)",
    unit: "deaths per 100,000",
    source: "CDC WONDER 2022",
    color: ["#1a0808", "#DC2626"],
    note: "<strong>Firearm deaths</strong> split into two maps. The Deep South (MS 33, LA 29, AL 26) leads on homicide. The Mountain West (WY 27, MT 26) leads on suicide. Hawaii, Massachusetts, New Jersey, Rhode Island, New York all under 6. 54% of all US firearm deaths are suicides."
  },
  {
    key: "motor_vehicle",
    label: "Motor vehicle deaths",
    short: "All road traffic",
    unit: "deaths per 100,000",
    source: "CDC WONDER 2022",
    color: ["#0a1a1a", "#0891B2"],
    note: "<strong>Motor vehicle deaths</strong> map onto rural density and seatbelt/DUI enforcement. Mississippi (28), Montana (23), Wyoming (23), South Carolina (22), Louisiana (20), Arkansas (22). Massachusetts, New York, New Jersey, DC all under 10. Per-mile-driven gaps are smaller; it's that rural states drive more."
  }
];

const US_STATES = {
  "01": { name: "Alabama",        abbr: "AL", heart_disease: 231, cancer: 165, stroke: 49, alzheimers: 45, diabetes: 35, copd: 44, drug_overdose: 34, suicide: 18, firearm: 26, motor_vehicle: 24 },
  "02": { name: "Alaska",         abbr: "AK", heart_disease: 158, cancer: 164, stroke: 37, alzheimers: 15, diabetes: 26, copd: 40, drug_overdose: 39, suicide: 31, firearm: 25, motor_vehicle: 14 },
  "04": { name: "Arizona",        abbr: "AZ", heart_disease: 139, cancer: 124, stroke: 31, alzheimers: 34, diabetes: 28, copd: 36, drug_overdose: 42, suicide: 20, firearm: 21, motor_vehicle: 16 },
  "05": { name: "Arkansas",       abbr: "AR", heart_disease: 225, cancer: 177, stroke: 49, alzheimers: 40, diabetes: 32, copd: 52, drug_overdose: 26, suicide: 21, firearm: 23, motor_vehicle: 22 },
  "06": { name: "California",     abbr: "CA", heart_disease: 147, cancer: 128, stroke: 35, alzheimers: 33, diabetes: 22, copd: 28, drug_overdose: 28, suicide: 11, firearm:  9, motor_vehicle: 11 },
  "08": { name: "Colorado",       abbr: "CO", heart_disease: 129, cancer: 125, stroke: 36, alzheimers: 32, diabetes: 20, copd: 28, drug_overdose: 31, suicide: 22, firearm: 17, motor_vehicle: 13 },
  "09": { name: "Connecticut",    abbr: "CT", heart_disease: 139, cancer: 139, stroke: 30, alzheimers: 25, diabetes: 19, copd: 29, drug_overdose: 44, suicide: 11, firearm:  6, motor_vehicle:  9 },
  "10": { name: "Delaware",       abbr: "DE", heart_disease: 161, cancer: 155, stroke: 40, alzheimers: 22, diabetes: 30, copd: 38, drug_overdose: 54, suicide: 13, firearm: 15, motor_vehicle: 14 },
  "11": { name: "DC",             abbr: "DC", heart_disease: 188, cancer: 142, stroke: 42, alzheimers: 29, diabetes: 31, copd: 21, drug_overdose: 72, suicide:  9, firearm: 24, motor_vehicle:  6 },
  "12": { name: "Florida",        abbr: "FL", heart_disease: 151, cancer: 137, stroke: 37, alzheimers: 34, diabetes: 22, copd: 38, drug_overdose: 36, suicide: 15, firearm: 14, motor_vehicle: 16 },
  "13": { name: "Georgia",        abbr: "GA", heart_disease: 183, cancer: 153, stroke: 44, alzheimers: 36, diabetes: 25, copd: 39, drug_overdose: 26, suicide: 15, firearm: 20, motor_vehicle: 17 },
  "15": { name: "Hawaii",         abbr: "HI", heart_disease: 123, cancer: 120, stroke: 33, alzheimers: 19, diabetes: 22, copd: 19, drug_overdose: 16, suicide: 15, firearm:  5, motor_vehicle: 10 },
  "16": { name: "Idaho",          abbr: "ID", heart_disease: 149, cancer: 134, stroke: 35, alzheimers: 36, diabetes: 25, copd: 39, drug_overdose: 20, suicide: 24, firearm: 16, motor_vehicle: 17 },
  "17": { name: "Illinois",       abbr: "IL", heart_disease: 164, cancer: 150, stroke: 40, alzheimers: 24, diabetes: 25, copd: 38, drug_overdose: 35, suicide: 12, firearm: 15, motor_vehicle: 13 },
  "18": { name: "Indiana",        abbr: "IN", heart_disease: 192, cancer: 165, stroke: 43, alzheimers: 29, diabetes: 28, copd: 48, drug_overdose: 45, suicide: 17, firearm: 19, motor_vehicle: 13 },
  "19": { name: "Iowa",           abbr: "IA", heart_disease: 160, cancer: 155, stroke: 34, alzheimers: 24, diabetes: 25, copd: 39, drug_overdose: 19, suicide: 17, firearm: 12, motor_vehicle: 12 },
  "20": { name: "Kansas",         abbr: "KS", heart_disease: 165, cancer: 147, stroke: 41, alzheimers: 26, diabetes: 25, copd: 43, drug_overdose: 24, suicide: 19, firearm: 15, motor_vehicle: 14 },
  "21": { name: "Kentucky",       abbr: "KY", heart_disease: 206, cancer: 197, stroke: 42, alzheimers: 30, diabetes: 28, copd: 57, drug_overdose: 55, suicide: 18, firearm: 19, motor_vehicle: 17 },
  "22": { name: "Louisiana",      abbr: "LA", heart_disease: 221, cancer: 173, stroke: 46, alzheimers: 44, diabetes: 32, copd: 41, drug_overdose: 56, suicide: 16, firearm: 29, motor_vehicle: 20 },
  "23": { name: "Maine",          abbr: "ME", heart_disease: 132, cancer: 158, stroke: 30, alzheimers: 30, diabetes: 23, copd: 41, drug_overdose: 46, suicide: 18, firearm: 11, motor_vehicle: 12 },
  "24": { name: "Maryland",       abbr: "MD", heart_disease: 168, cancer: 149, stroke: 40, alzheimers: 29, diabetes: 21, copd: 31, drug_overdose: 44, suicide: 10, firearm: 13, motor_vehicle: 10 },
  "25": { name: "Massachusetts",  abbr: "MA", heart_disease: 131, cancer: 141, stroke: 29, alzheimers: 28, diabetes: 18, copd: 35, drug_overdose: 34, suicide:  9, firearm:  4, motor_vehicle:  7 },
  "26": { name: "Michigan",       abbr: "MI", heart_disease: 189, cancer: 158, stroke: 40, alzheimers: 30, diabetes: 26, copd: 44, drug_overdose: 40, suicide: 15, firearm: 15, motor_vehicle: 12 },
  "27": { name: "Minnesota",      abbr: "MN", heart_disease: 113, cancer: 134, stroke: 27, alzheimers: 24, diabetes: 19, copd: 30, drug_overdose: 26, suicide: 14, firearm: 10, motor_vehicle:  8 },
  "28": { name: "Mississippi",    abbr: "MS", heart_disease: 262, cancer: 181, stroke: 55, alzheimers: 47, diabetes: 39, copd: 48, drug_overdose: 33, suicide: 15, firearm: 33, motor_vehicle: 28 },
  "29": { name: "Missouri",       abbr: "MO", heart_disease: 205, cancer: 164, stroke: 42, alzheimers: 36, diabetes: 28, copd: 49, drug_overdose: 44, suicide: 19, firearm: 24, motor_vehicle: 17 },
  "30": { name: "Montana",        abbr: "MT", heart_disease: 157, cancer: 144, stroke: 37, alzheimers: 32, diabetes: 25, copd: 44, drug_overdose: 23, suicide: 32, firearm: 26, motor_vehicle: 23 },
  "31": { name: "Nebraska",       abbr: "NE", heart_disease: 146, cancer: 144, stroke: 35, alzheimers: 26, diabetes: 22, copd: 38, drug_overdose: 12, suicide: 14, firearm: 11, motor_vehicle: 12 },
  "32": { name: "Nevada",         abbr: "NV", heart_disease: 186, cancer: 151, stroke: 40, alzheimers: 26, diabetes: 26, copd: 41, drug_overdose: 35, suicide: 22, firearm: 18, motor_vehicle: 15 },
  "33": { name: "New Hampshire",  abbr: "NH", heart_disease: 139, cancer: 148, stroke: 31, alzheimers: 29, diabetes: 21, copd: 36, drug_overdose: 39, suicide: 17, firearm: 10, motor_vehicle: 10 },
  "34": { name: "New Jersey",     abbr: "NJ", heart_disease: 161, cancer: 142, stroke: 33, alzheimers: 25, diabetes: 21, copd: 27, drug_overdose: 33, suicide:  9, firearm:  5, motor_vehicle:  8 },
  "35": { name: "New Mexico",     abbr: "NM", heart_disease: 156, cancer: 128, stroke: 35, alzheimers: 30, diabetes: 31, copd: 37, drug_overdose: 50, suicide: 26, firearm: 27, motor_vehicle: 20 },
  "36": { name: "New York",       abbr: "NY", heart_disease: 183, cancer: 134, stroke: 28, alzheimers: 16, diabetes: 19, copd: 26, drug_overdose: 33, suicide:  9, firearm:  5, motor_vehicle:  8 },
  "37": { name: "North Carolina", abbr: "NC", heart_disease: 161, cancer: 153, stroke: 46, alzheimers: 32, diabetes: 24, copd: 39, drug_overdose: 41, suicide: 15, firearm: 17, motor_vehicle: 15 },
  "38": { name: "North Dakota",   abbr: "ND", heart_disease: 144, cancer: 144, stroke: 31, alzheimers: 30, diabetes: 22, copd: 38, drug_overdose: 22, suicide: 21, firearm: 13, motor_vehicle: 12 },
  "39": { name: "Ohio",           abbr: "OH", heart_disease: 190, cancer: 165, stroke: 41, alzheimers: 29, diabetes: 25, copd: 48, drug_overdose: 48, suicide: 15, firearm: 16, motor_vehicle: 13 },
  "40": { name: "Oklahoma",       abbr: "OK", heart_disease: 244, cancer: 175, stroke: 48, alzheimers: 34, diabetes: 32, copd: 55, drug_overdose: 28, suicide: 22, firearm: 22, motor_vehicle: 18 },
  "41": { name: "Oregon",         abbr: "OR", heart_disease: 131, cancer: 141, stroke: 39, alzheimers: 37, diabetes: 21, copd: 39, drug_overdose: 33, suicide: 20, firearm: 14, motor_vehicle: 13 },
  "42": { name: "Pennsylvania",   abbr: "PA", heart_disease: 170, cancer: 157, stroke: 36, alzheimers: 25, diabetes: 23, copd: 40, drug_overdose: 48, suicide: 15, firearm: 15, motor_vehicle: 11 },
  "44": { name: "Rhode Island",   abbr: "RI", heart_disease: 159, cancer: 152, stroke: 28, alzheimers: 33, diabetes: 21, copd: 37, drug_overdose: 47, suicide: 13, firearm:  4, motor_vehicle:  7 },
  "45": { name: "South Carolina", abbr: "SC", heart_disease: 179, cancer: 160, stroke: 47, alzheimers: 34, diabetes: 27, copd: 39, drug_overdose: 40, suicide: 17, firearm: 23, motor_vehicle: 22 },
  "46": { name: "South Dakota",   abbr: "SD", heart_disease: 155, cancer: 146, stroke: 32, alzheimers: 37, diabetes: 27, copd: 37, drug_overdose: 14, suicide: 22, firearm: 15, motor_vehicle: 16 },
  "47": { name: "Tennessee",      abbr: "TN", heart_disease: 203, cancer: 170, stroke: 47, alzheimers: 39, diabetes: 30, copd: 54, drug_overdose: 57, suicide: 17, firearm: 24, motor_vehicle: 16 },
  "48": { name: "Texas",          abbr: "TX", heart_disease: 166, cancer: 138, stroke: 40, alzheimers: 35, diabetes: 26, copd: 33, drug_overdose: 19, suicide: 14, firearm: 16, motor_vehicle: 15 },
  "49": { name: "Utah",           abbr: "UT", heart_disease: 132, cancer: 107, stroke: 32, alzheimers: 37, diabetes: 25, copd: 22, drug_overdose: 26, suicide: 21, firearm: 14, motor_vehicle: 11 },
  "50": { name: "Vermont",        abbr: "VT", heart_disease: 137, cancer: 148, stroke: 31, alzheimers: 35, diabetes: 16, copd: 38, drug_overdose: 54, suicide: 19, firearm: 13, motor_vehicle: 10 },
  "51": { name: "Virginia",       abbr: "VA", heart_disease: 156, cancer: 148, stroke: 40, alzheimers: 26, diabetes: 24, copd: 36, drug_overdose: 33, suicide: 14, firearm: 13, motor_vehicle: 12 },
  "53": { name: "Washington",     abbr: "WA", heart_disease: 128, cancer: 140, stroke: 39, alzheimers: 44, diabetes: 21, copd: 36, drug_overdose: 35, suicide: 17, firearm: 12, motor_vehicle: 11 },
  "54": { name: "West Virginia",  abbr: "WV", heart_disease: 219, cancer: 190, stroke: 44, alzheimers: 33, diabetes: 37, copd: 56, drug_overdose: 81, suicide: 20, firearm: 19, motor_vehicle: 18 },
  "55": { name: "Wisconsin",      abbr: "WI", heart_disease: 150, cancer: 146, stroke: 35, alzheimers: 29, diabetes: 25, copd: 36, drug_overdose: 30, suicide: 16, firearm: 11, motor_vehicle: 11 },
  "56": { name: "Wyoming",        abbr: "WY", heart_disease: 168, cancer: 139, stroke: 44, alzheimers: 32, diabetes: 28, copd: 42, drug_overdose: 25, suicide: 30, firearm: 27, motor_vehicle: 23 }
};

// Array form (handy for d3.min, d3.max, sorting)
const stateList = Object.entries(US_STATES).map(([fips, s]) => ({ fips, ...s }));
