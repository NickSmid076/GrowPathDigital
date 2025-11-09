export const colors = {
  navy: "#0C2340",
  emerald: "#00A86B",
  teal: "#00E0C6",
  soft: "#F9FAFB",
  slate: "#5A6473",
  grayLight: "#9AA5B1",
} as const;

export const layout = {
  containerMax: 1200,
  marginXDesktop: 120,
  sectionYMin: 160,
  sectionYMax: 200,
  heroPaddingViewport: 0.15,
} as const;

export const typeScale = {
  hero: { min: 52, max: 76 },
  h2: { min: 36, max: 48 },
  body: 18,
  small: 12,
} as const;

export const ease = [0.22, 1, 0.36, 1] as const;

