import React from "react";
import {
  AbsoluteFill,
  Audio,
  Series,
  interpolate,
  staticFile,
  useVideoConfig,
} from "remotion";
import { PALETTE } from "../theme";
import {
  AUDIO_CONFIG,
  FULL_VIDEO_SCENE5_CLIP_WINDOW_SEC,
  SCENE_DURATIONS_SEC,
  VIDEO_FPS,
  secToFrames,
} from "../timings";
import { Scene0Intro } from "./Scene0Intro";
import { Scene1Pembuka } from "./Scene1Pembuka";
import { Scene2Pengertian } from "./Scene2Pengertian";
import { Scene3CiriAnak } from "./Scene3CiriAnak";
import { Scene4Renzulli } from "./Scene4Renzulli";
import { Scene5Permasalahan } from "./Scene5Permasalahan";
import { Scene6Identifikasi } from "./Scene6Identifikasi";
import { Scene7Strategi } from "./Scene7Strategi";
import { Scene8PeranLingkungan } from "./Scene8PeranLingkungan";
import { Scene9Penutup } from "./Scene9Penutup";

export const FullVideo: React.FC = () => {
  const { fps, durationInFrames } = useVideoConfig();

  const fadeInFrames = secToFrames(AUDIO_CONFIG.bgmFadeInSec, fps);
  const fadeOutFrames = secToFrames(AUDIO_CONFIG.bgmFadeOutSec, fps);
  const duckRampFrames = secToFrames(AUDIO_CONFIG.bgmDuckRampSec, fps);
  const clip5Start = secToFrames(FULL_VIDEO_SCENE5_CLIP_WINDOW_SEC.start, fps);
  const clip5End = secToFrames(FULL_VIDEO_SCENE5_CLIP_WINDOW_SEC.end, fps);

  // Volume BGM global super lembut (0.08), fade-in di awal, fade-out di akhir,
  // dan turun ke 0.03 saat klip Arka Scene 5 berputar agar audio asli & "wah!" Arka jernih.
  const getBgmVolume = (f: number): number => {
    const fadeIn = interpolate(f, [0, fadeInFrames], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const fadeOut = interpolate(
      f,
      [durationInFrames - fadeOutFrames, durationInFrames],
      [1, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );

    const duckFactor = interpolate(
      f,
      [
        clip5Start - duckRampFrames,
        clip5Start,
        clip5End,
        clip5End + duckRampFrames,
      ],
      [
        AUDIO_CONFIG.bgmBaseVolume,
        AUDIO_CONFIG.bgmScene5ClipVolume,
        AUDIO_CONFIG.bgmScene5ClipVolume,
        AUDIO_CONFIG.bgmBaseVolume,
      ],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );

    return duckFactor * Math.min(fadeIn, fadeOut);
  };

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.creamSoft }}>
      {/* BGM Instrumental Piano Hangat — "Heartwarming" by Kevin MacLeod (Incompetech, CC-BY 4.0) */}
      <Audio src={staticFile("audio/bgm.mp3")} volume={getBgmVolume} loop />

      <Series>
        <Series.Sequence
          durationInFrames={secToFrames(SCENE_DURATIONS_SEC.intro, VIDEO_FPS)}
          name="Intro - Gifted & Talented"
        >
          <Scene0Intro />
        </Series.Sequence>

        <Series.Sequence
          durationInFrames={secToFrames(SCENE_DURATIONS_SEC.scene1, VIDEO_FPS)}
          name="Scene 1 - Pembuka & Mengenal Arka"
        >
          <Scene1Pembuka />
        </Series.Sequence>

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

        <Series.Sequence
          durationInFrames={secToFrames(SCENE_DURATIONS_SEC.scene6, VIDEO_FPS)}
          name="Scene 6 - Cara Identifikasi Anak Berbakat"
        >
          <Scene6Identifikasi />
        </Series.Sequence>

        <Series.Sequence
          durationInFrames={secToFrames(SCENE_DURATIONS_SEC.scene7, VIDEO_FPS)}
          name="Scene 7 - 3 Strategi Pembelajaran"
        >
          <Scene7Strategi />
        </Series.Sequence>

        <Series.Sequence
          durationInFrames={secToFrames(SCENE_DURATIONS_SEC.scene8, VIDEO_FPS)}
          name="Scene 8 - Sinergi Peran Guru & Orang Tua"
        >
          <Scene8PeranLingkungan />
        </Series.Sequence>

        <Series.Sequence
          durationInFrames={secToFrames(SCENE_DURATIONS_SEC.scene9, VIDEO_FPS)}
          name="Scene 9 - Penutup & Daftar Pustaka"
        >
          <Scene9Penutup />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
