/**
 * Themes swap the paper and pens; the hand-drawn style stays. Every pack
 * draws with semantic inks, so each theme works for every pack.
 */
export type ThemeColors = {
  ink: string;
  soft: string;
  muted: string;
  paper: string;
  card: string;
  groupFill: string;
  grid: string;
  marker: string;
  annotation: string;
  highlight: string;
  /** Pen color a step lights an element up with: the element's own lines glow in it. */
  glow: string;
  /**
   * Squared paper under the drawing: a faint line every `cell` pixels and a
   * slightly stronger one every `major` cells, in `line` at `opacity`.
   */
  squares?: { line: string; cell: number; major: number; opacity: number };
  /** Viewer controls (buttons, panels, tooltips) on this paper; all text pairs reach WCAG AA. */
  ui: {
    surface: string;
    hover: string;
    /** Step count, current step dot and other small accents. */
    accent: string;
    /** Sliders and focus rings. */
    control: string;
    dark: boolean;
  };
};

export const THEMES = {
  paper: {
    ink: "#1d1d1f",
    soft: "#5c5f66",
    muted: "#9a9ea6",
    paper: "#fffdf7",
    card: "#ffffff",
    groupFill: "#f5f2ea",
    grid: "#e8e3d8",
    marker: "#ffe58a",
    annotation: "#1a5fb4",
    highlight: "#e8452c",
    glow: "#2f9e44",
    ui: {
      surface: "#ffffff",
      hover: "#fff4c2",
      accent: "#c4321b",
      control: "#1a5fb4",
      dark: false,
    },
  },
  whiteboard: {
    ink: "#1b2a4a",
    soft: "#4a5878",
    muted: "#98a2b8",
    paper: "#ffffff",
    card: "#ffffff",
    groupFill: "#f1f4fa",
    grid: "#e3e8f2",
    marker: "#b8f2c8",
    annotation: "#d6336c",
    highlight: "#e03131",
    glow: "#2b8a3e",
    ui: {
      surface: "#ffffff",
      hover: "#e6f7ea",
      accent: "#c92a2a",
      control: "#1a5fb4",
      dark: false,
    },
  },
  blueprint: {
    ink: "#f1f6ff",
    soft: "#c3d6f5",
    muted: "#7f9cc9",
    paper: "#1d4e89",
    card: "#22599a",
    groupFill: "#1a4679",
    grid: "#3a6aa6",
    marker: "#4f86c6",
    annotation: "#ffe066",
    highlight: "#ffa94d",
    glow: "#8ce99a",
    squares: { line: "#cfe2ff", cell: 16, major: 5, opacity: 0.16 },
    ui: { surface: "#163f70", hover: "#2a62a6", accent: "#ffd166", control: "#ffe066", dark: true },
  },
  chalk: {
    ink: "#f4f4ef",
    soft: "#cfd6cc",
    muted: "#8d9a8a",
    paper: "#2f3e34",
    card: "#34463a",
    groupFill: "#2a382f",
    grid: "#4a5c4f",
    marker: "#7a8f3c",
    annotation: "#a5d8ff",
    highlight: "#ff8787",
    glow: "#b2f2bb",
    ui: { surface: "#253229", hover: "#3f5245", accent: "#ffa8a8", control: "#a5d8ff", dark: true },
  },
  /** Dark slate paper with gold pens: quiet, premium, high contrast. */
  midnight: {
    ink: "#f8fafc",
    soft: "#cbd5e1",
    muted: "#94a3b8",
    paper: "#0b1120",
    card: "#111827",
    groupFill: "#0f172a",
    grid: "#1e293b",
    marker: "#fde047",
    annotation: "#e9d5ff",
    highlight: "#fbbf24",
    glow: "#34d399",
    squares: { line: "#fde047", cell: 20, major: 5, opacity: 0.08 },
    ui: { surface: "#111827", hover: "#1e293b", accent: "#fde047", control: "#fde047", dark: true },
  },
  /** Black paper with neon cyan and magenta: cyberpunk, loud, electric. */
  cyberpunk: {
    ink: "#e3fafd",
    soft: "#8fd8e8",
    muted: "#5aa0b0",
    paper: "#050508",
    card: "#0a0a10",
    groupFill: "#0a0a0d",
    grid: "#141420",
    marker: "#00f0ff",
    annotation: "#ff00ff",
    highlight: "#00ff88",
    glow: "#c300ff",
    ui: { surface: "#0a0a10", hover: "#1a1a2e", accent: "#00f0ff", control: "#ff00ff", dark: true },
  },
  /** Warm peach paper with coral and burnt-umber pens: friendly and sunny. */
  sunset: {
    ink: "#4c221b",
    soft: "#8a4a3e",
    muted: "#b56f5f",
    paper: "#fff7f0",
    card: "#ffffff",
    groupFill: "#fdeee3",
    grid: "#f2d4c4",
    marker: "#ffd6a5",
    annotation: "#ef927f",
    highlight: "#ff6b6b",
    glow: "#ffb347",
    ui: {
      surface: "#ffffff",
      hover: "#fde8d6",
      accent: "#7a3a2e",
      control: "#9c5a44",
      dark: false,
    },
  },
  /** Deep green paper with moss and amber: a forest field journal. */
  forest: {
    ink: "#d8f3dc",
    soft: "#b8d9a8",
    muted: "#7fb28e",
    paper: "#0b2a1e",
    card: "#113627",
    groupFill: "#0d2c20",
    grid: "#1d4633",
    marker: "#c7e9a4",
    annotation: "#ffd166",
    highlight: "#ff8c42",
    glow: "#6ee7b7",
    ui: { surface: "#113627", hover: "#1d4633", accent: "#ffd166", control: "#f4a259", dark: true },
  },
  /** Soft lavender paper with violet and orchid: gentle and playful. */
  lavender: {
    ink: "#3b1f5b",
    soft: "#755aa0",
    muted: "#9b87c5",
    paper: "#f5f1fa",
    card: "#ffffff",
    groupFill: "#efe9f7",
    grid: "#e6def2",
    marker: "#f0c6ff",
    annotation: "#7c3aed",
    highlight: "#d946ef",
    glow: "#a78bfa",
    ui: {
      surface: "#ffffff",
      hover: "#e6def2",
      accent: "#5b21b6",
      control: "#7c3aed",
      dark: false,
    },
  },
} satisfies Record<string, ThemeColors>;

export type ThemeName = keyof typeof THEMES;

export const THEME_NAMES = Object.keys(THEMES) as ThemeName[];

export function isTheme(name: string): name is ThemeName {
  return name in THEMES;
}

/**
 * CSS custom properties for a drawing's frame, so the viewer's controls
 * (step navigation, toolbar, download panel, sliders, tooltips) follow the paper.
 */
export function themeVars(name: string | undefined): Record<string, string> {
  const t: ThemeColors = THEMES[name && isTheme(name) ? name : "paper"];
  return {
    "--ink": t.ink,
    "--ink-soft": t.soft,
    "--paper": t.paper,
    "--line": t.grid,
    "--surface": t.ui.surface,
    "--surface-hover": t.ui.hover,
    "--accent": t.ui.accent,
    "--control": t.ui.control,
    "--shadow": t.ui.dark ? "rgba(0, 0, 0, 0.35)" : "rgba(0, 0, 0, 0.12)",
    "color-scheme": t.ui.dark ? "dark" : "light",
  };
}
