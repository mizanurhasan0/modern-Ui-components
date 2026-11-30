"use client";

import { useEffect, useRef } from "react";
import styles from "./component-graph.module.css";

/** Up to this many components sit on each ring around their category's hub. */
const RING_SEATS = 8;
/** Share of a hub's clock that a signal spends travelling along one line. */
const TRAVEL = 0.22;

type Point = { x: number; y: number; phase: number };

type Scene = {
  cx: number;
  cy: number;
  hubs: Point[];
  nodes: (Point & { hub: number })[];
};

/** Points spaced evenly along an ellipse's perimeter (by distance, not by angle, so they do not bunch at the ends). */
function ellipsePoints(count: number, rx: number, ry: number, cx: number, cy: number) {
  const steps = 720;
  const at = (step: number) => {
    const angle = -Math.PI / 2 + (Math.PI * 2 * step) / steps;
    return { x: cx + rx * Math.cos(angle), y: cy + ry * Math.sin(angle) };
  };
  const lengths = [0];
  for (let step = 1; step <= steps; step += 1) {
    const a = at(step - 1);
    const b = at(step);
    lengths.push(lengths[step - 1] + Math.hypot(b.x - a.x, b.y - a.y));
  }
  return Array.from({ length: count }, (_, index) => {
    const goal = (lengths[steps] * index) / count;
    const step = Math.max(1, lengths.findIndex((length) => length >= goal));
    const share = (goal - lengths[step - 1]) / (lengths[step] - lengths[step - 1] || 1);
    const a = at(step - 1);
    const b = at(step);
    return { x: a.x + (b.x - a.x) * share, y: a.y + (b.y - a.y) * share };
  });
}

/** Where the centre, the hubs and the components go on a canvas of this size. */
function layout(counts: readonly number[], width: number, height: number): Scene {
  const cx = width / 2;
  const cy = height / 2;
  // The hubs sit on an ellipse so a wide canvas is used edge to edge.
  const hubs = ellipsePoints(counts.length, Math.min(width * 0.4, height * 0.6), height * 0.33, cx, cy).map(
    (point, index) => ({ ...point, phase: index * 1.3 }),
  );
  // Rings shrink with the canvas so a phone-sized graph keeps its dots apart.
  const scale = Math.min(1, Math.max(0.7, Math.min(width, height) / 470));
  const nodes: Scene["nodes"] = [];
  counts.forEach((count, hub) => {
    for (let seat = 0; seat < count; seat += 1) {
      const ring = Math.floor(seat / RING_SEATS);
      const turn = seat % RING_SEATS;
      const seats = Math.min(RING_SEATS, count - ring * RING_SEATS);
      const angle = (Math.PI * 2 * turn) / seats + ring * 0.39 + hub * 0.7;
      // A few pixels of variation so a ring does not look ruled.
      const radius = (28 + ring * 16 + ((hub * 7 + seat * 13) % 5) - 2) * scale;
      nodes.push({
        hub,
        x: hubs[hub].x + radius * Math.cos(angle),
        y: hubs[hub].y + radius * Math.sin(angle),
        phase: hub * 1.7 + seat * 0.9,
      });
    }
  });
  return { cx, cy, hubs, nodes };
}

/**
 * The collection as a network, drawn on a canvas: the lab at the centre, a hub per category, one dot per
 * component hanging off its hub. Signals travel out from the centre and fan out when they land.
 * It is a picture of the registry and nothing more: the counts come from the data and nothing is measured.
 */
export function ComponentGraph({ counts, total }: { counts: readonly number[]; total: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let scene = layout(counts, 1, 1);
    let width = 0;
    let height = 0;
    let frame = 0;
    let onScreen = true;

    const fit = () => {
      const box = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = box.width;
      height = box.height;
      canvas.width = Math.max(1, Math.round(box.width * ratio));
      canvas.height = Math.max(1, Math.round(box.height * ratio));
      // Draw in CSS pixels whatever the screen density.
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      scene = layout(counts, box.width, box.height);
    };

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height);
      const { cx, cy, hubs, nodes } = scene;

      // Everything breathes a little around its place.
      const sway = (phase: number, amount: number) => [
        Math.sin(time * 0.5 + phase) * amount,
        Math.cos(time * 0.43 + phase * 1.3) * amount,
      ];
      const hubAt = hubs.map((hub) => {
        const [dx, dy] = sway(hub.phase, 0.9);
        return { x: hub.x + dx, y: hub.y + dy };
      });
      const nodeAt = nodes.map((node) => {
        const [dx, dy] = sway(node.phase, 1.7);
        return { x: node.x + dx, y: node.y + dy };
      });

      // Lines first.
      context.lineWidth = 1;
      context.strokeStyle = "rgba(36, 89, 237, 0.2)";
      context.beginPath();
      for (const hub of hubAt) {
        context.moveTo(cx, cy);
        context.lineTo(hub.x, hub.y);
      }
      context.stroke();
      context.strokeStyle = "rgba(36, 89, 237, 0.12)";
      context.beginPath();
      nodes.forEach((node, index) => {
        context.moveTo(hubAt[node.hub].x, hubAt[node.hub].y);
        context.lineTo(nodeAt[index].x, nodeAt[index].y);
      });
      context.stroke();

      // Each hub keeps its own clock. A signal leaves the centre, and when it lands the hub sends one down
      // every line to its components, which light up as they arrive.
      const ease = (progress: number) => progress * progress * (3 - 2 * progress);
      const pulses: { x: number; y: number }[] = [];
      const hubGlow = hubs.map(() => 0);
      const nodeGlow = nodes.map(() => 0);
      hubs.forEach((_, hub) => {
        const at = hubAt[hub];
        const cycle = 6 + (hub % 4) * 0.9;
        const clock = (time / cycle + hub * 0.382) % 1;
        if (clock < TRAVEL) {
          const share = ease(clock / TRAVEL);
          pulses.push({ x: cx + (at.x - cx) * share, y: cy + (at.y - cy) * share });
          return;
        }
        hubGlow[hub] = clock < TRAVEL * 1.3 ? 1 - (clock - TRAVEL) / (TRAVEL * 0.3) : 0;
        if (clock >= TRAVEL * 2.3) return;
        const share = clock < TRAVEL * 2 ? ease((clock - TRAVEL) / TRAVEL) : 1;
        nodes.forEach((node, index) => {
          if (node.hub !== hub) return;
          const to = nodeAt[index];
          pulses.push({ x: at.x + (to.x - at.x) * share, y: at.y + (to.y - at.y) * share });
          nodeGlow[index] = clock < TRAVEL * 2 ? 0 : 1 - (clock - TRAVEL * 2) / (TRAVEL * 0.3);
        });
      });

      context.save();
      context.shadowColor = "rgba(36, 89, 237, 0.55)";
      context.shadowBlur = 6;
      context.fillStyle = "#2459ed";
      for (const pulse of pulses) {
        context.beginPath();
        context.arc(pulse.x, pulse.y, 2.3, 0, Math.PI * 2);
        context.fill();
      }
      context.restore();

      // Dots: a white rim keeps touching dots apart.
      context.lineWidth = 1;
      context.strokeStyle = "#fff";
      nodes.forEach((_, index) => {
        const glow = nodeGlow[index];
        context.beginPath();
        context.arc(nodeAt[index].x, nodeAt[index].y, 2.4 + glow * 1.8, 0, Math.PI * 2);
        context.fillStyle = `rgba(36, 89, 237, ${0.5 + glow * 0.5})`;
        context.fill();
        context.stroke();
      });
      hubs.forEach((_, hub) => {
        context.beginPath();
        context.arc(hubAt[hub].x, hubAt[hub].y, 4 + hubGlow[hub] * 1.5, 0, Math.PI * 2);
        context.fillStyle = "#2459ed";
        context.fill();
        context.stroke();
      });

      // The lab itself.
      context.beginPath();
      context.arc(cx, cy, 11, 0, Math.PI * 2);
      context.strokeStyle = "rgba(36, 89, 237, 0.3)";
      context.stroke();
      context.beginPath();
      context.arc(cx, cy, 5.5, 0, Math.PI * 2);
      context.fillStyle = "#111318";
      context.fill();
    };

    // Time only advances while the graph is on screen, so coming back to it never jumps.
    let clock = 0;
    let previous = 0;
    const tick = (now: number) => {
      if (previous) clock += Math.min(0.05, (now - previous) / 1000);
      previous = now;
      draw(clock);
      frame = requestAnimationFrame(tick);
    };
    // Off screen, in a hidden tab, or with reduced motion the graph holds still: on the frame it stopped at,
    // or on a fixed frame with its signals mid-flight.
    const sync = () => {
      const animate = onScreen && !document.hidden && !reducedMotion.matches;
      if (animate) {
        if (frame) return;
        previous = 0;
        frame = requestAnimationFrame(tick);
        return;
      }
      cancelAnimationFrame(frame);
      frame = 0;
      draw(reducedMotion.matches ? 3.1 : clock);
    };

    fit();
    sync();
    const resize = new ResizeObserver(() => {
      fit();
      sync();
    });
    resize.observe(canvas);
    const intersection = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });
    intersection.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    reducedMotion.addEventListener("change", sync);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reducedMotion.removeEventListener("change", sync);
    };
  }, [counts]);

  return (
    <canvas
      ref={canvasRef}
      className={styles.canvas}
      role="img"
      aria-label={`A network of ${total} components grouped under ${counts.length} categories.`}
    />
  );
}
