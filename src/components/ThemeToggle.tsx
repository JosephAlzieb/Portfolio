"use client";

import { useEffect, useSyncExternalStore } from "react";
import { HiSun, HiMoon } from "react-icons/hi";
import { getInitialTheme, getNextTheme, type Theme } from "@/lib/theme";

const THEME_STORAGE_KEY = "theme";
const THEME_CHANGE_EVENT = "theme-preference-change";

function subscribeToThemeChanges(callback: () => void) {
  const handleChange = () => callback();
  const colorScheme = window.matchMedia("(prefers-color-scheme: dark)");

  window.addEventListener("storage", handleChange);
  window.addEventListener(THEME_CHANGE_EVENT, handleChange);
  colorScheme.addEventListener("change", handleChange);

  return () => {
    window.removeEventListener("storage", handleChange);
    window.removeEventListener(THEME_CHANGE_EVENT, handleChange);
    colorScheme.removeEventListener("change", handleChange);
  };
}

function getThemeSnapshot(): Theme {
  return getInitialTheme(
    window.localStorage.getItem(THEME_STORAGE_KEY),
    window.matchMedia("(prefers-color-scheme: dark)").matches,
  );
}

function getServerThemeSnapshot(): null {
  return null;
}

/**
 * Dark / Light theme toggle button.
 * Persists preference in localStorage and respects system preference.
 */
export default function ThemeToggle() {
  const theme = useSyncExternalStore<Theme | null>(
    subscribeToThemeChanges,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  useEffect(() => {
    if (!theme) return;
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  if (!theme) return <div className="w-[34px] h-[34px]" />;

  return (
    <button
      onClick={() => {
        window.localStorage.setItem(THEME_STORAGE_KEY, getNextTheme(theme));
        window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
      }}
      className="p-2 rounded-lg hover:bg-card transition-colors text-foreground"
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
    >
      {theme === "dark" ? <HiSun size={18} /> : <HiMoon size={18} />}
    </button>
  );
}
