"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { forwardRef, useCallback, useEffect, useRef, useState, type ComponentProps } from "react";
import NeumorphicNavbar, {
  type NeumorphicNavItem,
  type NeumorphicPalette,
} from "@/components/ui/neumorphic-navbar";
import { contactHref } from "@/lib/portfolio-profile";
import { LabMark, LabWordmark, MailIcon } from "./icons";

const NAV_ITEMS: readonly NeumorphicNavItem[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "work", label: "Work", href: "/#selected-work" },
  { id: "components", label: "Components", href: "/#collection" },
  { id: "about", label: "About", href: "/about" },
  { id: "contact", label: "Contact", href: "/about#contact" },
];

/** Matches the page background so the bar reads as softly raised from it. */
const PALETTE: NeumorphicPalette = {
  surface: "#fafbfc",
  shadow: "#d5d9e2",
  light: "#ffffff",
};

function activeItem(pathname: string) {
  if (pathname.startsWith("/components")) return "components";
  if (pathname.startsWith("/work")) return "work";
  if (pathname.startsWith("/about")) return "about";
  return "home";
}

/** In-page destinations on the home page, in the order they appear. Anything above the first one is "home". */
const HOME_SECTIONS = [
  { id: "work", selector: "#selected-work" },
  { id: "components", selector: "#collection" },
] as const;

/** A section counts as current once its top has passed this line (below the sticky bar, a little into the page). */
const SPY_LINE = 170;
/** After a nav click the page is scrolling on purpose; ignore scroll position this long so the highlight does not flicker. */
const CLICK_LOCK_MS = 1100;

/**
 * Scroll-spy for the home page. The highlighted item follows the section being read, a click highlights its
 * target immediately and holds it while the page scrolls there, and reaching the bottom selects the last section.
 */
function useHomeScrollSpy(enabled: boolean) {
  const [spyId, setSpyId] = useState("home");
  const lockedUntil = useRef(0);
  const settleTimer = useRef<number | null>(null);

  const measure = useCallback(() => {
    let current = "home";
    for (const section of HOME_SECTIONS) {
      const element = document.querySelector(section.selector);
      if (element && element.getBoundingClientRect().top <= SPY_LINE) current = section.id;
    }
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom && window.scrollY > 0) current = HOME_SECTIONS[HOME_SECTIONS.length - 1].id;
    setSpyId(current);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    const schedule = () => {
      if (frame || performance.now() < lockedUntil.current) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        measure();
      });
    };
    // A finished scroll (including the one a nav click starts) hands control back to the page position.
    const release = () => {
      lockedUntil.current = 0;
      schedule();
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("scrollend", release);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scrollend", release);
      if (frame) cancelAnimationFrame(frame);
      if (settleTimer.current !== null) window.clearTimeout(settleTimer.current);
    };
  }, [enabled, measure]);

  const select = useCallback(
    (item: NeumorphicNavItem) => {
      if (!enabled) return;
      if (item.id !== "home" && !HOME_SECTIONS.some((section) => section.id === item.id)) return;
      setSpyId(item.id);
      lockedUntil.current = performance.now() + CLICK_LOCK_MS;
      // Browsers without `scrollend` get the same hand-back from a timer.
      if (settleTimer.current !== null) window.clearTimeout(settleTimer.current);
      settleTimer.current = window.setTimeout(() => {
        lockedUntil.current = 0;
        measure();
      }, CLICK_LOCK_MS);
    },
    [enabled, measure],
  );

  return { spyId, select };
}

/**
 * Nav link that handles in-page destinations on the home page itself ("/#selected-work", and "/" for the top).
 * Leaving it to the router is unreliable: a link whose hash is already in the address bar, or whose section is
 * already partly on screen, can be a no-op. Here every click scrolls to its target (the section's own scroll margin
 * clears the sticky bar, and the global smooth scrolling honours reduced motion) and keeps the address bar honest.
 * Every other link, on every other page, falls through to the normal router link.
 */
const NavLink = forwardRef<HTMLAnchorElement, ComponentProps<typeof Link>>(function NavLink({ href, onClick, ...props }, ref) {
  const pathname = usePathname();
  return (
    <Link
      ref={ref}
      href={href}
      {...props}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        if (pathname !== "/" || typeof href !== "string") return;
        const hash = href.startsWith("/#") ? href.slice(1) : null;
        if (href !== "/" && !hash) return;
        const target = hash ? document.querySelector(hash) : null;
        if (hash && !target) return;
        event.preventDefault();
        if (target) target.scrollIntoView({ block: "start" });
        else window.scrollTo({ top: 0 });
        const url = `${window.location.pathname}${hash ?? ""}`;
        if (url !== `${window.location.pathname}${window.location.hash}`) window.history.pushState(null, "", url);
      }}
    />
  );
});

export function SiteHeader() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const { spyId, select } = useHomeScrollSpy(onHome);
  return (
    <header className="sticky top-0 z-30 bg-transparent py-3">
      <div className="site-container site-header-container">
        <NeumorphicNavbar
          embedded
          palette={PALETTE}
          linkAs={NavLink}
          items={NAV_ITEMS}
          activeId={onHome ? spyId : activeItem(pathname)}
          onNavigate={select}
          brand={<LabWordmark className="w-[118px] sm:w-[148px]" />}
          brandMark={<LabMark className="size-9 sm:size-10" />}
          brandHref="/"
          actionLabel="Email me"
          actionIcon={<MailIcon className="size-4 shrink-0 text-[#2459ed]" />}
          actionHref={contactHref}
          ariaLabel="Main navigation"
        />
      </div>
    </header>
  );
}
