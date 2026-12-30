"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import Lenis from "lenis";

type SmoothScrollContextType = {
  lenis: Lenis | null;
  scrollTo: (
    target: string | HTMLElement | number,
    options?: {
      offset?: number;
      duration?: number;
      easing?: (t: number) => number;
      immediate?: boolean;
    },
  ) => void;
};

const SmoothScrollContext = createContext<SmoothScrollContextType>({
  lenis: null,
  scrollTo: () => {},
});

export const useSmoothScroll = () => useContext(SmoothScrollContext);

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const prefersReducedMotionRef = useRef(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let activeInstance: Lenis | null = null;

    const syncMotionPreference = (prefersReducedMotion: boolean) => {
      prefersReducedMotionRef.current = prefersReducedMotion;
      activeInstance?.destroy();
      activeInstance = null;
      lenisRef.current = null;

      if (!prefersReducedMotion) {
        activeInstance = new Lenis({
          autoRaf: true,
          // Keep wheel input frame-based; a duration-based wheel animation feels delayed.
          lerp: 0.09,
          orientation: "vertical",
          gestureOrientation: "vertical",
          smoothWheel: true,
          wheelMultiplier: 0.9,
          touchMultiplier: 2,
          infinite: false,
          autoResize: true,
        });
        lenisRef.current = activeInstance;
      }

      setLenis(activeInstance);
    };

    syncMotionPreference(mediaQuery.matches);
    const handleMotionPreference = (event: MediaQueryListEvent) => {
      syncMotionPreference(event.matches);
    };
    mediaQuery.addEventListener("change", handleMotionPreference);

    return () => {
      activeInstance?.destroy();
      lenisRef.current = null;
      mediaQuery.removeEventListener("change", handleMotionPreference);
    };
  }, []);

  const scrollTo = useCallback(
    (
      target: string | HTMLElement | number,
      options?: {
        offset?: number;
        duration?: number;
        easing?: (t: number) => number;
        immediate?: boolean;
      },
    ) => {
      const activeLenis = lenisRef.current || lenis;
      if (activeLenis) {
        activeLenis.scrollTo(target, {
          duration: 0.7,
          easing: (t) => 1 - Math.pow(1 - t, 3),
          ...options,
          immediate: prefersReducedMotionRef.current || options?.immediate,
        });
        return;
      }

      const behavior = prefersReducedMotionRef.current ? "auto" : "smooth";

      if (typeof target === "string") {
        const el = document.querySelector<HTMLElement>(target);
        if (el) {
          el.scrollIntoView({ behavior, block: "start" });
        }
        return;
      }

      if (typeof target === "number") {
        window.scrollTo({ top: target, behavior });
        return;
      }

      target.scrollIntoView({ behavior, block: "start" });
    },
    [lenis],
  );

  return (
    <SmoothScrollContext.Provider value={{ lenis, scrollTo }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
