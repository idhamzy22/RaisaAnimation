import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { PALETTE } from "../theme";
import { SCENE_DURATIONS_SEC, VIDEO_FPS, secToFrames } from "../timings";
import { Scene2Pengertian } from "./Scene2Pengertian";
import { Scene3CiriAnak } from "./Scene3CiriAnak";
import { Scene4Renzulli } from "./Scene4Renzulli";
import { Scene5Permasalahan } from "./Scene5Permasalahan";

export const Scenes2To5All: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.creamSoft }}>
      <Series>
        <Series.Sequence
          durationInFrames={secToFrames(SCENE_DURATIONS_SEC.scene2, VIDEO_FPS)}
          name="Scene 2 - Pengertian Gifted & Talented"
        >
          <Scene2Pengertian />
        </Series.Sequence>

        <Series.Sequence
          durationInFrames={secToFrames(SCENE_DURATIONS_SEC.scene3, VIDEO_FPS)}
          name="Scene 3 - 5 Ciri Utama Anak Berbakat"
        >
          <Scene3CiriAnak />
        </Series.Sequence>

        <Series.Sequence
          durationInFrames={secToFrames(SCENE_DURATIONS_SEC.scene4, VIDEO_FPS)}
          name="Scene 4 - Model Tiga Lingkaran Renzulli"
        >
          <Scene4Renzulli />
        </Series.Sequence>

        <Series.Sequence
          durationInFrames={secToFrames(SCENE_DURATIONS_SEC.scene5, VIDEO_FPS)}
          name="Scene 5 - Permasalahan & Solusi Awal"
        >
          <Scene5Permasalahan />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
