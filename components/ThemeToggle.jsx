"use client";
import { useEffect, useSyncExternalStore } from "react";
import { FaMoon, FaSun } from "react-icons/fa6";

const storageKey = "portfolio-theme";
const themeChangeEvent = "portfolio-theme-change";

function subscribeToTheme(callback) {
  window.addEventListener(themeChangeEvent, callback);
  return () => window.removeEventListener(themeChangeEvent, callback);
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains("theme-light") ? "light" : "dark";
}

function getServerThemeSnapshot() {
  return "dark";
}

function notifyThemeChanged() {
  window.dispatchEvent(new Event(themeChangeEvent));
}

function applyTheme(theme) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.classList.toggle("theme-light", theme === "light");
  root.style.colorScheme = theme;
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getServerThemeSnapshot);

  useEffect(() => {
    let savedTheme;
    try {
      savedTheme = window.localStorage.getItem(storageKey);
    } catch {
      savedTheme = null;
    }
    const nextTheme = savedTheme === "light" ? "light" : "dark";
    applyTheme(nextTheme);
    notifyThemeChanged();
  }, []);

  function toggleTheme() {
    const currentTheme = getThemeSnapshot();
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    try {
      window.localStorage.setItem(storageKey, nextTheme);
    } catch {
      // Theme still applies for this visit if storage is unavailable.
    }
    notifyThemeChanged();
  }

  const nextThemeLabel = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${nextThemeLabel} mode`}
      title={`Switch to ${nextThemeLabel} mode`}
      className="theme-toggle inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-white/15 px-3 text-sm font-medium text-white/75 transition-colors hover:border-cyan-400/50 hover:text-cyan-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
    >
      {theme === "dark" ? <FaSun aria-hidden="true" /> : <FaMoon aria-hidden="true" />}
      <span className="hidden lg:inline">{theme === "dark" ? "Light mode" : "Dark mode"}</span>
    </button>
  );
}
