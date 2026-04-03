'use client';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { vars } from 'nativewind';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { Platform, View } from 'react-native';
import { getTokens, type Mode, type Theme } from './tokens';

const STORAGE_KEY_THEME = 'plana-theme';
const STORAGE_KEY_MODE = 'plana-mode';

type ThemeModeContextValue = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  mode: Mode;
  setMode: (mode: Mode) => void;
  tokens: ReturnType<typeof getTokens>;
};

const ThemeModeContext = createContext<ThemeModeContextValue | null>(null);

async function readStoredTheme(): Promise<Theme> {
  try {
    const stored = await AsyncStorage.getItem(STORAGE_KEY_THEME);
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    // ignore
  }
  return 'light';
}

async function readStoredMode(): Promise<Mode> {
  try {
    const stored = await AsyncStorage.getItem(STORAGE_KEY_MODE);
    if (stored === 'plana' || stored === 'focus') return stored;
  } catch {
    // ignore
  }
  return 'plana';
}

function applyToDocument(theme: Theme, mode: Mode) {
  if (Platform.OS !== 'web' || typeof document === 'undefined') return;
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.dataset.mode = mode;
}

function setCSSVariables(tokens: ReturnType<typeof getTokens>) {
  if (Platform.OS !== 'web' || typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--background', tokens.background);
  root.style.setProperty('--foreground', tokens.foreground);
  root.style.setProperty('--foreground-muted', tokens.foregroundMuted);
  root.style.setProperty('--button-primary-bg', tokens.buttonPrimaryBg);
  root.style.setProperty('--button-primary-fg', tokens.buttonPrimaryFg);
  root.style.setProperty('--button-secondary-bg', tokens.buttonSecondaryBg);
  root.style.setProperty('--button-secondary-fg', tokens.buttonSecondaryFg);
  root.style.setProperty('--accent', tokens.accent);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('light');
  const [mode, setModeState] = useState<Mode>('plana');

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const storedTheme = await readStoredTheme();
      const storedMode = await readStoredMode();
      if (cancelled) return;
      setThemeState(storedTheme);
      setModeState(storedMode);
      applyToDocument(storedTheme, storedMode);
      setCSSVariables(getTokens(storedMode, storedTheme));
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    applyToDocument(theme, mode);
    AsyncStorage.setItem(STORAGE_KEY_THEME, theme);
    AsyncStorage.setItem(STORAGE_KEY_MODE, mode);
  }, [theme, mode]);

  useEffect(() => {
    setCSSVariables(getTokens(mode, theme));
  }, [theme, mode]);

  const setTheme = useCallback((next: Theme) => setThemeState(next), []);
  const setMode = useCallback((next: Mode) => setModeState(next), []);

  const tokens = useMemo(() => getTokens(mode, theme), [mode, theme]);

  const value = useMemo(
    () => ({ theme, setTheme, mode, setMode, tokens }),
    [theme, setTheme, mode, setMode, tokens],
  );

  const varStyles =
    Platform.OS !== 'web'
      ? vars({
        '--background': tokens.background,
        '--foreground': tokens.foreground,
        '--foreground-muted': tokens.foregroundMuted,
        '--button-primary-bg': tokens.buttonPrimaryBg,
        '--button-primary-fg': tokens.buttonPrimaryFg,
        '--button-secondary-bg': tokens.buttonSecondaryBg,
        '--button-secondary-fg': tokens.buttonSecondaryFg,
        '--accent': tokens.accent,
      })
      : null;

  return (
    <ThemeModeContext.Provider value={value}>
      {Platform.OS === 'web' ? (
        children
      ) : (
        <View style={[varStyles, { flex: 1 }]}>{children}</View>
      )}
    </ThemeModeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeModeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return { theme: ctx.theme, setTheme: ctx.setTheme };
}

export function useMode() {
  const ctx = useContext(ThemeModeContext);
  if (!ctx) throw new Error('useMode must be used within ThemeProvider');
  return { mode: ctx.mode, setMode: ctx.setMode };
}

export function useThemeMode() {
  const ctx = useContext(ThemeModeContext);
  if (!ctx) throw new Error('useThemeMode must be used within ThemeProvider');
  return ctx;
}

export function useThemeTokens() {
  const ctx = useContext(ThemeModeContext);
  if (!ctx) throw new Error('useThemeTokens must be used within ThemeProvider');
  return ctx.tokens;
}

export type { Theme, Mode };
