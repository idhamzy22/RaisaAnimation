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
import { HomeFamilyIcon, SchoolTeacherIcon } from "../components/Icons";
import { FONT_FAMILY, PALETTE, SPRING_CONFIG } from "../theme";
import { AUDIO_CONFIG, SCENE8_TIMINGS_SEC, secToFrames } from "../timings";

const TEACHER_POINTS = [
  "Memberi tantangan belajar yang tepat sesuai kapasitas kognitif anak.",
  "Memfasilitasi rasa ingin tahu lewat ruang eksplorasi dan diskusi kritis.",
  "Mendampingi penyesuaian sosial dan kolaborasi sehat di kelas.",
];

const PARENT_POINTS = [
  "Menerima anak secara utuh tanpa tekanan atau ekspektasi berlebih.",
  "Mendukung minat positif serta kebiasaan belajar yang menyenangkan.",
  "Menjaga keseimbangan dan kesejahteraan emosional di rumah.",
];

/** Segmen 1: Video 08_Scene8_Ortu.mp4 (9.383s, volume 0, playbackRate 1) */
const Segment1FamilyVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const crossfadeFrames = secToFrames(SCENE8_TIMINGS_SEC.crossfadeSec, fps);
  const fadeOut = interpolate(
    frame,
    [durationInFrames - crossfadeFrames, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const captionIn = spring({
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
        src={staticFile("assets/08_Scene8_Ortu.mp4")}
        volume={0}
        playbackRate={SCENE8_TIMINGS_SEC.videoPlaybackRate}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      {/* Scrim halus di margin bawah meja */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(45,36,30,0) 0%, rgba(45,36,30,0) 78%, rgba(45,36,30,0.34) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Caption tipis di margin bawah meja (aman dari wajah Ibu, Arka, dan Ayah) */}
      <div
        style={{
          position: "absolute",
          bottom: 26,
          left: "50%",
          transform: `translateX(-50%) translateY(${interpolate(
            captionIn,
            [0, 1],
            [18, 0]
          )}px)`,
          opacity: captionIn,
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
            border: `1.5px solid ${PALETTE.maroonBorder}`,
            boxShadow: "0 14px 32px rgba(45, 36, 30, 0.22)",
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: PALETTE.maroon,
              boxShadow: `0 0 0 4px ${PALETTE.maroonSoft}`,
            }}
          />
          <span
            style={{
              fontSize: 19,
              fontWeight: 700,
              color: PALETTE.textPrimary,
            }}
          >
            Dukungan hangat keluarga menjaga keseimbangan akademik dan emosional
            anak.
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Segmen 2: Infografis 2 Kolom "Sinergi Peran Guru & Orang Tua" */
const Segment2Synergy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerIn = spring({
    frame: frame - 16,
    fps,
    config: SPRING_CONFIG.smooth,
  });

  const teacherStart = secToFrames(SCENE8_TIMINGS_SEC.teacherColumnStart, fps);
  const parentStart = secToFrames(SCENE8_TIMINGS_SEC.parentColumnStart, fps);
  const bannerStart = secToFrames(SCENE8_TIMINGS_SEC.synergyBannerStart, fps);

  const teacherIn = spring({
    frame: frame - teacherStart,
    fps,
    config: SPRING_CONFIG.smooth,
  });
  const parentIn = spring({
    frame: frame - parentStart,
    fps,
    config: SPRING_CONFIG.smooth,
  });
  const bannerIn = spring({
    frame: frame - bannerStart,
    fps,
    config: SPRING_CONFIG.smooth,
  });

  const isTeacherActive = frame >= teacherStart && frame < parentStart;
  const isParentActive = frame >= parentStart && frame < bannerStart;

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <WarmPaperBackground variant="soft" />
      <WarmSunlightMotes opacity={0.48} />

      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: "96px 78px 64px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 38,
        }}
      >
        {/* Header */}
        <div
          style={{
            textAlign: "center",
            maxWidth: 1100,
            margin: "0 auto",
            opacity: headerIn,
            transform: `translateY(${interpolate(headerIn, [0, 1], [20, 0])}px)`,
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
              marginBottom: 12,
            }}
          >
            Ekosistem Pendukung Anak Berbakat
          </div>
          <h1
            style={{
              margin: 0,
              fontSize: 50,
              fontWeight: 800,
              color: PALETTE.textPrimary,
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
            }}
          >
            Sinergi Peran Guru &amp; Orang Tua
          </h1>
        </div>

        {/* 2 Kolom Peran */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 36,
            alignItems: "stretch",
          }}
        >
          {/* Kolom 1: Peran Guru & Sekolah */}
          <div
            style={{
              opacity: teacherIn,
              transform: `translateX(${interpolate(
                teacherIn,
                [0, 1],
                [-34, 0]
              )}px) scale(${isTeacherActive ? 1.018 : 1})`,
              backgroundColor: isTeacherActive
                ? "#FFFFFF"
                : "rgba(255, 253, 247, 0.92)",
              borderRadius: 32,
              padding: "36px 40px",
              border: `2px solid ${
                isTeacherActive ? PALETTE.blue : PALETTE.blueBorder
              }`,
              boxShadow: isTeacherActive
                ? `0 24px 52px rgba(43, 108, 176, 0.16), 0 0 0 5px ${PALETTE.blueSoft}`
                : PALETTE.cardShadow,
              display: "flex",
              flexDirection: "column",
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
                backgroundColor: PALETTE.blue,
              }}
            />

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
                marginBottom: 28,
                paddingBottom: 22,
                borderBottom: "1.5px solid rgba(45, 36, 30, 0.08)",
              }}
            >
              <div
                style={{
                  width: 70,
                  height: 70,
                  borderRadius: 20,
                  backgroundColor: PALETTE.blue,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  boxShadow: "0 10px 24px rgba(43, 108, 176, 0.25)",
                }}
              >
                <SchoolTeacherIcon size={36} color={PALETTE.cream} />
              </div>
              <div>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: PALETTE.blue,
                    marginBottom: 4,
                  }}
                >
                  Lingkungan Sekolah
                </div>
                <h2
                  style={{
                    margin: 0,
                    fontSize: 32,
                    fontWeight: 800,
                    color: PALETTE.textPrimary,
                  }}
                >
                  Peran Guru &amp; Sekolah
                </h2>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 26,
                paddingTop: 6,
                paddingBottom: 6,
              }}
            >
              {TEACHER_POINTS.map((point, idx) => {
                const itemIn = spring({
                  frame: frame - (teacherStart + idx * 38),
                  fps,
                  config: SPRING_CONFIG.smooth,
                });
                return (
                  <div
                    key={idx}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 18,
                      opacity: itemIn,
                      transform: `translateY(${interpolate(
                        itemIn,
                        [0, 1],
                        [16, 0]
                      )}px)`,
                    }}
                  >
                    <div
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: 12,
                        backgroundColor: PALETTE.blueSoft,
                        border: `1.5px solid ${PALETTE.blueBorder}`,
                        color: PALETTE.blue,
                        fontSize: 16,
                        fontWeight: 800,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        marginTop: 2,
                      }}
                    >
                      {idx + 1}
                    </div>
                    <p
                      style={{
                        margin: 0,
                        fontSize: 23,
                        lineHeight: 1.48,
                        color: PALETTE.textSecondary,
                        fontWeight: 600,
                      }}
                    >
                      {point}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Kolom 2: Peran Orang Tua & Keluarga */}
          <div
            style={{
              opacity: parentIn,
              transform: `translateX(${interpolate(
                parentIn,
                [0, 1],
                [34, 0]
              )}px) scale(${isParentActive ? 1.018 : 1})`,
              backgroundColor: isParentActive
                ? "#FFFFFF"
                : "rgba(255, 253, 247, 0.92)",
              borderRadius: 32,
              padding: "36px 40px",
              border: `2px solid ${
                isParentActive ? PALETTE.maroon : PALETTE.maroonBorder
              }`,
              boxShadow: isParentActive
                ? `0 24px 52px rgba(139, 38, 53, 0.16), 0 0 0 5px ${PALETTE.maroonSoft}`
                : PALETTE.cardShadow,
              display: "flex",
              flexDirection: "column",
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
                backgroundColor: PALETTE.maroon,
              }}
            />

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
                marginBottom: 28,
                paddingBottom: 22,
                borderBottom: "1.5px solid rgba(45, 36, 30, 0.08)",
              }}
            >
              <div
                style={{
                  width: 70,
                  height: 70,
                  borderRadius: 20,
                  backgroundColor: PALETTE.maroon,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  boxShadow: "0 10px 24px rgba(139, 38, 53, 0.25)",
                }}
              >
                <HomeFamilyIcon size={36} color={PALETTE.cream} />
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
                  Lingkungan Rumah
                </div>
                <h2
                  style={{
                    margin: 0,
                    fontSize: 32,
                    fontWeight: 800,
                    color: PALETTE.textPrimary,
                  }}
                >
                  Peran Orang Tua &amp; Keluarga
                </h2>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 26,
                paddingTop: 6,
                paddingBottom: 6,
              }}
            >
              {PARENT_POINTS.map((point, idx) => {
                const itemIn = spring({
                  frame: frame - (parentStart + idx * 38),
                  fps,
                  config: SPRING_CONFIG.smooth,
                });
                return (
                  <div
                    key={idx}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 18,
                      opacity: itemIn,
                      transform: `translateY(${interpolate(
                        itemIn,
                        [0, 1],
                        [16, 0]
                      )}px)`,
                    }}
                  >
                    <div
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: 12,
                        backgroundColor: PALETTE.maroonSoft,
                        border: `1.5px solid ${PALETTE.maroonBorder}`,
                        color: PALETTE.maroon,
                        fontSize: 16,
                        fontWeight: 800,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        marginTop: 2,
                      }}
                    >
                      {idx + 1}
                    </div>
                    <p
                      style={{
                        margin: 0,
                        fontSize: 23,
                        lineHeight: 1.48,
                        color: PALETTE.textSecondary,
                        fontWeight: 600,
                      }}
                    >
                      {point}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Banner Sinergi Bawah */}
        <div
          style={{
            opacity: bannerIn,
            transform: `translateY(${interpolate(bannerIn, [0, 1], [18, 0])}px)`,
            borderRadius: 22,
            padding: "20px 34px",
            background:
              "linear-gradient(135deg, rgba(43, 108, 176, 0.10) 0%, rgba(214, 158, 46, 0.14) 50%, rgba(139, 38, 53, 0.10) 100%)",
            border: `1.5px solid ${PALETTE.honeyBorder}`,
            textAlign: "center",
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: 22,
              fontWeight: 700,
              color: PALETTE.textPrimary,
            }}
          >
            Kolaborasi hangat{" "}
            <span style={{ color: PALETTE.blue }}>guru</span> dan{" "}
            <span style={{ color: PALETTE.maroon }}>orang tua</span> menciptakan
            lingkungan aman agar potensi dan emosi anak bertumbuh seimbang.
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Scene8PeranLingkungan: React.FC = () => {
  const { fps, durationInFrames } = useVideoConfig();

  const crossfadeFrames = secToFrames(SCENE8_TIMINGS_SEC.crossfadeSec, fps);
  const seg1Duration = secToFrames(SCENE8_TIMINGS_SEC.videoDurationSec, fps);
  const seg2Start = Math.max(0, seg1Duration - crossfadeFrames);
  const seg2Duration = Math.max(1, durationInFrames - seg2Start);

  return (
    <SceneFadeEnvelope>
      <AbsoluteFill style={{ backgroundColor: PALETTE.creamSoft }}>
        {/* Audio Narasi Scene 8 (08_scene8.mp3) */}
        <Sequence
          from={secToFrames(SCENE8_TIMINGS_SEC.audioStart, fps)}
          name="Audio Narasi Scene 8"
        >
          <Audio
            src={staticFile("audio/08_scene8.mp3")}
            volume={AUDIO_CONFIG.narrationVolume}
          />
        </Sequence>

        <Sequence
          from={seg2Start}
          durationInFrames={seg2Duration}
          name="Segmen 2 - Sinergi Peran Guru & Orang Tua"
        >
          <Segment2Synergy />
        </Sequence>

        <Sequence
          from={0}
          durationInFrames={seg1Duration}
          name="Segmen 1 - Video Dukungan Keluarga (08)"
        >
          <Segment1FamilyVideo />
        </Sequence>
      </AbsoluteFill>
    </SceneFadeEnvelope>
  );
};
