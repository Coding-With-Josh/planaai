"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

const STORAGE_KEY_THEME = "plana-theme";
const STORAGE_KEY_MODE = "plana-mode";

export type Theme = "light" | "dark";
export type Mode = "plana" | "focus";

type ThemeModeContextValue = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  mode: Mode;
  setMode: (mode: Mode) => void;
};

const ThemeModeContext = createContext<ThemeModeContextValue | null>(null);

function readStoredTheme(): Theme {
  if (typeof window === "undefined") return "light";
  const stored = window.localStorage.getItem(STORAGE_KEY_THEME);
  if (stored === "light" || stored === "dark") return stored;
  return "light";
}

function readStoredMode(): Mode {
  if (typeof window === "undefined") return "plana";
  const stored = window.localStorage.getItem(STORAGE_KEY_MODE);
  if (stored === "plana" || stored === "focus") return stored;
  return "plana";
}

function applyToDocument(theme: Theme, mode: Mode) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.dataset.mode = mode;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("light");
  const [mode, setModeState] = useState<Mode>("plana");

  useEffect(() => {
    const storedTheme = readStoredTheme();
    const storedMode = readStoredMode();
    /* Sync from localStorage on mount so client state matches saved preference after hydration */
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional: sync external store (localStorage) to state on mount
    setThemeState(storedTheme);
    setModeState(storedMode);
    applyToDocument(storedTheme, storedMode);
  }, []);

  useEffect(() => {
    applyToDocument(theme, mode);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY_THEME, theme);
      window.localStorage.setItem(STORAGE_KEY_MODE, mode);
    }
  }, [theme, mode]);

  const setTheme = useCallback((next: Theme) => setThemeState(next), []);
  const setMode = useCallback((next: Mode) => setModeState(next), []);

  const value = useMemo(
    () => ({ theme, setTheme, mode, setMode }),
    [theme, setTheme, mode, setMode]
  );

  return (
    <ThemeModeContext.Provider value={value}>
      {children}
    </ThemeModeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeModeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return { theme: ctx.theme, setTheme: ctx.setTheme };
}

export function useMode() {
  const ctx = useContext(ThemeModeContext);
  if (!ctx) throw new Error("useMode must be used within ThemeProvider");
  return { mode: ctx.mode, setMode: ctx.setMode };
}

export function useThemeMode() {
  const ctx = useContext(ThemeModeContext);
  if (!ctx) throw new Error("useThemeMode must be used within ThemeProvider");
  return ctx;
}
