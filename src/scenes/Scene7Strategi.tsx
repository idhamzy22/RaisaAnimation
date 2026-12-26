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
import {
  FlaskEnrichIcon,
  RocketAccelIcon,
  SlidersDiffIcon,
} from "../components/Icons";
import { FONT_FAMILY, PALETTE, SPRING_CONFIG } from "../theme";
import { AUDIO_CONFIG, SCENE7_TIMINGS_SEC, secToFrames } from "../timings";

const STRATEGIES = [
  {
    number: "01",
    title: "Differentiation",
    subtitle: "Diferensiasi",
    description:
      "Menyesuaikan konten, proses, dan tugas belajar dengan kesiapan serta minat anak.",
    highlights: ["Penyesuaian Konten", "Pilihan Produk Belajar"],
    accent: PALETTE.blue,
    accentSoft: PALETTE.blueSoft,
    accentBorder: PALETTE.blueBorder,
    renderIcon: (color: string) => <SlidersDiffIcon size={34} color={color} />,
  },
  {
    number: "02",
    title: "Enrichment",
    subtitle: "Pengayaan",
    description:
      "Memperluas dan memperdalam materi melalui proyek, eksperimen, dan riset kecil.",
    highlights: ["Eksperimen Sains", "Proyek Riset Mini"],
    accent: "#B47E14",
    accentSoft: PALETTE.honeySoft,
    accentBorder: PALETTE.honeyBorder,
    renderIcon: (color: string) => <FlaskEnrichIcon size={34} color={color} />,
  },
  {
    number: "03",
    title: "Acceleration",
    subtitle: "Akselerasi",
    description:
      "Memberi kesempatan belajar dengan tempo lebih cepat sesuai kapasitas kognitif anak.",
    highlights: ["Tempo Belajar Fleksibel", "Materi Lanjutan"],
    accent: PALETTE.maroon,
    accentSoft: PALETTE.maroonSoft,
    accentBorder: PALETTE.maroonBorder,
    renderIcon: (color: string) => <RocketAccelIcon size={34} color={color} />,
  },
];

/** Segmen 1: Video 07_Scene7_Eksperimen.mp4 (8.633s, audio SFX aktif volume 0.75 + fade 0.3s) */
const Segment1ExperimentVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const crossfadeFrames = secToFrames(SCENE7_TIMINGS_SEC.crossfadeSec, fps);
  const fadeOut = interpolate(
    frame,
    [durationInFrames - crossfadeFrames, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Audio SFX eksperimen aktif dengan ducking lembut saat narasi Raissa mulai berbicara (0.5s)
  const audioFadeFrames = secToFrames(
    SCENE7_TIMINGS_SEC.videoAudioFadeSec,
    fps
  );
  const narrationStartFrame = secToFrames(SCENE7_TIMINGS_SEC.audioStart, fps);
  const getVideoVolume = (f: number) => {
    const fadeIn = interpolate(f, [0, audioFadeFrames], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const volFadeOut = interpolate(
      f,
      [durationInFrames - audioFadeFrames, durationInFrames],
      [1, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
    const baseLevel = interpolate(
      f,
      [narrationStartFrame, narrationStartFrame + 18],
      [SCENE7_TIMINGS_SEC.videoVolumeIdle, SCENE7_TIMINGS_SEC.videoVolumeDucked],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
    return baseLevel * Math.min(fadeIn, volFadeOut);
  };

  const pillIn = spring({
    frame: frame - 18,
    fps,
    config: SPRING_CONFIG.smooth,
  });

  return (
    <AbsoluteFill
      style={{
        opacity: fadeOut,
        overflow: "hidden",
        fontFamily: FONT_FAMILY,
      }}
    >
      <OffthreadVideo
        src={staticFile("assets/07_Scene7_Eksperimen.mp4")}
        volume={getVideoVolume}
        playbackRate={SCENE7_TIMINGS_SEC.videoPlaybackRate}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      {/* Scrim tipis di tepi bawah */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(45,36,30,0) 0%, rgba(45,36,30,0) 78%, rgba(45,36,30,0.34) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Pill label tipis di tepi bawah meja (aman dari wajah & labu eksperimen) */}
      <div
        style={{
          position: "absolute",
          bottom: 26,
          left: "50%",
          transform: `translateX(-50%) translateY(${interpolate(
            pillIn,
            [0, 1],
            [18, 0]
          )}px)`,
          opacity: pillIn,
          zIndex: 25,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "12px 26px",
            borderRadius: 999,
            backgroundColor: "rgba(255, 253, 247, 0.92)",
            backdropFilter: "blur(14px)",
            border: `1.5px solid ${PALETTE.honeyBorder}`,
            boxShadow: "0 14px 32px rgba(45, 36, 30, 0.22)",
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: PALETTE.honey,
              boxShadow: `0 0 0 4px ${PALETTE.honeySoft}`,
            }}
          />
          <span
            style={{
              fontSize: 19,
              fontWeight: 700,
              color: PALETTE.textPrimary,
            }}
          >
            Contoh Pembelajaran Aktif &amp; Eksploratif (Enrichment)
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Segmen 2: Infografis Editorial "3 Strategi Pembelajaran Anak Berbakat" */
const Segment2Strategies: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const headerIn = spring({
    frame: frame - 16,
    fps,
    config: SPRING_CONFIG.smooth,
  });

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <WarmPaperBackground variant="warm" />
      <WarmSunlightMotes opacity={0.48} />

      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: "100px 76px 72px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 50,
        }}
      >
        {/* Header */}
        <div
          style={{
            textAlign: "center",
            maxWidth: 1120,
            margin: "0 auto",
            opacity: headerIn,
            transform: `translateY(${interpolate(headerIn, [0, 1], [22, 0])}px)`,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              padding: "6px 18px",
              borderRadius: 999,
              backgroundColor: PALETTE.maroonSoft,
              color: PALETTE.maroon,
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: "0.09em",
              textTransform: "uppercase",
              marginBottom: 14,
            }}
          >
            Layanan Pendidikan Anak Berbakat
          </div>
          <h1
            style={{
              margin: "0 0 12px 0",
              fontSize: 52,
              fontWeight: 800,
              color: PALETTE.textPrimary,
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
            }}
          >
            3 Strategi Pembelajaran Anak Berbakat
          </h1>
          <p
            style={{
              margin: 0,
              fontSize: 22,
              color: PALETTE.textSecondary,
              fontWeight: 500,
            }}
          >
            Pendekatan adaptif agar potensi unggul anak berkembang optimal di
            ruang kelas.
          </p>
        </div>

        {/* 3 Kartu Strategi */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 32,
            alignItems: "stretch",
            minHeight: 490,
          }}
        >
          {STRATEGIES.map((item, idx) => {
            const startFrame = secToFrames(
              SCENE7_TIMINGS_SEC.strategyCardStarts[idx],
              fps
            );
            const nextStart =
              idx < STRATEGIES.length - 1
                ? secToFrames(SCENE7_TIMINGS_SEC.strategyCardStarts[idx + 1], fps)
                : durationInFrames;
            const entrance = spring({
              frame: frame - startFrame,
              fps,
              config: SPRING_CONFIG.smooth,
            });
            const isActive = frame >= startFrame && frame < nextStart;

            return (
              <div
                key={item.number}
                style={{
                  opacity: entrance,
                  transform: `translateY(${interpolate(
                    entrance,
                    [0, 1],
                    [36, 0]
                  )}px) scale(${isActive ? 1.028 : 1})`,
                  backgroundColor: isActive
                    ? "#FFFFFF"
                    : "rgba(255, 253, 247, 0.90)",
                  borderRadius: 30,
                  padding: "36px 34px",
                  border: `2px solid ${
                    isActive ? item.accent : item.accentBorder
                  }`,
                  boxShadow: isActive
                    ? `0 24px 52px rgba(45, 36, 30, 0.14), 0 0 0 5px ${item.accentSoft}`
                    : PALETTE.cardShadow,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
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
                    backgroundColor: item.accent,
                  }}
                />

                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: 24,
                    }}
                  >
                    <div
                      style={{
                        width: 72,
                        height: 72,
                        borderRadius: 22,
                        backgroundColor: isActive ? item.accent : item.accentSoft,
                        border: `1.5px solid ${item.accentBorder}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {item.renderIcon(isActive ? PALETTE.cream : item.accent)}
                    </div>
                    <span
                      style={{
                        fontSize: 40,
                        fontWeight: 800,
                        color: item.accent,
                        opacity: 0.24,
                        letterSpacing: "-0.03em",
                      }}
                    >
                      {item.number}
                    </span>
                  </div>

                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 800,
                      letterSpacing: "0.07em",
                      textTransform: "uppercase",
                      color: item.accent,
                      marginBottom: 6,
                    }}
                  >
                    {item.subtitle}
                  </div>
                  <h2
                    style={{
                      margin: "0 0 16px 0",
                      fontSize: 32,
                      fontWeight: 800,
                      color: PALETTE.textPrimary,
                      lineHeight: 1.18,
                    }}
                  >
                    {item.title}
                  </h2>
                  <p
                    style={{
                      margin: 0,
                      fontSize: 20,
                      lineHeight: 1.56,
                      color: PALETTE.textSecondary,
                      fontWeight: 500,
                    }}
                  >
                    {item.description}
                  </p>
                </div>

                {/* Tag fokus strategi */}
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 8,
                    marginTop: 26,
                  }}
                >
                  {item.highlights.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        padding: "6px 14px",
                        borderRadius: 10,
                        backgroundColor: item.accentSoft,
                        color: item.accent,
                        fontSize: 14,
                        fontWeight: 700,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Scene7Strategi: React.FC = () => {
  const { fps, durationInFrames } = useVideoConfig();

  const crossfadeFrames = secToFrames(SCENE7_TIMINGS_SEC.crossfadeSec, fps);
  const seg1Duration = secToFrames(SCENE7_TIMINGS_SEC.videoDurationSec, fps);
  const seg2Start = Math.max(0, seg1Duration - crossfadeFrames);
  const seg2Duration = Math.max(1, durationInFrames - seg2Start);

  return (
    <SceneFadeEnvelope>
      <AbsoluteFill style={{ backgroundColor: PALETTE.creamSoft }}>
        {/* Audio Narasi Scene 7 (07_scene7.mp3) */}
        <Sequence
          from={secToFrames(SCENE7_TIMINGS_SEC.audioStart, fps)}
          name="Audio Narasi Scene 7"
        >
          <Audio
            src={staticFile("audio/07_scene7.mp3")}
            volume={AUDIO_CONFIG.narrationVolume}
          />
        </Sequence>

        <Sequence
          from={seg2Start}
          durationInFrames={seg2Duration}
          name="Segmen 2 - 3 Strategi Pembelajaran"
        >
          <Segment2Strategies />
        </Sequence>

        <Sequence
          from={0}
          durationInFrames={seg1Duration}
          name="Segmen 1 - Video Eksperimen (07)"
        >
          <Segment1ExperimentVideo />
        </Sequence>
      </AbsoluteFill>
    </SceneFadeEnvelope>
  );
};
