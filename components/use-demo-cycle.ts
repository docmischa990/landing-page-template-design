"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** Animated examples stop when offscreen, hidden, or paused. Manual steps still work. */
export function useDemoCycle(count: number, interval: number, paused: boolean) {
  const ref = useRef<HTMLElement>(null);
  const [phase, setPhase] = useState(0);
  const holdUntil = useRef(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || paused) return;
    let visible = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    const timer = window.setInterval(() => {
      if (visible && !document.hidden && Date.now() >= holdUntil.current) {
        setPhase((current) => (current + 1) % count);
      }
    }, interval);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [count, interval, paused]);

  const next = useCallback(() => {
    holdUntil.current = Date.now() + 7000;
    setPhase((current) => (current + 1) % count);
  }, [count]);

  return { ref, phase, next };
}
