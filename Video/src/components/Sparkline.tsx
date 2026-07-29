import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { colors, fonts, sizes, tracking } from "../design/tokens";

type SparklineProps = {
  label: string;
  endLabel: string;
  /** Normalized 0..1 series. Length should be >= 2. */
  series: readonly number[];
  /** Frame at which this sparkline begins drawing (relative to parent). */
  drawStart: number;
  /** Number of frames to draw the line. */
  drawDuration: number;
  /**
   * Desaturation amount, 0..1. 0 = full accent red. 1 = ghost gray
   * with reduced opacity. Used by Scene 4.5 to animate from accent
   * to ghost over 30 frames.
   */
  desaturate?: number;
  width?: number;
  height?: number;
};

/** Interpolate a color from accent red to muted gray. */
const interpolateLineColor = (t: number): string => {
  // accent #e63946 → muted #8b93a1
  const r = Math.round(230 * (1 - t) + 139 * t);
  const g = Math.round(57 * (1 - t) + 147 * t);
  const b = Math.round(70 * (1 - t) + 161 * t);
  return `rgb(${r}, ${g}, ${b})`;
};

export const Sparkline: React.FC<SparklineProps> = ({
  label,
  endLabel,
  series,
  drawStart,
  drawDuration,
  desaturate = 0,
  width = 360,
  height = 160,
}) => {
  const frame = useCurrentFrame();
  const padX = 16;
  const padTop = 36;
  const padBottom = 28;
  const drawableW = width - padX * 2;
  const drawableH = height - padTop - padBottom;

  const points = series.map((v, i) => {
    const x = padX + (i / (series.length - 1)) * drawableW;
    const y = padTop + (1 - v) * drawableH;
    return [x, y] as const;
  });

  const fullPath = points
    .map(([x, y], i) => (i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`))
    .join(" ");

  const pathProgress = interpolate(
    frame,
    [drawStart, drawStart + drawDuration],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const labelOpacity = interpolate(
    frame,
    [drawStart - 4, drawStart + 6],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const cardOpacity = interpolate(desaturate, [0, 1], [1, 0.55]);

  const pathLen = points.reduce((acc, p, i) => {
    if (i === 0) return acc;
    const [x1, y1] = points[i - 1];
    const [x2, y2] = p;
    return acc + Math.hypot(x2 - x1, y2 - y1);
  }, 0);

  const lineColor = interpolateLineColor(desaturate);
  const labelColor = desaturate > 0.5 ? colors.muted : colors.ink;
  const endLabelColor = interpolateLineColor(desaturate);

  const [endX, endY] = points[points.length - 1];
  const dotOpacity = interpolate(
    frame,
    [drawStart + drawDuration - 4, drawStart + drawDuration],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ display: "block", opacity: cardOpacity }}
    >
      <rect
        x={0}
        y={0}
        width={width}
        height={height}
        rx={10}
        fill={colors.panel}
        stroke={colors.line}
        strokeWidth={1}
      />

      <text
        x={padX}
        y={22}
        fill={labelColor}
        fontFamily={fonts.body}
        fontSize={sizes.data - 6}
        fontWeight={600}
        letterSpacing={tracking.body}
        opacity={labelOpacity}
      >
        {label}
      </text>

      <text
        x={width - padX}
        y={22}
        fill={endLabelColor}
        fontFamily={fonts.body}
        fontSize={sizes.micro}
        fontWeight={700}
        textAnchor="end"
        letterSpacing="0.04em"
        opacity={labelOpacity}
      >
        {endLabel}
      </text>

      <line
        x1={padX}
        x2={width - padX}
        y1={height - padBottom + 4}
        y2={height - padBottom + 4}
        stroke={colors.line}
        strokeWidth={1}
      />

      <path
        d={fullPath}
        fill="none"
        stroke={lineColor}
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={pathLen}
        strokeDashoffset={pathLen * (1 - pathProgress)}
      />

      <circle cx={endX} cy={endY} r={4} fill={lineColor} opacity={dotOpacity} />
    </svg>
  );
};
