export const colors = {
  bg: '#0E0C0C',
  surface1: '#1C1919',
  surface2: '#2A2626',

  textPrimary: '#F1EEE7',
  textSecondary: '#A29D99',
  textMuted: '#928D88',

  brand: '#D22630',
  brandDark: '#A51D26',
  brandDarkest: '#5E1015',

  protein: '#FF5A63',
  carbs: '#E9C48E',
  fat: '#9DB7FF',

  whatsapp: '#25D366',
} as const;

export type ColorName = keyof typeof colors;

export const gradients = {
  // Figma: "CTA degradesi başı / ortası". Yönü Figma'dan kontrol et.
  cta: [colors.brandDarkest, colors.brandDark, colors.brand],
} as const;

// Figma'daki saydam katmanlar: alpha(colors.bg, 0.45)
export function alpha(hex: string, opacity: number): string {
  const value = hex.replace('#', '');
  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
}