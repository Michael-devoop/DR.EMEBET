"use client";

import { useEffect } from "react";

const SETTLE_MS = 2500;

export function HashScroll() {
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;

    const id = decodeURIComponent(hash.slice(1));
    let frame = 0;
    let stopped = false;
    let startedAt = 0;

    const jump = () => {
      const target = document.getElementById(id);
      if (!target) return;
      const offset =
        parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      if (Math.abs(window.scrollY - top) > 1) {
        window.scrollTo({ top, behavior: "instant" as ScrollBehavior });
      }
    };

    const tick = () => {
      if (stopped) return;
      jump();
      if (performance.now() - startedAt < SETTLE_MS) {
        frame = window.requestAnimationFrame(tick);
      }
    };

    const start = () => {
      startedAt = performance.now();
      jump();
      frame = window.requestAnimationFrame(tick);
    };

    const stop = () => {
      stopped = true;
      window.cancelAnimationFrame(frame);
    };

    if (document.readyState === "complete") start();
    else window.addEventListener("load", start);

    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    window.addEventListener("keydown", stop);

    return () => {
      stop();
      window.removeEventListener("load", start);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("keydown", stop);
    };
  }, []);

  return null;
}
