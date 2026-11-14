export const screen = {
  width: 393,
  height: 852,
  paddingX: 16,
} as const;

export const spacing = {
  screenX: 16,
  cardPadding: 16,
  cardGap: 16,
} as const;

export const radii = {
  // Figma'da kartlar 20-24 arası, kart bazında kontrol et.
  cardSm: 20,
  card: 22,
  cardLg: 24,
  button: 18,
  pill: 19,
  iconButton: 22,
} as const;

export const sizes = {
  statusBar: 54, // Figma: 54-62
  tabBar: 88,
  tabBarBlur: 16,

  primaryButtonHeight: 54,
  pillButtonHeight: 38,
  iconButton: 44,

  ring: 46,
  ringStroke: 5,
  calorieArcDegrees: 240,

  iconSm: 20,
  iconMd: 25,
} as const;