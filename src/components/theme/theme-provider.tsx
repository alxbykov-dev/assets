"use client";

import { createContext, useContext, useEffect, useState, useCallback, ReactNode } from "react";

export type ThemeMode = "dark" | "light";
export type ThemeStyle = "gold" | "royal" | "sunset" | "matrix";

interface ThemeState {
  mode: ThemeMode;
  style: ThemeStyle;
  setMode: (m: ThemeMode) => void;
  toggleMode: () => void;
  setStyle: (s: ThemeStyle) => void;
}

const STORAGE_KEY = "daf-theme";

const ThemeContext = createContext<ThemeState | null>(null);

interface StoredTheme {
  mode: ThemeMode;
  style: ThemeStyle;
}

const DEFAULT_THEME: StoredTheme = { mode: "dark", style: "gold" };

function readStored(): StoredTheme {
  if (typeof window === "undefined") return DEFAULT_THEME;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_THEME;
    const parsed = JSON.parse(raw) as Partial<StoredTheme>;
    const mode: ThemeMode = parsed.mode === "light" || parsed.mode === "dark" ? parsed.mode : "dark";
    const style: ThemeStyle = (["gold", "royal", "sunset", "matrix"].includes(parsed.style as string)
      ? parsed.style
      : "gold") as ThemeStyle;
    return { mode, style };
  } catch {
    return DEFAULT_THEME;
  }
}

function writeStored(state: StoredTheme) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

function applyToHtml(state: StoredTheme) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.setAttribute("data-mode", state.mode);
  root.setAttribute("data-style", state.style);
  root.classList.toggle("dark", state.mode === "dark");
  root.style.colorScheme = state.mode;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  // Ленивая инициализация: на SSR вернёт DEFAULT_THEME, на клиенте — из localStorage.
  // Гидратация: inline-скрипт в layout.tsx уже применит тему к <html> до первого React-рендера,
  // поэтому визуального flash не будет, даже если тут состояния разойдутся.
  const [mode, setModeState] = useState<ThemeMode>(() =>
    typeof window === "undefined" ? DEFAULT_THEME.mode : readStored().mode,
  );
  const [style, setStyleState] = useState<ThemeStyle>(() =>
    typeof window === "undefined" ? DEFAULT_THEME.style : readStored().style,
  );

  // Синхронизируем DOM с состоянием (внешняя система)
  useEffect(() => {
    applyToHtml({ mode, style });
  }, [mode, style]);

  const setMode = useCallback((m: ThemeMode) => {
    setModeState(m);
  }, []);

  const toggleMode = useCallback(() => {
    setModeState((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const setStyle = useCallback((s: ThemeStyle) => {
    setStyleState(s);
  }, []);

  // Сохраняем в localStorage при изменении (внешняя система)
  useEffect(() => {
    writeStored({ mode, style });
  }, [mode, style]);

  return (
    <ThemeContext.Provider value={{ mode, style, setMode, toggleMode, setStyle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeState {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    return {
      mode: "dark",
      style: "gold",
      setMode: () => {},
      toggleMode: () => {},
      setStyle: () => {},
    };
  }
  return ctx;
}

/** Стили для превью в переключателе */
export const themeStyles: Array<{
  id: ThemeStyle;
  name: string;
  description: string;
  swatch: { primary: string; accent: string; bg: string };
}> = [
  {
    id: "gold",
    name: "Gold Premium",
    description: "Золото + изумруд — премиум-финанс",
    swatch: { primary: "#c9a45c", accent: "#3d9970", bg: "#1a1d2e" },
  },
  {
    id: "royal",
    name: "Royal Blue",
    description: "Королевский синий + циан",
    swatch: { primary: "#3b82f6", accent: "#06b6d4", bg: "#0f1729" },
  },
  {
    id: "sunset",
    name: "Sunset Coral",
    description: "Коралл + розовый — закат",
    swatch: { primary: "#f97316", accent: "#ec4899", bg: "#2a1820" },
  },
  {
    id: "matrix",
    name: "Matrix Green",
    description: "Неоновый зелёный + лайм",
    swatch: { primary: "#00ff88", accent: "#a3e635", bg: "#0a140a" },
  },
];
