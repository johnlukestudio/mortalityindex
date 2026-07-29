import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { colors, fonts, sizes, tracking } from "../design/tokens";
import { Sparkline } from "../components/Sparkline";
import { USMap } from "../components/USMap";
import { quietKillers } from "../data/mortalityData";

export const Scene4Sparklines: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Map shrinks from full width to a small left-quadrant element, frames 0–30.
  const mapShrink = interpolate(frame, [0, 30], [1, 0.42], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const mapX = interpolate(frame, [0, 30], [280, 96], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const mapY = interpolate(frame, [0, 30], [220, 360], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const mapOpacity = interpolate(frame, [0, 30, 36], [1, 1, 0.45], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Grid layout: 3 columns × 3 rows of sparkline cards on the right
  const gridLeft = 920;
  const gridTop = 220;
  const cellW = 320;
  const cellH = 180;
  const gapX = 20;
  const gapY = 20;

  // Each sparkline starts drawing at staggered offset from frame 30
  const baseStart = 30;
  const stagger = 6;
  const drawDuration = 60;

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
      {/* Kicker + headline */}
      <div
        style={{
          position: "absolute",
          top: 96,
          left: 280,
          color: colors.muted,
          fontFamily: fonts.body,
          fontSize: sizes.kicker,
          fontWeight: 600,
          letterSpacing: tracking.kicker,
          textTransform: "uppercase",
          opacity: titleOpacity,
        }}
      >
        The quiet killers · Rising, never trending
      </div>
      <div
        style={{
          position: "absolute",
          top: 124,
          left: 280,
          color: colors.ink,
          fontFamily: fonts.display,
          fontSize: 52,
          fontWeight: 600,
          letterSpacing: tracking.display,
          lineHeight: 1.1,
          opacity: titleOpacity,
        }}
      >
        Causes you've never seen on the news.
      </div>

      {/* Recessed map, left quadrant */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1920,
          height: 1080,
          opacity: mapOpacity,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: mapY,
            left: mapX,
            width: 1360 * mapShrink,
            height: 720 * mapShrink,
          }}
        >
          <USMap
            fadeInStart={-30}
            fadeInDuration={1}
            clusterStart={-30}
            width={1360 * mapShrink}
            height={720 * mapShrink}
            maxOpacity={0.55}
          />
        </div>
      </div>

      {/* 3×3 sparkline grid */}
      {quietKillers.slice(0, 9).map((sk, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        const x = gridLeft + col * (cellW + gapX);
        const y = gridTop + row * (cellH + gapY);
        const drawStart = baseStart + i * stagger;
        return (
          <div
            key={sk.label}
            style={{ position: "absolute", left: x, top: y }}
          >
            <Sparkline
              label={sk.label}
              endLabel={sk.endLabel}
              series={sk.series}
              drawStart={drawStart}
              drawDuration={drawDuration}
              width={cellW}
              height={cellH}
            />
          </div>
        );
      })}
    </div>
  );
};
