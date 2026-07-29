/* ================================================================
 * DESIGN NOTES — MortalityIndex motion piece
 * ----------------------------------------------------------------
 * The brand on MortalityIndex.com is dark-mode-only with a single
 * saturated accent red (#e63946). The deployed OG image pairs a
 * serif wordmark (red "Mortality" / white "Index") against ink-
 * dark backdrop. We carry that identity all the way through the
 * 26-second piece — there is NO mid-video pivot to bone-white.
 * The spec's `--bg-alt` (#F4F1EC) was dropped to keep brand
 * fidelity; emotional contrast comes from typography weight and
 * pacing, not from inverting the canvas.
 *
 * Color tokens below mirror the site's `styles.css` variables
 * verbatim, so the video and the site read as one system.
 *
 * Typography pairs an editorial serif (Fraunces) for headlines
 * and wordmark with a grotesque (Inter) for data labels and
 * captions. Both are loaded via @remotion/google-fonts so the
 * project renders reproducibly with no font-licensing dependencies.
 *
 * Motion principle: things should feel inevitable, not animated.
 * Every transition uses spring() with damping high enough to
 * prevent overshoot. No bounces. No easing flourishes.
 *
 * Type scale (px @ 1080p):
 *   display     96  — wordmark, scene-1 headline
 *   scene       64  — scene VO type
 *   pivot       72  — Scene 4.5 only (1.125× scene)
 *   data label  24
 *   caption     22
 *   kicker      14  (uppercase, letter-spacing 0.18em)
 *
 * To iterate: tweak the exported objects below. Every scene reads
 * from these tokens — there are no hard-coded colors or sizes
 * in the scene files.
 * ============================================================= */

export const colors = {
  bg: "#0e0f12",
  panel: "#16181d",
  ink: "#e9eaee",
  inkSoft: "#c9cdd6",
  muted: "#8b93a1",
  line: "#2a2d35",
  accent: "#e63946",
  accentDim: "rgba(230, 57, 70, 0.45)",
  ghost: "rgba(233, 234, 238, 0.18)",
  ghostStrong: "rgba(233, 234, 238, 0.32)",
  bar: "#1b1e24",
  good: "#2e7d32",
  warn: "#c62828",
} as const;

export const fonts = {
  display: '"Fraunces", Georgia, "Times New Roman", serif',
  body: '"Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  mono: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
} as const;

export const sizes = {
  display: 96,
  scene: 64,
  pivot: 72,
  data: 24,
  caption: 22,
  kicker: 14,
  micro: 12,
} as const;

export const tracking = {
  tight: "-0.025em",
  display: "-0.02em",
  body: "0",
  kicker: "0.18em",
  caps: "0.12em",
} as const;

export const spacing = {
  page: 96,
  block: 48,
  unit: 16,
  hairline: 1,
} as const;

export const spring = {
  documentary: { damping: 200, stiffness: 100, mass: 1 },
  decisive: { damping: 180, stiffness: 140, mass: 1 },
  slow: { damping: 220, stiffness: 70, mass: 1 },
} as const;

export const fps = 30;
export const totalFrames = 780;
export const width = 1920;
export const height = 1080;

/* Scene boundaries (frame ranges) — single source of truth for
 * timing across MortalityIndex.tsx, captions, and the sidecar VTT. */
export const scenes = {
  s1: { from: 0, duration: 90 },
  s2: { from: 90, duration: 120 },
  s3: { from: 210, duration: 120 },
  s4: { from: 330, duration: 120 },
  s45: { from: 450, duration: 120 },
  s5: { from: 570, duration: 90 },
  s6: { from: 660, duration: 120 },
} as const;

/* Caption track — each line keys to a scene start. Captions fade
 * in 6 frames before scene start and fade out 6 frames after the
 * spoken duration ends. */
export const captions = [
  { from: 0, duration: 90, text: "What's going to kill us isn't what's on the news." },
  { from: 90, duration: 120, text: "The loudest stories are rarely the deadliest." },
  { from: 210, duration: 120, text: "The headlines don't match the data." },
  { from: 330, duration: 120, text: "And the people we're actually losing? Their causes never trend." },
  { from: 450, duration: 120, text: "We don't ignore them on purpose. We just never see the numbers." },
  { from: 570, duration: 90, text: "That's why we built MortalityIndex. The real numbers. The quiet killers." },
  { from: 660, duration: 120, text: "Because fearing the wrong things has a body count too." },
] as const;
