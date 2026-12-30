"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme") as "light" | "dark";
    if (current === "dark" || current === "light") {
      setTheme(current);
    } else {
      setTheme("light");
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("yuvanika_theme", next);
    } catch (e) {
      // Storage restricted
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]"
    >
      {theme === "light" ? (
        <Moon className="h-4 w-4 text-[var(--text-primary)] transition-transform hover:rotate-12" aria-hidden="true" />
      ) : (
        <Sun className="h-4 w-4 text-[#C6F45B] transition-transform hover:rotate-90" aria-hidden="true" />
      )}
    </button>
  );
}
