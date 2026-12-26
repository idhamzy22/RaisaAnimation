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
  ClockBoredIcon,
  CompassGuideIcon,
  SocialHeartIcon,
  TrendGapIcon,
} from "../components/Icons";
import { FONT_FAMILY, PALETTE, SPRING_CONFIG } from "../theme";
import { AUDIO_CONFIG, SCENE5_TIMINGS_SEC, secToFrames } from "../timings";

const CHALLENGES = [
  {
    number: "01",
    title: "Cepat Bosan di Kelas",
    subtitle: "Materi Rutin & Repetitif",
    description:
      "Ketika alur belajar terlalu lambat atau berulang, anak berbakat cepat kehilangan antusiasme di kelas.",
    accent: "#B47E14",
    accentSoft: PALETTE.honeySoft,
    accentBorder: PALETTE.honeyBorder,
    renderIcon: (color: string) => <ClockBoredIcon size={32} color={color} />,
  },
  {
    number: "02",
    title: "Risiko Underachievement",
    subtitle: "Prestasi ≠ Potensi",
    description:
      "Capaian belajar tampak biasa saja atau menurun, tidak sebanding dengan potensi kecerdasan yang sebenarnya dimiliki.",
    accent: PALETTE.maroon,
    accentSoft: PALETTE.maroonSoft,
    accentBorder: PALETTE.maroonBorder,
    renderIcon: (color: string) => <TrendGapIcon size={32} color={color} />,
  },
  {
    number: "03",
    title: "Tantangan & Sosial-Emosional",
    subtitle: "Stimulasi & Penyesuaian Diri",
    description:
      "Kurangnya tantangan belajar dapat memicu frustrasi, rasa terasing, serta hambatan penyesuaian sosial-emosional.",
    accent: PALETTE.blue,
    accentSoft: PALETTE.blueSoft,
    accentBorder: PALETTE.blueBorder,
    renderIcon: (color: string) => <SocialHeartIcon size={32} color={color} />,
  },
];

/** Segmen 1 (0–21.5 detik): Infografis tantangan anak berbakat */
const Segment1Challenges: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const headerIn = spring({
    frame: frame - 12,
    fps,
    config: SPRING_CONFIG.smooth,
  });

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <WarmPaperBackground variant="soft" />
      <WarmSunlightMotes opacity={0.45} />

      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: "100px 76px 76px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 54,
        }}
      >
        {/* Header Segmen 1 */}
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
              padding: "6px 16px",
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
            Permasalahan Anak Berbakat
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
            Tantangan Bila Kurang Terfasilitasi
          </h1>
          <p
            style={{
              margin: 0,
              fontSize: 23,
              color: PALETTE.textSecondary,
              fontWeight: 500,
            }}
          >
            Tanpa stimulasi yang sesuai, potensi besar justru rentan mengalami
            hambatan berikut:
          </p>
        </div>

        {/* 3 Kartu Infografis Lembut */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 32,
            alignItems: "stretch",
            minHeight: 460,
          }}
        >
          {CHALLENGES.map((item, idx) => {
            const startFrame = secToFrames(
              SCENE5_TIMINGS_SEC.challengeCardStarts[idx],
              fps
            );
            const nextStart =
              idx < CHALLENGES.length - 1
                ? secToFrames(SCENE5_TIMINGS_SEC.challengeCardStarts[idx + 1], fps)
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
                  )}px) scale(${isActive ? 1.025 : 1})`,
                  backgroundColor: isActive
                    ? "#FFFFFF"
                    : "rgba(255, 253, 247, 0.9)",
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
                {/* Strip aksen atas */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 7,
                    backgroundColor: item.accent,
                  }}
                />

                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: 26,
                    }}
                  >
                    <div
                      style={{
                        width: 68,
                        height: 68,
                        borderRadius: 20,
                        backgroundColor: item.accentSoft,
                        border: `1.5px solid ${item.accentBorder}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {item.renderIcon(item.accent)}
                    </div>
                    <span
                      style={{
                        fontSize: 38,
                        fontWeight: 800,
                        color: item.accent,
                        opacity: 0.25,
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
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      color: item.accent,
                      marginBottom: 8,
                    }}
                  >
                    {item.subtitle}
                  </div>
                  <h2
                    style={{
                      margin: "0 0 16px 0",
                      fontSize: 29,
                      fontWeight: 800,
                      color: PALETTE.textPrimary,
                      lineHeight: 1.22,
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

                <div
                  style={{
                    marginTop: 26,
                    height: 4,
                    width: isActive ? "100%" : "42%",
                    borderRadius: 999,
                    backgroundColor: item.accentSoft,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: isActive ? "100%" : "60%",
                      backgroundColor: item.accent,
                      borderRadius: 999,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

interface DialogueBubbleProps {
  speaker: string;
  roleColor: string;
  text: string;
  side: "left" | "right";
  startSec: number;
  endSec: number;
  top: number;
}

/**
 * Balon dialog modern yang rapi di sisi kiri/kanan luar agar tidak menutupi
 * wajah Arka maupun Ibu Guru pada klip video.
 */
const DialogueBubble: React.FC<DialogueBubbleProps> = ({
  speaker,
  roleColor,
  text,
  side,
  startSec,
  endSec,
  top,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const startFrame = secToFrames(startSec, fps);
  const endFrame = secToFrames(endSec, fps);

  if (frame < startFrame - 2 || frame > endFrame + 24) {
    return null;
  }

  const enter = spring({
    frame: frame - startFrame,
    fps,
    config: SPRING_CONFIG.snappy,
  });
  const exit = interpolate(frame, [endFrame - 18, endFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = Math.min(enter, exit);

  const slideX =
    side === "left"
      ? interpolate(enter, [0, 1], [-28, 0])
      : interpolate(enter, [0, 1], [28, 0]);

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: side === "left" ? 38 : undefined,
        right: side === "right" ? 36 : undefined,
        width: side === "right" ? 410 : 445,
        zIndex: 30,
        opacity,
        transform: `translateX(${slideX}px) scale(${0.94 + 0.06 * enter})`,
        fontFamily: FONT_FAMILY,
      }}
    >
      <div
        style={{
          position: "relative",
          backgroundColor: "rgba(255, 253, 247, 0.94)",
          backdropFilter: "blur(16px)",
          borderRadius: 24,
          padding: "20px 24px",
          border: `2px solid ${roleColor}`,
          boxShadow: "0 20px 44px rgba(45, 36, 30, 0.22)",
        }}
      >
        {/* Label Pembicara */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "4px 12px",
            borderRadius: 999,
            backgroundColor: roleColor,
            color: PALETTE.cream,
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: 10,
          }}
        >
          {speaker}
        </div>
        <p
          style={{
            margin: 0,
            fontSize: 21,
            lineHeight: 1.44,
            color: PALETTE.textPrimary,
            fontWeight: 600,
          }}
        >
          {text}
        </p>

        {/* Ekor balon menunjuk ke karakter (kanan untuk Arka, kiri untuk Ibu Guru) */}
        <div
          style={{
            position: "absolute",
            bottom: 26,
            right: side === "left" ? -11 : undefined,
            left: side === "right" ? -11 : undefined,
            width: 20,
            height: 20,
            backgroundColor: "rgba(255, 253, 247, 0.96)",
            borderRight: side === "left" ? `2px solid ${roleColor}` : undefined,
            borderBottom: `2px solid ${roleColor}`,
            borderLeft: side === "right" ? `2px solid ${roleColor}` : undefined,
            transform: side === "left" ? "rotate(-45deg)" : "rotate(45deg)",
            borderRadius: 3,
          }}
        />
      </div>
    </div>
  );
};

/** Segmen 2: Klip video Arka & Ibu Guru 1080p 60fps (durasi pas video asli + audio fade halus) */
const Segment2VideoClassroom: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const crossfadeFrames = secToFrames(
    SCENE5_TIMINGS_SEC.segmentCrossfadeSec,
    fps
  );
  const segFadeIn = interpolate(frame, [0, crossfadeFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const segFadeOut = interpolate(
    frame,
    [durationInFrames - crossfadeFrames, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Fade-in dan fade-out lembut 0.4 detik pada audio video asli (~0.7 volume)
  const audioFadeFrames = secToFrames(
    SCENE5_TIMINGS_SEC.videoAudioFadeSec,
    fps
  );
  const getVideoVolume = (f: number) => {
    const fadeIn = interpolate(f, [0, audioFadeFrames], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const fadeOut = interpolate(
      f,
      [durationInFrames - audioFadeFrames, durationInFrames],
      [1, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
    return SCENE5_TIMINGS_SEC.videoVolume * Math.min(fadeIn, fadeOut);
  };

  const { dialogue } = SCENE5_TIMINGS_SEC;

  return (
    <AbsoluteFill
      style={{
        opacity: Math.min(segFadeIn, segFadeOut),
        overflow: "hidden",
      }}
    >
      {/* Klip Video 1080p 60fps playback normal (1x) dengan audio aktif + fade lembut */}
      <AbsoluteFill>
        <OffthreadVideo
          src={staticFile("assets/05_Scene5_Arka_Guru.mp4")}
          volume={getVideoVolume}
          playbackRate={SCENE5_TIMINGS_SEC.videoPlaybackRate}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </AbsoluteFill>

      {/* Vignette tepi sangat lembut agar balon dialog kontras tanpa menggelapkan wajah */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 52% 45%, rgba(45,36,30,0) 46%, rgba(45,36,30,0.30) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Balon Dialog Ibu Guru: muncul tepat saat mendekat & meletakkan buku (awal klip) */}
      <DialogueBubble
        speaker="Ibu Guru"
        roleColor={PALETTE.blue}
        text="“Hebat, Arka! Karena tugasmu sudah selesai, Ibu siapkan buku eksplorasi dan tantangan baru untukmu.”"
        side="right"
        startSec={dialogue.guruOfferStart}
        endSec={dialogue.guruOfferEnd}
        top={224}
      />

      {/* Balon Dialog Arka: muncul tepat saat menoleh tersenyum antusias & momen “wah!” hingga akhir klip */}
      <DialogueBubble
        speaker="Arka"
        roleColor="#B47E14"
        text="“Wah, seru sekali Bu! Aku mau langsung coba eksplorasi tantangan barunya!”"
        side="left"
        startSec={dialogue.arkaExcitedStart}
        endSec={dialogue.arkaExcitedEnd}
        top={136}
      />

      {/* Bar Konteks Bawah Halus */}
      <div
        style={{
          position: "absolute",
          bottom: 34,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 25,
          opacity: interpolate(frame, [18, 42], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          fontFamily: FONT_FAMILY,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "12px 24px",
            borderRadius: 999,
            backgroundColor: "rgba(255, 253, 247, 0.92)",
            backdropFilter: "blur(14px)",
            border: `1.5px solid ${PALETTE.honeyBorder}`,
            boxShadow: "0 14px 32px rgba(45, 36, 30, 0.22)",
          }}
        >
          <span
            style={{
              padding: "4px 12px",
              borderRadius: 999,
              backgroundColor: PALETTE.honeySoft,
              color: "#8A6110",
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: "0.07em",
              textTransform: "uppercase",
            }}
          >
            Solusi Awal
          </span>
          <span
            style={{
              fontSize: 18,
              fontWeight: 700,
              color: PALETTE.textPrimary,
            }}
          >
            Pendampingan Guru &amp; Pengayaan Tantangan Belajar (Enrichment)
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Segmen 3: Kartu Kesimpulan Scene 5 */
const Segment3Conclusion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({
    frame: frame - 18,
    fps,
    config: SPRING_CONFIG.smooth,
  });

  const pillsDelay = secToFrames(
    SCENE5_TIMINGS_SEC.takeawayPillsStart - SCENE5_TIMINGS_SEC.segment3Start,
    fps
  );
  const pillsIn = spring({
    frame: frame - pillsDelay,
    fps,
    config: SPRING_CONFIG.smooth,
  });

  const dividerWidth = interpolate(cardIn, [0, 1], [0, 180]);

  const takeaways = [
    { label: "Identifikasi Dini Potensi", color: PALETTE.blue, bg: PALETTE.blueSoft },
    { label: "Tantangan Belajar Berdiferensiasi", color: "#8A6110", bg: PALETTE.honeySoft },
    { label: "Pendampingan Guru & Dukungan Emosional", color: PALETTE.maroon, bg: PALETTE.maroonSoft },
  ];

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <WarmPaperBackground variant="warm" />
      <WarmSunlightMotes opacity={0.55} />

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "80px 140px",
        }}
      >
        {/* Kartu Kesimpulan Utama */}
        <div
          style={{
            width: "100%",
            maxWidth: 1320,
            borderRadius: 38,
            backgroundColor: PALETTE.glassBgStrong,
            backdropFilter: "blur(20px)",
            border: `2px solid ${PALETTE.maroonBorder}`,
            boxShadow: PALETTE.warmShadow,
            padding: "62px 76px",
            textAlign: "center",
            opacity: cardIn,
            transform: `translateY(${interpolate(cardIn, [0, 1], [34, 0])}px) scale(${
              0.96 + 0.04 * cardIn
            })`,
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Aksen garis gradien atas */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 8,
              background: `linear-gradient(90deg, ${PALETTE.blue}, ${PALETTE.honey}, ${PALETTE.maroon})`,
            }}
          />

          {/* Ikon Kompas / Pendampingan */}
          <div
            style={{
              width: 78,
              height: 78,
              borderRadius: 24,
              backgroundColor: PALETTE.maroonSoft,
              border: `1.5px solid ${PALETTE.maroonBorder}`,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 24,
            }}
          >
            <CompassGuideIcon size={40} color={PALETTE.maroon} />
          </div>

          <div
            style={{
              fontSize: 15,
              fontWeight: 800,
              letterSpacing: "0.11em",
              textTransform: "uppercase",
              color: PALETTE.maroon,
              marginBottom: 20,
            }}
          >
            Kesimpulan • Kunci Pendidikan Anak Berbakat
          </div>

          <h1
            style={{
              margin: 0,
              fontSize: 48,
              fontWeight: 800,
              lineHeight: 1.32,
              color: PALETTE.textPrimary,
              letterSpacing: "-0.02em",
            }}
          >
            “Bakat luar biasa tetap membutuhkan{" "}
            <span style={{ color: PALETTE.blue }}>tantangan belajar yang tepat</span>{" "}
            dan{" "}
            <span style={{ color: PALETTE.maroon }}>pendampingan guru</span>.”
          </h1>

          {/* Garis Pemisah Animasi */}
          <div
            style={{
              margin: "34px auto 0",
              height: 5,
              width: dividerWidth,
              borderRadius: 999,
              background: `linear-gradient(90deg, ${PALETTE.blue}, ${PALETTE.honey}, ${PALETTE.maroon})`,
            }}
          />

          {/* 3 Pill Poin Penutup */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 18,
              marginTop: 38,
              flexWrap: "wrap",
              opacity: pillsIn,
              transform: `translateY(${interpolate(pillsIn, [0, 1], [18, 0])}px)`,
            }}
          >
            {takeaways.map((pill) => (
              <div
                key={pill.label}
                style={{
                  padding: "12px 22px",
                  borderRadius: 999,
                  backgroundColor: pill.bg,
                  color: pill.color,
                  fontSize: 18,
                  fontWeight: 700,
                  border: "1px solid rgba(45, 36, 30, 0.08)",
                }}
              >
                {pill.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Scene5Permasalahan: React.FC = () => {
  const { fps, durationInFrames } = useVideoConfig();

  const crossfadeFrames = secToFrames(
    SCENE5_TIMINGS_SEC.segmentCrossfadeSec,
    fps
  );

  const seg1Start = secToFrames(SCENE5_TIMINGS_SEC.segment1Start, fps);
  const seg2Start = secToFrames(SCENE5_TIMINGS_SEC.segment2Start, fps);
  // Durasi persis video asli (626 frame @ 60fps = 10.433s) tanpa freeze frame panjang
  const seg2Duration = secToFrames(
    SCENE5_TIMINGS_SEC.videoNativeDurationSec /
      SCENE5_TIMINGS_SEC.videoPlaybackRate,
    fps
  );
  const seg1Duration = seg2Start - seg1Start + crossfadeFrames;

  // Segmen 3 mulai overlap 0.5 detik di akhir Segmen 2 agar crossfade ke kartu kesimpulan sangat mulus
  const seg3Start = Math.max(0, seg2Start + seg2Duration - crossfadeFrames);
  const seg3Duration = durationInFrames - seg3Start;

  return (
    <SceneFadeEnvelope>
      <AbsoluteFill style={{ backgroundColor: PALETTE.creamSoft }}>
        {/* Audio Narasi Segmen 1 (05a_scene5_awal.mp3) — berhenti sebelum klip video Arka */}
        <Sequence
          from={secToFrames(SCENE5_TIMINGS_SEC.audio1Start, fps)}
          name="Audio Narasi Scene 5 Awal"
        >
          <Audio
            src={staticFile("audio/05a_scene5_awal.mp3")}
            volume={AUDIO_CONFIG.narrationVolume}
          />
        </Sequence>

        {/* Audio Narasi Segmen 3 (05b_scene5_akhir.mp3) — masuk setelah klip Arka & suara "wah!" selesai */}
        <Sequence
          from={secToFrames(SCENE5_TIMINGS_SEC.audio2Start, fps)}
          name="Audio Narasi Scene 5 Akhir"
        >
          <Audio
            src={staticFile("audio/05b_scene5_akhir.mp3")}
            volume={AUDIO_CONFIG.narrationVolume}
          />
        </Sequence>

        <Sequence
          from={seg1Start}
          durationInFrames={seg1Duration}
          name="Segmen 1 - Tantangan"
        >
          <Segment1Challenges />
        </Sequence>

        <Sequence
          from={seg3Start}
          durationInFrames={seg3Duration}
          name="Segmen 3 - Kesimpulan"
        >
          <Segment3Conclusion />
        </Sequence>

        <Sequence
          from={seg2Start}
          durationInFrames={seg2Duration}
          name="Segmen 2 - Video Arka & Ibu Guru"
        >
          <Segment2VideoClassroom />
        </Sequence>
      </AbsoluteFill>
    </SceneFadeEnvelope>
  );
};
