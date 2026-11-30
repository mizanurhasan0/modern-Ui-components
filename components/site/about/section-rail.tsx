"use client";

import { useEffect, useState } from "react";
import styles from "./section-rail.module.css";

export type RailItem = {
  /** Id of the section the link scrolls to. */
  id: string;
  label: string;
  icon: "user" | "graph" | "briefcase" | "cap" | "spark" | "window" | "mail";
};

const ICONS = {
  user: <path d="M12 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-7 9a7 7 0 0 1 14 0" />,
  graph: (
    <>
      <circle cx="12" cy="12" r="2.2" />
      <circle cx="12" cy="4.5" r="1.6" />
      <circle cx="18.5" cy="16" r="1.6" />
      <circle cx="5.5" cy="16" r="1.6" />
      <path d="M12 9.8V6.1m1.9 7.1 3.2 1.7m-7 0-3.2 1.7" />
    </>
  ),
  briefcase: <path d="M4 8h16v11H4zM9 8V5h6v3M4 13h16" />,
  cap: <path d="m12 5 10 5-10 5L2 10l10-5Zm-6 7.5V17c0 1.2 2.7 2.5 6 2.5s6-1.3 6-2.5v-4.5" />,
  spark: <path d="m12 3 2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3Z" />,
  window: <path d="M4 5h16v14H4zM4 9h16M7 7h.01M10 7h.01" />,
  mail: <path d="M3 6h18v12H3zm0 1 9 6 9-6" />,
};

/**
 * Fixed icon rail down the left of the page, one link per section. The link for the section being read is
 * marked current, so the rail doubles as a "you are here".
 */
export function SectionRail({ items }: { items: readonly RailItem[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const ids = items.map((item) => item.id).join();

  useEffect(() => {
    const targets = ids
      .split(",")
      .map((id) => document.getElementById(id))
      .filter((target): target is HTMLElement => target !== null);
    if (!targets.length) return;

    let frame = 0;
    // The current section is the last one whose top has passed a line a third of the way down the screen.
    const measure = () => {
      frame = 0;
      const line = window.innerHeight / 3;
      let current = targets[0];
      for (const target of targets) {
        if (target.getBoundingClientRect().top <= line) current = target;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = targets[targets.length - 1];
      setActive(current.id);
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
  }, [ids]);

  return (
    <nav className={styles.rail} aria-label="Page sections">
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} className={styles.link} aria-current={active === item.id ? "true" : undefined}>
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                {ICONS[item.icon]}
              </svg>
              <span className={styles.tip}>{item.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
