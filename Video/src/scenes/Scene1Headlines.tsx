import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fonts, sizes, tracking } from "../design/tokens";

const headlines = [
  "Mass shooting downtown",
  "Plane goes down off coast",
  "Shark attack closes beach",
  "Bear mauls hiker",
  "Tornado flattens town",
  "Terror plot foiled",
  "Carjacking caught on camera",
  "Police chase ends in crash",
  "Subway pushed onto tracks",
  "Home invasion at 3 a.m.",
  "Stalker arrested",
  "Officer down",
];

export const Scene1Headlines: React.FC = () => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();

  // Single-line type fades up center-screen, frames 6–24.
  const typeOpacity = interpolate(frame, [6, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const typeLift = interpolate(frame, [6, 24], [12, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Kicker fades up just before the headline.
  const kickerOpacity = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Continuous slow scroll for the ghost headlines, looped.
  const scrollSpeed = 1.4; // px/frame
  const scrollX = (frame * scrollSpeed) % 1200;

  // Ghost headlines fade in over frames 18–48, hold to scene end.
  const ghostOpacity = interpolate(frame, [18, 48], [0, 0.55], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Scene-out fade so Scene 2 can hard-snap on the bars.
  const sceneOut = interpolate(frame, [82, 90], [1, 0], {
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
      {/* Kicker */}
      <div
        style={{
          position: "absolute",
          top: 220,
          left: 0,
          right: 0,
          textAlign: "center",
          color: colors.muted,
          fontFamily: fonts.body,
          fontSize: sizes.kicker,
          fontWeight: 600,
          letterSpacing: tracking.kicker,
          textTransform: "uppercase",
          opacity: kickerOpacity,
        }}
      >
        Mortality · United States · 2022
      </div>

      {/* Center line */}
      <div
        style={{
          position: "absolute",
          top: 320,
          left: 0,
          right: 0,
          textAlign: "center",
          color: colors.ink,
          fontFamily: fonts.display,
          fontSize: sizes.display,
          fontWeight: 600,
          letterSpacing: tracking.display,
          lineHeight: 1.05,
          opacity: typeOpacity,
          transform: `translateY(${typeLift}px)`,
        }}
      >
        We are afraid of the wrong things.
      </div>

      {/* Ghost-text scroll lane (a single row, looped via duplicate render) */}
      <div
        style={{
          position: "absolute",
          top: 540,
          left: 0,
          right: 0,
          height: 320,
          opacity: ghostOpacity,
          maskImage:
            "linear-gradient(to right, transparent 0%, #000 12%, #000 88%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, #000 12%, #000 88%, transparent 100%)",
        }}
      >
        {[0, 1, 2, 3].map((row) => (
          <div
            key={row}
            style={{
              position: "absolute",
              top: row * 80,
              left: 0,
              width: width * 3,
              transform: `translateX(${-scrollX - row * 280}px)`,
              display: "flex",
              gap: 96,
              filter: "blur(0.4px)",
              whiteSpace: "nowrap",
            }}
          >
            {[...headlines, ...headlines, ...headlines].map((h, i) => (
              <span
                key={`${row}-${i}`}
                style={{
                  color: colors.ghost,
                  fontFamily: fonts.display,
                  fontSize: 48,
                  fontWeight: 500,
                  letterSpacing: tracking.display,
                  opacity: 0.85,
                }}
              >
                {h.toUpperCase()}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
