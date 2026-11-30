"use client";

import { useEffect, useState } from "react";
import styles from "./scroll-ring.module.css";

const CIRCUMFERENCE = 2 * Math.PI * 28;

/**
 * How far down the page the reader is, as a ring with a percentage. Pressing it returns to the top.
 * It stays hidden until there is a page above to go back to, and again over the site footer, where it
 * would sit on the footer's own links.
 */
export function ScrollRing() {
  const [progress, setProgress] = useState(0);
  const [overFooter, setOverFooter] = useState(false);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const range = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const observer = new IntersectionObserver(([entry]) => setOverFooter(entry.isIntersecting));
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const shown = progress > 0.02 && !overFooter;

  return (
    <button
      type="button"
      className={styles.ring}
      data-shown={shown ? "true" : undefined}
      onClick={() => window.scrollTo({ top: 0 })}
      aria-label="Back to top"
    >
      <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
        <circle className={styles.track} cx="32" cy="32" r="28" />
        <circle
          className={styles.bar}
          cx="32"
          cy="32"
          r="28"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
        />
      </svg>
      <span className={styles.text} aria-hidden="true">
        {Math.round(progress * 100)}
        <i>%</i>
      </span>
    </button>
  );
}
