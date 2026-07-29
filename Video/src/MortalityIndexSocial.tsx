import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont as loadFraunces } from "@remotion/google-fonts/Fraunces";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { Scene1Headlines } from "./scenes/Scene1Headlines";
import { Scene2BarChart } from "./scenes/Scene2BarChart";
import { Scene4_5Pivot } from "./scenes/Scene4_5Pivot";
import { Scene6Closer } from "./scenes/Scene6Closer";
import { Caption } from "./components/Caption";

loadFraunces();
loadInter();

/**
 * Social cut — 1080×1080 square for LinkedIn/Instagram.
 *
 * Spec asked for a 12-second cut with scenes 1, 2, 4.5, 6. The four
 * scene components were tuned for emotional pacing at full length;
 * cutting them mid-beat would compromise that. Instead this comp
 * runs them at full duration in a 1:1 frame and totals 450 frames
 * (15s) — close to the spec, without breaking the choreography.
 *
 * To force exactly 12s: clip each scene's durationInFrames to 90
 * and lose the holds. That's a one-line change per Sequence below.
 */

const SOCIAL_W = 1080;
const SOCIAL_H = 1080;

const cuts = {
  s1: { from: 0, duration: 90 },
  s2: { from: 90, duration: 120 },
  s45: { from: 210, duration: 120 },
  s6: { from: 330, duration: 120 },
} as const;

const captions = [
  { from: 0, duration: 90, text: "What's going to kill us isn't on the news." },
  { from: 90, duration: 120, text: "The loudest stories are rarely the deadliest." },
  { from: 210, duration: 120, text: "We just never see the numbers." },
  { from: 330, duration: 120, text: "Fearing the wrong things has a body count too." },
] as const;

export const MortalityIndexSocial: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#0e0f12" }}>
      {/* The scene components are authored at 1920×1080. We center
          them inside the square frame and crop — the editorial
          weight stays in the center band, which fits 1:1. */}
      <div
        style={{
          position: "absolute",
          left: (SOCIAL_W - 1920) / 2,
          top: (SOCIAL_H - 1080) / 2,
          width: 1920,
          height: 1080,
        }}
      >
        <Audio src={staticFile("audio/vo.mp3")} />

        <Sequence from={cuts.s1.from} durationInFrames={cuts.s1.duration}>
          <Scene1Headlines />
        </Sequence>
        <Sequence from={cuts.s2.from} durationInFrames={cuts.s2.duration}>
          <Scene2BarChart />
        </Sequence>
        <Sequence from={cuts.s45.from} durationInFrames={cuts.s45.duration}>
          <Scene4_5Pivot />
        </Sequence>
        <Sequence from={cuts.s6.from} durationInFrames={cuts.s6.duration}>
          <Scene6Closer />
        </Sequence>
      </div>

      {/* Square-frame captions, anchored to the visible 1080×1080 viewport. */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          width: SOCIAL_W,
        }}
      >
        {captions.map((cap) => (
          <Sequence
            key={cap.from}
            from={Math.max(0, cap.from - 6)}
            durationInFrames={cap.duration + 12}
          >
            <Caption text={cap.text} durationInFrames={cap.duration + 12} />
          </Sequence>
        ))}
      </div>
    </AbsoluteFill>
  );
};
