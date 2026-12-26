import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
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
import { FONT_FAMILY, PALETTE, SPRING_CONFIG } from "../theme";
import { AUDIO_CONFIG, SCENE4_TIMINGS_SEC, secToFrames } from "../timings";

export const Scene4Renzulli: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerStart = secToFrames(SCENE4_TIMINGS_SEC.headerStart, fps);
  const ring1Start = secToFrames(SCENE4_TIMINGS_SEC.ring1Start, fps);
  const ring2Start = secToFrames(SCENE4_TIMINGS_SEC.ring2Start, fps);
  const ring3Start = secToFrames(SCENE4_TIMINGS_SEC.ring3Start, fps);
  const convergeStart = secToFrames(SCENE4_TIMINGS_SEC.convergeStart, fps);
  const convergeDuration = secToFrames(
    SCENE4_TIMINGS_SEC.convergeDuration,
    fps
  );
  const intersectionStart = secToFrames(
    SCENE4_TIMINGS_SEC.intersectionRevealStart,
    fps
  );
  const summaryStart = secToFrames(SCENE4_TIMINGS_SEC.summaryNoteStart, fps);

  const headerProgress = spring({
    frame: frame - headerStart,
    fps,
    config: SPRING_CONFIG.smooth,
  });
  const r1In = spring({
    frame: frame - ring1Start,
    fps,
    config: SPRING_CONFIG.smooth,
  });
  const r2In = spring({
    frame: frame - ring2Start,
    fps,
    config: SPRING_CONFIG.smooth,
  });
  const r3In = spring({
    frame: frame - ring3Start,
    fps,
    config: SPRING_CONFIG.smooth,
  });

  // Progres konvergensi 3 lingkaran bergerak mendekat dan saling beririsan halus di tengah
  const converge = interpolate(
    frame,
    [convergeStart, convergeStart + convergeDuration],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }
  );

  // Kemunculan efek cahaya & label "Gifted Behavior" di titik irisan tengah
  const centerReveal = spring({
    frame: frame - intersectionStart,
    fps,
    config: SPRING_CONFIG.smooth,
  });
  const summaryReveal = spring({
    frame: frame - summaryStart,
    fps,
    config: SPRING_CONFIG.smooth,
  });

  // Radius lingkaran tumbuh lembut saat mendekat agar area irisan tengah lapang & seimbang
  const radius = interpolate(converge, [0, 1], [155, 206]);

  // Posisi 3 lingkaran: terpisah -> beririsan membentuk diagram Venn simetris
  // Lingkaran 1: Biru (Above-Average Ability) — Kiri Atas
  const c1x = interpolate(converge, [0, 1], [670, 856]);
  const c1y = interpolate(converge, [0, 1], [445, 502]);

  // Lingkaran 2: Kuning Madu (Creativity) — Kanan Atas
  const c2x = interpolate(converge, [0, 1], [1250, 1064]);
  const c2y = interpolate(converge, [0, 1], [445, 502]);

  // Lingkaran 3: Merah Marun (Task Commitment) — Bawah Tengah
  const c3x = 960;
  const c3y = interpolate(converge, [0, 1], [715, 678]);

  // Titik pusat irisan ketiga lingkaran (centroid)
  const centerX = 960;
  const centerY = 561;

  // Napas halus pada cahaya irisan tengah
  const glowPulse =
    centerReveal * (0.92 + 0.08 * Math.sin((frame - intersectionStart) * 0.08));

  // Status sorotan aktif tiap lingkaran saat dijelaskan satu per satu
  const isRing1Active = frame >= ring1Start && frame < ring2Start;
  const isRing2Active = frame >= ring2Start && frame < ring3Start;
  const isRing3Active = frame >= ring3Start && frame < convergeStart;

  // Kartu penjelasan 3 tetap tampil rapi di tepi luar (bawah untuk ring 3 mengecil halus saat summary muncul)
  const card3Opacity = r3In * interpolate(summaryReveal, [0, 1], [1, 0]);

  return (
    <SceneFadeEnvelope>
      <AbsoluteFill
        style={{
          fontFamily: FONT_FAMILY,
          overflow: "hidden",
        }}
      >
        {/* Audio Narasi Scene 4 (04_scene4.mp3) */}
        <Sequence
          from={secToFrames(SCENE4_TIMINGS_SEC.audioStart, fps)}
          name="Audio Narasi Scene 4"
        >
          <Audio
            src={staticFile("audio/04_scene4.mp3")}
            volume={AUDIO_CONFIG.narrationVolume}
          />
        </Sequence>

        <WarmPaperBackground variant="warm" />
        <WarmSunlightMotes opacity={0.5} />

        {/* Judul Header Atas */}
        <div
          style={{
            position: "absolute",
            top: 44,
            left: 0,
            right: 0,
            textAlign: "center",
            opacity: headerProgress,
            transform: `translateY(${interpolate(headerProgress, [0, 1], [20, 0])}px)`,
            zIndex: 20,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 16px",
              borderRadius: 999,
              backgroundColor: PALETTE.maroonSoft,
              color: PALETTE.maroon,
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: "0.09em",
              textTransform: "uppercase",
              marginBottom: 10,
            }}
          >
            Joseph Renzulli • Three-Ring Conception of Giftedness
          </div>
          <h1
            style={{
              margin: 0,
              fontSize: 48,
              fontWeight: 800,
              color: PALETTE.textPrimary,
              letterSpacing: "-0.02em",
            }}
          >
            Model Tiga Lingkaran Renzulli
          </h1>
        </div>

        {/* Kanvas SVG Utama Diagram Tiga Lingkaran */}
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, zIndex: 10 }}
        >
          <defs>
            {/* Gradien lembut untuk tiap lingkaran */}
            <radialGradient id="gradBlue" cx="35%" cy="35%" r="70%">
              <stop offset="0%" stopColor="#4A90D9" stopOpacity="0.30" />
              <stop offset="100%" stopColor="#2B6CB0" stopOpacity="0.16" />
            </radialGradient>
            <radialGradient id="gradHoney" cx="65%" cy="35%" r="70%">
              <stop offset="0%" stopColor="#ECC054" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#D69E2E" stopOpacity="0.18" />
            </radialGradient>
            <radialGradient id="gradMaroon" cx="50%" cy="65%" r="70%">
              <stop offset="0%" stopColor="#B84153" stopOpacity="0.30" />
              <stop offset="100%" stopColor="#8B2635" stopOpacity="0.16" />
            </radialGradient>

            {/* Gradien cahaya hangat titik irisan tengah */}
            <radialGradient id="centerGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFDF7" stopOpacity="0.98" />
              <stop offset="45%" stopColor="#F6D57A" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#D69E2E" stopOpacity="0" />
            </radialGradient>

            <filter id="softGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="16" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* ClipPath bertingkat untuk menyorot irisan TEPAT dari ketiga lingkaran */}
            <clipPath id="clipRing1">
              <circle cx={c1x} cy={c1y} r={radius * r1In} />
            </clipPath>
            <clipPath id="clipRing2">
              <circle cx={c2x} cy={c2y} r={radius * r2In} />
            </clipPath>
          </defs>

          {/* Garis penghubung halus dari kartu penjelasan ke lingkaran */}
          {r1In > 0.05 && (
            <line
              x1={476}
              y1={420}
              x2={c1x - radius * 0.85}
              y2={c1y}
              stroke={PALETTE.blue}
              strokeWidth="2"
              strokeDasharray="6 6"
              opacity={r1In * 0.45}
            />
          )}
          {r2In > 0.05 && (
            <line
              x1={1444}
              y1={420}
              x2={c2x + radius * 0.85}
              y2={c2y}
              stroke={PALETTE.honey}
              strokeWidth="2"
              strokeDasharray="6 6"
              opacity={r2In * 0.5}
            />
          )}

          {/* Lingkaran 1: Above-Average Ability (Biru #2B6CB0) */}
          <g
            opacity={r1In}
            transform={`translate(${c1x}, ${c1y}) scale(${
              0.78 + 0.22 * r1In + (isRing1Active ? 0.025 : 0)
            })`}
          >
            <circle
              cx={0}
              cy={0}
              r={radius}
              fill="url(#gradBlue)"
              stroke={PALETTE.blue}
              strokeWidth={isRing1Active ? 4.5 : 3}
            />
            <circle
              cx={0}
              cy={0}
              r={radius - 10}
              fill="none"
              stroke={PALETTE.blue}
              strokeWidth="1"
              strokeDasharray="5 7"
              opacity="0.35"
            />
            <text
              x={interpolate(converge, [0, 1], [0, -68])}
              y={interpolate(converge, [0, 1], [-10, -82])}
              textAnchor="middle"
              fill={PALETTE.blue}
              fontSize="23"
              fontWeight="800"
              fontFamily={FONT_FAMILY}
            >
              Above-Average
            </text>
            <text
              x={interpolate(converge, [0, 1], [0, -68])}
              y={interpolate(converge, [0, 1], [20, -54])}
              textAnchor="middle"
              fill={PALETTE.blue}
              fontSize="23"
              fontWeight="800"
              fontFamily={FONT_FAMILY}
            >
              Ability
            </text>
            <text
              x={interpolate(converge, [0, 1], [0, -68])}
              y={interpolate(converge, [0, 1], [48, -28])}
              textAnchor="middle"
              fill={PALETTE.textSecondary}
              fontSize="15"
              fontWeight="600"
              fontFamily={FONT_FAMILY}
            >
              Kemampuan di Atas Rata-Rata
            </text>
          </g>

          {/* Lingkaran 2: Creativity (Kuning Madu #D69E2E) */}
          <g
            opacity={r2In}
            transform={`translate(${c2x}, ${c2y}) scale(${
              0.78 + 0.22 * r2In + (isRing2Active ? 0.025 : 0)
            })`}
          >
            <circle
              cx={0}
              cy={0}
              r={radius}
              fill="url(#gradHoney)"
              stroke={PALETTE.honey}
              strokeWidth={isRing2Active ? 4.5 : 3}
            />
            <circle
              cx={0}
              cy={0}
              r={radius - 10}
              fill="none"
              stroke={PALETTE.honey}
              strokeWidth="1"
              strokeDasharray="5 7"
              opacity="0.4"
            />
            <text
              x={interpolate(converge, [0, 1], [0, 68])}
              y={interpolate(converge, [0, 1], [4, -68])}
              textAnchor="middle"
              fill="#9C6B11"
              fontSize="25"
              fontWeight="800"
              fontFamily={FONT_FAMILY}
            >
              Creativity
            </text>
            <text
              x={interpolate(converge, [0, 1], [0, 68])}
              y={interpolate(converge, [0, 1], [34, -40])}
              textAnchor="middle"
              fill={PALETTE.textSecondary}
              fontSize="15"
              fontWeight="600"
              fontFamily={FONT_FAMILY}
            >
              Kreativitas &amp; Orisinalitas
            </text>
          </g>

          {/* Lingkaran 3: Task Commitment (Merah Marun #8B2635) */}
          <g
            opacity={r3In}
            transform={`translate(${c3x}, ${c3y}) scale(${
              0.78 + 0.22 * r3In + (isRing3Active ? 0.025 : 0)
            })`}
          >
            <circle
              cx={0}
              cy={0}
              r={radius}
              fill="url(#gradMaroon)"
              stroke={PALETTE.maroon}
              strokeWidth={isRing3Active ? 4.5 : 3}
            />
            <circle
              cx={0}
              cy={0}
              r={radius - 10}
              fill="none"
              stroke={PALETTE.maroon}
              strokeWidth="1"
              strokeDasharray="5 7"
              opacity="0.35"
            />
            <text
              x={0}
              y={interpolate(converge, [0, 1], [2, 92])}
              textAnchor="middle"
              fill={PALETTE.maroon}
              fontSize="24"
              fontWeight="800"
              fontFamily={FONT_FAMILY}
            >
              Task Commitment
            </text>
            <text
              x={0}
              y={interpolate(converge, [0, 1], [32, 120])}
              textAnchor="middle"
              fill={PALETTE.textSecondary}
              fontSize="15"
              fontWeight="600"
              fontFamily={FONT_FAMILY}
            >
              Komitmen pada Tugas
            </text>
          </g>

          {/* Highlight Geometri Tepat pada Titik Irisan 3 Lingkaran */}
          {converge > 0.35 && (
            <g
              clipPath="url(#clipRing1)"
              opacity={interpolate(converge, [0.35, 1], [0, 0.85], {
                extrapolateRight: "clamp",
              })}
            >
              <g clipPath="url(#clipRing2)">
                <circle
                  cx={c3x}
                  cy={c3y}
                  r={radius}
                  fill="#FFFDF7"
                  fillOpacity="0.72"
                />
                <circle
                  cx={centerX}
                  cy={centerY}
                  r={130 * (0.6 + 0.4 * glowPulse)}
                  fill="url(#centerGlow)"
                />
              </g>
            </g>
          )}

          {/* Aura Cahaya Hangat + Cincin Sinar di Pusat Irisan */}
          {centerReveal > 0.01 && (
            <g opacity={centerReveal}>
              <circle
                cx={centerX}
                cy={centerY}
                r={138 * glowPulse}
                fill="url(#centerGlow)"
                filter="url(#softGlow)"
                opacity="0.88"
              />
              <circle
                cx={centerX}
                cy={centerY}
                r={86 * (0.94 + 0.06 * glowPulse)}
                fill="none"
                stroke={PALETTE.honey}
                strokeWidth="2.5"
                strokeDasharray="6 6"
                opacity="0.7"
              />
            </g>
          )}
        </svg>

        {/* Kartu Penjelasan Kiri: Lingkaran 1 (Above-Average Ability) */}
        <div
          style={{
            position: "absolute",
            left: 56,
            top: 326,
            width: 416,
            zIndex: 25,
            opacity: r1In,
            transform: `translateX(${interpolate(r1In, [0, 1], [-36, 0])}px) scale(${
              isRing1Active ? 1.03 : 1
            })`,
            backgroundColor: PALETTE.glassBgStrong,
            borderRadius: 24,
            padding: "24px 26px",
            border: `2px solid ${
              isRing1Active ? PALETTE.blue : PALETTE.blueBorder
            }`,
            boxShadow: isRing1Active
              ? "0 20px 44px rgba(43, 108, 176, 0.18)"
              : PALETTE.cardShadow,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "4px 12px",
              borderRadius: 999,
              backgroundColor: PALETTE.blueSoft,
              color: PALETTE.blue,
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: "0.06em",
              marginBottom: 10,
            }}
          >
            LINGKARAN 01
          </div>
          <h2
            style={{
              margin: "0 0 8px 0",
              fontSize: 23,
              fontWeight: 800,
              color: PALETTE.textPrimary,
            }}
          >
            Above-Average Ability
          </h2>
          <p
            style={{
              margin: 0,
              fontSize: 18,
              lineHeight: 1.5,
              color: PALETTE.textSecondary,
              fontWeight: 500,
            }}
          >
            Kecerdasan umum dan kemampuan khusus yang melampaui rata-rata,
            termasuk berpikir abstrak dan pengolahan informasi cepat.
          </p>
        </div>

        {/* Kartu Penjelasan Kanan: Lingkaran 2 (Creativity) */}
        <div
          style={{
            position: "absolute",
            right: 56,
            top: 326,
            width: 416,
            zIndex: 25,
            opacity: r2In,
            transform: `translateX(${interpolate(r2In, [0, 1], [36, 0])}px) scale(${
              isRing2Active ? 1.03 : 1
            })`,
            backgroundColor: PALETTE.glassBgStrong,
            borderRadius: 24,
            padding: "24px 26px",
            border: `2px solid ${
              isRing2Active ? PALETTE.honey : PALETTE.honeyBorder
            }`,
            boxShadow: isRing2Active
              ? "0 20px 44px rgba(214, 158, 46, 0.20)"
              : PALETTE.cardShadow,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "4px 12px",
              borderRadius: 999,
              backgroundColor: PALETTE.honeySoft,
              color: "#8A6110",
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: "0.06em",
              marginBottom: 10,
            }}
          >
            LINGKARAN 02
          </div>
          <h2
            style={{
              margin: "0 0 8px 0",
              fontSize: 23,
              fontWeight: 800,
              color: PALETTE.textPrimary,
            }}
          >
            Creativity (Kreativitas)
          </h2>
          <p
            style={{
              margin: 0,
              fontSize: 18,
              lineHeight: 1.5,
              color: PALETTE.textSecondary,
              fontWeight: 500,
            }}
          >
            Kelancaran, keluwesan, serta orisinalitas berpikir untuk menemukan
            ide baru dan solusi tak biasa.
          </p>
        </div>

        {/* Kartu Penjelasan Kiri Bawah (Saat Konvergen) / Bawah Tengah (Saat Terpisah): Lingkaran 3 */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: 42,
            width: 720,
            zIndex: 25,
            opacity: card3Opacity,
            transform: `translateX(-50%) translateY(${interpolate(
              r3In,
              [0, 1],
              [28, 0]
            )}px) scale(${isRing3Active ? 1.02 : 1})`,
            backgroundColor: PALETTE.glassBgStrong,
            borderRadius: 22,
            padding: "18px 28px",
            border: `2px solid ${
              isRing3Active ? PALETTE.maroon : PALETTE.maroonBorder
            }`,
            boxShadow: isRing3Active
              ? "0 18px 40px rgba(139, 38, 53, 0.16)"
              : PALETTE.cardShadow,
            display: "flex",
            alignItems: "center",
            gap: 20,
          }}
        >
          <div
            style={{
              padding: "6px 14px",
              borderRadius: 999,
              backgroundColor: PALETTE.maroonSoft,
              color: PALETTE.maroon,
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: "0.06em",
              flexShrink: 0,
            }}
          >
            LINGKARAN 03
          </div>
          <div>
            <span
              style={{
                fontSize: 20,
                fontWeight: 800,
                color: PALETTE.textPrimary,
                marginRight: 10,
              }}
            >
              Task Commitment:
            </span>
            <span
              style={{
                fontSize: 18,
                color: PALETTE.textSecondary,
                fontWeight: 500,
              }}
            >
              Motivasi intrinsik, ketekunan, dan daya juang tinggi menyelesaikan
              tantangan hingga tuntas.
            </span>
          </div>
        </div>

        {/* Kartu Penjelasan Lingkaran 3 versi Samping Kiri Bawah saat Konvergensi agar Tetap Terlihat */}
        <div
          style={{
            position: "absolute",
            left: 56,
            top: 632,
            width: 416,
            zIndex: 25,
            opacity: summaryReveal,
            transform: `translateX(${interpolate(summaryReveal, [0, 1], [-24, 0])}px)`,
            backgroundColor: PALETTE.glassBgStrong,
            borderRadius: 24,
            padding: "22px 26px",
            border: `2px solid ${PALETTE.maroonBorder}`,
            boxShadow: PALETTE.cardShadow,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              padding: "4px 12px",
              borderRadius: 999,
              backgroundColor: PALETTE.maroonSoft,
              color: PALETTE.maroon,
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: "0.06em",
              marginBottom: 8,
            }}
          >
            LINGKARAN 03
          </div>
          <h2
            style={{
              margin: "0 0 6px 0",
              fontSize: 22,
              fontWeight: 800,
              color: PALETTE.textPrimary,
            }}
          >
            Task Commitment
          </h2>
          <p
            style={{
              margin: 0,
              fontSize: 17,
              lineHeight: 1.48,
              color: PALETTE.textSecondary,
              fontWeight: 500,
            }}
          >
            Ketekunan, motivasi intrinsik, dan fokus mendalam untuk menuntaskan
            tugas menantang.
          </p>
        </div>

        {/* Kartu Ringkasan Kanan Bawah saat Irisan Terbentuk */}
        <div
          style={{
            position: "absolute",
            right: 56,
            top: 632,
            width: 416,
            zIndex: 25,
            opacity: summaryReveal,
            transform: `translateX(${interpolate(summaryReveal, [0, 1], [24, 0])}px)`,
            background:
              "linear-gradient(135deg, rgba(139,38,53,0.94) 0%, rgba(112,28,41,0.96) 100%)",
            borderRadius: 24,
            padding: "24px 26px",
            border: "1.5px solid rgba(255, 253, 247, 0.25)",
            boxShadow: "0 20px 44px rgba(139, 38, 53, 0.24)",
            color: PALETTE.cream,
          }}
        >
          <div
            style={{
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: "0.09em",
              textTransform: "uppercase",
              color: "#F8D88A",
              marginBottom: 8,
            }}
          >
            INTI MODEL RENZULLI
          </div>
          <p
            style={{
              margin: 0,
              fontSize: 18,
              lineHeight: 1.52,
              fontWeight: 500,
              color: PALETTE.cream,
            }}
          >
            Keberbakatan bukan semata skor IQ tinggi, melainkan{" "}
            <strong style={{ color: "#FFE39F", fontWeight: 800 }}>
              interaksi sinergis
            </strong>{" "}
            ketiga komponen secara bersamaan.
          </p>
        </div>

        {/* Label Besar di Titik Irisan Tengah: "Gifted Behavior (Perilaku Berbakat)" */}
        {centerReveal > 0.01 && (
          <div
            style={{
              position: "absolute",
              left: centerX,
              top: centerY,
              zIndex: 35,
              opacity: centerReveal,
              transform: `translate(-50%, -50%) scale(${interpolate(
                centerReveal,
                [0, 1],
                [0.72, 1]
              )})`,
              textAlign: "center",
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                padding: "14px 28px",
                borderRadius: 22,
                background:
                  "linear-gradient(135deg, rgba(255, 253, 247, 0.97) 0%, rgba(255, 246, 224, 0.97) 100%)",
                border: `2.5px solid ${PALETTE.maroon}`,
                boxShadow:
                  "0 20px 55px rgba(139, 38, 53, 0.28), 0 0 36px rgba(214, 158, 46, 0.42)",
                minWidth: 296,
              }}
            >
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#A37010",
                  marginBottom: 4,
                }}
              >
                ★ Titik Irisan Utama ★
              </div>
              <div
                style={{
                  fontSize: 28,
                  fontWeight: 800,
                  color: PALETTE.maroon,
                  lineHeight: 1.15,
                  letterSpacing: "-0.02em",
                }}
              >
                Gifted Behavior
              </div>
              <div
                style={{
                  marginTop: 3,
                  fontSize: 17,
                  fontWeight: 700,
                  color: PALETTE.textPrimary,
                }}
              >
                (Perilaku Berbakat)
              </div>
            </div>
          </div>
        )}
      </AbsoluteFill>
    </SceneFadeEnvelope>
  );
};
