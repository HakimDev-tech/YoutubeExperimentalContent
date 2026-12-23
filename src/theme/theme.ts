export const theme = {
  colors: {
    background: "#09090B",
    surface: "#18181B",
    surfaceRaised: "#202024",
    border: "rgba(255,255,255,0.10)",
    borderStrong: "rgba(255,255,255,0.18)",
    text: "#FAFAFA",
    muted: "#A1A1AA",
    subtle: "#71717A",
    web: "#06B6D4",
    automation: "#FF6D5A",
    ai: "#8B5CF6",
    product: "#10B981"
  },
  typography: {
    sans: "Inter, sans-serif",
    mono: '"JetBrains Mono", monospace'
  },
  layout: {
    width: 1920,
    height: 1080,
    safeX: 96,
    safeY: 72,
    radius: 22,
    gap: 24
  },
  motion: {
    fps: 60,
    introDuration: 12 * 60,
    shortDuration: 60 * 60
  }
} as const;

export type Pillar = "web" | "automation" | "ai" | "product";
export const pillarColor: Record<Pillar, string> = {
  web: theme.colors.web,
  automation: theme.colors.automation,
  ai: theme.colors.ai,
  product: theme.colors.product
};
