export const Colors = {
  primaryGreen: '#064E3B',
  darkGreen: '#043D2F',
  background: '#FFFFFF',
  surface: '#F6F8F6',
  secondarySurface: '#EFF2F0',
  primaryText: '#17231D',
  secondaryText: '#777F79',
  border: '#E8ECE9',
  success: '#21865E',
  discount: '#C45B4D',
  white: '#ffffffff',
  black: '#111814',
  overlay: 'rgba(23, 35, 29, 0.45)',
  cardShadow: 'rgba(6, 78, 59, 0.08)',
  star: '#D99B26',
} as const;

export type ColorKey = keyof typeof Colors;
