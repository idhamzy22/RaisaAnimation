import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  SceneFadeEnvelope,
  WarmSunlightMotes,
} from "../components/EditorialChrome";
import {
  BoltMemoryIcon,
  LightbulbIcon,
  MagnifierIcon,
  PuzzleIcon,
  TargetFocusIcon,
} from "../components/Icons";
import { FONT_FAMILY, PALETTE, SPRING_CONFIG } from "../theme";
import { AUDIO_CONFIG, SCENE3_TIMINGS_SEC, secToFrames } from "../timings";

interface TraitItem {
  number: string;
  title: string;
  description: string;
  accent: string;
  accentSoft: string;
  accentBorder: string;
  renderIcon: (color: string) => React.ReactNode;
}

const TRAITS: TraitItem[] = [
  {
    number: "01",
    title: "Cepat Memahami & Daya Ingat Kuat",
    description:
      "Menyerap konsep abstrak jauh lebih cepat dari teman seusia.",
    accent: PALETTE.blue,
    accentSoft: PALETTE.blueSoft,
    accentBorder: PALETTE.blueBorder,
    renderIcon: (color) => <BoltMemoryIcon size={24} color={color} />,
  },
  {
    number: "02",
    title: "Rasa Ingin Tahu Tinggi & Kritis",
    description: 'Suka bertanya mendalam ("mengapa" dan "bagaimana").',
    accent: "#B47E14",
    accentSoft: PALETTE.honeySoft,
    accentBorder: PALETTE.honeyBorder,
    renderIcon: (color) => <MagnifierIcon size={24} color={color} />,
  },
  {
    number: "03",
    title: "Kreativitas & Orisinalitas Tinggi",
    description: "Menghasilkan ide unik dan cara pandang berbeda.",
    accent: PALETTE.maroon,
    accentSoft: PALETTE.maroonSoft,
    accentBorder: PALETTE.maroonBorder,
    renderIcon: (color) => <LightbulbIcon size={24} color={color} />,
  },
  {
    number: "04",
    title: "Pemecahan Masalah Kompleks",
    description: "Mampu menghubungkan pola dan menyusun solusi sistematis.",
    accent: PALETTE.blue,
    accentSoft: PALETTE.blueSoft,
    accentBorder: PALETTE.blueBorder,
    renderIcon: (color) => <PuzzleIcon size={24} color={color} />,
  },
  {
    number: "05",
    title: "Motivasi Intrinsik & Ketekunan",
    description: "Fokus mendalam saat mengerjakan topik yang diminati.",
    accent: PALETTE.maroon,
    accentSoft: PALETTE.maroonSoft,
    accentBorder: PALETTE.maroonBorder,
    renderIcon: (color) => <TargetFocusIcon size={24} color={color} />,
  },
];

export const Scene3CiriAnak: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const img2Start = secToFrames(
    SCENE3_TIMINGS_SEC.bgTransitions.image2Start,
    fps
  );
  const img3Start = secToFrames(
    SCENE3_TIMINGS_SEC.bgTransitions.image3Start,
    fps
  );
  const crossfadeFrames = secToFrames(
    SCENE3_TIMINGS_SEC.bgTransitions.crossfadeDuration,
    fps
  );

  // Opacity crossfade halus antara 3 latar Arka
  const img2Opacity = interpolate(
    frame,
    [img2Start, img2Start + crossfadeFrames],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const img3Opacity = interpolate(
    frame,
    [img3Start, img3Start + crossfadeFrames],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Ken Burns halus pada tiap gambar dengan fokus Arka di sisi kiri frame
  const bg1Scale = interpolate(frame, [0, img2Start + crossfadeFrames], [1.03, 1.11], {
    extrapolateRight: "clamp",
  });
  const bg1PanX = interpolate(frame, [0, img2Start + crossfadeFrames], [0, -2.2], {
    extrapolateRight: "clamp",
  });

  const bg2Scale = interpolate(
    frame,
    [img2Start, img3Start + crossfadeFrames],
    [1.04, 1.12],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const bg2PanX = interpolate(
    frame,
    [img2Start, img3Start + crossfadeFrames],
    [-1.5, -3.5],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const bg3Scale = interpolate(frame, [img3Start, durationInFrames], [1.03, 1.11], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bg3PanX = interpolate(frame, [img3Start, durationInFrames], [-2, -4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const headerStart = secToFrames(SCENE3_TIMINGS_SEC.headerStart, fps);
  const headerProgress = spring({
    frame: frame - headerStart,
    fps,
    config: SPRING_CONFIG.smooth,
  });

  // Tentukan poin mana yang sedang aktif dibahas
  const activeIndex = SCENE3_TIMINGS_SEC.points.findIndex((p) => {
    const s = secToFrames(p.start, fps);
    const e = secToFrames(p.end, fps);
    return frame >= s && frame < e;
  });

  // Caption kecil kiri bawah mengikuti gambar latar
  const bgCaption =
    frame < img2Start
      ? "Eksplorasi & Observasi Mandiri"
      : frame < img3Start
      ? "Rasa Ingin Tahu & Imajinasi Ilmiah"
      : "Fokus Mendalam Merakit Tata Surya";

  return (
    <SceneFadeEnvelope>
      <AbsoluteFill
        style={{
          backgroundColor: PALETTE.creamDeep,
          fontFamily: FONT_FAMILY,
          overflow: "hidden",
        }}
      >
        {/* Audio Narasi Scene 3 (03_scene3.mp3) */}
        <Sequence
          from={secToFrames(SCENE3_TIMINGS_SEC.audioStart, fps)}
          name="Audio Narasi Scene 3"
        >
          <Audio
            src={staticFile("audio/03_scene3.mp3")}
            volume={AUDIO_CONFIG.narrationVolume}
          />
        </Sequence>

        {/* Latar 1: Bagian 1 (0–18.5s) */}
        <AbsoluteFill style={{ overflow: "hidden" }}>
          <Img
            src={staticFile("assets/03_Scene3_Ciri_Bagian1.jpeg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "22% 50%",
              transform: `scale(${bg1Scale}) translateX(${bg1PanX}%)`,
            }}
          />
        </AbsoluteFill>

        {/* Latar 2: Variasi / Transisi (18.5–36.5s) */}
        {img2Opacity > 0 && (
          <AbsoluteFill style={{ opacity: img2Opacity, overflow: "hidden" }}>
            <Img
              src={staticFile("assets/03_Scene3_Ciri_Variasi.jpeg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "22% 50%",
                transform: `scale(${bg2Scale}) translateX(${bg2PanX}%)`,
              }}
            />
          </AbsoluteFill>
        )}

        {/* Latar 3: Bagian 3 — Arka merakit tata surya (36.5–55s) */}
        {img3Opacity > 0 && (
          <AbsoluteFill style={{ opacity: img3Opacity, overflow: "hidden" }}>
            <Img
              src={staticFile("assets/03_Scene3_Ciri_Bagian3.jpeg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "20% 50%",
                transform: `scale(${bg3Scale}) translateX(${bg3PanX}%)`,
              }}
            />
          </AbsoluteFill>
        )}

        {/* Scrim halus di sisi kanan untuk keterbacaan optimal */}
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(90deg, rgba(45,36,30,0) 0%, rgba(45,36,30,0.04) 40%, rgba(45,36,30,0.28) 60%, rgba(45,36,30,0.44) 100%)",
          }}
        />

        <WarmSunlightMotes opacity={0.42} />

        {/* Pill Caption Latar Halus di Kiri Bawah */}
        <div
          style={{
            position: "absolute",
            left: 44,
            bottom: 38,
            opacity: interpolate(frame, [16, 42], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 18px",
              borderRadius: 16,
              backgroundColor: "rgba(255, 253, 247, 0.88)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255, 253, 247, 0.85)",
              boxShadow: "0 12px 28px rgba(45, 36, 30, 0.14)",
            }}
          >
            <span
              style={{
                width: 9,
                height: 9,
                borderRadius: "50%",
                backgroundColor: PALETTE.maroon,
              }}
            />
            <span
              style={{
                fontSize: 15,
                fontWeight: 700,
                color: PALETTE.textPrimary,
              }}
            >
              {bgCaption}
            </span>
          </div>
        </div>

        {/* Panel Sisi Kanan: Judul + 5 Kartu Ciri Staggered */}
        <div
          style={{
            position: "absolute",
            top: 40,
            right: 46,
            bottom: 40,
            width: 910,
            borderRadius: 34,
            backgroundColor: "rgba(255, 253, 247, 0.86)",
            backdropFilter: "blur(20px)",
            border: `1.5px solid ${PALETTE.glassBorder}`,
            boxShadow: PALETTE.warmShadow,
            padding: "36px 40px",
            display: "flex",
            flexDirection: "column",
            opacity: headerProgress,
            transform: `translateX(${interpolate(headerProgress, [0, 1], [44, 0])}px)`,
          }}
        >
          {/* Header Judul & Progress Indicator */}
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              marginBottom: 22,
              paddingBottom: 18,
              borderBottom: "1.5px solid rgba(45, 36, 30, 0.08)",
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 800,
                  letterSpacing: "0.09em",
                  textTransform: "uppercase",
                  color: PALETTE.maroon,
                  marginBottom: 6,
                }}
              >
                Identifikasi Psikologi Pendidikan
              </div>
              <h1
                style={{
                  margin: 0,
                  fontSize: 40,
                  fontWeight: 800,
                  lineHeight: 1.15,
                  color: PALETTE.textPrimary,
                  letterSpacing: "-0.02em",
                }}
              >
                5 Ciri Utama Anak Berbakat
              </h1>
            </div>

            {/* Indikator titik 1–5 */}
            <div style={{ display: "flex", alignItems: "center", gap: 7, paddingBottom: 6 }}>
              {TRAITS.map((trait, idx) => {
                const startFrame = secToFrames(
                  SCENE3_TIMINGS_SEC.points[idx].start,
                  fps
                );
                const revealed = frame >= startFrame;
                const isActive = activeIndex === idx;
                return (
                  <div
                    key={trait.number}
                    style={{
                      height: 10,
                      width: isActive ? 30 : 10,
                      borderRadius: 999,
                      backgroundColor: isActive
                        ? PALETTE.maroon
                        : revealed
                        ? PALETTE.honey
                        : "rgba(45, 36, 30, 0.14)",
                    }}
                  />
                );
              })}
            </div>
          </div>

          {/* Daftar 5 Kartu Poin */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 16,
              flex: 1,
              justifyContent: "space-between",
              paddingTop: 6,
            }}
          >
            {TRAITS.map((trait, idx) => {
              const pointTiming = SCENE3_TIMINGS_SEC.points[idx];
              const startFrame = secToFrames(pointTiming.start, fps);
              const entrance = spring({
                frame: frame - startFrame,
                fps,
                config: SPRING_CONFIG.smooth,
              });

              const isActive = activeIndex === idx;
              const isPast = activeIndex > idx;

              // Animasi lembut untuk penekanan poin aktif
              const activePulse = isActive
                ? 1 + 0.008 * Math.sin((frame - startFrame) * 0.08)
                : 1;

              const cardOpacity =
                entrance * (isActive ? 1 : isPast ? 0.82 : 0.95);

              return (
                <div
                  key={trait.number}
                  style={{
                    opacity: cardOpacity,
                    transform: `translateX(${interpolate(
                      entrance,
                      [0, 1],
                      [36, 0]
                    )}px) scale(${(isActive ? 1.018 : 0.995) * activePulse})`,
                    backgroundColor: isActive
                      ? "#FFFFFF"
                      : "rgba(255, 253, 247, 0.78)",
                    borderRadius: 20,
                    padding: "22px 24px",
                    border: `2px solid ${
                      isActive ? trait.accent : "rgba(45, 36, 30, 0.08)"
                    }`,
                    boxShadow: isActive
                      ? `0 16px 34px rgba(45, 36, 30, 0.13), 0 0 0 4px ${trait.accentSoft}`
                      : "0 4px 14px rgba(45, 36, 30, 0.04)",
                    display: "flex",
                    alignItems: "center",
                    gap: 18,
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  {/* Garis aksen kiri saat aktif */}
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 0,
                      bottom: 0,
                      width: isActive ? 7 : 4,
                      backgroundColor: trait.accent,
                      opacity: isActive ? 1 : 0.45,
                    }}
                  />

                  {/* Nomor + Ikon */}
                  <div
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 16,
                      backgroundColor: isActive ? trait.accent : trait.accentSoft,
                      border: `1.5px solid ${trait.accentBorder}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      marginLeft: 4,
                    }}
                  >
                    {trait.renderIcon(isActive ? PALETTE.cream : trait.accent)}
                  </div>

                  {/* Teks Ciri */}
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        marginBottom: 4,
                      }}
                    >
                      <span
                        style={{
                          fontSize: 13,
                          fontWeight: 800,
                          color: trait.accent,
                          letterSpacing: "0.06em",
                        }}
                      >
                        {trait.number}
                      </span>
                      <h2
                        style={{
                          margin: 0,
                          fontSize: 22,
                          fontWeight: 800,
                          color: PALETTE.textPrimary,
                          lineHeight: 1.2,
                        }}
                      >
                        {trait.title}
                      </h2>
                    </div>
                    <p
                      style={{
                        margin: 0,
                        fontSize: 18,
                        lineHeight: 1.4,
                        color: PALETTE.textSecondary,
                        fontWeight: 500,
                      }}
                    >
                      {trait.description}
                    </p>
                  </div>

                  {/* Badge Aktif */}
                  {isActive && (
                    <div
                      style={{
                        padding: "5px 12px",
                        borderRadius: 999,
                        backgroundColor: trait.accentSoft,
                        color: trait.accent,
                        fontSize: 12,
                        fontWeight: 800,
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                        flexShrink: 0,
                      }}
                    >
                      Fokus
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </AbsoluteFill>
    </SceneFadeEnvelope>
  );
};
