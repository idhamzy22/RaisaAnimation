import React from "react";
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  SceneFadeEnvelope,
  WarmPaperBackground,
  WarmSunlightMotes,
} from "../components/EditorialChrome";
import { MagnifierIcon } from "../components/Icons";
import { FONT_FAMILY, PALETTE, SPRING_CONFIG } from "../theme";
import { AUDIO_CONFIG, SCENE1_TIMINGS_SEC, secToFrames } from "../timings";

/** Segmen 1: Video 01a_Scene1_Halaman.mp4 (10.0s, volume 0) */
const Segment1Halaman: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const captionIn = spring({
    frame: frame - secToFrames(SCENE1_TIMINGS_SEC.caption1Start, fps),
    fps,
    config: SPRING_CONFIG.smooth,
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden", fontFamily: FONT_FAMILY }}>
      <OffthreadVideo
        src={staticFile("assets/01a_Scene1_Halaman.mp4")}
        volume={0}
        playbackRate={SCENE1_TIMINGS_SEC.videoPlaybackRate}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      {/* Vignette tepi sangat lembut */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(45,36,30,0.20) 0%, rgba(45,36,30,0) 26%, rgba(45,36,30,0) 80%, rgba(45,36,30,0.18) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Kartu tipis elegan di pojok kanan atas (area langit/atap aman dari anak-anak) */}
      <div
        style={{
          position: "absolute",
          top: 38,
          right: 44,
          maxWidth: 660,
          zIndex: 25,
          opacity: captionIn,
          transform: `translateY(${interpolate(captionIn, [0, 1], [-18, 0])}px)`,
        }}
      >
        <div
          style={{
            padding: "18px 26px",
            borderRadius: 22,
            backgroundColor: "rgba(255, 253, 247, 0.90)",
            backdropFilter: "blur(16px)",
            border: `1.5px solid ${PALETTE.honeyBorder}`,
            boxShadow: "0 16px 38px rgba(45, 36, 30, 0.18)",
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div
            style={{
              width: 6,
              alignSelf: "stretch",
              borderRadius: 999,
              background: `linear-gradient(180deg, ${PALETTE.honey}, ${PALETTE.maroon})`,
              flexShrink: 0,
            }}
          />
          <p
            style={{
              margin: 0,
              fontSize: 22,
              lineHeight: 1.42,
              fontWeight: 700,
              color: PALETTE.textPrimary,
            }}
          >
            “Setiap anak memiliki keunikan dan potensi belajar yang berbeda.”
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Segmen 2: Video 01b_Scene1_Kelas.mp4 (9.05s, volume 0, crossfade masuk & keluar halus) */
const Segment2Kelas: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const crossfadeFrames = secToFrames(SCENE1_TIMINGS_SEC.crossfadeSec, fps);
  const fadeIn = interpolate(frame, [0, crossfadeFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    frame,
    [durationInFrames - crossfadeFrames, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const captionIn = spring({
    frame: frame - secToFrames(SCENE1_TIMINGS_SEC.caption2Start, fps),
    fps,
    config: SPRING_CONFIG.smooth,
  });

  return (
    <AbsoluteFill
      style={{
        opacity: Math.min(fadeIn, fadeOut),
        overflow: "hidden",
        fontFamily: FONT_FAMILY,
      }}
    >
      <OffthreadVideo
        src={staticFile("assets/01b_Scene1_Kelas.mp4")}
        volume={0}
        playbackRate={SCENE1_TIMINGS_SEC.videoPlaybackRate}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      {/* Scrim lembut di margin bawah */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(45,36,30,0) 0%, rgba(45,36,30,0) 74%, rgba(45,36,30,0.34) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Caption pengantar di margin bawah (aman di tepi meja, tidak menyentuh wajah Arka) */}
      <div
        style={{
          position: "absolute",
          bottom: 28,
          left: "50%",
          transform: `translateX(-50%) translateY(${interpolate(
            captionIn,
            [0, 1],
            [20, 0]
          )}px)`,
          opacity: captionIn,
          width: "84%",
          maxWidth: 1360,
          zIndex: 25,
        }}
      >
        <div
          style={{
            padding: "16px 30px",
            borderRadius: 22,
            backgroundColor: "rgba(255, 253, 247, 0.92)",
            backdropFilter: "blur(16px)",
            border: `1.5px solid ${PALETTE.maroonBorder}`,
            boxShadow: "0 16px 38px rgba(45, 36, 30, 0.22)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 16,
          }}
        >
          <span
            style={{
              padding: "5px 14px",
              borderRadius: 999,
              backgroundColor: PALETTE.maroon,
              color: PALETTE.cream,
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: "0.07em",
              textTransform: "uppercase",
              flexShrink: 0,
            }}
          >
            Kenalkan Arka
          </span>
          <p
            style={{
              margin: 0,
              fontSize: 21,
              lineHeight: 1.38,
              fontWeight: 600,
              color: PALETTE.textPrimary,
            }}
          >
            Anak dengan rasa ingin tahu besar yang sering memahami pelajaran jauh
            lebih cepat dari teman seusianya.
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Segmen 3: Kartu transisi pertanyaan pemantik menuju Scene 2 */
const Segment3QuestionCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({
    frame: frame - secToFrames(SCENE1_TIMINGS_SEC.questionCardStartDelay, fps),
    fps,
    config: SPRING_CONFIG.smooth,
  });
  const arrowIn = spring({
    frame: frame - secToFrames(SCENE1_TIMINGS_SEC.questionCardStartDelay + 1.4, fps),
    fps,
    config: SPRING_CONFIG.gentle,
  });

  const barWidth = interpolate(cardIn, [0, 1], [0, 180]);

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <WarmPaperBackground variant="soft" />
      <WarmSunlightMotes opacity={0.5} />

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "80px 140px",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: 1280,
            borderRadius: 38,
            backgroundColor: PALETTE.glassBgStrong,
            backdropFilter: "blur(20px)",
            border: `2px solid ${PALETTE.maroonBorder}`,
            boxShadow: PALETTE.warmShadow,
            padding: "64px 76px",
            textAlign: "center",
            opacity: cardIn,
            transform: `translateY(${interpolate(cardIn, [0, 1], [30, 0])}px) scale(${
              0.96 + 0.04 * cardIn
            })`,
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 8,
              background: `linear-gradient(90deg, ${PALETTE.maroon}, ${PALETTE.honey}, ${PALETTE.blue})`,
            }}
          />

          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 22,
              backgroundColor: PALETTE.honeySoft,
              border: `1.5px solid ${PALETTE.honeyBorder}`,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 22,
            }}
          >
            <MagnifierIcon size={34} color="#9C6B11" />
          </div>

          <div
            style={{
              fontSize: 15,
              fontWeight: 800,
              letterSpacing: "0.11em",
              textTransform: "uppercase",
              color: PALETTE.maroon,
              marginBottom: 18,
            }}
          >
            Pertanyaan Pemantik
          </div>

          <h1
            style={{
              margin: 0,
              fontSize: 54,
              fontWeight: 800,
              lineHeight: 1.26,
              color: PALETTE.textPrimary,
              letterSpacing: "-0.02em",
            }}
          >
            “Apakah anak seperti Arka termasuk{" "}
            <span style={{ color: PALETTE.maroon }}>Gifted &amp; Talented</span>
            ?”
          </h1>

          <div
            style={{
              margin: "30px auto 0",
              height: 5,
              width: barWidth,
              borderRadius: 999,
              background: `linear-gradient(90deg, ${PALETTE.maroon}, ${PALETTE.honey})`,
            }}
          />

          <div
            style={{
              marginTop: 30,
              opacity: arrowIn,
              transform: `translateY(${interpolate(arrowIn, [0, 1], [14, 0])}px)`,
            }}
          >
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "10px 24px",
                borderRadius: 999,
                backgroundColor: PALETTE.blueSoft,
                color: PALETTE.blue,
                fontSize: 19,
                fontWeight: 700,
              }}
            >
              Mari kita pahami konsepnya menurut para ahli →
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Scene1Pembuka: React.FC = () => {
  const { fps, durationInFrames } = useVideoConfig();

  const crossfadeFrames = secToFrames(SCENE1_TIMINGS_SEC.crossfadeSec, fps);
  const seg1Duration = secToFrames(
    SCENE1_TIMINGS_SEC.video1DisplayDurationSec,
    fps
  );
  const seg2Duration = secToFrames(SCENE1_TIMINGS_SEC.video2DurationSec, fps);

  // Segmen 2 masuk dengan overlap 0.5s di akhir Segmen 1 (crossfade halus tanpa celah)
  const seg2Start = Math.max(0, seg1Duration - crossfadeFrames);
  // Segmen 3 siap di bawah saat Segmen 2 mulai fade out 0.5s sebelum selesai
  const seg3Start = Math.max(0, seg2Start + seg2Duration - crossfadeFrames);
  const seg3Duration = Math.max(1, durationInFrames - seg3Start);

  return (
    <SceneFadeEnvelope>
      <AbsoluteFill style={{ backgroundColor: PALETTE.creamSoft }}>
        {/* Audio Narasi Scene 1 (01_scene1.mp3) */}
        <Sequence
          from={secToFrames(SCENE1_TIMINGS_SEC.audioStart, fps)}
          name="Audio Narasi Scene 1"
        >
          <Audio
            src={staticFile("audio/01_scene1.mp3")}
            volume={AUDIO_CONFIG.narrationVolume}
          />
        </Sequence>

        <Sequence
          from={0}
          durationInFrames={seg1Duration}
          name="Segmen 1 - Halaman Sekolah (01a)"
        >
          <Segment1Halaman />
        </Sequence>

        <Sequence
          from={seg3Start}
          durationInFrames={seg3Duration}
          name="Segmen 3 - Kartu Pertanyaan Pemantik"
        >
          <Segment3QuestionCard />
        </Sequence>

        <Sequence
          from={seg2Start}
          durationInFrames={seg2Duration}
          name="Segmen 2 - Arka di Kelas (01b)"
        >
          <Segment2Kelas />
        </Sequence>
      </AbsoluteFill>
    </SceneFadeEnvelope>
  );
};
