import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { colors, fonts, sizes, tracking } from "../design/tokens";
import { USMap } from "../components/USMap";

export const Scene6Closer: React.FC = () => {
  const frame = useCurrentFrame();

  // Closing line fades up, frames 0–30
  const lineOpacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lineLift = interpolate(frame, [0, 30], [12, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Map fades in behind, frames 30–90, target opacity 0.15
  const mapOpacity = interpolate(frame, [30, 90], [0, 0.15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // CTA fades up, frames 60–100
  const ctaOpacity = interpolate(frame, [60, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ctaLift = interpolate(frame, [60, 100], [10, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ position: "absolute", inset: 0, background: colors.bg }}>
      {/* Background map */}
      <div
        style={{
          position: "absolute",
          top: 180,
          left: 280,
          width: 1360,
          height: 720,
          opacity: mapOpacity,
          pointerEvents: "none",
        }}
      >
        <USMap
          fadeInStart={30}
          fadeInDuration={60}
          clusterStart={30}
          width={1360}
          height={720}
          maxOpacity={1}
        />
      </div>

      {/* Closing line */}
      <div
        style={{
          position: "absolute",
          top: 380,
          left: 0,
          right: 0,
          textAlign: "center",
          color: colors.ink,
          fontFamily: fonts.display,
          fontSize: 84,
          fontWeight: 600,
          letterSpacing: tracking.display,
          lineHeight: 1.1,
          padding: "0 240px",
          opacity: lineOpacity,
          transform: `translateY(${lineLift}px)`,
        }}
      >
        Fearing the wrong things has a body count too.
      </div>

      {/* CTA — wordmark stack */}
      <div
        style={{
          position: "absolute",
          top: 600,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: ctaOpacity,
          transform: `translateY(${ctaLift}px)`,
        }}
      >
        <div
          style={{
            color: colors.muted,
            fontFamily: fonts.body,
            fontSize: sizes.kicker,
            fontWeight: 600,
            letterSpacing: tracking.kicker,
            textTransform: "uppercase",
            marginBottom: 18,
          }}
        >
          mortalityindex.com
        </div>
        <div
          style={{
            color: colors.accent,
            fontFamily: fonts.body,
            fontSize: sizes.data + 4,
            fontWeight: 600,
            letterSpacing: "0.04em",
          }}
        >
          Explore the Index  →
        </div>
      </div>
    </div>
  );
};
