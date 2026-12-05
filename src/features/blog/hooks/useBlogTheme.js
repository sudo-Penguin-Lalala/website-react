import { useState, useEffect, useCallback } from "preact/hooks";

const STORAGE_KEY = "nnt:blog_reading_theme";
const THEME_EVENT = "nnt:blog-theme-change";
const THEME_COLORS = {
  light: "#f7f5ef",
  dark: "#101317",
};

export function useBlogTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      const urlParam = new URLSearchParams(window.location.search).get("theme");
      if (urlParam === "light" || urlParam === "dark") return urlParam;
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "light" || saved === "dark") return saved;
      return window.matchMedia?.("(prefers-color-scheme: light)").matches
        ? "light"
        : "dark";
    } catch (err) {
      console.warn("Storage or URL access restricted in useBlogTheme:", err);
      return "dark";
    }
  });

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.style.colorScheme = theme;
      const themeColor = THEME_COLORS[theme] || THEME_COLORS.dark;
      const meta = document.querySelector('meta[name="theme-color"]:not([media])');
      if (meta) meta.setAttribute("content", themeColor);
    }
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (err) {
      console.warn("LocalStorage save failed for blog theme:", err);
    }
  }, [theme]);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const handleThemeSync = (event) => {
      const next = event?.detail;
      if (next === "light" || next === "dark") {
        setTheme((prev) => (prev === next ? prev : next));
      }
    };
    window.addEventListener(THEME_EVENT, handleThemeSync);
    return () => window.removeEventListener(THEME_EVENT, handleThemeSync);
  }, []);

  const toggleTheme = useCallback(() => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: next }));
    }
  }, [theme]);

  return {
    theme,
    toggleTheme,
    isDark: theme === "dark",
  };
}
