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
  BookOpenIcon,
  GrowthTrophyIcon,
  SparkleBrainIcon,
} from "../components/Icons";
import { FONT_FAMILY, PALETTE, SPRING_CONFIG } from "../theme";
import { AUDIO_CONFIG, SCENE2_TIMINGS_SEC, secToFrames } from "../timings";

export const Scene2Pengertian: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Ken Burns slow zoom & gentle pan menjaga Arka tetap jelas di sisi kiri tanpa memunculkan tepi frame
  const bgScale = interpolate(frame, [0, durationInFrames], [1.22, 1.3], {
    extrapolateRight: "clamp",
  });
  const bgTranslateX = interpolate(frame, [0, durationInFrames], [-8.5, -10.5], {
    extrapolateRight: "clamp",
  });
  const bgTranslateY = interpolate(frame, [0, durationInFrames], [0, -1.6], {
    extrapolateRight: "clamp",
  });

  // Timing dalam frame
  const headerStart = secToFrames(SCENE2_TIMINGS_SEC.headerStart, fps);
  const giftedStart = secToFrames(SCENE2_TIMINGS_SEC.giftedCardStart, fps);
  const talentStart = secToFrames(SCENE2_TIMINGS_SEC.talentCardStart, fps);
  const connectorStart = secToFrames(
    SCENE2_TIMINGS_SEC.comparisonConnectorStart,
    fps
  );
  const bottomStart = secToFrames(SCENE2_TIMINGS_SEC.bottomHighlightStart, fps);
  const giftedActiveEnd = secToFrames(SCENE2_TIMINGS_SEC.giftedActiveEnd, fps);
  const talentActiveEnd = secToFrames(SCENE2_TIMINGS_SEC.talentActiveEnd, fps);

  // Panel masuk halus dari kanan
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
  const giftedProgress = spring({
    frame: frame - giftedStart,
    fps,
    config: SPRING_CONFIG.smooth,
  });
  const connectorProgress = spring({
    frame: frame - connectorStart,
    fps,
    config: SPRING_CONFIG.gentle,
  });
  const talentProgress = spring({
    frame: frame - talentStart,
    fps,
    config: SPRING_CONFIG.smooth,
  });
  const bottomProgress = spring({
    frame: frame - bottomStart,
    fps,
    config: SPRING_CONFIG.smooth,
  });

  const isGiftedActive = frame >= giftedStart && frame < giftedActiveEnd;
  const isTalentActive = frame >= talentStart && frame < talentActiveEnd;
  const isBottomActive = frame >= bottomStart;

  const underlineWidth = interpolate(headerProgress, [0, 1], [0, 124]);

  return (
    <SceneFadeEnvelope>
      <AbsoluteFill
        style={{
          backgroundColor: PALETTE.creamDeep,
          fontFamily: FONT_FAMILY,
          overflow: "hidden",
        }}
      >
        {/* Audio Narasi Scene 2 (02_scene2.mp3) */}
        <Sequence
          from={secToFrames(SCENE2_TIMINGS_SEC.audioStart, fps)}
          name="Audio Narasi Scene 2"
        >
          <Audio
            src={staticFile("audio/02_scene2.mp3")}
            volume={AUDIO_CONFIG.narrationVolume}
          />
        </Sequence>

        {/* Latar 3D Pixar Arka dengan Ken Burns halus */}
        <AbsoluteFill style={{ overflow: "hidden" }}>
          <Img
            src={staticFile("assets/02_Scene2_Pengertian.jpeg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${bgScale}) translate(${bgTranslateX}%, ${bgTranslateY}%)`,
              transformOrigin: "center center",
            }}
          />
        </AbsoluteFill>

        {/* Gradien lembut di sisi kanan agar panel teks terbaca sangat nyaman tanpa menutupi Arka */}
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(90deg, rgba(45,36,30,0.02) 0%, rgba(45,36,30,0.04) 38%, rgba(45,36,30,0.26) 58%, rgba(45,36,30,0.42) 100%)",
          }}
        />

        {/* Cahaya debu hangat lembut */}
        <WarmSunlightMotes opacity={0.45} />

        {/* Label karakter halus di kiri bawah */}
        <div
          style={{
            position: "absolute",
            left: 44,
            bottom: 38,
            opacity: interpolate(frame, [20, 50], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            transform: `translateY(${interpolate(frame, [20, 50], [14, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}px)`,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 18px",
              borderRadius: 16,
              backgroundColor: "rgba(255, 253, 247, 0.86)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255, 253, 247, 0.85)",
              boxShadow: "0 12px 28px rgba(45, 36, 30, 0.14)",
            }}
          >
            <div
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
                fontSize: 16,
                fontWeight: 700,
                color: PALETTE.textPrimary,
              }}
            >
              Arka
            </span>
            <span
              style={{
                fontSize: 15,
                fontWeight: 500,
                color: PALETTE.textSecondary,
              }}
            >
              • Memahami Potensi & Bakat
            </span>
          </div>
        </div>

        {/* Panel Overlay Glassmorphism Elegan di Sisi Kanan */}
        <div
          style={{
            position: "absolute",
            top: 44,
            right: 48,
            bottom: 44,
            width: 960,
            borderRadius: 34,
            backgroundColor: PALETTE.glassBg,
            backdropFilter: "blur(22px)",
            border: `1.5px solid ${PALETTE.glassBorder}`,
            boxShadow: PALETTE.warmShadow,
            padding: "44px 48px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            opacity: panelProgress,
            transform: `translateX(${interpolate(panelProgress, [0, 1], [48, 0])}px)`,
          }}
        >
          {/* 1. Judul Kecil & Heading Utama */}
          <div
            style={{
              opacity: headerProgress,
              transform: `translateY(${interpolate(headerProgress, [0, 1], [18, 0])}px)`,
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "6px 14px",
                borderRadius: 999,
                backgroundColor: PALETTE.maroonSoft,
                color: PALETTE.maroon,
                fontSize: 14,
                fontWeight: 800,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: 14,
              }}
            >
              Teori Gagné — Differentiated Model (DMGT)
            </div>
            <h1
              style={{
                margin: 0,
                fontSize: 46,
                fontWeight: 800,
                lineHeight: 1.14,
                color: PALETTE.textPrimary,
                letterSpacing: "-0.02em",
              }}
            >
              Apa Itu Gifted &amp; Talented?
            </h1>
            <div
              style={{
                marginTop: 14,
                height: 5,
                width: underlineWidth,
                borderRadius: 999,
                background: `linear-gradient(90deg, ${PALETTE.maroon}, ${PALETTE.honey})`,
              }}
            />
          </div>

          {/* 2. Dua Kartu Perbandingan Gagné (DMGT) */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 16,
              marginTop: 22,
              marginBottom: 22,
              flex: 1,
              justifyContent: "center",
            }}
          >
            {/* Kartu 1: Giftedness */}
            <div
              style={{
                opacity: giftedProgress,
                transform: `translateY(${interpolate(
                  giftedProgress,
                  [0, 1],
                  [26, 0]
                )}px) scale(${isGiftedActive ? 1.015 : 1})`,
                backgroundColor: isGiftedActive
                  ? "#FFFFFF"
                  : "rgba(255, 253, 247, 0.85)",
                borderRadius: 24,
                padding: "24px 28px",
                border: `2px solid ${
                  isGiftedActive ? PALETTE.blue : "rgba(43, 108, 176, 0.20)"
                }`,
                boxShadow: isGiftedActive
                  ? "0 18px 40px rgba(43, 108, 176, 0.16)"
                  : PALETTE.cardShadow,
                display: "flex",
                gap: 22,
                alignItems: "flex-start",
              }}
            >
              <div
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: 18,
                  backgroundColor: PALETTE.blueSoft,
                  border: `1.5px solid ${PALETTE.blueBorder}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  marginTop: 2,
                }}
              >
                <SparkleBrainIcon size={32} color={PALETTE.blue} />
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    marginBottom: 8,
                  }}
                >
                  <span
                    style={{
                      fontSize: 28,
                      fontWeight: 800,
                      color: PALETTE.textPrimary,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    Giftedness
                  </span>
                  <span
                    style={{
                      padding: "4px 12px",
                      borderRadius: 999,
                      backgroundColor: PALETTE.blueSoft,
                      color: PALETTE.blue,
                      fontSize: 13,
                      fontWeight: 700,
                      letterSpacing: "0.04em",
                    }}
                  >
                    POTENSI BAWAAN ALAMI
                  </span>
                </div>
                <p
                  style={{
                    margin: 0,
                    fontSize: 21,
                    lineHeight: 1.48,
                    color: PALETTE.textSecondary,
                    fontWeight: 500,
                  }}
                >
                  Potensi bawaan alami jauh di atas rata-rata pada domain{" "}
                  <strong style={{ color: PALETTE.textPrimary, fontWeight: 700 }}>
                    intelektual, kreatif, sosial, maupun sensorimotor
                  </strong>
                  .
                </p>
                <div
                  style={{
                    display: "flex",
                    gap: 8,
                    marginTop: 12,
                    flexWrap: "wrap",
                  }}
                >
                  {["Intelektual", "Kreatif", "Sosial", "Sensorimotor"].map(
                    (tag) => (
                      <span
                        key={tag}
                        style={{
                          padding: "4px 12px",
                          borderRadius: 8,
                          backgroundColor: "rgba(43, 108, 176, 0.08)",
                          color: PALETTE.blue,
                          fontSize: 13,
                          fontWeight: 700,
                        }}
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* Konektor Transformasi DMGT */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
                opacity: connectorProgress,
                transform: `scale(${interpolate(connectorProgress, [0, 1], [0.92, 1])})`,
              }}
            >
              <div
                style={{
                  height: 1.5,
                  width: 90,
                  background: `linear-gradient(90deg, transparent, ${PALETTE.honey})`,
                }}
              />
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "6px 16px",
                  borderRadius: 999,
                  backgroundColor: PALETTE.honeySoft,
                  border: `1px solid ${PALETTE.honeyBorder}`,
                  color: "#8A6110",
                  fontSize: 14,
                  fontWeight: 700,
                }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M8 2.5V13.5M8 13.5L4 9.5M8 13.5L12 9.5"
                    stroke="#8A6110"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Berkembang melalui latihan &amp; dukungan lingkungan
              </div>
              <div
                style={{
                  height: 1.5,
                  width: 90,
                  background: `linear-gradient(90deg, ${PALETTE.honey}, transparent)`,
                }}
              />
            </div>

            {/* Kartu 2: Talent */}
            <div
              style={{
                opacity: talentProgress,
                transform: `translateY(${interpolate(
                  talentProgress,
                  [0, 1],
                  [26, 0]
                )}px) scale(${isTalentActive ? 1.015 : 1})`,
                backgroundColor: isTalentActive
                  ? "#FFFFFF"
                  : "rgba(255, 253, 247, 0.85)",
                borderRadius: 24,
                padding: "24px 28px",
                border: `2px solid ${
                  isTalentActive ? PALETTE.honey : "rgba(214, 158, 46, 0.26)"
                }`,
                boxShadow: isTalentActive
                  ? "0 18px 40px rgba(214, 158, 46, 0.18)"
                  : PALETTE.cardShadow,
                display: "flex",
                gap: 22,
                alignItems: "flex-start",
              }}
            >
              <div
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: 18,
                  backgroundColor: PALETTE.honeySoft,
                  border: `1.5px solid ${PALETTE.honeyBorder}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  marginTop: 2,
                }}
              >
                <GrowthTrophyIcon size={32} color="#B47E14" />
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    marginBottom: 8,
                  }}
                >
                  <span
                    style={{
                      fontSize: 28,
                      fontWeight: 800,
                      color: PALETTE.textPrimary,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    Talent
                  </span>
                  <span
                    style={{
                      padding: "4px 12px",
                      borderRadius: 999,
                      backgroundColor: PALETTE.honeySoft,
                      color: "#8A6110",
                      fontSize: 13,
                      fontWeight: 700,
                      letterSpacing: "0.04em",
                    }}
                  >
                    PRESTASI TERKEMBANG
                  </span>
                </div>
                <p
                  style={{
                    margin: 0,
                    fontSize: 21,
                    lineHeight: 1.48,
                    color: PALETTE.textSecondary,
                    fontWeight: 500,
                  }}
                >
                  Kemampuan dan prestasi unggul yang berkembang secara sistematis
                  melalui{" "}
                  <strong style={{ color: PALETTE.textPrimary, fontWeight: 700 }}>
                    latihan terarah serta dukungan lingkungan
                  </strong>
                  .
                </p>
              </div>
            </div>
          </div>

          {/* 3. Kotak Highlight Bawah: Perspektif Tyler & Munandar */}
          <div
            style={{
              opacity: bottomProgress,
              transform: `translateY(${interpolate(
                bottomProgress,
                [0, 1],
                [24, 0]
              )}px) scale(${isBottomActive ? 1.01 : 1})`,
              borderRadius: 22,
              padding: "22px 26px",
              background:
                "linear-gradient(135deg, rgba(139, 38, 53, 0.09) 0%, rgba(214, 158, 46, 0.12) 100%)",
              border: `2px solid ${
                isBottomActive ? PALETTE.maroon : PALETTE.maroonBorder
              }`,
              boxShadow: isBottomActive
                ? "0 16px 36px rgba(139, 38, 53, 0.15)"
                : "none",
              display: "flex",
              alignItems: "center",
              gap: 20,
            }}
          >
            <div
              style={{
                width: 54,
                height: 54,
                borderRadius: 16,
                backgroundColor: PALETTE.maroon,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                boxShadow: "0 8px 20px rgba(139, 38, 53, 0.25)",
              }}
            >
              <BookOpenIcon size={28} color={PALETTE.cream} />
            </div>
            <div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: PALETTE.maroon,
                  marginBottom: 4,
                }}
              >
                Perspektif Tyler &amp; Munandar • Konteks Indonesia
              </div>
              <p
                style={{
                  margin: 0,
                  fontSize: 20,
                  lineHeight: 1.45,
                  color: PALETTE.textPrimary,
                  fontWeight: 500,
                }}
              >
                Dalam pendidikan di Indonesia, anak berbakat dikenal sebagai{" "}
                <span
                  style={{
                    fontWeight: 800,
                    color: PALETTE.maroon,
                    backgroundColor: "rgba(255, 253, 247, 0.85)",
                    padding: "2px 10px",
                    borderRadius: 8,
                    border: `1px solid ${PALETTE.maroonBorder}`,
                    whiteSpace: "nowrap",
                    display: "inline-block",
                  }}
                >
                  Cerdas Istimewa
                </span>{" "}
                dengan potensi unggul yang butuh layanan pendidikan sesuai.
              </p>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </SceneFadeEnvelope>
  );
};
