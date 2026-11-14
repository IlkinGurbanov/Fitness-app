import type { TextStyle } from 'react-native';

export const fontFamily = {
  regular: 'Manrope_400Regular',
  medium: 'Manrope_500Medium',
  semiBold: 'Manrope_600SemiBold',
  bold: 'Manrope_700Bold',
  extraBold: 'Manrope_800ExtraBold',
} as const;

// Figma harf aralığı yüzdedir, React Native piksel ister.
const tracking = (size: number, percent: number): number =>
  Number(((size * percent) / 100).toFixed(2));

export const typography = {
  hero: {
    fontFamily: fontFamily.extraBold,
    fontSize: 52,
    lineHeight: 52,
    letterSpacing: tracking(52, -4),
  },
  cover: {
    fontFamily: fontFamily.extraBold,
    fontSize: 72,
    lineHeight: 72,
    letterSpacing: tracking(72, -4.5),
  },
  calories: {
    fontFamily: fontFamily.extraBold,
    fontSize: 56,
    letterSpacing: tracking(56, -4.5),
  },
  pageTitle: {
    fontFamily: fontFamily.extraBold,
    fontSize: 30,
    lineHeight: 33,
    letterSpacing: tracking(30, -2.5),
  },
  h2: {
    fontFamily: fontFamily.extraBold,
    fontSize: 22,
    letterSpacing: tracking(22, -2),
  },
  cardTitle: {
    fontFamily: fontFamily.bold,
    fontSize: 15.5,
    letterSpacing: tracking(15.5, -1),
  },
  body: {
    fontFamily: fontFamily.regular,
    fontSize: 15,
    lineHeight: 21.75,
  },
  caption: {
    fontFamily: fontFamily.regular,
    fontSize: 13,
  },
  label: {
    fontFamily: fontFamily.extraBold,
    fontSize: 11,
    letterSpacing: tracking(11, 14),
  },
  tab: {
    fontFamily: fontFamily.semiBold,
    fontSize: 11,
  },
} satisfies Record<string, TextStyle>;

export type TypographyName = keyof typeof typography;

// "i" -> "İ" ve "ı" -> "I" kuralı için. Büyük harfli etiketlerde kullan.
export function trUpper(text: string): string {
  return text.replace(/i/g, 'İ').replace(/ı/g, 'I').toUpperCase();
}