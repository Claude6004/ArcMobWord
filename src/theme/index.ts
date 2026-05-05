export const THEME = {
  // Backgrounds — deep architectural navy
  bg: '#080b14',
  bgDeep: '#050810',
  card: '#0d1120',
  cardBorder: '#1a2035',
  overlay: 'rgba(8, 11, 20, 0.82)',

  // Primary accent — warm amber/gold pulled from the archway glow
  primary: '#c8a96e',
  primaryGlow: 'rgba(200, 169, 110, 0.15)',
  primaryDim: 'rgba(200, 169, 110, 0.08)',

  // Secondary accent — cool blue from the edge lighting
  accent: '#4a7fa5',
  accentGlow: 'rgba(74, 127, 165, 0.12)',

  // Typography
  text: '#e8e4dc',        // warm off-white, not harsh pure white
  textSoft: '#b8b2a7',    // secondary text
  muted: '#6b6660',       // placeholder / disabled

  // States
  danger: '#c0614a',
  success: '#5a8f6e',

  // Borders & dividers
  border: '#1e2538',
  borderLight: 'rgba(200, 169, 110, 0.2)',

  // Spacing scale
  radius: {
    sm: 8,
    md: 14,
    lg: 20,
    xl: 28,
  },
} as const;
