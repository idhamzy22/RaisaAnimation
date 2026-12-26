import React from "react";
import { Composition } from "remotion";
import "./index.css";
import { FullVideo } from "./scenes/FullVideo";
import { Scene0Intro } from "./scenes/Scene0Intro";
import { Scene1Pembuka } from "./scenes/Scene1Pembuka";
import { Scene2Pengertian } from "./scenes/Scene2Pengertian";
import { Scene3CiriAnak } from "./scenes/Scene3CiriAnak";
import { Scene4Renzulli } from "./scenes/Scene4Renzulli";
import { Scene5Permasalahan } from "./scenes/Scene5Permasalahan";
import { Scene6Identifikasi } from "./scenes/Scene6Identifikasi";
import { Scene7Strategi } from "./scenes/Scene7Strategi";
import { Scene8PeranLingkungan } from "./scenes/Scene8PeranLingkungan";
import { Scene9Penutup } from "./scenes/Scene9Penutup";
import { Scenes2To5All } from "./scenes/Scenes2To5All";
import {
  SCENE_DURATIONS_SEC,
  TOTAL_COMBINED_DURATION_SEC,
  TOTAL_FULL_VIDEO_DURATION_SEC,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
  secToFrames,
} from "./timings";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="FullVideo"
        component={FullVideo}
        durationInFrames={secToFrames(TOTAL_FULL_VIDEO_DURATION_SEC, VIDEO_FPS)}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="Intro"
        component={Scene0Intro}
        durationInFrames={secToFrames(SCENE_DURATIONS_SEC.intro, VIDEO_FPS)}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="Scene1"
        component={Scene1Pembuka}
        durationInFrames={secToFrames(SCENE_DURATIONS_SEC.scene1, VIDEO_FPS)}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="Scene2"
        component={Scene2Pengertian}
        durationInFrames={secToFrames(SCENE_DURATIONS_SEC.scene2, VIDEO_FPS)}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="Scene3"
        component={Scene3CiriAnak}
        durationInFrames={secToFrames(SCENE_DURATIONS_SEC.scene3, VIDEO_FPS)}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="Scene4"
        component={Scene4Renzulli}
        durationInFrames={secToFrames(SCENE_DURATIONS_SEC.scene4, VIDEO_FPS)}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="Scene5"
        component={Scene5Permasalahan}
        durationInFrames={secToFrames(SCENE_DURATIONS_SEC.scene5, VIDEO_FPS)}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="Scene6"
        component={Scene6Identifikasi}
        durationInFrames={secToFrames(SCENE_DURATIONS_SEC.scene6, VIDEO_FPS)}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="Scene7"
        component={Scene7Strategi}
        durationInFrames={secToFrames(SCENE_DURATIONS_SEC.scene7, VIDEO_FPS)}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="Scene8"
        component={Scene8PeranLingkungan}
        durationInFrames={secToFrames(SCENE_DURATIONS_SEC.scene8, VIDEO_FPS)}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="Scene9"
        component={Scene9Penutup}
        durationInFrames={secToFrames(SCENE_DURATIONS_SEC.scene9, VIDEO_FPS)}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      <Composition
        id="Scenes2To5All"
        component={Scenes2To5All}
        durationInFrames={secToFrames(TOTAL_COMBINED_DURATION_SEC, VIDEO_FPS)}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
    </>
  );
};
