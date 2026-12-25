export interface ColorPalette {
  background: string;
  surface: string;
  surfaceMuted: string;
  primary: string;
  onPrimary: string;
  accent: string;
  accentSoft: string;
  text: string;
  textMuted: string;
  border: string;
  danger: string;
}

export const LIGHT_PALETTE: ColorPalette = {
  background: '#F8F4EC',
  surface: '#FFFDF9',
  surfaceMuted: '#EFE9DC',
  primary: '#1B2D48',
  onPrimary: '#FFFDF9',
  accent: '#C59A3D',
  accentSoft: '#F3E6C4',
  text: '#1A2536',
  textMuted: '#5C6878',
  border: '#E3DAC8',
  danger: '#9E3E3E',
};

export const DARK_PALETTE: ColorPalette = {
  background: '#0E1A2B',
  surface: '#16263D',
  surfaceMuted: '#1F324D',
  primary: '#E8C87A',
  onPrimary: '#0E1A2B',
  accent: '#D9B25F',
  accentSoft: '#352E1E',
  text: '#F4EFE6',
  textMuted: '#A7B4C4',
  border: '#263B57',
  danger: '#E08787',
};
