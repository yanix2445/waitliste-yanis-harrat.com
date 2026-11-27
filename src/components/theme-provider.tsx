"use client";

import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";
import { useEffect, type ComponentProps } from "react";
import { flushSync } from "react-dom";

/**
 * Transitions between light and dark without retinal glare or per-element CSS smearing:
 * - Freezes individual child CSS transitions during commit (better-motion recipe)
 * - Runs a single GPU alpha cross-fade via View Transitions API with asymmetric timing
 *   (faster 340ms dimming to dark; gentler 440ms brightening to light so pupils adapt comfortably)
 * - Falls back to a short bounded root transition when View Transitions API is unavailable
 */
let currentTransitionToken = 0;

export function transitionThemeChange(
  nextTheme: "light" | "dark" | "system",
  setTheme: (theme: string) => void,
) {
  if (typeof document === "undefined" || typeof window === "undefined") {
    setTheme(nextTheme);
    return;
  }

  const root = document.documentElement;
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const wasDark = root.classList.contains("dark");
  const willBeDark = nextTheme === "system" ? systemDark : nextTheme === "dark";

  if (wasDark === willBeDark) {
    setTheme(nextTheme);
    return;
  }

  const token = ++currentTransitionToken;
  const resolvedClass = willBeDark ? "dark" : "light";
  const direction = willBeDark ? "to-dark" : "to-light";
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const commitDomTheme = () => {
    flushSync(() => {
      setTheme(nextTheme);
    });
    root.classList.remove("light", "dark");
    root.classList.add(resolvedClass);
    root.style.colorScheme = resolvedClass;
  };

  type DocumentWithVT = Document & {
    startViewTransition?: (cb: () => void) => { finished: Promise<void> };
  };
  const docWithVT = document as DocumentWithVT;

  if (typeof docWithVT.startViewTransition === "function") {
    root.dataset.themeDirection = direction;
    root.dataset.themeSwitching = "";

    const transition = docWithVT.startViewTransition(() => {
      commitDomTheme();
      void document.body.offsetHeight;
    });

    transition.finished
      .catch(() => {})
      .finally(() => {
        if (token !== currentTransitionToken) return;
        delete root.dataset.themeDirection;
        delete root.dataset.themeSwitching;
      });
    return;
  }

  if (prefersReduced) {
    root.dataset.themeSwitching = "";
    commitDomTheme();
    void document.body.offsetHeight;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        delete root.dataset.themeSwitching;
      });
    });
    return;
  }

  root.dataset.themeFallbackFade = "";
  commitDomTheme();
  window.setTimeout(() => {
    delete root.dataset.themeFallbackFade;
  }, 380);
}

function SystemThemeTransitionListener() {
  const { theme } = useTheme();

  useEffect(() => {
    if (theme !== "system") return;
    const mql = window.matchMedia("(prefers-color-scheme: dark)");

    const onSystemChange = (e: MediaQueryListEvent) => {
      const root = document.documentElement;
      const direction = e.matches ? "to-dark" : "to-light";
      const resolvedClass = e.matches ? "dark" : "light";
      type DocumentWithVT = Document & {
        startViewTransition?: (cb: () => void) => { finished: Promise<void> };
      };
      const docWithVT = document as DocumentWithVT;

      if (typeof docWithVT.startViewTransition === "function") {
        root.dataset.themeDirection = direction;
        root.dataset.themeSwitching = "";
        const vt = docWithVT.startViewTransition(() => {
          root.classList.remove("light", "dark");
          root.classList.add(resolvedClass);
          root.style.colorScheme = resolvedClass;
          void document.body.offsetHeight;
        });
        vt.finished.finally(() => {
          delete root.dataset.themeDirection;
          delete root.dataset.themeSwitching;
        });
      }
    };

    mql.addEventListener("change", onSystemChange);
    return () => mql.removeEventListener("change", onSystemChange);
  }, [theme]);

  return null;
}

export function ThemeProvider({ children, ...props }: ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider {...props}>
      <SystemThemeTransitionListener />
      {children}
    </NextThemesProvider>
  );
}
