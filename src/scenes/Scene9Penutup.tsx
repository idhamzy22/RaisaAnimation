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
  WarmPaperBackground,
  WarmSunlightMotes,
} from "../components/EditorialChrome";
import { BookOpenIcon } from "../components/Icons";
import { FONT_FAMILY, PALETTE, SPRING_CONFIG } from "../theme";
import { AUDIO_CONFIG, SCENE9_TIMINGS_SEC, secToFrames } from "../timings";

export interface ReferenceItem {
  authorsAndYear: string;
  italicTitle: string;
  publisherAndDetails: string;
}

/**
 * Daftar Pustaka dalam array terpisah agar mudah ditambah/diedit
 * (misalnya jika ingin menambahkan edisi referensi Gagné, Renzulli, Tyler, dan Munandar).
 */
const REFERENCES: ReferenceItem[] = [
  {
    authorsAndYear: "Davis, G. A., Rimm, S. B., & Siegle, D. B. (2022).",
    italicTitle: "Education of the gifted and talented",
    publisherAndDetails: "(7th ed.). Pearson.",
  },
];

/** Segmen 1 (0–22 detik): Foto 4 anak + pesan penutup inspiratif (aman dari wajah) */
const Segment1ClosingMessage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const crossfadeFrames = secToFrames(SCENE9_TIMINGS_SEC.crossfadeSec, fps);
  const fadeOut = interpolate(
    frame,
    [durationInFrames - crossfadeFrames, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Ken Burns slow zoom sangat halus agar 4 wajah tetap terbingkai lega di tengah
  const bgScale = interpolate(frame, [0, durationInFrames], [1.01, 1.07], {
    extrapolateRight: "clamp",
  });

  const headlineIn = spring({
    frame: frame - secToFrames(SCENE9_TIMINGS_SEC.headlineStart, fps),
    fps,
    config: SPRING_CONFIG.smooth,
  });
  const subtextIn = spring({
    frame: frame - secToFrames(SCENE9_TIMINGS_SEC.subtextStart, fps),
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
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <Img
          src={staticFile("assets/09_Scene9_Penutup.jpeg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "50% 42%",
            transform: `scale(${bgScale})`,
            transformOrigin: "center center",
          }}
        />
      </AbsoluteFill>

      {/* Gradasi lembut HANYA di bagian atas & bawah agar wajah keempat anak tetap cerah dan bersih */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(45,36,30,0.52) 0%, rgba(45,36,30,0.14) 22%, rgba(45,36,30,0) 32%, rgba(45,36,30,0) 76%, rgba(45,36,30,0.50) 100%)",
          pointerEvents: "none",
        }}
      />

      <WarmSunlightMotes opacity={0.45} />

      {/* Headline Utama di area langit/pepohonan atas (di atas kepala keempat anak) */}
      <div
        style={{
          position: "absolute",
          top: 56,
          left: 0,
          right: 0,
          textAlign: "center",
          zIndex: 25,
          opacity: headlineIn,
          transform: `translateY(${interpolate(headlineIn, [0, 1], [-22, 0])}px)`,
        }}
      >
        <div
          style={{
            display: "inline-block",
            padding: "16px 42px",
            borderRadius: 28,
            backgroundColor: "rgba(255, 253, 247, 0.88)",
            backdropFilter: "blur(16px)",
            border: `1.5px solid ${PALETTE.honeyBorder}`,
            boxShadow: "0 18px 46px rgba(45, 36, 30, 0.24)",
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: 54,
              fontWeight: 800,
              letterSpacing: "-0.02em",
              lineHeight: 1.12,
              color: PALETTE.textPrimary,
            }}
          >
            Every Child Has a{" "}
            <span style={{ color: PALETTE.maroon }}>Unique Potential</span>
          </h1>
        </div>
      </div>

      {/* Subteks Inspiratif di tepi bawah (di bawah dada/seragam keempat anak) */}
      <div
        style={{
          position: "absolute",
          bottom: 36,
          left: "50%",
          transform: `translateX(-50%) translateY(${interpolate(
            subtextIn,
            [0, 1],
            [20, 0]
          )}px)`,
          opacity: subtextIn,
          width: "82%",
          maxWidth: 1260,
          zIndex: 25,
          textAlign: "center",
        }}
      >
        <div
          style={{
            padding: "18px 36px",
            borderRadius: 22,
            backgroundColor: "rgba(255, 253, 247, 0.92)",
            backdropFilter: "blur(16px)",
            border: `1.5px solid ${PALETTE.maroonBorder}`,
            boxShadow: "0 18px 42px rgba(45, 36, 30, 0.24)",
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: 25,
              lineHeight: 1.4,
              fontWeight: 700,
              color: PALETTE.textPrimary,
            }}
          >
            “Bakat istimewa akan tumbuh optimal bila{" "}
            <span style={{ color: PALETTE.blue }}>dikenali</span>,{" "}
            <span style={{ color: "#9C6B11" }}>dihargai</span>, dan{" "}
            <span style={{ color: PALETTE.maroon }}>didampingi</span> dengan
            tepat.”
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Segmen 2 (22–35 detik): Layar Daftar Pustaka & Kredit Penutup */
const Segment2Bibliography: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerIn = spring({
    frame: frame - secToFrames(SCENE9_TIMINGS_SEC.refsHeaderStart, fps),
    fps,
    config: SPRING_CONFIG.smooth,
  });
  const listIn = spring({
    frame: frame - secToFrames(SCENE9_TIMINGS_SEC.refsListStart, fps),
    fps,
    config: SPRING_CONFIG.smooth,
  });
  const footerIn = spring({
    frame: frame - secToFrames(SCENE9_TIMINGS_SEC.footerCreditStart, fps),
    fps,
    config: SPRING_CONFIG.smooth,
  });

  const dividerWidth = interpolate(headerIn, [0, 1], [0, 160]);

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <WarmPaperBackground variant="warm" />
      <WarmSunlightMotes opacity={0.5} />

      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: "110px 150px 84px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* Header Daftar Pustaka */}
        <div
          style={{
            textAlign: "center",
            opacity: headerIn,
            transform: `translateY(${interpolate(headerIn, [0, 1], [22, 0])}px)`,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 20px",
              borderRadius: 999,
              backgroundColor: PALETTE.maroonSoft,
              color: PALETTE.maroon,
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: "0.09em",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            <BookOpenIcon size={20} color={PALETTE.maroon} />
            Referensi Akademik
          </div>
          <h1
            style={{
              margin: 0,
              fontSize: 54,
              fontWeight: 800,
              color: PALETTE.textPrimary,
              letterSpacing: "-0.02em",
            }}
          >
            Daftar Pustaka
          </h1>
          <div
            style={{
              margin: "18px auto 0",
              height: 5,
              width: dividerWidth,
              borderRadius: 999,
              background: `linear-gradient(90deg, ${PALETTE.blue}, ${PALETTE.honey}, ${PALETTE.maroon})`,
            }}
          />
        </div>

        {/* Kartu Daftar Referensi */}
        <div
          style={{
            width: "100%",
            maxWidth: 1320,
            opacity: listIn,
            transform: `translateY(${interpolate(listIn, [0, 1], [26, 0])}px)`,
            backgroundColor: PALETTE.glassBgStrong,
            backdropFilter: "blur(18px)",
            borderRadius: 30,
            padding: "44px 54px",
            border: `1.5px solid ${PALETTE.maroonBorder}`,
            boxShadow: PALETTE.warmShadow,
            display: "flex",
            flexDirection: "column",
            gap: 24,
          }}
        >
          {REFERENCES.map((ref, idx) => (
            <div
              key={idx}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 22,
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 14,
                  backgroundColor: PALETTE.maroon,
                  color: PALETTE.cream,
                  fontSize: 18,
                  fontWeight: 800,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  marginTop: 4,
                }}
              >
                {String(idx + 1).padStart(2, "0")}
              </div>
              <p
                style={{
                  margin: 0,
                  fontSize: 27,
                  lineHeight: 1.55,
                  color: PALETTE.textPrimary,
                  fontWeight: 500,
                }}
              >
                {ref.authorsAndYear}{" "}
                <em
                  style={{
                    fontStyle: "italic",
                    fontWeight: 600,
                    paddingRight: 4,
                  }}
                >
                  {ref.italicTitle}
                </em>{" "}
                {ref.publisherAndDetails}
              </p>
            </div>
          ))}
        </div>

        {/* Footer Penutup Elegan */}
        <div
          style={{
            textAlign: "center",
            opacity: footerIn,
            transform: `translateY(${interpolate(footerIn, [0, 1], [18, 0])}px)`,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 16,
              padding: "16px 36px",
              borderRadius: 999,
              backgroundColor: PALETTE.glassBgStrong,
              border: `1.5px solid ${PALETTE.honeyBorder}`,
              boxShadow: PALETTE.cardShadow,
            }}
          >
            <span
              style={{
                fontSize: 21,
                fontWeight: 800,
                color: PALETTE.maroon,
              }}
            >
              Terima Kasih
            </span>
            <span style={{ color: PALETTE.textMuted }}>—</span>
            <span
              style={{
                fontSize: 20,
                fontWeight: 700,
                color: PALETTE.textPrimary,
              }}
            >
              Raissa Azahra Fathiana (NPM 10525756)
            </span>
            <span style={{ color: PALETTE.honey }}>•</span>
            <span
              style={{
                fontSize: 19,
                fontWeight: 600,
                color: PALETTE.textSecondary,
              }}
            >
              Psikologi Pendidikan
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Scene9Penutup: React.FC = () => {
  const { fps, durationInFrames } = useVideoConfig();

  const crossfadeFrames = secToFrames(SCENE9_TIMINGS_SEC.crossfadeSec, fps);
  const seg1Duration = secToFrames(SCENE9_TIMINGS_SEC.segment1DurationSec, fps);
  const seg2Start = Math.max(0, seg1Duration - crossfadeFrames);
  const seg2Duration = Math.max(1, durationInFrames - seg2Start);

  return (
    <SceneFadeEnvelope fadeInFrames={24} fadeOutFrames={30}>
      <AbsoluteFill style={{ backgroundColor: PALETTE.creamSoft }}>
        {/* Audio Narasi Scene 9 (09_scene9.mp3) */}
        <Sequence
          from={secToFrames(SCENE9_TIMINGS_SEC.audioStart, fps)}
          name="Audio Narasi Scene 9"
        >
          <Audio
            src={staticFile("audio/09_scene9.mp3")}
            volume={AUDIO_CONFIG.narrationVolume}
          />
        </Sequence>

        <Sequence
          from={seg2Start}
          durationInFrames={seg2Duration}
          name="Segmen 2 - Daftar Pustaka & Penutup"
        >
          <Segment2Bibliography />
        </Sequence>

        <Sequence
          from={0}
          durationInFrames={seg1Duration}
          name="Segmen 1 - Pesan Penutup"
        >
          <Segment1ClosingMessage />
        </Sequence>
      </AbsoluteFill>
    </SceneFadeEnvelope>
  );
};
