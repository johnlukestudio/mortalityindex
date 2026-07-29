import React, { useMemo } from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { feature } from "topojson-client";
import { geoAlbersUsa, geoPath } from "d3-geo";
import type { Topology, GeometryCollection } from "topojson-specification";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import statesTopo from "us-atlas/states-albers-10m.json";
import { colors } from "../design/tokens";
import { clusters } from "../data/mortalityData";

type USMapProps = {
  fadeInStart: number;
  fadeInDuration: number;
  clusterStart: number;
  width?: number;
  height?: number;
  /** Override outline opacity ceiling (used when map fades back in Scene 6). */
  maxOpacity?: number;
};

/**
 * Real US topology rendered from us-atlas/states-albers-10m. The
 * TopoJSON is pre-projected with d3.geoAlbersUsa() (scale 1070,
 * translate [487.5, 305]) into a 975×610 frame, so we render with
 * no further projection — d3.geoPath uses the identity transform.
 *
 * Cluster lat/lon points are projected through a matching
 * geoAlbersUsa() so they land on the correct region.
 */

const VIEWBOX_W = 975;
const VIEWBOX_H = 610;

// Pre-compute states GeoJSON + each state's path string (one-time, module-load).
const topology = statesTopo as unknown as Topology<{
  states: GeometryCollection;
}>;
const statesCollection = feature(
  topology,
  topology.objects.states,
) as unknown as FeatureCollection<Geometry>;

// Identity path — TopoJSON is already projected.
const pathGen = geoPath();
const statePaths: Array<{ id: string; d: string }> = statesCollection.features
  .map((f: Feature<Geometry>) => ({
    id: String(f.id ?? f.properties?.name ?? Math.random()),
    d: pathGen(f) ?? "",
  }))
  .filter((s) => s.d.length > 0);

// Same projection us-atlas used — for projecting cluster lat/lon.
const projection = geoAlbersUsa().scale(1070).translate([487.5, 305]);

const projectedClusters = clusters.map((c) => {
  const projected = projection([c.lon, c.lat]);
  return {
    ...c,
    cx: projected?.[0] ?? VIEWBOX_W / 2,
    cy: projected?.[1] ?? VIEWBOX_H / 2,
  };
});

export const USMap: React.FC<USMapProps> = ({
  fadeInStart,
  fadeInDuration,
  clusterStart,
  width = VIEWBOX_W,
  height = VIEWBOX_H,
  maxOpacity = 1,
}) => {
  const frame = useCurrentFrame();

  const outlineOpacity = interpolate(
    frame,
    [fadeInStart, fadeInStart + fadeInDuration],
    [0, maxOpacity],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // For dramatic fade-in, stagger states by their longitude so the
  // map "develops" left-to-right instead of all at once.
  const staggeredStates = useMemo(() => {
    return statePaths.map((s, i) => ({
      ...s,
      // Approximate each state's left edge by its index (already
      // ordered by us-atlas roughly W → E within state IDs).
      revealOffset: (i % 50) * 0.4,
    }));
  }, []);

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`}
      style={{ display: "block" }}
    >
      {/* States — one path each, with subtle fill + line stroke */}
      {staggeredStates.map((s) => {
        const stateOpacity = interpolate(
          frame,
          [
            fadeInStart + s.revealOffset,
            fadeInStart + fadeInDuration + s.revealOffset,
          ],
          [0, maxOpacity],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        );
        return (
          <path
            key={s.id}
            d={s.d}
            fill={colors.panel}
            fillOpacity={0.55 * stateOpacity}
            stroke={colors.line}
            strokeWidth={0.6}
            strokeOpacity={0.85 * stateOpacity}
          />
        );
      })}

      {/* Outer hairline — gives the lower-48 a confident edge */}
      <path
        d={pathGen({
          type: "FeatureCollection",
          features: statesCollection.features,
        } as FeatureCollection) ?? ""}
        fill="none"
        stroke={colors.muted}
        strokeWidth={1.2}
        strokeLinejoin="round"
        opacity={outlineOpacity * 0.65}
      />

      {/* Cluster pulses */}
      {projectedClusters.map((c, i) => {
        const tint =
          c.tone === "overdose"
            ? colors.accent
            : c.tone === "cardio"
              ? "#d97706"
              : "#7c93ff";

        const localStart = clusterStart + i * 6;
        const fadeIn = interpolate(
          frame,
          [localStart, localStart + 18],
          [0, 1],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        );

        const phase = (frame - localStart) / 30;
        const pulseScale = 1 + 0.18 * Math.sin(phase * Math.PI);
        const pulseOpacity = 0.28 + 0.08 * Math.sin(phase * Math.PI + 1);

        return (
          <g key={c.label} opacity={fadeIn * outlineOpacity}>
            <circle
              cx={c.cx}
              cy={c.cy}
              r={c.r * pulseScale}
              fill={tint}
              opacity={pulseOpacity * 0.35}
            />
            <circle
              cx={c.cx}
              cy={c.cy}
              r={c.r * 0.6}
              fill={tint}
              opacity={0.55}
            />
            <circle
              cx={c.cx}
              cy={c.cy}
              r={c.r * 0.32}
              fill={tint}
              opacity={0.95}
            />
          </g>
        );
      })}
    </svg>
  );
};
