"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    // Avoid hydration mismatch: render a placeholder with the same dimensions.
    return (
      <button
        aria-hidden
        tabIndex={-1}
        className="inline-grid size-11 shrink-0 place-items-center rounded-full border-[1.5px] border-border bg-card/70 transition-[background-color,border-color] duration-200 ease-out-strong"
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      aria-label={isDark ? "Passer en mode clair" : "Passer en mode sombre"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="group/theme inline-grid size-11 shrink-0 place-items-center rounded-full border-[1.5px] border-border bg-card/70 transition-[transform,background-color,border-color] duration-200 ease-out-strong hover:border-ink hover:bg-card motion-safe:active:scale-[0.93]"
    >
      {isDark ? (
        <Sun className="size-[18px] transition-transform duration-300 ease-spring motion-safe:group-hover/theme:rotate-45" />
      ) : (
        <Moon className="size-[18px] transition-transform duration-300 ease-spring motion-safe:group-hover/theme:-rotate-12" />
      )}
    </button>
  );
}
