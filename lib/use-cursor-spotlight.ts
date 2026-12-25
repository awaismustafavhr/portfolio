"use client";

import { useCallback, useEffect, useRef } from "react";
import type { PointerEvent } from "react";

export function useCursorSpotlight(enabled = true) {
  const frameRef = useRef<number | null>(null);
  const positionRef = useRef({ x: "50%", y: "50%" });
  const elementRef = useRef<HTMLElement | null>(null);

  useEffect(
    () => () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    },
    [],
  );

  return useCallback(
    (event: PointerEvent<HTMLElement>) => {
      if (!enabled || event.pointerType !== "mouse") return;

      const element = event.currentTarget;
      const bounds = element.getBoundingClientRect();
      positionRef.current = {
        x: `${((event.clientX - bounds.left) / bounds.width) * 100}%`,
        y: `${((event.clientY - bounds.top) / bounds.height) * 100}%`,
      };
      elementRef.current = element;

      if (frameRef.current !== null) return;
      frameRef.current = requestAnimationFrame(() => {
        const target = elementRef.current;
        if (target) {
          target.style.setProperty("--spot-x", positionRef.current.x);
          target.style.setProperty("--spot-y", positionRef.current.y);
        }
        frameRef.current = null;
      });
    },
    [enabled],
  );
}
