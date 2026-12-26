/**
 * Konfigurasi durasi terpusat (dalam detik) yang sudah disinkronkan penuh
 * dengan durasi aktual ke-11 file narasi MP3 di public/audio/ (boosted -13.3 LUFS, atempo 1.07).
 * Seluruh cue kemunculan kartu, lingkaran, dan transisi sudah dipetakan ke timestamp kalimat Raissa.
 */

export const VIDEO_FPS = 60;
export const VIDEO_WIDTH = 1920;
export const VIDEO_HEIGHT = 1080;

export const secToFrames = (seconds: number, fps: number = VIDEO_FPS): number =>
  Math.round(seconds * fps);

/** Volume global audio narasi dan BGM */
export const AUDIO_CONFIG = {
  narrationVolume: 1.0,
  bgmBaseVolume: 0.08, // Lembut ~-22 dB di bawah narasi (-14 LUFS)
  bgmScene5ClipVolume: 0.03, // Ducking ekstra halus saat klip video Arka (Scene 5) diputar
  bgmFadeInSec: 2.0,
  bgmFadeOutSec: 3.0,
  bgmDuckRampSec: 0.6,
} as const;

export const SCENE_DURATIONS_SEC = {
  intro: 23.0, // Audio 00_intro.mp3: 21.14s (mulai 0.6s)
  scene1: 29.8, // Audio 01_scene1.mp3: 28.10s (mulai 0.5s)
  scene2: 56.0, // Audio 02_scene2.mp3: 54.17s (mulai 0.5s)
  scene3: 68.5, // Audio 03_scene3.mp3: 66.74s (mulai 0.5s)
  scene4: 65.0, // Audio 04_scene4.mp3: 63.17s (mulai 0.5s)
  scene5: 75.8, // 05a (39.94s) + Klip Arka (10.433s) + 05b (22.46s)
  scene6: 61.8, // Audio 06_scene6.mp3: 60.00s (mulai 0.5s)
  scene7: 53.0, // Audio 07_scene7.mp3: 51.19s (mulai 0.5s)
  scene8: 52.0, // Audio 08_scene8.mp3: 50.14s (mulai 0.5s)
  scene9: 40.0, // Audio 09_scene9.mp3: 37.68s (mulai 0.5s)
} as const;

export const TRANSITION_DURATION_SEC = 0.8;

/** Intro (23.0 detik) — Audio: 00_intro.mp3 (21.14s) */
export const INTRO_TIMINGS_SEC = {
  total: SCENE_DURATIONS_SEC.intro,
  audioStart: 0.6,
  badgeStart: 0.3,
  titleStart: 1.0,
  subtitleStart: 2.2,
  studentCardStart: 2.0, // Muncul tepat saat Raissa menyebutkan nama & NPM
} as const;

/** Scene 1 — Pembuka (29.8 detik) — Audio: 01_scene1.mp3 (28.10s) */
export const SCENE1_TIMINGS_SEC = {
  total: SCENE_DURATIONS_SEC.scene1,
  audioStart: 0.5,
  // 01a diputar 8.5s lalu crossfade 0.5s ke 01b (9.05s penuh, 8.0–17.05s) tepat saat membahas Arka
  video1DisplayDurationSec: 8.5,
  video2DurationSec: 9.05, // 01b_Scene1_Kelas.mp4 (543 frame @ 60fps)
  videoPlaybackRate: 1,
  crossfadeSec: 0.5,
  caption1Start: 0.7,
  caption2Start: 0.6,
  questionCardStartDelay: 0.35,
} as const;

/** Scene 2 — Pengertian Gifted & Talented (56.0 detik) — Audio: 02_scene2.mp3 (54.17s) */
export const SCENE2_TIMINGS_SEC = {
  total: SCENE_DURATIONS_SEC.scene2,
  audioStart: 0.5,
  headerStart: 0.4,
  giftedCardStart: 11.7, // "Pertama, Giftedness..."
  comparisonConnectorStart: 23.8, // "Potensi alami ini kemudian..."
  talentCardStart: 24.4, // "...berkembang menjadi Talent"
  bottomHighlightStart: 37.2, // "Sementara itu, menurut perspektif Tyler dan Munandar..."
  giftedActiveEnd: 24.4,
  talentActiveEnd: 37.2,
} as const;

/** Scene 3 — 5 Ciri Utama Anak Berbakat (68.5 detik) — Audio: 03_scene3.mp3 (66.74s) */
export const SCENE3_TIMINGS_SEC = {
  total: SCENE_DURATIONS_SEC.scene3,
  audioStart: 0.5,
  headerStart: 0.4,
  bgTransitions: {
    image2Start: 22.0,
    image3Start: 48.0, // Arka merakit tata surya hadir sebelum poin ke-5
    crossfadeDuration: 1.8,
  },
  // Cue presisi masing-masing dari 5 ciri sesuai narasi Raissa
  points: [
    { start: 10.0, end: 20.2 }, // "Pertama, cepat memahami..."
    { start: 20.2, end: 32.5 }, // "Kedua, rasa ingin tahu..."
    { start: 32.5, end: 44.6 }, // "Ketiga, kreativitas..."
    { start: 44.6, end: 53.0 }, // "Keempat, mampu memecahkan..."
    { start: 53.0, end: 68.5 }, // "Dan kelima, motivasi intrinsik..."
  ],
} as const;

/** Scene 4 — Model Tiga Lingkaran Renzulli (65.0 detik) — Audio: 04_scene4.mp3 (63.17s) */
export const SCENE4_TIMINGS_SEC = {
  total: SCENE_DURATIONS_SEC.scene4,
  audioStart: 0.5,
  headerStart: 0.4,
  ring1Start: 11.7, // "Lingkaran pertama adalah Above-Average Ability..."
  ring2Start: 23.9, // "Lingkaran kedua adalah Creativity..."
  ring3Start: 36.8, // "Sedangkan lingkaran ketiga adalah Task Commitment..."
  summaryNoteStart: 48.5, // "Menurut Renzulli, keberbakatan bukan sekadar angka IQ..."
  convergeStart: 50.5, // "Ketika ketiga lingkaran ini bertemu..."
  convergeDuration: 3.2,
  intersectionRevealStart: 54.5, // "...di titik irisan tengah, muncul Gifted Behavior"
} as const;

/** Scene 5 — Permasalahan & Solusi Awal (75.8 detik) — 05a (39.94s) + Klip Arka (10.433s) + 05b (22.46s) */
export const SCENE5_TIMINGS_SEC = {
  total: SCENE_DURATIONS_SEC.scene5,
  // Segmen 1 (0–41.2 detik): Infografis tantangan + 05a_scene5_awal.mp3
  segment1Start: 0,
  segment1End: 41.2,
  audio1Start: 0.5,
  challengeCardStarts: [7.8, 13.8, 24.6] as const, // "Pertama...", "Kedua...", "Ketiga..."
  // Segmen 2 (41.2–51.633 detik): Klip video Arka & Ibu Guru 1080p 60fps (tanpa narasi, suara "wah!" jernih)
  segment2Start: 41.2,
  videoPlaybackRate: 1,
  videoNativeDurationSec: 10.433334, // 626 frame @ 60fps
  segment2End: 41.2 + 10.433334,
  videoVolume: 0.72,
  videoAudioFadeSec: 0.4,
  segmentCrossfadeSec: 0.5,
  dialogue: {
    guruOfferStart: 0.35,
    guruOfferEnd: 5.8,
    arkaExcitedStart: 3.1,
    arkaExcitedEnd: 10.1,
  },
  // Segmen 3 (51.633–75.8 detik): Kartu kesimpulan + 05b_scene5_akhir.mp3
  segment3Start: 41.2 + 10.433334,
  segment3End: 75.8,
  audio2Start: 52.0, // Mulai 0.37s setelah video Arka selesai agar bebas tumpang tindih
  conclusionStart: 51.8,
  takeawayPillsStart: 62.6, // "Dengan identifikasi dini..."
} as const;

/** Scene 6 — Cara Identifikasi Anak Berbakat (61.8 detik) — Audio: 06_scene6.mp3 (60.00s) */
export const SCENE6_TIMINGS_SEC = {
  total: SCENE_DURATIONS_SEC.scene6,
  audioStart: 0.5,
  headerStart: 0.4,
  methods: [
    { start: 12.5, end: 22.2 }, // "Pertama, tes inteligensi (IQ)..."
    { start: 22.2, end: 31.0 }, // "Kedua, tes kreativitas..."
    { start: 31.0, end: 40.7 }, // "Ketiga, observasi guru..."
    { start: 40.7, end: 51.8 }, // "Keempat, portofolio..."
  ],
  bottomHighlightStart: 51.8, // "Intinya, identifikasi bersifat multidimensi..."
} as const;

/** Scene 7 — 3 Strategi Pembelajaran (53.0 detik) — Audio: 07_scene7.mp3 (51.19s) */
export const SCENE7_TIMINGS_SEC = {
  total: SCENE_DURATIONS_SEC.scene7,
  audioStart: 0.5,
  videoDurationSec: 8.633334, // 07_Scene7_Eksperimen.mp4 (518 frame @ 60fps)
  videoPlaybackRate: 1,
  // SFX eksperimen di-duck halus saat narasi berbicara agar suara Raissa tetap jernih di depan
  videoVolumeIdle: 0.55,
  videoVolumeDucked: 0.2,
  videoAudioFadeSec: 0.3,
  crossfadeSec: 0.5,
  // Timing relatif terhadap awal Segmen 2 (seg2Start = 8.133s)
  strategyCardStarts: [8.4, 21.1, 32.7] as const, // "Pertama...", "Kedua...", "Ketiga..."
} as const;

/** Scene 8 — Sinergi Peran Guru & Orang Tua (52.0 detik) — Audio: 08_scene8.mp3 (50.14s) */
export const SCENE8_TIMINGS_SEC = {
  total: SCENE_DURATIONS_SEC.scene8,
  audioStart: 0.5,
  videoDurationSec: 9.383334, // 08_Scene8_Ortu.mp4 (563 frame @ 60fps)
  videoPlaybackRate: 1,
  crossfadeSec: 0.5,
  // Timing relatif terhadap awal Segmen 2 (seg2Start = 8.883s)
  teacherColumnStart: 7.7, // "Di lingkungan sekolah, guru berperan..."
  parentColumnStart: 20.8, // "Sementara di rumah, orang tua berperan..."
  synergyBannerStart: 32.7, // "Kolaborasi hangat antara sekolah dan keluarga..."
} as const;

/** Scene 9 — Pesan Penutup & Daftar Pustaka (40.0 detik) — Audio: 09_scene9.mp3 (37.68s) */
export const SCENE9_TIMINGS_SEC = {
  total: SCENE_DURATIONS_SEC.scene9,
  audioStart: 0.5,
  segment1DurationSec: 19.3, // Transisi tepat saat "Materi dalam video ini disusun..."
  segment2StartSec: 19.3,
  crossfadeSec: 0.7,
  headlineStart: 1.0,
  subtextStart: 6.5,
  // Relatif terhadap awal Segmen 2 (seg2Start = 18.6s)
  refsHeaderStart: 0.5,
  refsListStart: 1.2,
  footerCreditStart: 12.5, // "Terima kasih telah menyimak..."
} as const;

export const TOTAL_COMBINED_DURATION_SEC =
  SCENE_DURATIONS_SEC.scene2 +
  SCENE_DURATIONS_SEC.scene3 +
  SCENE_DURATIONS_SEC.scene4 +
  SCENE_DURATIONS_SEC.scene5;

export const TOTAL_FULL_VIDEO_DURATION_SEC =
  SCENE_DURATIONS_SEC.intro +
  SCENE_DURATIONS_SEC.scene1 +
  SCENE_DURATIONS_SEC.scene2 +
  SCENE_DURATIONS_SEC.scene3 +
  SCENE_DURATIONS_SEC.scene4 +
  SCENE_DURATIONS_SEC.scene5 +
  SCENE_DURATIONS_SEC.scene6 +
  SCENE_DURATIONS_SEC.scene7 +
  SCENE_DURATIONS_SEC.scene8 +
  SCENE_DURATIONS_SEC.scene9;

/** Posisi global (detik) klip video Arka Scene 5 pada FullVideo untuk ducking BGM otomatis */
export const FULL_VIDEO_SCENE5_CLIP_WINDOW_SEC = {
  start:
    SCENE_DURATIONS_SEC.intro +
    SCENE_DURATIONS_SEC.scene1 +
    SCENE_DURATIONS_SEC.scene2 +
    SCENE_DURATIONS_SEC.scene3 +
    SCENE_DURATIONS_SEC.scene4 +
    SCENE5_TIMINGS_SEC.segment2Start,
  end:
    SCENE_DURATIONS_SEC.intro +
    SCENE_DURATIONS_SEC.scene1 +
    SCENE_DURATIONS_SEC.scene2 +
    SCENE_DURATIONS_SEC.scene3 +
    SCENE_DURATIONS_SEC.scene4 +
    SCENE5_TIMINGS_SEC.segment2End,
} as const;
