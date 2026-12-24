"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { BrandLockup } from "@/components/brand-mark";
import { PillLink } from "@/components/pill-link";
import { ThemeToggle } from "@/components/theme-toggle";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuthReady } from "@/hooks/use-auth-ready";
import { BRAND } from "@/lib/brand";
import { cn, getInitials } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth-store";
import { useHeaderState } from "../_hooks/use-header-state";

const NAV_LINKS = [
  { section: "top", href: "/#top", label: "Overview" },
  { section: "sources", href: "/#sources", label: "Sources" },
  { section: "ask", href: "/#ask", label: "Ask" },
  { section: "analysis", href: "/#analysis", label: "Analysis" },
  { section: "pricing", href: "/pricing", label: "Pricing" },
];

/**
 * The header of every public page. On the landing page it floats over the hero picture without a
 * background of its own (`overlay`); once the page moves, and on every other page, it is a bar.
 * It opens with a link past the navigation, so the page gives its <main> the id "main".
 * `currentSection` marks the item on a page that is not made of the landing page's sections.
 */
export function SiteHeader({ overlay = false, currentSection }: { overlay?: boolean; currentSection?: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { scrolled, overInk, atEnd, section } = useHeaderState();
  const current = currentSection ?? section;

  const solid = !overlay || scrolled || menuOpen;
  // Before the page has been measured the overlay header sits on the hero picture, so it starts white.
  const ink = !menuOpen && (overInk || (overlay && !scrolled));

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent | PointerEvent) => {
      if (event instanceof KeyboardEvent) {
        if (event.key !== "Escape") return;
        menuButtonRef.current?.focus();
      } else if (headerRef.current?.contains(event.target as Node)) {
        return;
      }
      setMenuOpen(false);
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", close);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", close);
    };
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className={cn(
        "fixed inset-x-0 top-0 z-50 px-[calc(var(--frame-gap)+7px)] transition-[padding,translate,opacity] duration-300 ease-settle motion-reduce:transition-none md:px-[calc(var(--page-gutter)-24px)]",
        solid ? "pt-2" : "pt-[calc(var(--frame-gap)+8px)] min-[56.3125rem]:pt-[calc(var(--frame-gap)+10px)]",
        ink && "on-ink",
        // Out of the way of the last section, unless someone is using it with the keyboard.
        atEnd && !menuOpen && "not-has-focus-visible:pointer-events-none not-has-focus-visible:-translate-y-26 not-has-focus-visible:opacity-0",
      )}
    >
      <a
        href="#main"
        className="type-label-lg sr-only rounded-full bg-primary text-primary-foreground outline-none focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-10 focus:px-5 focus:py-3 focus:ring-3 focus:ring-highlight"
      >
        Skip to content
      </a>
      <div
        data-solid={solid || undefined}
        className={cn(
          "relative mx-auto grid h-14.5 max-w-[1528px] grid-cols-[1fr_auto] items-center rounded-[18px] px-3 font-manrope transition-[background-color,box-shadow,color] duration-300 ease-settle md:h-16.75 md:grid-cols-[auto_1fr_auto] md:rounded-[22px] md:px-6 min-[65.6875rem]:grid-cols-[1fr_auto_1fr]",
          solid &&
            (ink
              ? "bg-[#0c152ae0] shadow-[inset_0_0_0_1px_#ffffff21,0_9px_30px_#05133221] backdrop-blur-[19px]"
              : "bg-[#fbfbf8ed] shadow-[0_5px_22px_#11223f0d] backdrop-blur-[19px] dark:bg-[#0e1420e6] dark:shadow-[inset_0_0_0_1px_#ffffff14,0_10px_30px_#00000066]"),
        )}
      >
        <Link href="/" aria-label={`${BRAND.name} home`} className="focus-ring flex w-fit rounded-lg py-2">
          <BrandLockup className="text-xl font-[670] tracking-[-0.063em] md:text-[22px] min-[65.6875rem]:text-[25px] min-[103.125rem]:text-[30px]" />
        </Link>

        <nav aria-label="Main" className="hidden justify-self-center md:block">
          <ul className="flex items-center gap-[clamp(16px,2.2vw,22px)] min-[65.6875rem]:gap-[clamp(24px,2.4vw,40px)]">
            {NAV_LINKS.map((link) => (
              <li key={link.section}>
                <NavItem href={link.href} label={link.label} current={current === link.section} />
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center justify-end gap-1 min-[24.375rem]:gap-1.5 md:gap-3">
          <ThemeToggle glyph="next" className="rounded-full text-current pointer-coarse:size-11" />
          <AccountActions solid={solid} ink={ink} />
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="focus-ring -mr-2 grid size-10 cursor-pointer place-content-center justify-items-center gap-1.25 rounded-full md:hidden pointer-coarse:size-11"
          >
            {[menuOpen && "translate-y-[3.25px] rotate-45", menuOpen && "-translate-y-[3.25px] -rotate-45"].map((turned, line) => (
              <span key={line} aria-hidden="true" className={cn("h-[1.5px] w-5.25 bg-current transition-transform duration-300 ease-settle motion-reduce:transition-none", turned)} />
            ))}
          </button>
        </div>

        {menuOpen && (
          <nav
            id="site-menu"
            aria-label="Menu"
            className="absolute inset-x-0 top-[calc(100%+5px)] max-h-[calc(100svh-95px)] animate-in overflow-y-auto rounded-[18px] bg-background px-7 py-3 text-foreground shadow-[0_20px_50px_#10244529] duration-300 fade-in-0 slide-in-from-top-2 motion-reduce:animate-none md:hidden dark:bg-card dark:shadow-overlay"
          >
            <ul className="[&>li+li]:border-t [&>li+li]:border-[#1c2a401f] dark:[&>li+li]:border-border">
              {NAV_LINKS.map((link) => (
                <li key={link.section}>
                  <NavItem href={link.href} label={link.label} current={current === link.section} onNavigate={() => setMenuOpen(false)} large />
                </li>
              ))}
              <MenuAccountLinks />
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}

function NavItem({
  href,
  label,
  current,
  large,
  onNavigate,
}: {
  href: string;
  label: string;
  current: boolean;
  large?: boolean;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href={href}
      aria-current={current ? "location" : undefined}
      onClick={onNavigate}
      className={cn(
        "group focus-ring relative flex items-center rounded-md",
        large
          ? "min-h-14 text-xl font-medium tracking-[-0.035em]"
          : "py-3 text-[13px]/[1.25] font-[550] tracking-[-0.02em] min-[65.6875rem]:text-sm/[1.25] min-[103.125rem]:text-base/[1.25]",
      )}
    >
      {label}
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-1/2 rounded-full bg-current transition-transform duration-200 ease-settle in-[.on-ink]:in-data-solid:bg-signal",
          large ? "-left-3.5 -mt-[3px] size-1.5" : "-left-3 -mt-[2.5px] size-1.25 max-[1050px]:-left-2.25",
          current ? "scale-100" : "scale-0 group-hover:scale-100",
        )}
      />
    </Link>
  );
}

/** Sign In and Get Started, or the way back to the workspace for someone who is signed in. */
function AccountActions({ solid, ink }: { solid: boolean; ink: boolean }) {
  const user = useAuthStore((s) => s.user);
  const authReady = useAuthReady();

  // White on the picture and on the dark bar; on the light bar the button is ink.
  const pill = cn(
    // 36px on a phone as drawn; the ::after brings what a finger can hit to 44px.
    "relative h-9 gap-1.75 px-2.75 text-[11px] min-[24.375rem]:px-3.25 min-[24.375rem]:text-xs md:h-9.75 md:gap-2 md:px-3.25 md:text-[13px] min-[65.6875rem]:h-10.75 min-[65.6875rem]:gap-3.5 min-[65.6875rem]:px-4.75 min-[65.6875rem]:text-sm min-[103.125rem]:h-12 min-[103.125rem]:text-base after:absolute after:inset-x-0 after:-inset-y-1",
    (!solid || ink) && "hover:bg-[#e1ecff] hover:text-[#0a347e]",
  );
  const tone = solid && !ink ? "dark" : "inverse";

  if (!authReady) {
    // The login state is only readable in the browser: hold the buttons' place until then.
    return (
      <div role="status" className="flex items-center gap-1.5 md:gap-3">
        <span className="sr-only">Loading account…</span>
        <Skeleton aria-hidden="true" className="h-5 w-10 rounded-full bg-current/15 max-[359px]:hidden" />
        <Skeleton aria-hidden="true" className="h-9 w-17.5 rounded-full bg-current/15 md:h-9.75 md:w-29 min-[65.6875rem]:h-10.75 min-[65.6875rem]:w-[143px]" />
      </div>
    );
  }

  if (user) {
    const displayName = user.name ?? user.email;
    return (
      <>
        <span title={displayName} className="max-md:hidden">
          <Avatar className="size-8">
            <AvatarFallback className="type-label-sm bg-primary text-primary-foreground">
              {getInitials(displayName) || "U"}
            </AvatarFallback>
          </Avatar>
          <span className="sr-only">Signed in as {displayName}</span>
        </span>
        <PillLink href="/home" tone={tone} size="lg" className={pill}>
          <span className="max-md:hidden">Open workspace</span>
          <span className="md:hidden">Workspace</span>
          <ArrowRight />
        </PillLink>
      </>
    );
  }

  return (
    <>
      <Link
        href="/login"
        className="focus-ring flex min-h-9 items-center rounded-md text-xs font-[550] tracking-[-0.02em] whitespace-nowrap hover:opacity-75 max-[359px]:hidden md:text-[13px] min-[65.6875rem]:text-sm min-[103.125rem]:text-base pointer-coarse:min-h-11"
      >
        Sign In
      </Link>
      <PillLink href="/register" tone={tone} size="lg" className={pill}>
        <span className="max-md:hidden">Get Started</span>
        <span className="md:hidden">Start</span>
        <ArrowRight />
      </PillLink>
    </>
  );
}

/** Get Started in full, and Sign In where the bar has no room for it. */
function MenuAccountLinks() {
  const signedIn = useAuthStore((s) => !!s.user);
  if (signedIn) return null;
  const className = "focus-ring flex min-h-14 items-center rounded-md text-xl font-medium tracking-[-0.035em]";
  return (
    <>
      <li>
        <Link href="/register" className={className}>
          Get Started
        </Link>
      </li>
      <li className="min-[22.5rem]:hidden">
        <Link href="/login" className={className}>
          Sign In
        </Link>
      </li>
    </>
  );
}
