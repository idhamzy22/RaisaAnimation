import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";

const loaded = loadFont("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

export const FONT_FAMILY = `${loaded.fontFamily}, "Nunito", -apple-system, BlinkMacSystemFont, sans-serif`;

export const PALETTE = {
  cream: "#FFFDF7",
  creamSoft: "#FBF5E9",
  creamDeep: "#F2E7D3",
  textPrimary: "#2D241E",
  textSecondary: "#5C4D42",
  textMuted: "#7E6E62",
  maroon: "#8B2635",
  maroonSoft: "rgba(139, 38, 53, 0.11)",
  maroonBorder: "rgba(139, 38, 53, 0.28)",
  blue: "#2B6CB0",
  blueSoft: "rgba(43, 108, 176, 0.11)",
  blueBorder: "rgba(43, 108, 176, 0.28)",
  honey: "#D69E2E",
  honeySoft: "rgba(214, 158, 46, 0.15)",
  honeyBorder: "rgba(214, 158, 46, 0.35)",
  glassBg: "rgba(255, 253, 247, 0.89)",
  glassBgStrong: "rgba(255, 253, 247, 0.94)",
  glassBorder: "rgba(255, 253, 247, 0.8)",
  warmShadow: "0 24px 60px rgba(45, 36, 30, 0.16), 0 4px 16px rgba(45, 36, 30, 0.08)",
  cardShadow: "0 14px 36px rgba(45, 36, 30, 0.10), 0 2px 8px rgba(45, 36, 30, 0.05)",
} as const;

export const SPRING_CONFIG = {
  smooth: { damping: 22, stiffness: 95, mass: 0.9 },
  gentle: { damping: 26, stiffness: 70, mass: 1.0 },
  snappy: { damping: 18, stiffness: 140, mass: 0.8 },
} as const;
