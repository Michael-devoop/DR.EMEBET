"use client";

import { useEffect, useState, type RefObject } from "react";

export const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  return reduced;
}

export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const list = window.matchMedia(query);
    const sync = () => setMatches(list.matches);
    sync();
    list.addEventListener("change", sync);
    return () => list.removeEventListener("change", sync);
  }, [query]);

  return matches;
}

export function useInView<T extends Element>(
  ref: RefObject<T | null>,
  { threshold = 0.15, once = true }: { threshold?: number; once?: boolean } = {},
) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (typeof IntersectionObserver === "undefined") {
      const timer = window.setTimeout(() => setInView(true), 0);
      return () => window.clearTimeout(timer);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            setInView(false);
          }
        }
      },
      { threshold },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, threshold, once]);

  return inView;
}

export function useCountUp(target: number, active: boolean, suffix = "") {
  const reduced = usePrefersReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active || reduced) return;

    const duration = 1800;
    const start = performance.now();
    let frame = 0;

    const step = (now: number) => {
      const progress = clamp01((now - start) / duration);
      const eased = 1 - (1 - progress) ** 3;
      setValue(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [active, target, reduced]);

  const shown = reduced && active ? target : value;
  return `${shown.toLocaleString("en-US")}${suffix}`;
}

/** Publishes the sticky header height to CSS and tracks its scrolled state. */
export function useHeaderState<T extends HTMLElement>(ref: RefObject<T | null>) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const header = ref.current;
    if (!header) return;

    const root = document.documentElement;
    const syncHeight = () =>
      root.style.setProperty("--header-h", `${header.offsetHeight}px`);
    const syncShadow = () => setScrolled(window.scrollY > 10);

    syncHeight();
    syncShadow();
    window.addEventListener("resize", syncHeight);
    window.addEventListener("scroll", syncShadow, { passive: true });
    return () => {
      window.removeEventListener("resize", syncHeight);
      window.removeEventListener("scroll", syncShadow);
    };
  }, [ref]);

  return scrolled;
}

/** Gently scales an element from `from` down to 1 while it crosses the viewport. */
export function useScaleOnEnter<T extends HTMLElement>(
  ref: RefObject<T | null>,
  from = 1.12,
) {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element || reduced) return;

    let frame = 0;

    const tick = () => {
      const rect = element.getBoundingClientRect();
      const viewport = window.innerHeight;

      if (rect.bottom > -200 && rect.top < viewport + 200) {
        const progress = clamp01((viewport - rect.top) / (viewport + rect.height));
        element.style.scale = (from + (1 - from) * progress).toFixed(4);
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [ref, from, reduced]);
}

/** Pointer-following translate used on primary actions. */
export function useMagnetic<T extends HTMLElement>(ref: RefObject<T | null>) {
  const fine = useMediaQuery("(pointer: fine)");
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element || !fine || reduced) return;

    element.classList.add("isMagnetic");
    let frame = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const step = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      element.style.translate = `${currentX.toFixed(2)}px ${currentY.toFixed(2)}px`;
      if (Math.abs(targetX - currentX) > 0.1 || Math.abs(targetY - currentY) > 0.1) {
        frame = requestAnimationFrame(step);
      } else {
        frame = 0;
      }
    };

    const kick = () => {
      if (!frame) frame = requestAnimationFrame(step);
    };

    const onMove = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      targetX = (event.clientX - (rect.left + rect.width / 2)) * 0.16;
      targetY = (event.clientY - (rect.top + rect.height / 2)) * 0.16;
      kick();
    };
    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      kick();
    };

    element.addEventListener("pointermove", onMove);
    element.addEventListener("pointerleave", onLeave);
    return () => {
      element.removeEventListener("pointermove", onMove);
      element.removeEventListener("pointerleave", onLeave);
      element.classList.remove("isMagnetic");
      element.style.translate = "";
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ref, fine, reduced]);
}

/**
 * Splits a heading into masked words and staggers them in once visible.
 * Works on any text nodes inside the element (including <em> parts).
 */
export function useSplitReveal<T extends HTMLElement>(ref: RefObject<T | null>) {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const root = ref.current;
    if (!root || reduced) return;
    if (typeof IntersectionObserver === "undefined") return;

    if (root.dataset.split !== "1") {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      const textNodes: Text[] = [];
      while (walker.nextNode()) {
        const node = walker.currentNode as Text;
        if (node.nodeValue?.trim()) textNodes.push(node);
      }

      for (const node of textNodes) {
        const fragment = document.createDocumentFragment();
        for (const part of (node.nodeValue ?? "").split(/(\s+)/)) {
          if (!part) continue;
          if (/^\s+$/.test(part)) {
            fragment.appendChild(document.createTextNode(" "));
            continue;
          }
          const mask = document.createElement("span");
          mask.className = "sw";
          const inner = document.createElement("span");
          inner.className = "swI";
          inner.textContent = part;
          mask.appendChild(inner);
          fragment.appendChild(mask);
        }
        node.parentNode?.replaceChild(fragment, node);
      }
      root.dataset.split = "1";
    }

    const stagger = () => {
      const words = Array.from(root.querySelectorAll<HTMLElement>(".swI"));
      let lineTop: number | null = null;
      let line = -1;
      let column = 0;

      for (const word of words) {
        const top = Math.round(word.getBoundingClientRect().top);
        if (lineTop === null || Math.abs(top - lineTop) > 2) {
          lineTop = top;
          line += 1;
          column = 0;
        }
        word.style.setProperty("--d", `${(line * 0.12 + column * 0.045).toFixed(3)}s`);
        column += 1;
      }
    };

    stagger();
    if (document.fonts?.ready) void document.fonts.ready.then(stagger);

    root.classList.add("isSplit");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            root.classList.add("isSplitIn");
            observer.disconnect();
          }
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(root);

    return () => observer.disconnect();
  }, [ref, reduced]);
}

