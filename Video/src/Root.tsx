import React from "react";
import { Composition } from "remotion";
import { MortalityIndex } from "./MortalityIndex";
import { MortalityIndexSocial } from "./MortalityIndexSocial";
import { fps, height, totalFrames, width } from "./design/tokens";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MortalityIndex"
        component={MortalityIndex}
        durationInFrames={totalFrames}
        fps={fps}
        width={width}
        height={height}
      />
      <Composition
        id="MortalityIndexSocial"
        component={MortalityIndexSocial}
        durationInFrames={450}
        fps={fps}
        width={1080}
        height={1080}
      />
    </>
  );
};
