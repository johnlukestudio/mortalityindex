import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont as loadFraunces } from "@remotion/google-fonts/Fraunces";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { Scene1Headlines } from "./scenes/Scene1Headlines";
import { Scene2BarChart } from "./scenes/Scene2BarChart";
import { Scene3Map } from "./scenes/Scene3Map";
import { Scene4Sparklines } from "./scenes/Scene4Sparklines";
import { Scene4_5Pivot } from "./scenes/Scene4_5Pivot";
import { Scene5Logo } from "./scenes/Scene5Logo";
import { Scene6Closer } from "./scenes/Scene6Closer";
import { Caption } from "./components/Caption";
import { captions, scenes } from "./design/tokens";

// Editorial-quality web fonts — bundled by @remotion/google-fonts.
loadFraunces();
loadInter();

const VO_PATH = "audio/vo.mp3";

export const MortalityIndex: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#0e0f12" }}>
      {/* Optional VO. If public/audio/vo.mp3 is silent or missing,
          the visual timing alone carries the piece. */}
      <Audio src={staticFile(VO_PATH)} />

      <Sequence from={scenes.s1.from} durationInFrames={scenes.s1.duration}>
        <Scene1Headlines />
      </Sequence>

      <Sequence from={scenes.s2.from} durationInFrames={scenes.s2.duration}>
        <Scene2BarChart />
      </Sequence>

      <Sequence from={scenes.s3.from} durationInFrames={scenes.s3.duration}>
        <Scene3Map />
      </Sequence>

      <Sequence from={scenes.s4.from} durationInFrames={scenes.s4.duration}>
        <Scene4Sparklines />
      </Sequence>

      <Sequence from={scenes.s45.from} durationInFrames={scenes.s45.duration}>
        <Scene4_5Pivot />
      </Sequence>

      <Sequence from={scenes.s5.from} durationInFrames={scenes.s5.duration}>
        <Scene5Logo />
      </Sequence>

      <Sequence from={scenes.s6.from} durationInFrames={scenes.s6.duration}>
        <Scene6Closer />
      </Sequence>

      {/* Caption track — fades 6 frames before each scene's start
          and 6 frames after, so we wrap each line with extra
          frames on both sides. */}
      {captions.map((cap) => (
        <Sequence
          key={cap.from}
          from={Math.max(0, cap.from - 6)}
          durationInFrames={cap.duration + 12}
        >
          <Caption text={cap.text} durationInFrames={cap.duration + 12} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
