import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { colors, fonts, sizes, tracking } from "../design/tokens";
import { Sparkline } from "../components/Sparkline";
import { quietKillers } from "../data/mortalityData";

/**
 * Scene 4.5 — The pivot. Sparklines hold-and-desaturate to ghost
 * weight; pivot type lands center, slightly larger than the prior
 * scene type; a horizontal rule draws across to signal turn from
 * problem to solution.
 *
 * This is the emotional fulcrum. Pacing is slower here than
 * adjacent scenes by design.
 */

const gridLeft = 920;
const gridTop = 220;
const cellW = 320;
const cellH = 180;
const gapX = 20;
const gapY = 20;

export const Scene4_5Pivot: React.FC = () => {
  const frame = useCurrentFrame();

  // Sparklines desaturate from accent → ghost over frames 0–30.
  const desaturate = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Pivot type fades up, frames 30–60. Slight rise.
  const typeOpacity = interpolate(frame, [30, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const typeLift = interpolate(frame, [30, 60], [16, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Horizontal rule draws across, frames 60–90
  const ruleProgress = interpolate(frame, [60, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const sceneOut = interpolate(frame, [110, 120], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: colors.bg,
        opacity: sceneOut,
      }}
    >
      {/* Sparklines hold their final drawn state and desaturate from
          accent → ghost gray over frames 0–30. */}
      {quietKillers.slice(0, 9).map((sk, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        const x = gridLeft + col * (cellW + gapX);
        const y = gridTop + row * (cellH + gapY);
        return (
          <div
            key={sk.label}
            style={{ position: "absolute", left: x, top: y }}
          >
            <Sparkline
              label={sk.label}
              endLabel={sk.endLabel}
              series={sk.series}
              drawStart={-1000}
              drawDuration={1}
              width={cellW}
              height={cellH}
              desaturate={desaturate}
            />
          </div>
        );
      })}

      {/* Center pivot type */}
      <div
        style={{
          position: "absolute",
          top: 460,
          left: 0,
          right: 0,
          textAlign: "center",
          color: colors.ink,
          fontFamily: fonts.display,
          fontSize: sizes.pivot,
          fontWeight: 600,
          letterSpacing: tracking.display,
          lineHeight: 1.05,
          opacity: typeOpacity,
          transform: `translateY(${typeLift}px)`,
        }}
      >
        What if we saw them?
      </div>

      {/* Horizontal rule beneath */}
      <div
        style={{
          position: "absolute",
          top: 600,
          left: 480,
          right: 480,
          height: 2,
          background: colors.accent,
          transform: `scaleX(${ruleProgress})`,
          transformOrigin: "left center",
          opacity: typeOpacity,
        }}
      />

      {/* Subtle attribution beneath rule */}
      <div
        style={{
          position: "absolute",
          top: 624,
          left: 0,
          right: 0,
          textAlign: "center",
          color: colors.muted,
          fontFamily: fonts.body,
          fontSize: sizes.kicker,
          letterSpacing: tracking.kicker,
          textTransform: "uppercase",
          opacity: interpolate(frame, [80, 100], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Mortality · Index
      </div>
    </div>
  );
};
