import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

/**
 * Latar belakang krem hangat bertekstur kertas halus + cahaya ambient organik
 * untuk scene motion graphic penuh (Scene 4 & Scene 5 Segmen 1/3).
 */
export const WarmPaperBackground: React.FC<{ variant?: "warm" | "soft" }> = ({
  variant = "warm",
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const drift1X = interpolate(frame, [0, durationInFrames], [-30, 45]);
  const drift1Y = interpolate(frame, [0, durationInFrames], [0, -35]);
  const drift2X = interpolate(frame, [0, durationInFrames], [30, -40]);
  const drift2Y = interpolate(frame, [0, durationInFrames], [-15, 30]);

  return (
    <AbsoluteFill
      style={{
        background:
          variant === "warm"
            ? "radial-gradient(circle at 18% 15%, #FFFDF7 0%, #FAF3E5 48%, #F2E6D0 100%)"
            : "radial-gradient(circle at 82% 20%, #FFFDF7 0%, #FBF5E8 52%, #F1E5D0 100%)",
        overflow: "hidden",
      }}
    >
      {/* Cahaya ambient hangat lembut */}
      <div
        style={{
          position: "absolute",
          top: -160,
          left: -120,
          width: 720,
          height: 720,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(214, 158, 46, 0.16) 0%, rgba(214, 158, 46, 0) 70%)",
          transform: `translate(${drift1X}px, ${drift1Y}px)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -200,
          right: -120,
          width: 780,
          height: 780,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(43, 108, 176, 0.11) 0%, rgba(43, 108, 176, 0) 70%)",
          transform: `translate(${drift2X}px, ${drift2Y}px)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "35%",
          right: "18%",
          width: 520,
          height: 520,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(139, 38, 53, 0.08) 0%, rgba(139, 38, 53, 0) 70%)",
          transform: `translate(${-drift1X * 0.6}px, ${drift2Y * 0.6}px)`,
        }}
      />

      {/* Pola titik editorial halus (dot grid) */}
      <svg
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0, opacity: 0.26 }}
      >
        <defs>
          <pattern
            id="editorialDots"
            width="36"
            height="36"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1.2" fill="#8B735B" opacity="0.35" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#editorialDots)" />
      </svg>

      {/* Bingkai tepi lembut editorial */}
      <div
        style={{
          position: "absolute",
          inset: 22,
          borderRadius: 28,
          border: "1px solid rgba(139, 38, 53, 0.09)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Partikel debu cahaya hangat (sunlight dust motes) yang sangat halus,
 * menyatu dengan pencahayaan ruang kelas 3D Pixar.
 */
const DUST_MOTES = [
  { x: 120, y: 240, size: 6, speed: 0.35, phase: 0.2 },
  { x: 340, y: 680, size: 5, speed: 0.28, phase: 1.4 },
  { x: 640, y: 180, size: 7, speed: 0.4, phase: 2.3 },
  { x: 980, y: 820, size: 5, speed: 0.32, phase: 3.1 },
  { x: 1420, y: 260, size: 6, speed: 0.26, phase: 0.9 },
  { x: 1710, y: 640, size: 8, speed: 0.34, phase: 2.0 },
  { x: 1220, y: 520, size: 4, speed: 0.38, phase: 4.1 },
];

export const WarmSunlightMotes: React.FC<{ opacity?: number }> = ({
  opacity = 0.55,
}) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      {DUST_MOTES.map((mote, i) => {
        const yOffset = Math.sin(frame * 0.015 * mote.speed + mote.phase) * 28;
        const xOffset = Math.cos(frame * 0.012 * mote.speed + mote.phase) * 22;
        const pulse =
          0.45 + 0.55 * Math.sin(frame * 0.025 + mote.phase * 1.7);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: mote.x + xOffset,
              top: mote.y + yOffset,
              width: mote.size,
              height: mote.size,
              borderRadius: "50%",
              backgroundColor: "#FFF5D6",
              boxShadow: "0 0 12px rgba(214, 158, 46, 0.55)",
              opacity: opacity * pulse,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/**
 * Fade in/out lembut di awal & akhir tiap scene agar nyaman ditonton terpisah
 * maupun digabung dalam satu video penuh.
 */
export const SceneFadeEnvelope: React.FC<{
  children: React.ReactNode;
  fadeInFrames?: number;
  fadeOutFrames?: number;
}> = ({ children, fadeInFrames = 24, fadeOutFrames = 24 }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, fadeInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    frame,
    [durationInFrames - fadeOutFrames, durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return (
    <AbsoluteFill style={{ opacity: Math.min(fadeIn, fadeOut) }}>
      {children}
    </AbsoluteFill>
  );
};
