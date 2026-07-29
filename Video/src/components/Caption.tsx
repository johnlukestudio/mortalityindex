import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { colors, fonts, sizes, tracking } from "../design/tokens";

type CaptionProps = {
  text: string;
  /** Frame within the caption's own Sequence (0-indexed). */
  durationInFrames: number;
};

/**
 * Renders one VO caption inside its parent <Sequence>. Frame 0 of the
 * Sequence corresponds to "6 frames before scene start" — the caption
 * fades up over those 6 frames, holds, then fades out 6 frames before
 * `durationInFrames`.
 */
export const Caption: React.FC<CaptionProps> = ({ text, durationInFrames }) => {
  const frame = useCurrentFrame();
  const fadeIn = 6;
  const fadeOut = 6;
  const opacity = interpolate(
    frame,
    [0, fadeIn, durationInFrames - fadeOut, durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: 88,
        background: "rgba(0, 0, 0, 0.6)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity,
        backdropFilter: "blur(4px)",
      }}
    >
      <span
        style={{
          color: colors.ink,
          fontFamily: fonts.body,
          fontSize: sizes.caption,
          fontWeight: 500,
          letterSpacing: tracking.body,
          padding: "0 48px",
          textAlign: "center",
        }}
      >
        {text}
      </span>
    </div>
  );
};
