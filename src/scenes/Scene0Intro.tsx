import React from "react";
import {
  AbsoluteFill,
  Audio,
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
import { SparkleBrainIcon } from "../components/Icons";
import { FONT_FAMILY, PALETTE, SPRING_CONFIG } from "../theme";
import { AUDIO_CONFIG, INTRO_TIMINGS_SEC, secToFrames } from "../timings";

export const Scene0Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeIn = spring({
    frame: frame - secToFrames(INTRO_TIMINGS_SEC.badgeStart, fps),
    fps,
    config: SPRING_CONFIG.smooth,
  });
  const titleIn = spring({
    frame: frame - secToFrames(INTRO_TIMINGS_SEC.titleStart, fps),
    fps,
    config: SPRING_CONFIG.smooth,
  });
  const subtitleIn = spring({
    frame: frame - secToFrames(INTRO_TIMINGS_SEC.subtitleStart, fps),
    fps,
    config: SPRING_CONFIG.smooth,
  });
  const studentIn = spring({
    frame: frame - secToFrames(INTRO_TIMINGS_SEC.studentCardStart, fps),
    fps,
    config: SPRING_CONFIG.smooth,
  });

  const accentLineWidth = interpolate(titleIn, [0, 1], [0, 220]);
  const ringRotate = interpolate(frame, [0, 600], [0, 12]);

  return (
    <SceneFadeEnvelope fadeInFrames={24} fadeOutFrames={26}>
      <AbsoluteFill style={{ fontFamily: FONT_FAMILY, overflow: "hidden" }}>
        {/* Audio Narasi Intro (00_intro.mp3) */}
        <Sequence
          from={secToFrames(INTRO_TIMINGS_SEC.audioStart, fps)}
          name="Audio Narasi Intro"
        >
          <Audio
            src={staticFile("audio/00_intro.mp3")}
            volume={AUDIO_CONFIG.narrationVolume}
          />
        </Sequence>

        <WarmPaperBackground variant="warm" />
        <WarmSunlightMotes opacity={0.55} />

        {/* Ornamen 3 lingkaran halus di latar belakang (selaras dengan tema Renzulli) */}
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.22,
            pointerEvents: "none",
          }}
        >
          <g transform={`translate(960, 540) rotate(${ringRotate})`}>
            <circle
              cx="-190"
              cy="-110"
              r="290"
              fill="none"
              stroke={PALETTE.blue}
              strokeWidth="1.8"
              strokeDasharray="8 10"
            />
            <circle
              cx="190"
              cy="-110"
              r="290"
              fill="none"
              stroke={PALETTE.honey}
              strokeWidth="1.8"
              strokeDasharray="8 10"
            />
            <circle
              cx="0"
              cy="170"
              r="290"
              fill="none"
              stroke={PALETTE.maroon}
              strokeWidth="1.8"
              strokeDasharray="8 10"
            />
          </g>
        </svg>

        {/* Konten Utama Intro */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "80px 140px",
            textAlign: "center",
          }}
        >
          {/* Badge Atas */}
          <div
            style={{
              opacity: badgeIn,
              transform: `translateY(${interpolate(badgeIn, [0, 1], [18, 0])}px)`,
              marginBottom: 28,
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                padding: "11px 26px",
                borderRadius: 999,
                backgroundColor: PALETTE.glassBgStrong,
                border: `1.5px solid ${PALETTE.maroonBorder}`,
                boxShadow: PALETTE.cardShadow,
              }}
            >
              <SparkleBrainIcon size={22} color={PALETTE.maroon} />
              <span
                style={{
                  fontSize: 17,
                  fontWeight: 800,
                  letterSpacing: "0.09em",
                  textTransform: "uppercase",
                  color: PALETTE.maroon,
                }}
              >
                Tugas Mata Kuliah Psikologi Pendidikan
              </span>
            </div>
          </div>

          {/* Judul Utama */}
          <div
            style={{
              opacity: titleIn,
              transform: `translateY(${interpolate(titleIn, [0, 1], [28, 0])}px) scale(${
                0.96 + 0.04 * titleIn
              })`,
            }}
          >
            <h1
              style={{
                margin: 0,
                fontSize: 108,
                fontWeight: 800,
                lineHeight: 1.06,
                letterSpacing: "-0.03em",
                color: PALETTE.textPrimary,
              }}
            >
              Gifted{" "}
              <span
                style={{
                  color: PALETTE.maroon,
                }}
              >
                &amp;
              </span>{" "}
              Talented
            </h1>

            {/* Garis Aksen Gradien Hangat */}
            <div
              style={{
                margin: "24px auto 0",
                height: 6,
                width: accentLineWidth,
                borderRadius: 999,
                background: `linear-gradient(90deg, ${PALETTE.blue}, ${PALETTE.honey}, ${PALETTE.maroon})`,
              }}
            />
          </div>

          {/* Subjudul */}
          <p
            style={{
              margin: "28px 0 0",
              maxWidth: 1060,
              fontSize: 32,
              lineHeight: 1.44,
              fontWeight: 600,
              color: PALETTE.textSecondary,
              opacity: subtitleIn,
              transform: `translateY(${interpolate(subtitleIn, [0, 1], [22, 0])}px)`,
            }}
          >
            Memahami Karakteristik, Tantangan, dan Strategi Pendidikan Anak
            Berbakat
          </p>

          {/* Kartu Identitas Mahasiswa */}
          <div
            style={{
              marginTop: 58,
              opacity: studentIn,
              transform: `translateY(${interpolate(studentIn, [0, 1], [26, 0])}px)`,
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 24,
                padding: "20px 38px",
                borderRadius: 24,
                backgroundColor: PALETTE.glassBgStrong,
                backdropFilter: "blur(16px)",
                border: `1.5px solid ${PALETTE.honeyBorder}`,
                boxShadow: PALETTE.warmShadow,
              }}
            >
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  backgroundColor: PALETTE.maroon,
                  boxShadow: `0 0 0 5px ${PALETTE.maroonSoft}`,
                }}
              />
              <div style={{ textAlign: "left" }}>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 800,
                    letterSpacing: "0.09em",
                    textTransform: "uppercase",
                    color: PALETTE.textMuted,
                    marginBottom: 4,
                  }}
                >
                  Disusun Oleh
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                  }}
                >
                  <span
                    style={{
                      fontSize: 25,
                      fontWeight: 800,
                      color: PALETTE.textPrimary,
                    }}
                  >
                    Raissa Azahra Fathiana
                  </span>
                  <span
                    style={{
                      width: 1.5,
                      height: 24,
                      backgroundColor: "rgba(45, 36, 30, 0.2)",
                    }}
                  />
                  <span
                    style={{
                      padding: "4px 14px",
                      borderRadius: 10,
                      backgroundColor: PALETTE.blueSoft,
                      color: PALETTE.blue,
                      fontSize: 19,
                      fontWeight: 800,
                      letterSpacing: "0.03em",
                    }}
                  >
                    NPM 10525756
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </SceneFadeEnvelope>
  );
};
