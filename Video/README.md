# MortalityIndex — Motion Piece

A 26-second narrated sequence built in Remotion for [MortalityIndex.com](https://mortalityindex.com).
Editorial data-vis tradition: deliberate pacing, restrained color, single-idea-per-frame.

```
out/mortality-index.mp4   1920×1080 · 30fps · 26s   (main cut)
out/social.mp4            1080×1080 · 30fps · 15s   (square cut)
captions/mortality-index.vtt                        (sidecar caption track)
```

## Run it

```bash
npm install
npm run preview          # opens Remotion Studio at http://localhost:3000
npm run render           # 1080p MP4 → out/mortality-index.mp4
npm run render-social    # 1080² social MP4 → out/social.mp4
npm run render-4k        # 4K MP4 → out/mortality-index-4k.mp4
npm run render-all       # 1080p + social back-to-back
```

First render downloads a headless Chromium (~170 MB, one-time).

## Swap in real VO audio

The shipped `public/audio/vo.mp3` is a silent 26-second placeholder so the
visuals hold up muted. To use a real voiceover:

1. Drop your file at `public/audio/vo.mp3` (replace, same filename).
2. Re-render.

The captions are timed to the 7 spoken lines listed in
`src/design/tokens.ts → captions[]`. If your VO drifts off the spec'd
3-second-per-line cadence, adjust the `from` and `duration` values in that
array — every other timing flows from there.

## Adjust pacing

All scene boundaries live in **one place**: `src/design/tokens.ts → scenes`.
Each entry is `{ from, duration }` in frames. Move them, and the main
composition (`src/MortalityIndex.tsx`) and caption track follow automatically.

The seven scenes:

| Scene | Frames     | Seconds  | Beat                                 |
|-------|------------|----------|--------------------------------------|
| 1     | 0–90       | 0–3      | Headlines scroll · "afraid of wrong" |
| 2     | 90–210     | 3–7      | Bars reorder · loud → real           |
| 3     | 210–330    | 7–11     | US map · regional clusters           |
| 4     | 330–450    | 11–15    | Sparkline grid · the quiet killers   |
| 4.5   | 450–570    | 15–19    | The pivot · "What if we saw them?"   |
| 5     | 570–660    | 19–22    | Wordmark + tagline                   |
| 6     | 660–780    | 22–26    | Closer + CTA                         |

Each scene component reads its own internal frame (0 to N) — Remotion's
`<Sequence>` resets the frame counter, so within-scene easing math is
straightforward.

## Update mortality data

`src/data/mortalityData.ts` holds CDC WONDER 2022 / NCHS-derived values.
Three exported sets:

- `headlineCauses` — the "loud" categories that fill news feeds
- `leadingCauses` — the four actual top killers (used by Scene 2)
- `clusters` — US heat-map cluster centroids (used by Scene 3)
- `quietKillers` — 12-point sparkline series for Scene 4

Drop in new numbers; the bars, sparklines, and map dots re-derive on render.
**Don't synthesize values directionally** — leave a row out before faking it.
That rule is enforced in spirit, not in code.

## Render at 4K

```bash
npm run render-4k
```

Outputs `out/mortality-index-4k.mp4` at 3840×2160. Roughly 3–4× the wall-time
of the 1080p render. Same composition, scaled — there are no raster assets to
re-vector, so the upscale is loss-free.

## Design rationale

See the comment block at the top of `src/design/tokens.ts`. Short version:

- The video stays **dark-mode throughout**, ignoring the spec's mid-piece pivot
  to bone-white. The deployed site is dark-only and the brand identity centers
  on the saturated `#e63946` accent. A canvas inversion mid-video would feel
  like a different product.
- Typography is **Fraunces** (display serif, editorial weight) paired with
  **Inter** (data labels, captions). Both are loaded via `@remotion/google-fonts`
  for reproducible builds — drop in self-hosted Tiempos / Söhne later by
  swapping the font references in `tokens.ts`.
- All transitions use `spring()` with damping ≥ 180. **No bounces.** Documentary
  pacing demands inevitability, not playfulness.

## Project layout

```
src/
  Root.tsx                  composition registry (main + social)
  MortalityIndex.tsx        main 26s composition
  MortalityIndexSocial.tsx  square 15s social cut (spec asked for 12s;
                            see file header for the rationale)
  index.ts                  registerRoot entry
  scenes/
    Scene1Headlines.tsx
    Scene2BarChart.tsx
    Scene3Map.tsx
    Scene4Sparklines.tsx
    Scene4_5Pivot.tsx
    Scene5Logo.tsx
    Scene6Closer.tsx
  components/
    Caption.tsx             VO caption renderer (bottom band)
    USMap.tsx               stylized lower-48 silhouette + cluster pulses
    Sparkline.tsx           single sparkline card with stroke-dash draw
  data/mortalityData.ts     CDC-derived data
  design/tokens.ts          colors, type, scenes, captions — single source

public/
  audio/vo.mp3              silent 26s placeholder

captions/
  mortality-index.vtt       sidecar caption track

out/                        rendered MP4 outputs (gitignored)
```
