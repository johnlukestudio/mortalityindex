// ------------------------------------------------------------------
// State-level CRIME rates, 50 US states + DC.
//
// homicide: reported homicide victimization rate per 100,000 residents, 2023
//   source: BJS Homicide Victimization in the US, 2023 (NCJ 309889, May 2025)
//           https://bjs.ojp.gov/document/hvus23.pdf, Appendix Table 1
//   note: AK, AZ, HI suppressed by BJS (insufficient reliability), shown null.
//
// incarceration: sentenced prisoners per 100,000 residents, 2023 (state/federal jurisdiction)
//   source: BJS Prisoners in 2023 Statistical Tables (NCJ 309926, Sept 2025)
//           https://bjs.ojp.gov/document/p23st.pdf, Table 7, All ages Total column
//   note: DC null (DC felony prisoners are under Federal BOP since 2001, no state rate)
//
// aggravated_assault, robbery, rape: per 100,000 residents, 2024
//   source: FBI UCR/NIBRS 2024 state tables, via Wikipedia List_of_U.S._states_and_territories_by_violent_crime_rate
//   note: "rape" uses the FBI revised definition (effective 2013); DC included.
//
// burglary, motor_vehicle_theft, drug_trafficking, FBI state tables not publicly
//   accessible via API at build time; left null. Will be populated if a reliable
//   primary-source download becomes available.
//
// Keys are 2-digit zero-padded FIPS codes.
// ------------------------------------------------------------------

const CRIME_METRICS = [
  { key: "homicide", label: "Homicide", unit: "per 100,000 residents", source: "BJS 2023", color: ["#1a0a0a", "#DC2626"] },
  { key: "incarceration", label: "Incarceration rate", unit: "prisoners per 100,000", source: "BJS 2023", color: ["#1a1a0a", "#D97706"] },
  { key: "robbery", label: "Robbery", unit: "per 100,000", source: "FBI UCR 2024", color: ["#1a0a14", "#DB2777"] },
  { key: "aggravated_assault", label: "Aggravated assault", unit: "per 100,000", source: "FBI UCR 2024", color: ["#1a0a0a", "#B91C1C"] },
  { key: "burglary", label: "Burglary", unit: "per 100,000", source: "FBI UCR 2023", color: ["#0a0a1a", "#4F46E5"] },
  { key: "motor_vehicle_theft", label: "Motor-vehicle theft", unit: "per 100,000", source: "FBI UCR 2023", color: ["#0a141a", "#0891B2"] },
  { key: "rape", label: "Rape / sexual assault", unit: "per 100,000", source: "FBI UCR 2024", color: ["#14081a", "#7C3AED"] },
  { key: "drug_trafficking", label: "Drug offenses (arrests)", unit: "arrests per 100,000", source: "FBI UCR 2023", color: ["#140a1a", "#9333EA"] }
];

const CRIME_STATES = {
  "01": { name: "Alabama"         , abbr: "AL", homicide: 10.0, incarceration: 394, robbery: 34.0, aggravated_assault: 291.4, burglary: null, motor_vehicle_theft: null, rape: 25.8, drug_trafficking: null },
  "02": { name: "Alaska"          , abbr: "AK", homicide: null, incarceration: 202, robbery: 82.0, aggravated_assault: 513.0, burglary: null, motor_vehicle_theft: null, rape: 122.1, drug_trafficking: null },
  "04": { name: "Arizona"         , abbr: "AZ", homicide: null, incarceration: 448, robbery: 64.6, aggravated_assault: 312.4, burglary: null, motor_vehicle_theft: null, rape: 40.0, drug_trafficking: null },
  "05": { name: "Arkansas"        , abbr: "AR", homicide: 9.3, incarceration: 596, robbery: 38.6, aggravated_assault: 463.5, burglary: null, motor_vehicle_theft: null, rape: 70.0, drug_trafficking: null },
  "06": { name: "California"      , abbr: "CA", homicide: 5.3, incarceration: 246, robbery: 119.1, aggravated_assault: 325.8, burglary: null, motor_vehicle_theft: null, rape: 36.6, drug_trafficking: null },
  "08": { name: "Colorado"        , abbr: "CO", homicide: 5.4, incarceration: 290, robbery: 63.0, aggravated_assault: 350.5, burglary: null, motor_vehicle_theft: null, rape: 58.3, drug_trafficking: null },
  "09": { name: "Connecticut"     , abbr: "CT", homicide: 3.7, incarceration: 183, robbery: 38.1, aggravated_assault: 77.6, burglary: null, motor_vehicle_theft: null, rape: 17.9, drug_trafficking: null },
  "10": { name: "Delaware"        , abbr: "DE", homicide: 4.6, incarceration: 275, robbery: 47.0, aggravated_assault: 292.4, burglary: null, motor_vehicle_theft: null, rape: 15.7, drug_trafficking: null },
  "11": { name: "DC"              , abbr: "DC", homicide: 39.0, incarceration: null, robbery: 481.5, aggravated_assault: 463.9, burglary: null, motor_vehicle_theft: null, rape: 34.6, drug_trafficking: null },
  "12": { name: "Florida"         , abbr: "FL", homicide: 6.0, incarceration: 382, robbery: 38.2, aggravated_assault: 197.1, burglary: null, motor_vehicle_theft: null, rape: 27.9, drug_trafficking: null },
  "13": { name: "Georgia"         , abbr: "GA", homicide: 6.9, incarceration: 449, robbery: 40.8, aggravated_assault: 245.9, burglary: null, motor_vehicle_theft: null, rape: 32.2, drug_trafficking: null },
  "15": { name: "Hawaii"          , abbr: "HI", homicide: null, incarceration: 165, robbery: 41.3, aggravated_assault: 136.0, burglary: null, motor_vehicle_theft: null, rape: 38.9, drug_trafficking: null },
  "16": { name: "Idaho"           , abbr: "ID", homicide: 2.5, incarceration: 490, robbery: 7.0, aggravated_assault: 177.3, burglary: null, motor_vehicle_theft: null, rape: 44.7, drug_trafficking: null },
  "17": { name: "Illinois"        , abbr: "IL", homicide: 7.4, incarceration: 238, robbery: 90.2, aggravated_assault: 146.3, burglary: null, motor_vehicle_theft: null, rape: 46.9, drug_trafficking: null },
  "18": { name: "Indiana"         , abbr: "IN", homicide: 5.8, incarceration: 351, robbery: 34.5, aggravated_assault: 239.4, burglary: null, motor_vehicle_theft: null, rape: 33.5, drug_trafficking: null },
  "19": { name: "Iowa"            , abbr: "IA", homicide: 2.5, incarceration: 274, robbery: 18.7, aggravated_assault: 187.2, burglary: null, motor_vehicle_theft: null, rape: 35.2, drug_trafficking: null },
  "20": { name: "Kansas"          , abbr: "KS", homicide: 5.9, incarceration: 305, robbery: 30.9, aggravated_assault: 359.9, burglary: null, motor_vehicle_theft: null, rape: 44.1, drug_trafficking: null },
  "21": { name: "Kentucky"        , abbr: "KY", homicide: 6.1, incarceration: 423, robbery: 35.1, aggravated_assault: 139.5, burglary: null, motor_vehicle_theft: null, rape: 32.4, drug_trafficking: null },
  "22": { name: "Louisiana"       , abbr: "LA", homicide: 9.7, incarceration: 617, robbery: 39.4, aggravated_assault: 436.0, burglary: null, motor_vehicle_theft: null, rape: 33.7, drug_trafficking: null },
  "23": { name: "Maine"           , abbr: "ME", homicide: 4.3, incarceration: 119, robbery: 11.0, aggravated_assault: 55.0, burglary: null, motor_vehicle_theft: null, rape: 31.7, drug_trafficking: null },
  "24": { name: "Maryland"        , abbr: "MD", homicide: 8.4, incarceration: 261, robbery: 123.2, aggravated_assault: 257.0, burglary: null, motor_vehicle_theft: null, rape: 33.0, drug_trafficking: null },
  "25": { name: "Massachusetts"   , abbr: "MA", homicide: 2.0, incarceration: 96, robbery: 36.0, aggravated_assault: 249.3, burglary: null, motor_vehicle_theft: null, rape: 27.6, drug_trafficking: null },
  "26": { name: "Michigan"        , abbr: "MI", homicide: 6.0, incarceration: 328, robbery: 31.3, aggravated_assault: 341.3, burglary: null, motor_vehicle_theft: null, rape: 56.5, drug_trafficking: null },
  "27": { name: "Minnesota"       , abbr: "MN", homicide: 3.2, incarceration: 152, robbery: 48.9, aggravated_assault: 168.0, burglary: null, motor_vehicle_theft: null, rape: 36.8, drug_trafficking: null },
  "28": { name: "Mississippi"     , abbr: "MS", homicide: 9.5, incarceration: 652, robbery: 18.5, aggravated_assault: 155.4, burglary: null, motor_vehicle_theft: null, rape: 29.3, drug_trafficking: null },
  "29": { name: "Missouri"        , abbr: "MO", homicide: 9.3, incarceration: 385, robbery: 51.5, aggravated_assault: 357.5, burglary: null, motor_vehicle_theft: null, rape: 45.2, drug_trafficking: null },
  "30": { name: "Montana"         , abbr: "MT", homicide: 3.1, incarceration: 438, robbery: 19.1, aggravated_assault: 342.5, burglary: null, motor_vehicle_theft: null, rape: 59.2, drug_trafficking: null },
  "31": { name: "Nebraska"        , abbr: "NE", homicide: 2.6, incarceration: 295, robbery: 20.5, aggravated_assault: 154.5, burglary: null, motor_vehicle_theft: null, rape: 43.5, drug_trafficking: null },
  "32": { name: "Nevada"          , abbr: "NV", homicide: 6.9, incarceration: 327, robbery: 63.1, aggravated_assault: 281.0, burglary: null, motor_vehicle_theft: null, rape: 51.8, drug_trafficking: null },
  "33": { name: "New Hampshire"   , abbr: "NH", homicide: 2.3, incarceration: 151, robbery: 12.6, aggravated_assault: 62.8, burglary: null, motor_vehicle_theft: null, rape: 33.7, drug_trafficking: null },
  "34": { name: "New Jersey"      , abbr: "NJ", homicide: 2.7, incarceration: 125, robbery: 49.3, aggravated_assault: 148.8, burglary: null, motor_vehicle_theft: null, rape: 17.3, drug_trafficking: null },
  "35": { name: "New Mexico"      , abbr: "NM", homicide: 11.1, incarceration: 259, robbery: 65.3, aggravated_assault: 587.5, burglary: null, motor_vehicle_theft: null, rape: 53.8, drug_trafficking: null },
  "36": { name: "New York"        , abbr: "NY", homicide: 3.0, incarceration: 167, robbery: 96.1, aggravated_assault: 259.6, burglary: null, motor_vehicle_theft: null, rape: 21.7, drug_trafficking: null },
  "37": { name: "North Carolina"  , abbr: "NC", homicide: 8.0, incarceration: 275, robbery: 50.2, aggravated_assault: 290.1, burglary: null, motor_vehicle_theft: null, rape: 28.0, drug_trafficking: null },
  "38": { name: "North Dakota"    , abbr: "ND", homicide: 3.4, incarceration: 240, robbery: 27.4, aggravated_assault: 174.5, burglary: null, motor_vehicle_theft: null, rape: 49.8, drug_trafficking: null },
  "39": { name: "Ohio"            , abbr: "OH", homicide: 5.6, incarceration: 394, robbery: 45.5, aggravated_assault: 197.4, burglary: null, motor_vehicle_theft: null, rape: 45.7, drug_trafficking: null },
  "40": { name: "Oklahoma"        , abbr: "OK", homicide: 6.1, incarceration: 545, robbery: 38.2, aggravated_assault: 318.7, burglary: null, motor_vehicle_theft: null, rape: 59.7, drug_trafficking: null },
  "41": { name: "Oregon"          , abbr: "OR", homicide: 4.5, incarceration: 291, robbery: 57.0, aggravated_assault: 229.1, burglary: null, motor_vehicle_theft: null, rape: 41.2, drug_trafficking: null },
  "42": { name: "Pennsylvania"    , abbr: "PA", homicide: 7.2, incarceration: 300, robbery: 51.4, aggravated_assault: 161.4, burglary: null, motor_vehicle_theft: null, rape: 27.8, drug_trafficking: null },
  "44": { name: "Rhode Island"    , abbr: "RI", homicide: 2.6, incarceration: 122, robbery: 22.2, aggravated_assault: 99.8, burglary: null, motor_vehicle_theft: null, rape: 29.5, drug_trafficking: null },
  "45": { name: "South Carolina"  , abbr: "SC", homicide: 8.9, incarceration: 299, robbery: 35.1, aggravated_assault: 357.1, burglary: null, motor_vehicle_theft: null, rape: 37.1, drug_trafficking: null },
  "46": { name: "South Dakota"    , abbr: "SD", homicide: 3.1, incarceration: 405, robbery: 22.6, aggravated_assault: 283.6, burglary: null, motor_vehicle_theft: null, rape: 51.5, drug_trafficking: null },
  "47": { name: "Tennessee"       , abbr: "TN", homicide: 10.0, incarceration: 341, robbery: 58.4, aggravated_assault: 488.6, burglary: null, motor_vehicle_theft: null, rape: 37.4, drug_trafficking: null },
  "48": { name: "Texas"           , abbr: "TX", homicide: 6.1, incarceration: 477, robbery: 63.5, aggravated_assault: 270.7, burglary: null, motor_vehicle_theft: null, rape: 50.0, drug_trafficking: null },
  "49": { name: "Utah"            , abbr: "UT", homicide: 2.0, incarceration: 186, robbery: 27.3, aggravated_assault: 141.7, burglary: null, motor_vehicle_theft: null, rape: 58.0, drug_trafficking: null },
  "50": { name: "Vermont"         , abbr: "VT", homicide: 2.5, incarceration: 124, robbery: 14.2, aggravated_assault: 166.8, burglary: null, motor_vehicle_theft: null, rape: 34.7, drug_trafficking: null },
  "51": { name: "Virginia"        , abbr: "VA", homicide: 6.0, incarceration: 314, robbery: 33.1, aggravated_assault: 152.2, burglary: null, motor_vehicle_theft: null, rape: 27.8, drug_trafficking: null },
  "53": { name: "Washington"      , abbr: "WA", homicide: 4.8, incarceration: 181, robbery: 67.5, aggravated_assault: 217.0, burglary: null, motor_vehicle_theft: null, rape: 37.8, drug_trafficking: null },
  "54": { name: "West Virginia"   , abbr: "WV", homicide: 5.9, incarceration: 328, robbery: 9.7, aggravated_assault: 185.8, burglary: null, motor_vehicle_theft: null, rape: 48.0, drug_trafficking: null },
  "55": { name: "Wisconsin"       , abbr: "WI", homicide: 4.9, incarceration: 346, robbery: 39.4, aggravated_assault: 200.1, burglary: null, motor_vehicle_theft: null, rape: 34.8, drug_trafficking: null },
  "56": { name: "Wyoming"         , abbr: "WY", homicide: 3.1, incarceration: 378, robbery: 7.1, aggravated_assault: 135.8, burglary: null, motor_vehicle_theft: null, rape: 58.0, drug_trafficking: null }
};
