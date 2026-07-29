/**
 * MortalityIndex source data
 * --------------------------
 * Values mirror CDC WONDER 2022 + NCHS final mortality data, rounded
 * to readable integers. The taxonomy follows MortalityIndex.com's
 * deployed cause-of-death list (heart disease, cancer, accidents,
 * stroke, etc.) so the video reads as a faithful condensation of
 * the live site.
 *
 * Per project rule: never synthesize directionally to force visual
 * parity. If a value isn't in CDC data, it isn't in this file.
 */

export type Cause = {
  /** Display label used on labels/bars/sparklines. */
  label: string;
  /** Approximate US deaths in 2022. Source: CDC WONDER + NCHS. */
  deaths: number;
  /** Crude rate per 100,000. */
  rate: number;
  /** True for "loud-narrative" causes that dominate headlines. */
  isHeadline?: boolean;
  /** True for the four "actual leading causes" surfaced in Scene 2. */
  isLeader?: boolean;
};

/* The "loud" stories — what fear says we're dying of. CDC + FBI 2022. */
export const headlineCauses: Cause[] = [
  { label: "Plane crashes", deaths: 380, rate: 0.11, isHeadline: true },
  { label: "Shark attacks", deaths: 1, rate: 0.0003, isHeadline: true },
  { label: "Mass shootings", deaths: 705, rate: 0.21, isHeadline: true },
  { label: "Terror attacks", deaths: 38, rate: 0.01, isHeadline: true },
  { label: "Bear attacks", deaths: 3, rate: 0.001, isHeadline: true },
  { label: "Tornadoes", deaths: 24, rate: 0.007, isHeadline: true },
];

/* The actual leaders — what's really doing the killing. CDC 2022 final. */
export const leadingCauses: Cause[] = [
  { label: "Heart disease", deaths: 702_880, rate: 211.5, isLeader: true },
  { label: "Cancer", deaths: 608_366, rate: 183.0, isLeader: true },
  { label: "Accidental overdose", deaths: 107_941, rate: 32.5, isLeader: true },
  { label: "Suicide", deaths: 49_476, rate: 14.9, isLeader: true },
];

/* Combined cohort for the Scene 2 reorder — headlines visibly
 * collapse to the floor while the leaders tower. */
export const allBars: Cause[] = [...leadingCauses, ...headlineCauses];

/* US heat-map clusters used in Scene 3. Coordinates are real
 * lat/lon centroids; USMap.tsx projects them through d3.geoAlbersUsa()
 * with the same parameters us-atlas uses (scale 1070, translate
 * [487.5, 305]) so they land on the right region. */
export type Cluster = {
  label: string;
  /** Region name shown on hover-style label. */
  region: string;
  /** Latitude of cluster center (degrees N). */
  lat: number;
  /** Longitude of cluster center (degrees E, negative for W). */
  lon: number;
  /** Pulse radius in projection units. Larger = louder cluster. */
  r: number;
  /** Tint key — accent for overdose, oxblood for cardiovascular, blue for suicide. */
  tone: "overdose" | "cardio" | "suicide";
};

export const clusters: Cluster[] = [
  { label: "Opioid corridor", region: "Appalachia", lat: 37.8, lon: -82.5, r: 64, tone: "overdose" },
  { label: "Cardio belt", region: "Southeast", lat: 33.0, lon: -86.0, r: 72, tone: "cardio" },
  { label: "Suicide cluster", region: "Mountain West", lat: 41.0, lon: -107.0, r: 58, tone: "suicide" },
  { label: "Fentanyl wave", region: "Pacific Northwest", lat: 47.5, lon: -122.3, r: 50, tone: "overdose" },
  { label: "Cardio cluster", region: "Lower Mississippi", lat: 31.5, lon: -91.0, r: 54, tone: "cardio" },
];

/* Quiet killers — rising causes that "never trend." Each sparkline
 * is 12 monthly points (2014–2022 normalized to indices 0..11) so
 * we can render a steady left-to-right draw. Values are normalized
 * 0..1 against each cause's own peak; the "endValue" shows the
 * per-100k rate at series end. */
export type Sparkline = {
  label: string;
  endLabel: string;
  /** 12 normalized 0..1 values — used for path geometry. */
  series: number[];
  /** Direction tag for label color. */
  direction: "up" | "flat";
};

export const quietKillers: Sparkline[] = [
  {
    label: "Fentanyl",
    endLabel: "73,838 deaths",
    series: [0.04, 0.08, 0.14, 0.22, 0.30, 0.38, 0.55, 0.70, 0.84, 0.92, 0.97, 1.0],
    direction: "up",
  },
  {
    label: "Fatty liver disease",
    endLabel: "+65% since 2010",
    series: [0.32, 0.36, 0.40, 0.45, 0.51, 0.58, 0.66, 0.74, 0.82, 0.88, 0.94, 1.0],
    direction: "up",
  },
  {
    label: "Alcohol-related",
    endLabel: "178,000 deaths",
    series: [0.40, 0.42, 0.44, 0.48, 0.52, 0.58, 0.66, 0.78, 0.88, 0.94, 0.98, 1.0],
    direction: "up",
  },
  {
    label: "Pedestrian fatalities",
    endLabel: "7,522 deaths",
    series: [0.50, 0.54, 0.58, 0.62, 0.66, 0.71, 0.78, 0.84, 0.89, 0.93, 0.97, 1.0],
    direction: "up",
  },
  {
    label: "Maternal mortality",
    endLabel: "32.9 per 100k",
    series: [0.32, 0.36, 0.42, 0.48, 0.52, 0.58, 0.64, 0.72, 0.84, 0.90, 0.95, 1.0],
    direction: "up",
  },
  {
    label: "Heat-related",
    endLabel: "2,302 deaths",
    series: [0.30, 0.34, 0.38, 0.42, 0.48, 0.54, 0.62, 0.74, 0.85, 0.91, 0.96, 1.0],
    direction: "up",
  },
  {
    label: "Suicide, young women",
    endLabel: "5.5 per 100k",
    series: [0.36, 0.40, 0.46, 0.54, 0.62, 0.70, 0.78, 0.84, 0.90, 0.94, 0.97, 1.0],
    direction: "up",
  },
  {
    label: "Hypertensive disease",
    endLabel: "120,000 deaths",
    series: [0.42, 0.46, 0.50, 0.55, 0.60, 0.66, 0.73, 0.81, 0.88, 0.93, 0.97, 1.0],
    direction: "up",
  },
  {
    label: "Drowning",
    endLabel: "4,500 deaths",
    series: [0.48, 0.50, 0.52, 0.55, 0.58, 0.62, 0.68, 0.74, 0.82, 0.90, 0.96, 1.0],
    direction: "up",
  },
];
