import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fonts, sizes, spring as springConf, tracking } from "../design/tokens";

export const Scene5Logo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // "Everything collapses to center" — represented by a quick fade
  // to clean ground (frames 0–30).
  const collapse = spring({
    frame,
    fps,
    config: springConf.decisive,
    durationInFrames: 30,
  });

  // Logo lockup forms, frames 30–60. Two halves slide together.
  const logoProgress = spring({
    frame: frame - 30,
    fps,
    config: springConf.documentary,
    durationInFrames: 30,
  });

  const leftX = interpolate(logoProgress, [0, 1], [-32, 0]);
  const rightX = interpolate(logoProgress, [0, 1], [32, 0]);
  const logoOpacity = interpolate(logoProgress, [0, 1], [0, 1]);

  // Tagline appears, frames 60–90
  const taglineOpacity = interpolate(frame, [60, 84], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const taglineLift = interpolate(frame, [60, 84], [10, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ position: "absolute", inset: 0, background: colors.bg }}>
      {/* Subtle vignette to ground the wordmark */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.55) 100%)",
          opacity: collapse,
        }}
      />

      {/* Wordmark */}
      <div
        style={{
          position: "absolute",
          top: 420,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: fonts.display,
          fontSize: 156,
          fontWeight: 700,
          letterSpacing: "-0.03em",
          lineHeight: 1,
          opacity: logoOpacity,
        }}
      >
        <span
          style={{
            color: colors.accent,
            display: "inline-block",
            transform: `translateX(${leftX}px)`,
          }}
        >
          Mortality
        </span>
        <span
          style={{
            color: colors.ink,
            display: "inline-block",
            transform: `translateX(${rightX}px)`,
          }}
        >
          Index
        </span>
      </div>

      {/* Hairline beneath wordmark */}
      <div
        style={{
          position: "absolute",
          top: 612,
          left: 0,
          right: 0,
          margin: "0 auto",
          width: `${logoProgress * 220}px`,
          height: 2,
          background: colors.accent,
        }}
      />

      {/* Tagline */}
      <div
        style={{
          position: "absolute",
          top: 644,
          left: 0,
          right: 0,
          textAlign: "center",
          color: colors.muted,
          fontFamily: fonts.body,
          fontSize: sizes.data + 4,
          fontWeight: 500,
          letterSpacing: "0.04em",
          opacity: taglineOpacity,
          transform: `translateY(${taglineLift}px)`,
        }}
      >
        The real numbers. The quiet killers.
      </div>
    </div>
  );
};
