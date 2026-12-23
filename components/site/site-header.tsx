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
  { id: "about", label: "Portfolio", href: "/about" },
  { id: "contact", label: "Contact", href: "/about#contact" },
];

/** Matches the page background so the bar reads as softly raised from it. */
const PALETTE: NeumorphicPalette = {
  surface: "#fafbfc",
  shadow: "#d5d9e2",
  light: "#ffffff",
};

type PageSpyConfig = {
  fallback: string;
  sections: readonly { id: string; selector: string }[];
};

/** In-page destinations per route, in top-to-bottom order. Anything above the first one uses `fallback`. */
const PAGE_SECTIONS: Readonly<Record<string, PageSpyConfig>> = {
  "/": {
    fallback: "home",
    sections: [
      { id: "work", selector: "#selected-work" },
      { id: "components", selector: "#collection" },
    ],
  },
  "/about": {
    fallback: "about",
    sections: [{ id: "contact", selector: "#contact" }],
  },
};

function activeItem(pathname: string) {
  if (pathname.startsWith("/components")) return "components";
  if (pathname.startsWith("/work")) return "work";
  if (pathname.startsWith("/about")) return "about";
  return "home";
}

/** A section counts as current once its top has passed this line (below the sticky bar, a little into the page). */
const SPY_LINE = 170;
/** After a nav click the page is scrolling on purpose; ignore scroll position this long so the highlight does not flicker. */
const CLICK_LOCK_MS = 1100;

/**
 * Scroll-spy for multi-section routes (`/` and `/about`). The highlighted item follows the section being read,
 * a click highlights its target immediately and holds it while the page scrolls there, hash links (like
 * `/about#contact`) activate immediately on arrival, and reaching the bottom selects the last section.
 */
function usePageScrollSpy(pathname: string) {
  const config = PAGE_SECTIONS[pathname];
  const [spyId, setSpyId] = useState(() => activeItem(pathname));
  const lockedUntil = useRef(0);
  const settleTimer = useRef<number | null>(null);

  const lockForScroll = useCallback((onRelease: () => void) => {
    lockedUntil.current = performance.now() + CLICK_LOCK_MS;
    if (settleTimer.current !== null) window.clearTimeout(settleTimer.current);
    settleTimer.current = window.setTimeout(() => {
      lockedUntil.current = 0;
      onRelease();
    }, CLICK_LOCK_MS);
  }, []);

  const measure = useCallback(() => {
    if (!config) {
      setSpyId(activeItem(pathname));
      return;
    }
    let current = config.fallback;
    for (const section of config.sections) {
      const element = document.querySelector(section.selector);
      if (element && element.getBoundingClientRect().top <= SPY_LINE) current = section.id;
    }
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 32;
    if (atBottom && window.scrollY > 0 && config.sections.length > 0) {
      current = config.sections[config.sections.length - 1].id;
    }
    setSpyId(current);
  }, [config, pathname]);

  useEffect(() => {
    if (!config) return;

    let frame = 0;
    const schedule = () => {
      if (frame || performance.now() < lockedUntil.current) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        measure();
      });
    };

    const syncHash = () => {
      const hash = window.location.hash;
      const matched = hash ? config.sections.find((section) => section.selector === hash) : undefined;
      if (matched) {
        setSpyId(matched.id);
        lockForScroll(measure);
      } else {
        schedule();
      }
    };

    // A finished scroll (including the one a nav click starts) hands control back to the page position.
    const release = () => {
      lockedUntil.current = 0;
      schedule();
    };

    syncHash();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("scrollend", release);
    window.addEventListener("hashchange", syncHash);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scrollend", release);
      window.removeEventListener("hashchange", syncHash);
      if (frame) cancelAnimationFrame(frame);
      if (settleTimer.current !== null) window.clearTimeout(settleTimer.current);
    };
  }, [config, lockForScroll, measure]);

  const select = useCallback(
    (item: NeumorphicNavItem) => {
      setSpyId(item.id);
      lockForScroll(measure);
    },
    [lockForScroll, measure],
  );

  return { activeId: config ? spyId : activeItem(pathname), select };
}

/**
 * Nav link that handles same-page destinations on multi-section routes (such as `/#selected-work`, `/#collection`,
 * `/about#contact`, and top-of-page links `/` or `/about`). Leaving same-page links to the router can be a no-op
 * when the hash is already in the address bar; here every click scrolls reliably and keeps the address bar honest.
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
        if (typeof href !== "string" || !href.startsWith("/")) return;
        const hashIndex = href.indexOf("#");
        const targetPath = (hashIndex === -1 ? href : href.slice(0, hashIndex)) || "/";
        const targetHash = hashIndex === -1 ? "" : href.slice(hashIndex);
        if (targetPath !== pathname) return;
        const target = targetHash ? document.querySelector(targetHash) : null;
        if (targetHash && !target) return;
        event.preventDefault();
        if (target) target.scrollIntoView({ block: "start" });
        else window.scrollTo({ top: 0 });
        const url = `${window.location.pathname}${targetHash}`;
        if (url !== `${window.location.pathname}${window.location.hash}`) window.history.pushState(null, "", url);
      }}
    />
  );
});

export function SiteHeader() {
  const pathname = usePathname();
  const { activeId, select } = usePageScrollSpy(pathname);
  return (
    <header className="sticky top-0 z-30 bg-transparent py-3">
      <div className="site-container site-header-container">
        <NeumorphicNavbar
          embedded
          palette={PALETTE}
          linkAs={NavLink}
          items={NAV_ITEMS}
          activeId={activeId}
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
