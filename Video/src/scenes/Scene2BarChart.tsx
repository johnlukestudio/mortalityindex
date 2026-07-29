import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fonts, sizes, spring as springConf, tracking } from "../design/tokens";

/**
 * Scene 2 — Bar chart. Three beats:
 *
 *   Beat 1 (frames 0–30, "snap"): Each row appears in HEADLINE order
 *     with a visually EQUAL bar — what fear's airtime suggests.
 *     Every cause looks like an equal-weight threat.
 *
 *   Beat 2 (frames 30–90, "reality"): Bars resize to actual death
 *     counts (log-tempered to keep the floor barely-visible) AND
 *     reorder by real magnitude. The four leaders rise; the loud
 *     stories collapse to floor-tiny.
 *
 *   Beat 3 (frames 90–120, "hold"): The new reality holds, so the
 *     viewer can sit with it.
 *
 * The `fearValue` of 1 is a deliberate stylization, not a synthesized
 * data point — every row gets the same weight so the visual reads as
 * "by airtime, all of these feel huge." The `value` field is the real
 * 2022 CDC death count.
 */

type BarRow = {
  label: string;
  /** Real US deaths in 2022. */
  value: number;
  /** True for the four actual leading causes. */
  isLeader: boolean;
};

// Headline order — what fear says is a top killer (descending fear weight).
const headlineOrder: BarRow[] = [
  { label: "Mass shootings", value: 705, isLeader: false },
  { label: "Plane crashes", value: 380, isLeader: false },
  { label: "Terror attacks", value: 38, isLeader: false },
  { label: "Tornadoes", value: 24, isLeader: false },
  { label: "Bear attacks", value: 3, isLeader: false },
  { label: "Shark attacks", value: 1, isLeader: false },
  { label: "Suicide", value: 49476, isLeader: true },
  { label: "Accidental overdose", value: 107941, isLeader: true },
  { label: "Cancer", value: 608366, isLeader: true },
  { label: "Heart disease", value: 702880, isLeader: true },
];

// Real order — what actually does the killing.
const realOrder: BarRow[] = [...headlineOrder].sort((a, b) => b.value - a.value);

const formatNumber = (v: number) => {
  if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(2)}M`;
  if (v >= 10_000) return `${Math.round(v / 1_000)}k`;
  if (v >= 1_000) return `${(v / 1_000).toFixed(1)}k`;
  return `${v}`;
};

// Log-tempered scale so 1 vs 700,880 doesn't crush the small bars to
// sub-pixel. We map log10(value+1) to the bar area, scaled to the max.
const logScale = (v: number, maxLog: number): number => {
  return Math.log10(v + 1) / maxLog;
};

export const Scene2BarChart: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Beat 1: snap — bars draw in at equal "fear" length over 0–30
  const snap = spring({
    frame,
    fps,
    config: springConf.decisive,
    durationInFrames: 30,
  });

  // Beat 2: reality — both resize-to-real and reorder, frames 30–90
  const reality = spring({
    frame: frame - 30,
    fps,
    config: springConf.documentary,
    durationInFrames: 60,
  });

  // Out-fade for clean Scene 3 dissolve
  const sceneOut = interpolate(frame, [110, 120], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Layout
  const chartLeft = 280;
  const chartTop = 240;
  const chartHeight = 700;
  const labelWidth = 280;
  const valueWidth = 140;
  const barAreaWidth = 1340;
  const rowHeight = chartHeight / headlineOrder.length;

  const maxLog = Math.log10(realOrder[0].value + 1);

  // Title fade-in
  const titleOpacity = interpolate(frame, [0, 18], [0, 1], {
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
      {/* Title kicker */}
      <div
        style={{
          position: "absolute",
          top: 96,
          left: chartLeft,
          color: colors.muted,
          fontFamily: fonts.body,
          fontSize: sizes.kicker,
          fontWeight: 600,
          letterSpacing: tracking.kicker,
          textTransform: "uppercase",
          opacity: titleOpacity,
        }}
      >
        US Deaths · 2022 · By airtime  →  By reality
      </div>
      <div
        style={{
          position: "absolute",
          top: 124,
          left: chartLeft,
          color: colors.ink,
          fontFamily: fonts.display,
          fontSize: 52,
          fontWeight: 600,
          letterSpacing: tracking.display,
          lineHeight: 1.1,
          opacity: titleOpacity,
        }}
      >
        What we fear vs. what kills us.
      </div>

      {/* Column headers — fade in at start, fade out as bars hold */}
      <div
        style={{
          position: "absolute",
          top: chartTop - 32,
          left: chartLeft + labelWidth - 16,
          color: colors.muted,
          fontFamily: fonts.body,
          fontSize: sizes.micro,
          letterSpacing: tracking.kicker,
          textTransform: "uppercase",
          textAlign: "right",
          width: 0,
          opacity: titleOpacity * 0.7,
        }}
      >
        cause
      </div>
      <div
        style={{
          position: "absolute",
          top: chartTop - 32,
          left: chartLeft + labelWidth + 12,
          color: colors.muted,
          fontFamily: fonts.body,
          fontSize: sizes.micro,
          letterSpacing: tracking.kicker,
          textTransform: "uppercase",
          opacity: titleOpacity * 0.7,
        }}
      >
        US deaths · 2022 (log-scaled)
      </div>

      {/* Chart */}
      <svg
        width={1920}
        height={chartHeight + 80}
        viewBox={`0 0 1920 ${chartHeight + 80}`}
        style={{ position: "absolute", top: chartTop, left: 0 }}
      >
        {headlineOrder.map((row) => {
          const fromIdx = headlineOrder.findIndex((r) => r.label === row.label);
          const toIdx = realOrder.findIndex((r) => r.label === row.label);

          // Y position lerps from headline order to real order over Beat 2
          const y =
            (1 - reality) * fromIdx * rowHeight + reality * toIdx * rowHeight;

          // Beat 1: equal-fear bars (40% of area). Beat 2: real log-scaled.
          const fearBarLen = barAreaWidth * 0.42 * snap;
          const realBarLen = logScale(row.value, maxLog) * barAreaWidth;
          const animBarLen =
            (1 - reality) * fearBarLen + reality * realBarLen;

          const isLeader = row.isLeader;
          const fill = isLeader
            ? // Leader bars shift from muted (during fear-equal phase) to accent red
              `rgba(${interpolate(reality, [0, 1], [139, 230])}, ${interpolate(
                reality,
                [0, 1],
                [147, 57],
              )}, ${interpolate(reality, [0, 1], [161, 70])}, 1)`
            : // Headline bars dim further as reality lands
              `rgba(139, 147, 161, ${1 - reality * 0.5})`;

          const labelFill = isLeader
            ? interpolate(reality, [0, 1], [0, 1]) > 0.4
              ? colors.ink
              : colors.muted
            : colors.muted;

          // Headlines lose visual weight as the reorder lands
          const rowOpacity = isLeader ? 1 : 1 - reality * 0.35;

          return (
            <g key={row.label} transform={`translate(0, ${y})`} opacity={rowOpacity}>
              {/* Label */}
              <text
                x={chartLeft + labelWidth - 16}
                y={rowHeight / 2 + 7}
                fill={labelFill}
                fontFamily={fonts.body}
                fontSize={sizes.data - 2}
                fontWeight={isLeader ? 600 : 400}
                textAnchor="end"
              >
                {row.label}
              </text>

              {/* Bar track */}
              <rect
                x={chartLeft + labelWidth}
                y={rowHeight / 2 - 16}
                width={barAreaWidth}
                height={32}
                fill={colors.bar}
                rx={2}
              />

              {/* Filled bar */}
              <rect
                x={chartLeft + labelWidth}
                y={rowHeight / 2 - 16}
                width={Math.max(animBarLen, isLeader ? 3 : 2)}
                height={32}
                fill={fill}
                rx={2}
              />

              {/* Value — only fades in once Beat 2 starts revealing reality */}
              <text
                x={chartLeft + labelWidth + barAreaWidth + 16}
                y={rowHeight / 2 + 7}
                fill={isLeader ? colors.ink : colors.muted}
                fontFamily={fonts.body}
                fontSize={sizes.data - 4}
                fontWeight={600}
                opacity={interpolate(reality, [0.2, 0.8], [0, 1])}
                style={{ fontVariantNumeric: "tabular-nums" }}
              >
                {formatNumber(row.value)}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Source line */}
      <div
        style={{
          position: "absolute",
          bottom: 132,
          left: chartLeft,
          color: colors.muted,
          fontFamily: fonts.body,
          fontSize: sizes.micro,
          letterSpacing: tracking.kicker,
          textTransform: "uppercase",
          opacity: titleOpacity * 0.65,
        }}
      >
        Source: CDC WONDER 2022 · NCHS Final Mortality
      </div>
    </div>
  );
};
