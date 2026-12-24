"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "dark" | "light";
const STORAGE_KEY = "ahsan-portfolio-theme";
const THEME_EVENT = "portfolio-theme-change";

function getTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function getServerTheme(): Theme {
  return "dark";
}

function subscribe(onChange: () => void) {
  window.addEventListener(THEME_EVENT, onChange);
  return () => window.removeEventListener(THEME_EVENT, onChange);
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.classList.toggle("dark", theme === "dark");
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // The toggle still works when browser storage is unavailable.
  }
  window.dispatchEvent(new Event(THEME_EVENT));
}

export default function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme);
  const nextTheme = theme === "dark" ? "light" : "dark";
  const label = `Switch to ${nextTheme} mode`;

  useEffect(() => {
    const themeColor = document.querySelector('meta[name="theme-color"]');
    themeColor?.setAttribute("content", theme === "dark" ? "#080d19" : "#f8faff");
  }, [theme]);

  return (
    <button
      type="button"
      onClick={() => applyTheme(getTheme() === "dark" ? "light" : "dark")}
      aria-label={label}
      title={label}
      className={`inline-flex shrink-0 items-center justify-center rounded-full border border-theme-interaction/[0.08] bg-theme-interaction/[0.03] text-theme-secondary hover:text-theme-accent hover:bg-theme-interaction/[0.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 transition-colors cursor-pointer ${compact ? "w-9 h-9" : "w-10 h-10"}`}
    >
      {/* CSS chooses the right icon even before React hydrates. */}
      <Sun aria-hidden="true" className="w-4 h-4 light:hidden" />
      <Moon aria-hidden="true" className="hidden w-4 h-4 light:block" />
    </button>
  );
}
