"use client";

import {
  useEffect,
  useRef,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type HTMLAttributes,
  type LiHTMLAttributes,
  type ReactNode,
} from "react";
import { useInView, useMagnetic, useMediaQuery } from "./hooks";
import styles from "./ui.module.css";

export const cx = (...values: Array<string | false | null | undefined>) =>
  values.filter(Boolean).join(" ");

type RevealProps = {
  delay?: number;
  from?: "left" | "right";
  className?: string;
  children?: ReactNode;
  style?: CSSProperties;
};

function revealClass(from: "left" | "right" | undefined, className?: string) {
  return cx(
    "reveal",
    from === "left" && "revealLeft",
    from === "right" && "revealRight",
    className,
  );
}

function revealStyle(delay: number, style?: CSSProperties) {
  return { "--delay": `${delay}s`, ...style } as CSSProperties;
}

export function Reveal({
  delay = 0,
  from,
  className,
  style,
  children,
  ...rest
}: RevealProps & HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInView(ref);

  return (
    <div
      ref={ref}
      className={revealClass(from, className)}
      data-visible={visible}
      style={revealStyle(delay, style)}
      {...rest}
    >
      {children}
    </div>
  );
}

export function RevealP({
  delay = 0,
  from,
  className,
  style,
  children,
  ...rest
}: RevealProps & HTMLAttributes<HTMLParagraphElement>) {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const visible = useInView(ref);

  return (
    <p
      ref={ref}
      className={revealClass(from, className)}
      data-visible={visible}
      style={revealStyle(delay, style)}
      {...rest}
    >
      {children}
    </p>
  );
}

export function RevealH2({
  delay = 0,
  from,
  className,
  style,
  children,
  ...rest
}: RevealProps & HTMLAttributes<HTMLHeadingElement>) {
  const ref = useRef<HTMLHeadingElement | null>(null);
  const visible = useInView(ref);

  return (
    <h2
      ref={ref}
      className={revealClass(from, className)}
      data-visible={visible}
      style={revealStyle(delay, style)}
      {...rest}
    >
      {children}
    </h2>
  );
}

export function RevealLi({
  delay = 0,
  from,
  className,
  style,
  children,
  ...rest
}: RevealProps & LiHTMLAttributes<HTMLLIElement>) {
  const ref = useRef<HTMLLIElement | null>(null);
  const visible = useInView(ref);

  return (
    <li
      ref={ref}
      className={revealClass(from, className)}
      data-visible={visible}
      style={revealStyle(delay, style)}
      {...rest}
    >
      {children}
    </li>
  );
}

export function RevealButton({
  delay = 0,
  from,
  className,
  style,
  children,
  ...rest
}: RevealProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const visible = useInView(ref);

  return (
    <button
      ref={ref}
      className={revealClass(from, className)}
      data-visible={visible}
      style={revealStyle(delay, style)}
      {...rest}
    >
      {children}
    </button>
  );
}

export function SectionLabel({
  index,
  children,
  light = false,
  animated = true,
}: {
  index: string;
  children: ReactNode;
  light?: boolean;
  animated?: boolean;
}) {
  const content = (
    <>
      <span>{index}</span>
      <span className="sectionLabelSep">|</span>
      <span>{children}</span>
    </>
  );
  const className = cx("sectionLabel", light && "sectionLabelLight");

  return animated ? (
    <RevealP className={className}>
      {content}
    </RevealP>
  ) : (
    <p className={className}>{content}</p>
  );
}

type ActionExtras = {
  size?: "md" | "lg";
  icon: ReactNode;
  className?: string;
  children: ReactNode;
};

function actionClasses(size: "md" | "lg", className?: string) {
  return cx("btn", size === "lg" && "btnLg", className);
}

function actionIcon(size: "md" | "lg", icon: ReactNode) {
  return (
    <span className={cx("btnIcon", size === "lg" && "btnIconLg")} aria-hidden="true">
      {icon}
    </span>
  );
}

export function ActionLink({
  size = "md",
  icon,
  className,
  children,
  ...props
}: ActionExtras & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const ref = useRef<HTMLAnchorElement | null>(null);
  useMagnetic(ref);

  return (
    <a ref={ref} className={actionClasses(size, className)} {...props}>
      <span>{children}</span>
      {actionIcon(size, icon)}
    </a>
  );
}

export function ActionButton({
  size = "md",
  icon,
  className,
  children,
  type = "button",
  ...props
}: ActionExtras & ButtonHTMLAttributes<HTMLButtonElement>) {
  const ref = useRef<HTMLButtonElement | null>(null);
  useMagnetic(ref);

  return (
    <button ref={ref} type={type} className={actionClasses(size, className)} {...props}>
      <span>{children}</span>
      {actionIcon(size, icon)}
    </button>
  );
}

/** Difference-blend cursor that morphs into a labelled disc on interactive targets. */
export function Cursor() {
  const fine = useMediaQuery("(pointer: fine)");
  const ref = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const dot = ref.current;
    const label = labelRef.current;
    if (!fine || !dot || !label) return;

    document.documentElement.classList.add("hasCursor");

    let pointerX = window.innerWidth / 2;
    let pointerY = window.innerHeight / 2;
    let currentX = pointerX;
    let currentY = pointerY;
    let frame = 0;

    const tick = () => {
      currentX += (pointerX - currentX) * 0.2;
      currentY += (pointerY - currentY) * 0.2;
      dot.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
      frame = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      dot.dataset.visible = "true";

      const target = (event.target as Element | null)?.closest<HTMLElement>("[data-cursor]");
      const text = target?.dataset.cursor ?? "";
      if (label.textContent !== text) label.textContent = text;
      dot.dataset.labelled = String(Boolean(text));
    };

    const onLeave = () => {
      dot.dataset.visible = "false";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    frame = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.documentElement.classList.remove("hasCursor");
      cancelAnimationFrame(frame);
    };
  }, [fine]);

  if (!fine) return null;

  return (
    <div ref={ref} className={styles.cursor} aria-hidden="true">
      <span ref={labelRef} className={styles.cursorLabel} />
    </div>
  );
}
