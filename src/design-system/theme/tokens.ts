export const brand = {
  name: "HakimDev",
  studio: "HakimDev Studio",
  descriptor: "Software Engineering · AI Systems · Automation · Product Engineering",
  version: "1.0.0",
} as const;

export const tokens = {
  color: {
    background: "#09090B",
    surface: "#18181B",
    surfaceRaised: "#202024",
    border: "rgba(255,255,255,0.10)",
    borderStrong: "rgba(255,255,255,0.18)",
    foreground: "#FAFAFA",
    muted: "#A1A1AA",
    subtle: "#71717A",
    web: "#06B6D4",
    n8n: "#FF6D5A",
    ai: "#8B5CF6",
    product: "#10B981",
    brand: "#06B6D4",
  },
  layout: {
    landscape: {width: 1920, height: 1080, safeX: 96, safeY: 72},
    portrait: {width: 1080, height: 1920, safeX: 72, safeY: 180},
    radius: 22,
    gap: 24,
  },
  pillar: {
    web: "#06B6D4",
    n8n: "#FF6D5A",
    ai: "#8B5CF6",
    product: "#10B981",
  },
} as const;

export type Pillar = keyof typeof tokens.pillar;
export type AspectRatio = "16:9" | "9:16";

export const getLayout = (aspectRatio: AspectRatio) =>
  aspectRatio === "16:9" ? tokens.layout.landscape : tokens.layout.portrait;
