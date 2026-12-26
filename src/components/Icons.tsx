import React from "react";

interface IconProps {
  size?: number;
  color?: string;
  className?: string;
}

/** Ikon Bintang Potensi Bawaan (Giftedness) */
export const SparkleBrainIcon: React.FC<IconProps> = ({
  size = 28,
  color = "currentColor",
  className,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 28 28"
    fill="none"
    className={className}
  >
    <path
      d="M14 3.5L16.4 10.6L23.5 13L16.4 15.4L14 22.5L11.6 15.4L4.5 13L11.6 10.6L14 3.5Z"
      stroke={color}
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill={color}
      fillOpacity="0.14"
    />
    <circle cx="22" cy="6.5" r="1.6" fill={color} />
    <circle cx="6.2" cy="21" r="1.3" fill={color} fillOpacity="0.7" />
  </svg>
);

/** Ikon Piala / Pertumbuhan Prestasi Terlatih (Talent) */
export const GrowthTrophyIcon: React.FC<IconProps> = ({
  size = 28,
  color = "currentColor",
  className,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 28 28"
    fill="none"
    className={className}
  >
    <path
      d="M8.5 5.5H19.5V12C19.5 15.04 17.04 17.5 14 17.5C10.96 17.5 8.5 15.04 8.5 12V5.5Z"
      stroke={color}
      strokeWidth="2.1"
      strokeLinejoin="round"
      fill={color}
      fillOpacity="0.14"
    />
    <path
      d="M8.5 8H5.5C5.5 11 6.7 13 8.5 13.5M19.5 8H22.5C22.5 11 21.3 13 19.5 13.5"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M14 17.5V22M10 22H18"
      stroke={color}
      strokeWidth="2.1"
      strokeLinecap="round"
    />
  </svg>
);

/** Ikon Buku / Perspektif Pendidikan */
export const BookOpenIcon: React.FC<IconProps> = ({
  size = 26,
  color = "currentColor",
  className,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 28 28"
    fill="none"
    className={className}
  >
    <path
      d="M4.5 7.5C4.5 6.4 5.4 5.5 6.5 5.5H11C12.66 5.5 14 6.84 14 8.5V22.5C14 21.4 13.1 20.5 12 20.5H6.5C5.4 20.5 4.5 19.6 4.5 18.5V7.5Z"
      stroke={color}
      strokeWidth="2"
      fill={color}
      fillOpacity="0.12"
    />
    <path
      d="M23.5 7.5C23.5 6.4 22.6 5.5 21.5 5.5H17C15.34 5.5 14 6.84 14 8.5V22.5C14 21.4 14.9 20.5 16 20.5H21.5C22.6 20.5 23.5 19.6 23.5 18.5V7.5Z"
      stroke={color}
      strokeWidth="2"
      fill={color}
      fillOpacity="0.12"
    />
  </svg>
);

/** Ikon Petir / Cepat Memahami */
export const BoltMemoryIcon: React.FC<IconProps> = ({
  size = 24,
  color = "currentColor",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M13.5 2.5L5.5 13H12L10.5 21.5L18.5 11H12L13.5 2.5Z"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill={color}
      fillOpacity="0.16"
    />
  </svg>
);

/** Ikon Kaca Pembesar / Rasa Ingin Tahu */
export const MagnifierIcon: React.FC<IconProps> = ({
  size = 24,
  color = "currentColor",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle
      cx="10.8"
      cy="10.8"
      r="6.3"
      stroke={color}
      strokeWidth="2"
      fill={color}
      fillOpacity="0.14"
    />
    <path
      d="M15.6 15.6L20.5 20.5"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);

/** Ikon Bohlam Ide / Kreativitas */
export const LightbulbIcon: React.FC<IconProps> = ({
  size = 24,
  color = "currentColor",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M9 17.5H15M10 20.5H14M12 3.5C8.69 3.5 6 6.19 6 9.5C6 11.78 7.28 13.76 9.15 14.77C9.64 15.03 9.95 15.53 10 16.08V16.5H14V16.08C14.05 15.53 14.36 15.03 14.85 14.77C16.72 13.76 18 11.78 18 9.5C18 6.19 15.31 3.5 12 3.5Z"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill={color}
      fillOpacity="0.14"
    />
  </svg>
);

/** Ikon Puzzle / Pemecahan Masalah Kompleks */
export const PuzzleIcon: React.FC<IconProps> = ({
  size = 24,
  color = "currentColor",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M9.5 4.5C9.5 3.4 10.4 2.5 11.5 2.5C12.6 2.5 13.5 3.4 13.5 4.5H17.5C18.6 4.5 19.5 5.4 19.5 6.5V10.5C20.6 10.5 21.5 11.4 21.5 12.5C21.5 13.6 20.6 14.5 19.5 14.5V18.5C19.5 19.6 18.6 20.5 17.5 20.5H6.5C5.4 20.5 4.5 19.6 4.5 18.5V6.5C4.5 5.4 5.4 4.5 6.5 4.5H9.5Z"
      stroke={color}
      strokeWidth="2"
      strokeLinejoin="round"
      fill={color}
      fillOpacity="0.14"
    />
  </svg>
);

/** Ikon Target / Motivasi Intrinsik & Ketekunan */
export const TargetFocusIcon: React.FC<IconProps> = ({
  size = 24,
  color = "currentColor",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="8.5" stroke={color} strokeWidth="2" fill={color} fillOpacity="0.1" />
    <circle cx="12" cy="12" r="4.8" stroke={color} strokeWidth="2" />
    <circle cx="12" cy="12" r="1.8" fill={color} />
  </svg>
);

/** Ikon Jam / Cepat Bosan */
export const ClockBoredIcon: React.FC<IconProps> = ({
  size = 28,
  color = "currentColor",
}) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
    <circle cx="14" cy="14" r="9.5" stroke={color} strokeWidth="2.1" fill={color} fillOpacity="0.12" />
    <path d="M14 8.5V14L17.8 16.2" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Ikon Grafik Menurun / Underachievement */
export const TrendGapIcon: React.FC<IconProps> = ({
  size = 28,
  color = "currentColor",
}) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
    <path
      d="M5 9.5L11.5 15L15.8 11.2L23 18.5"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M17.5 18.5H23V13"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M5 6H23"
      stroke={color}
      strokeWidth="1.6"
      strokeDasharray="3 3"
      strokeLinecap="round"
      opacity="0.55"
    />
  </svg>
);

/** Ikon Hati & Relasi Sosial-Emosional */
export const SocialHeartIcon: React.FC<IconProps> = ({
  size = 28,
  color = "currentColor",
}) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
    <path
      d="M14 22.8C14 22.8 5.5 17.5 5.5 11.2C5.5 8.3 7.7 6 10.4 6C12 6 13.4 6.9 14 8.1C14.6 6.9 16 6 17.6 6C20.3 6 22.5 8.3 22.5 11.2C22.5 17.5 14 22.8 14 22.8Z"
      stroke={color}
      strokeWidth="2.1"
      strokeLinejoin="round"
      fill={color}
      fillOpacity="0.14"
    />
  </svg>
);

/** Ikon Kompas / Pendampingan & Tantangan Tepat */
export const CompassGuideIcon: React.FC<IconProps> = ({
  size = 32,
  color = "currentColor",
}) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <circle cx="16" cy="16" r="11.5" stroke={color} strokeWidth="2.2" fill={color} fillOpacity="0.12" />
    <path
      d="M20.8 11.2L18.2 18.2L11.2 20.8L13.8 13.8L20.8 11.2Z"
      stroke={color}
      strokeWidth="2"
      strokeLinejoin="round"
      fill={color}
      fillOpacity="0.24"
    />
    <circle cx="16" cy="16" r="1.4" fill={color} />
  </svg>
);

/** Ikon Clipboard / Tes Inteligensi (IQ) */
export const ClipboardCheckIcon: React.FC<IconProps> = ({
  size = 26,
  color = "currentColor",
}) => (
  <svg width={size} height={size} viewBox="0 0 26 26" fill="none">
    <rect
      x="5"
      y="5"
      width="16"
      height="17.5"
      rx="3"
      stroke={color}
      strokeWidth="2"
      fill={color}
      fillOpacity="0.12"
    />
    <path
      d="M9.5 5V4C9.5 3.45 9.95 3 10.5 3H15.5C16.05 3 16.5 3.45 16.5 4V5"
      stroke={color}
      strokeWidth="2"
    />
    <path
      d="M9.5 13.5L12 16L16.8 10.8"
      stroke={color}
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Ikon Palet / Tes Kreativitas & Bakat Khusus */
export const PaletteSparkIcon: React.FC<IconProps> = ({
  size = 26,
  color = "currentColor",
}) => (
  <svg width={size} height={size} viewBox="0 0 26 26" fill="none">
    <path
      d="M13 3.5C7.75 3.5 3.5 7.5 3.5 12.6C3.5 17.6 7.5 21.5 12.6 21.5H14.5C15.8 21.5 16.8 20.4 16.8 19.2C16.8 18.6 16.55 18.05 16.15 17.6C15.75 17.15 15.5 16.6 15.5 16C15.5 14.8 16.5 13.8 17.7 13.8H19.4C21.1 13.8 22.5 12.4 22.5 10.7C22.5 6.7 18.25 3.5 13 3.5Z"
      stroke={color}
      strokeWidth="2"
      strokeLinejoin="round"
      fill={color}
      fillOpacity="0.12"
    />
    <circle cx="8.5" cy="11.5" r="1.4" fill={color} />
    <circle cx="11.8" cy="8.2" r="1.4" fill={color} />
    <circle cx="16.2" cy="8.8" r="1.4" fill={color} />
  </svg>
);

/** Ikon Mata / Observasi Guru & Orang Tua */
export const EyeObserveIcon: React.FC<IconProps> = ({
  size = 26,
  color = "currentColor",
}) => (
  <svg width={size} height={size} viewBox="0 0 26 26" fill="none">
    <path
      d="M3 13C5.3 8.8 8.9 6.5 13 6.5C17.1 6.5 20.7 8.8 23 13C20.7 17.2 17.1 19.5 13 19.5C8.9 19.5 5.3 17.2 3 13Z"
      stroke={color}
      strokeWidth="2"
      strokeLinejoin="round"
      fill={color}
      fillOpacity="0.12"
    />
    <circle cx="13" cy="13" r="3.2" stroke={color} strokeWidth="2" fill={color} fillOpacity="0.22" />
  </svg>
);

/** Ikon Folder / Portofolio & Karya Nyata */
export const FolderWorkIcon: React.FC<IconProps> = ({
  size = 26,
  color = "currentColor",
}) => (
  <svg width={size} height={size} viewBox="0 0 26 26" fill="none">
    <path
      d="M3.5 7.5C3.5 6.4 4.4 5.5 5.5 5.5H10L12 8H20.5C21.6 8 22.5 8.9 22.5 10V18.5C22.5 19.6 21.6 20.5 20.5 20.5H5.5C4.4 20.5 3.5 19.6 3.5 18.5V7.5Z"
      stroke={color}
      strokeWidth="2"
      strokeLinejoin="round"
      fill={color}
      fillOpacity="0.12"
    />
    <path d="M8.5 14H17.5" stroke={color} strokeWidth="1.9" strokeLinecap="round" />
    <path d="M8.5 17H14.5" stroke={color} strokeWidth="1.9" strokeLinecap="round" />
  </svg>
);

/** Ikon Slider / Differentiation (Diferensiasi) */
export const SlidersDiffIcon: React.FC<IconProps> = ({
  size = 32,
  color = "currentColor",
}) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <path d="M6 10H26M6 16H26M6 22H26" stroke={color} strokeWidth="2.1" strokeLinecap="round" />
    <circle cx="12" cy="10" r="3.2" fill="#FFFDF7" stroke={color} strokeWidth="2.2" />
    <circle cx="21" cy="16" r="3.2" fill="#FFFDF7" stroke={color} strokeWidth="2.2" />
    <circle cx="15" cy="22" r="3.2" fill="#FFFDF7" stroke={color} strokeWidth="2.2" />
  </svg>
);

/** Ikon Labu Eksperimen / Enrichment (Pengayaan) */
export const FlaskEnrichIcon: React.FC<IconProps> = ({
  size = 32,
  color = "currentColor",
}) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <path d="M12 5H20" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
    <path
      d="M13.5 5V12.2L7.2 22.8C6.3 24.3 7.4 26.2 9.1 26.2H22.9C24.6 26.2 25.7 24.3 24.8 22.8L18.5 12.2V5"
      stroke={color}
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill={color}
      fillOpacity="0.14"
    />
    <path d="M9.6 20H22.4" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <circle cx="15" cy="22.8" r="1.2" fill={color} />
    <circle cx="18.5" cy="23.4" r="1" fill={color} />
  </svg>
);

/** Ikon Roket / Acceleration (Akselerasi) */
export const RocketAccelIcon: React.FC<IconProps> = ({
  size = 32,
  color = "currentColor",
}) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <path
      d="M18.5 13.5L13.5 18.5M25.5 6.5C21 6.8 16.4 8.9 13.3 12L10.5 14.8L6.5 15.8L9.8 19.1L12.9 22.2L16.2 25.5L17.2 21.5L20 18.7C23.1 15.6 25.2 11 25.5 6.5Z"
      stroke={color}
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill={color}
      fillOpacity="0.14"
    />
    <circle cx="19.5" cy="12.5" r="1.7" fill={color} />
  </svg>
);

/** Ikon Sekolah & Guru */
export const SchoolTeacherIcon: React.FC<IconProps> = ({
  size = 32,
  color = "currentColor",
}) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <path
      d="M4.5 12.5L16 6.5L27.5 12.5L16 18.5L4.5 12.5Z"
      stroke={color}
      strokeWidth="2.1"
      strokeLinejoin="round"
      fill={color}
      fillOpacity="0.15"
    />
    <path
      d="M9 15V21.5C9 23.2 12.1 25 16 25C19.9 25 23 23.2 23 21.5V15"
      stroke={color}
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M27.5 12.5V20.5" stroke={color} strokeWidth="2.1" strokeLinecap="round" />
  </svg>
);

/** Ikon Rumah & Keluarga */
export const HomeFamilyIcon: React.FC<IconProps> = ({
  size = 32,
  color = "currentColor",
}) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <path
      d="M5.5 15L16 6.5L26.5 15"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8.5 13.5V25H23.5V13.5"
      stroke={color}
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill={color}
      fillOpacity="0.12"
    />
    <path
      d="M16 21.2C16 21.2 12.5 18.9 12.5 16.5C12.5 15.2 13.4 14.3 14.6 14.3C15.3 14.3 15.8 14.7 16 15.2C16.2 14.7 16.7 14.3 17.4 14.3C18.6 14.3 19.5 15.2 19.5 16.5C19.5 18.9 16 21.2 16 21.2Z"
      fill={color}
    />
  </svg>
);

