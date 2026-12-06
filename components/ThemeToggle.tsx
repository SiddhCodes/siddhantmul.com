"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";

function resolveTheme(): Theme {
  const attr = document.documentElement.dataset.theme;
  if (attr === "dark" || attr === "light") {
    return attr;
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const sync = () => setTheme(resolveTheme());
    sync();

    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const toggle = () => {
    const current = theme ?? resolveTheme();
    const next: Theme = current === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      window.localStorage.setItem("theme", next);
    } catch {
      // ignore storage errors
    }
    setTheme(next);
  };

  const isDark = theme === "dark";
  const label = theme === null ? "Theme" : isDark ? "Light" : "Dark";
  const ariaLabel =
    theme === null
      ? "Toggle color theme"
      : isDark
        ? "Switch to light mode"
        : "Switch to dark mode";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={ariaLabel}
      className="dock-item dock-theme-btn"
    >
      {isDark ? (
        <Sun size={18} strokeWidth={1.3} aria-hidden="true" />
      ) : (
        <Moon size={18} strokeWidth={1.3} aria-hidden="true" />
      )}
      <span className="dock-label">{label}</span>
    </button>
  );
}
