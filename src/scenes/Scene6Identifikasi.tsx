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
  ClipboardCheckIcon,
  EyeObserveIcon,
  FolderWorkIcon,
  PaletteSparkIcon,
} from "../components/Icons";
import { FONT_FAMILY, PALETTE, SPRING_CONFIG } from "../theme";
import { AUDIO_CONFIG, SCENE6_TIMINGS_SEC, secToFrames } from "../timings";

const METHODS = [
  {
    number: "01",
    title: "Tes Inteligensi (IQ)",
    description:
      "Mengukur potensi kognitif dan kemampuan penalaran abstrak.",
    accent: PALETTE.blue,
    accentSoft: PALETTE.blueSoft,
    accentBorder: PALETTE.blueBorder,
    renderIcon: (color: string) => <ClipboardCheckIcon size={25} color={color} />,
  },
  {
    number: "02",
    title: "Tes Kreativitas & Bakat Khusus",
    description:
      "Menggali orisinalitas ide serta kemampuan di bidang non-akademik.",
    accent: "#B47E14",
    accentSoft: PALETTE.honeySoft,
    accentBorder: PALETTE.honeyBorder,
    renderIcon: (color: string) => <PaletteSparkIcon size={25} color={color} />,
  },
  {
    number: "03",
    title: "Observasi Guru & Orang Tua",
    description:
      "Melihat perilaku belajar, inisiatif, dan rasa ingin tahu sehari-hari.",
    accent: PALETTE.maroon,
    accentSoft: PALETTE.maroonSoft,
    accentBorder: PALETTE.maroonBorder,
    renderIcon: (color: string) => <EyeObserveIcon size={25} color={color} />,
  },
  {
    number: "04",
    title: "Portofolio & Karya Nyata",
    description:
      "Menilai produk belajar seperti proyek, eksperimen, tulisan, atau seni.",
    accent: PALETTE.blue,
    accentSoft: PALETTE.blueSoft,
    accentBorder: PALETTE.blueBorder,
    renderIcon: (color: string) => <FolderWorkIcon size={25} color={color} />,
  },
];

export const Scene6Identifikasi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Arka & Ibu Guru berada di sisi KIRI gambar -> Ken Burns halus menjaga subjek tampil lega di kiri
  const bgScale = interpolate(frame, [0, durationInFrames], [1.1, 1.18], {
    extrapolateRight: "clamp",
  });
  const bgTranslateX = interpolate(frame, [0, durationInFrames], [-2.5, -4.5], {
    extrapolateRight: "clamp",
  });
  const bgTranslateY = interpolate(frame, [0, durationInFrames], [0, -1.4], {
    extrapolateRight: "clamp",
  });

  const headerStart = secToFrames(SCENE6_TIMINGS_SEC.headerStart, fps);
  const bottomStart = secToFrames(SCENE6_TIMINGS_SEC.bottomHighlightStart, fps);

  const panelProgress = spring({
    frame: frame - 8,
    fps,
    config: SPRING_CONFIG.smooth,
  });
  const headerProgress = spring({
    frame: frame - headerStart,
    fps,
    config: SPRING_CONFIG.smooth,
  });
  const bottomProgress = spring({
    frame: frame - bottomStart,
    fps,
    config: SPRING_CONFIG.smooth,
  });

  const activeIndex = SCENE6_TIMINGS_SEC.methods.findIndex((m) => {
    const s = secToFrames(m.start, fps);
    const e = secToFrames(m.end, fps);
    return frame >= s && frame < e;
  });
  const isBottomActive = frame >= bottomStart;

  return (
    <SceneFadeEnvelope>
      <AbsoluteFill
        style={{
          backgroundColor: PALETTE.creamDeep,
          fontFamily: FONT_FAMILY,
          overflow: "hidden",
        }}
      >
        {/* Audio Narasi Scene 6 (06_scene6.mp3) */}
        <Sequence
          from={secToFrames(SCENE6_TIMINGS_SEC.audioStart, fps)}
          name="Audio Narasi Scene 6"
        >
          <Audio
            src={staticFile("audio/06_scene6.mp3")}
            volume={AUDIO_CONFIG.narrationVolume}
          />
        </Sequence>

        {/* Latar 3D Pixar Arka & Ibu Guru di sisi kanan */}
        <AbsoluteFill style={{ overflow: "hidden" }}>
          <Img
            src={staticFile("assets/06_Scene6_Identifikasi.jpeg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${bgScale}) translate(${bgTranslateX}%, ${bgTranslateY}%)`,
              transformOrigin: "center center",
            }}
          />
        </AbsoluteFill>

        {/* Gradien lembut di sisi KANAN agar panel glassmorphism terbaca jernih tanpa menutupi Arka & Ibu Guru */}
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(90deg, rgba(45,36,30,0.02) 0%, rgba(45,36,30,0.04) 44%, rgba(45,36,30,0.28) 62%, rgba(45,36,30,0.44) 100%)",
          }}
        />

        <WarmSunlightMotes opacity={0.42} />

        {/* Caption halus di kiri bawah (di bawah meja Arka & Ibu Guru) */}
        <div
          style={{
            position: "absolute",
            left: 44,
            bottom: 36,
            opacity: interpolate(frame, [20, 48], [0, 1], {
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
                backgroundColor: PALETTE.blue,
              }}
            />
            <span
              style={{
                fontSize: 15,
                fontWeight: 700,
                color: PALETTE.textPrimary,
              }}
            >
              Observasi &amp; Pendampingan Asesmen Menyeluruh
            </span>
          </div>
        </div>

        {/* Panel Glassmorphism di Sisi KANAN (area jendela & meja kosong yang lega) */}
        <div
          style={{
            position: "absolute",
            top: 40,
            right: 46,
            bottom: 40,
            width: 890,
            borderRadius: 34,
            backgroundColor: "rgba(255, 253, 247, 0.89)",
            backdropFilter: "blur(20px)",
            border: `1.5px solid ${PALETTE.glassBorder}`,
            boxShadow: PALETTE.warmShadow,
            padding: "36px 40px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            opacity: panelProgress,
            transform: `translateX(${interpolate(panelProgress, [0, 1], [44, 0])}px)`,
          }}
        >
          {/* Header Judul + Progress Indikator */}
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              paddingBottom: 16,
              borderBottom: "1.5px solid rgba(45, 36, 30, 0.08)",
              opacity: headerProgress,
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
                Asesmen Pendidikan Multidimensi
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
                Cara Identifikasi Anak Berbakat
              </h1>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 7, paddingBottom: 6 }}>
              {METHODS.map((m, idx) => {
                const startFrame = secToFrames(
                  SCENE6_TIMINGS_SEC.methods[idx].start,
                  fps
                );
                const revealed = frame >= startFrame;
                const isActive = activeIndex === idx;
                return (
                  <div
                    key={m.number}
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

          {/* 4 Kartu Metode Identifikasi Staggered */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 14,
              flex: 1,
              justifyContent: "center",
              marginTop: 18,
              marginBottom: 18,
            }}
          >
            {METHODS.map((method, idx) => {
              const timing = SCENE6_TIMINGS_SEC.methods[idx];
              const startFrame = secToFrames(timing.start, fps);
              const entrance = spring({
                frame: frame - startFrame,
                fps,
                config: SPRING_CONFIG.smooth,
              });

              const isActive = activeIndex === idx;
              const isPast = activeIndex > idx || isBottomActive;

              return (
                <div
                  key={method.number}
                  style={{
                    opacity: entrance * (isActive ? 1 : isPast ? 0.86 : 0.95),
                    transform: `translateX(${interpolate(
                      entrance,
                      [0, 1],
                      [34, 0]
                    )}px) scale(${isActive ? 1.018 : 1})`,
                    backgroundColor: isActive
                      ? "#FFFFFF"
                      : "rgba(255, 253, 247, 0.82)",
                    borderRadius: 20,
                    padding: "20px 24px",
                    border: `2px solid ${
                      isActive ? method.accent : "rgba(45, 36, 30, 0.08)"
                    }`,
                    boxShadow: isActive
                      ? `0 16px 34px rgba(45, 36, 30, 0.13), 0 0 0 4px ${method.accentSoft}`
                      : "0 4px 14px rgba(45, 36, 30, 0.04)",
                    display: "flex",
                    alignItems: "center",
                    gap: 18,
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 0,
                      bottom: 0,
                      width: isActive ? 7 : 4,
                      backgroundColor: method.accent,
                      opacity: isActive ? 1 : 0.45,
                    }}
                  />

                  <div
                    style={{
                      width: 54,
                      height: 54,
                      borderRadius: 16,
                      backgroundColor: isActive ? method.accent : method.accentSoft,
                      border: `1.5px solid ${method.accentBorder}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      marginLeft: 4,
                    }}
                  >
                    {method.renderIcon(isActive ? PALETTE.cream : method.accent)}
                  </div>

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
                          color: method.accent,
                          letterSpacing: "0.06em",
                        }}
                      >
                        {method.number}
                      </span>
                      <h2
                        style={{
                          margin: 0,
                          fontSize: 22,
                          fontWeight: 800,
                          color: PALETTE.textPrimary,
                        }}
                      >
                        {method.title}
                      </h2>
                    </div>
                    <p
                      style={{
                        margin: 0,
                        fontSize: 18,
                        lineHeight: 1.42,
                        color: PALETTE.textSecondary,
                        fontWeight: 500,
                      }}
                    >
                      {method.description}
                    </p>
                  </div>

                  {isActive && (
                    <div
                      style={{
                        padding: "5px 12px",
                        borderRadius: 999,
                        backgroundColor: method.accentSoft,
                        color: method.accent,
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

          {/* Kotak Highlight Bawah */}
          <div
            style={{
              opacity: bottomProgress,
              transform: `translateY(${interpolate(
                bottomProgress,
                [0, 1],
                [20, 0]
              )}px) scale(${isBottomActive ? 1.01 : 1})`,
              borderRadius: 20,
              padding: "18px 24px",
              background:
                "linear-gradient(135deg, rgba(139, 38, 53, 0.10) 0%, rgba(214, 158, 46, 0.14) 100%)",
              border: `2px solid ${
                isBottomActive ? PALETTE.maroon : PALETTE.maroonBorder
              }`,
              boxShadow: isBottomActive
                ? "0 14px 32px rgba(139, 38, 53, 0.14)"
                : "none",
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <span
              style={{
                padding: "6px 14px",
                borderRadius: 999,
                backgroundColor: PALETTE.maroon,
                color: PALETTE.cream,
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: "0.07em",
                textTransform: "uppercase",
                flexShrink: 0,
              }}
            >
              Prinsip Utama
            </span>
            <p
              style={{
                margin: 0,
                fontSize: 19,
                lineHeight: 1.42,
                fontWeight: 700,
                color: PALETTE.textPrimary,
              }}
            >
              Identifikasi anak berbakat bersifat{" "}
              <span style={{ color: PALETTE.maroon }}>multidimensi</span> — tidak
              cukup hanya melihat satu angka tes.
            </p>
          </div>
        </div>
      </AbsoluteFill>
    </SceneFadeEnvelope>
  );
};
