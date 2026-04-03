export type Theme = 'light' | 'dark';
export type Mode = 'plana' | 'focus';

export interface ThemeTokens {
  background: string;
  foreground: string;
  foregroundMuted: string;
  buttonPrimaryBg: string;
  buttonPrimaryFg: string;
  buttonSecondaryBg: string;
  buttonSecondaryFg: string;
  accent: string;
}

const TOKENS: Record<Mode, Record<Theme, ThemeTokens>> = {
  plana: {
    light: {
      background: '#ffffff',
      foreground: '#171717',
      foregroundMuted: '#737373',
      buttonPrimaryBg: '#000000',
      buttonPrimaryFg: '#ffffff',
      buttonSecondaryBg: '#f5f5f5',
      buttonSecondaryFg: '#171717',
      accent: '#000000',
    },
    dark: {
      background: '#0a0a0a',
      foreground: '#ededed',
      foregroundMuted: '#a3a3a3',
      buttonPrimaryBg: '#00ffe5',
      buttonPrimaryFg: '#000000',
      buttonSecondaryBg: '#262626',
      buttonSecondaryFg: '#e5e5e5',
      accent: '#00ffe5',
    },
  },
  focus: {
    light: {
      background: '#ffffff',
      foreground: '#000000',
      foregroundMuted: '#000000',
      buttonPrimaryBg: '#000000',
      buttonPrimaryFg: '#ffffff',
      buttonSecondaryBg: '#e5e5e5',
      buttonSecondaryFg: '#000000',
      accent: '#000000',
    },
    dark: {
      background: '#000000',
      foreground: '#ffffff',
      foregroundMuted: '#ffffff',
      buttonPrimaryBg: '#ffffff',
      buttonPrimaryFg: '#000000',
      buttonSecondaryBg: '#1a1a1a',
      buttonSecondaryFg: '#ffffff',
      accent: '#ffffff',
    },
  },
};

export function getTokens(mode: Mode, theme: Theme): ThemeTokens {
  return TOKENS[mode][theme];
}

/**
 * Default (Plana Light) colors with Tailwind/NativeWind-compatible kebab-case keys.
 * Use in tailwind.config.js theme.extend.colors so classes like bg-background, text-button-primary-fg work.
 */
export const DEFAULT_TAILWIND_COLORS = {
  background: TOKENS.plana.light.background,
  foreground: TOKENS.plana.light.foreground,
  'foreground-muted': TOKENS.plana.light.foregroundMuted,
  'button-primary': TOKENS.plana.light.buttonPrimaryBg,
  'button-primary-fg': TOKENS.plana.light.buttonPrimaryFg,
  'button-secondary': TOKENS.plana.light.buttonSecondaryBg,
  'button-secondary-fg': TOKENS.plana.light.buttonSecondaryFg,
  accent: TOKENS.plana.light.accent,
} as const;
