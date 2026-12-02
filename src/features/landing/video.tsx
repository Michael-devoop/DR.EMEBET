"use client";

import { useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { PauseIcon, PlayIcon } from "./icons";
import { cx } from "./ui";
import styles from "./video.module.css";

const clamp = (value: number) => Math.min(1, Math.max(0, value));

function formatTime(value: number) {
  const total = Number.isFinite(value) ? Math.max(0, Math.floor(value)) : 0;
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export function VideoPlayer({ docked = false }: { docked?: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(18);

  /* 1em = 1% of the player width, so the chrome scales with the flight */
  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(([entry]) => {
      root.style.fontSize = `${entry.contentRect.width / 100}px`;
    });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onPlay = () => setPaused(false);
    const onPause = () => setPaused(true);
    const onTime = () => setTime(video.currentTime);
    const onMeta = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        setDuration(video.duration);
      }
    };

    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    video.addEventListener("timeupdate", onTime);
    video.addEventListener("loadedmetadata", onMeta);

    void video.play().catch(() => setPaused(true));

    return () => {
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("timeupdate", onTime);
      video.removeEventListener("loadedmetadata", onMeta);
    };
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void video.play();
    else video.pause();
  };

  const progress = duration > 0 ? clamp(time / duration) * 100 : 0;

  return (
    <div
      ref={rootRef}
      className={cx(styles.player, paused && styles.paused, docked && styles.docked)}
      onClick={(event) => {
        if ((event.target as HTMLElement).closest("[data-player-control]")) return;
        toggle();
      }}
      data-cursor={paused ? "play" : "pause"}
    >
      <video
        ref={videoRef}
        className={styles.video}
        src="https://res.cloudinary.com/dkceowz64/video/upload/q_auto/v1796193631/dremebet/video/about-hero-video.mp4"
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <span className={styles.frame} aria-hidden="true" />
      <button
        type="button"
        className={styles.toggle}
        aria-label={paused ? "Play video" : "Pause video"}
        onClick={toggle}
      >
        {paused ? <PlayIcon /> : <PauseIcon />}
      </button>
      <div className={styles.bar}>
        <button
          type="button"
          className={styles.barBtn}
          aria-label={paused ? "Play video" : "Pause video"}
          onClick={toggle}
          data-player-control
        >
          {paused ? <PlayIcon /> : <PauseIcon />}
        </button>
        <input
          type="range"
          className={styles.range}
          min={0}
          max={duration}
          step={0.1}
          value={time}
          aria-label="Video progress"
          style={{ "--p": `${progress}%` } as CSSProperties}
          onChange={(event) => {
            const video = videoRef.current;
            const next = Number(event.target.value);
            if (!video) return;
            video.currentTime = next;
            setTime(next);
          }}
          data-player-control
        />
        <span className={styles.time}>
          {formatTime(time)} / {formatTime(duration)}
        </span>
      </div>
    </div>
  );
}

/** Same player, but the wrapper follows the hero slot until it docks in the About column. */
export function VideoFlight({
  heroSlot,
  aboutSlot,
  aboutSection,
}: {
  heroSlot: RefObject<HTMLDivElement | null>;
  aboutSlot: RefObject<HTMLDivElement | null>;
  aboutSection: RefObject<HTMLElement | null>;
}) {
  const layerRef = useRef<HTMLDivElement>(null);
  const [docked, setDocked] = useState(false);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;

    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const lerp = (from: number, to: number, t: number) => from + (to - from) * t;

    let frame = 0;
    let progress: number | null = null;
    let last = "";
    let dockedNow = false;

    const paint = (p: number) => {
      const hero = heroSlot.current;
      const about = aboutSlot.current;
      if (!hero || !about) return;

      const sy = window.scrollY;
      const a = hero.getBoundingClientRect();
      const b = about.getBoundingClientRect();
      const e = p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2;

      const ra = parseFloat(getComputedStyle(hero).borderTopLeftRadius) || 12;
      const rb = parseFloat(getComputedStyle(about).borderTopLeftRadius) || 20;

      const x = lerp(a.left, b.left, e);
      const y = lerp(a.top, b.top, e) + sy;
      const w = lerp(a.width, b.width, e);
      const h = lerp(a.height, b.height, e);

      const heroCard = hero.closest<HTMLElement>("[data-hero-card]");
      const opacity = p > 0 || !heroCard ? 1 : parseFloat(getComputedStyle(heroCard).opacity);

      const key = [x, y, w, h, opacity, ra, rb].map((n) => Math.round(n * 10)).join();
      if (key !== last) {
        last = key;
        layer.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
        layer.style.width = `${w.toFixed(2)}px`;
        layer.style.height = `${h.toFixed(2)}px`;
        layer.style.borderRadius = `${lerp(ra, rb, e).toFixed(2)}px`;
        layer.style.opacity = String(opacity);
      }

      layer.style.visibility = "visible";

      const nextDocked = p > 0.9;
      if (nextDocked !== dockedNow) {
        dockedNow = nextDocked;
        setDocked(nextDocked);
      }
    };

    if (reduced) {
      paint(1);
      const onResize = () => paint(1);
      window.addEventListener("resize", onResize);
      return () => window.removeEventListener("resize", onResize);
    }

    const tick = () => {
      const sy = window.scrollY;
      const about = aboutSlot.current;
      const section = aboutSection.current;

      if (about && section) {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const end = Math.max(
          1,
          Math.min(section.getBoundingClientRect().top + sy, maxScroll),
        );
        const target = Math.min(Math.max(sy / end, 0), 1);

        if (progress === null) progress = target;
        progress += (target - progress) * 0.1;
        if (Math.abs(target - progress) < 0.0005) progress = target;

        paint(progress);
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [heroSlot, aboutSlot, aboutSection]);

  return (
    <div ref={layerRef} className={styles.flight} style={{ visibility: "hidden" }}>
      <VideoPlayer docked={docked} />
    </div>
  );
}
