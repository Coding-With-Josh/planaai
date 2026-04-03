/**
 * Theme colors for Tailwind/NativeWind.
 * Uses CSS variables so bg-background, text-foreground, etc. update with theme/mode on web.
 * Fallback hex = Plana Light (for native where var() may not resolve).
 */
const fallbacks = {
  background: '#ffffff',
  foreground: '#171717',
  'foreground-muted': '#737373',
  'button-primary': '#000000',
  'button-primary-fg': '#ffffff',
  'button-secondary': '#f5f5f5',
  'button-secondary-fg': '#171717',
  accent: '#000000',
};

module.exports = {
  background: 'var(--background, ' + fallbacks.background + ')',
  foreground: 'var(--foreground, ' + fallbacks.foreground + ')',
  'foreground-muted': 'var(--foreground-muted, ' + fallbacks['foreground-muted'] + ')',
  'button-primary': 'var(--button-primary-bg, ' + fallbacks['button-primary'] + ')',
  'button-primary-fg': 'var(--button-primary-fg, ' + fallbacks['button-primary-fg'] + ')',
  'button-secondary': 'var(--button-secondary-bg, ' + fallbacks['button-secondary'] + ')',
  'button-secondary-fg': 'var(--button-secondary-fg, ' + fallbacks['button-secondary-fg'] + ')',
  accent: 'var(--accent, ' + fallbacks.accent + ')',
};
