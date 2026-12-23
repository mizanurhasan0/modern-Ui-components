"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Tool } from "./tech-stack-data";

/** Real inline SVG icons for tools not hosted on Simple Icons. */
function customToolIcon(name: string, color: string, className: string): ReactNode | null {
  switch (name) {
    case "VS Code":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`${className} shrink-0`}>
          <path d="M17.5 2.5 21.5 4.4v15.2l-4 1.9L7.4 12 17.5 2.5Z" fill={color} />
          <path d="M17.5 2.5 7.2 12l-3.4 2.7-1.3-.9V10.2l1.3-.9L17.5 2.5Z" fill={color} opacity="0.82" />
          <path d="M17.5 21.5 7.2 12l-3.4-2.7-1.3.9v3.6l1.3.9 13.7 6.8Z" fill={color} opacity="0.65" />
          <path d="M17.5 7.4 11.4 12l6.1 4.6V7.4Z" fill="#fff" />
        </svg>
      );
    case "AWS":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`${className} shrink-0`}>
          <path
            d="M7.2 13.4a3.5 3.5 0 0 1-.5-6.9 4.8 4.8 0 0 1 9.3-1 3.7 3.7 0 0 1 1.4 7.1"
            stroke="#232f3e"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3.5 16.5c4.6 3.1 11.6 3.3 16.4.4"
            stroke={color}
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M17.6 15.8c1.1-.1 2.2.1 2.7.5-.2.9-.7 1.8-1.5 2.4"
            stroke={color}
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "REST API":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke={color}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`${className} shrink-0`}
        >
          <path d="M8 6.5c-1.8 0-2.5.8-2.5 2.3v1.4c0 1-.6 1.8-1.5 1.8.9 0 1.5.8 1.5 1.8v1.4c0 1.5.7 2.3 2.5 2.3" />
          <path d="M16 6.5c1.8 0 2.5.8 2.5 2.3v1.4c0 1 .6 1.8 1.5 1.8-.9 0-1.5.8-1.5 1.8v1.4c0 1.5-.7 2.3-2.5 2.3" />
          <path d="M9.5 12h5" />
          <path d="M12.5 9.5 15 12l-2.5 2.5" />
        </svg>
      );
    case "Zustand":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`${className} shrink-0`}>
          <circle cx="7" cy="7.5" r="2.6" fill={color} />
          <circle cx="17" cy="7.5" r="2.6" fill={color} />
          <circle cx="12" cy="13.2" r="6.8" fill={color} />
          <ellipse cx="12" cy="15" rx="3.1" ry="2.3" fill="#f6e7d8" />
          <circle cx="9.6" cy="11.6" r="0.95" fill="#fff" />
          <circle cx="14.4" cy="11.6" r="0.95" fill="#fff" />
          <ellipse cx="12" cy="14.1" rx="1.15" ry="0.8" fill="#3a2314" />
        </svg>
      );
    default:
      return null;
  }
}

/** A tool's logo from Simple Icons (or an inline brand SVG), falling back to a colored monogram. */
export function TechLogo({ tool, className = "size-[22px]" }: { tool: Tool; className?: string }) {
  const [failed, setFailed] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);

  // An image can fail before hydration attaches onError; catch that case too.
  useEffect(() => {
    const image = imageRef.current;
    if (image?.complete && image.naturalWidth === 0) setFailed(true);
  }, []);

  const custom = customToolIcon(tool.name, tool.color, className);
  if (custom) return custom;

  if (!tool.icon || failed) {
    const mark = tool.mark ?? tool.name.charAt(0);
    return (
      <span
        aria-hidden="true"
        style={{ backgroundColor: tool.color }}
        className={`${className} grid shrink-0 place-items-center rounded-md font-bold text-white ${mark.length > 2 ? "text-[7px]" : "text-[9px]"}`}
      >
        {mark}
      </span>
    );
  }

  return (
    // Tiny external SVG logos; next/image adds nothing here.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={imageRef}
      src={`https://cdn.simpleicons.org/${tool.icon}/${tool.color.slice(1)}`}
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`${className} shrink-0 object-contain`}
    />
  );
}
