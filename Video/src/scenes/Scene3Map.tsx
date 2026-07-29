import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { colors, fonts, sizes, tracking } from "../design/tokens";
import { USMap } from "../components/USMap";

export const Scene3Map: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 18], [0, 1], {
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
        Cause of death · By region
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
        Where the real numbers live.
      </div>

      {/* Map */}
      <div
        style={{
          position: "absolute",
          top: 220,
          left: 280,
          width: 1360,
          height: 720,
        }}
      >
        <USMap
          fadeInStart={0}
          fadeInDuration={30}
          clusterStart={30}
          width={1360}
          height={720}
        />

        {/* Cluster legend, fades in last */}
        <div
          style={{
            position: "absolute",
            top: 600,
            left: 16,
            display: "flex",
            gap: 40,
            opacity: interpolate(frame, [60, 90], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {[
            { label: "Opioid corridor", c: colors.accent },
            { label: "Cardiovascular belt", c: "#d97706" },
            { label: "Suicide cluster", c: "#7c93ff" },
          ].map((it) => (
            <div
              key={it.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                color: colors.inkSoft,
                fontFamily: fonts.body,
                fontSize: sizes.micro,
                letterSpacing: tracking.kicker,
                textTransform: "uppercase",
              }}
            >
              <span
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: 999,
                  background: it.c,
                }}
              />
              {it.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
