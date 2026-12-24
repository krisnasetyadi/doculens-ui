"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Database, History, House, LogIn, MessageCircle, Tag, type LucideIcon } from "lucide-react";
import { LogoGlyph } from "@/components/brand-mark";
import { pillVariants } from "@/components/pill";
import { PillLink } from "@/components/pill-link";
import { getAuthToken } from "@/lib/auth-token";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { PaperDrawing } from "./paper-drawing";
import { PICTURE_ACTION, PictureHero, Underlined } from "./picture-hero";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

interface Destination {
  href: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

const MEMBER_DESTINATIONS: Destination[] = [
  { href: "/home", icon: MessageCircle, title: "Workspace", description: "Ask questions across your documents." },
  { href: "/sources", icon: Database, title: "Sources", description: "Manage files, databases, and chat logs." },
  { href: "/history", icon: History, title: "History", description: "Pick up a past conversation." },
];

const GUEST_DESTINATIONS: Destination[] = [
  { href: "/#ask", icon: MessageCircle, title: "How it works", description: `See what ${BRAND.name} can do.` },
  { href: "/pricing", icon: Tag, title: "Pricing", description: "Compare plans and limits." },
  { href: "/login", icon: LogIn, title: "Sign In", description: "Open your workspace." },
];

/** The page for an address that does not exist: the landing page's hero, with a drawing of the page
 * that could not be found, and real next steps. Whether there is a session is only readable in the
 * browser, so the actions stay hidden until mounted instead of flashing the wrong destination. */
export function NotFoundPage() {
  const router = useRouter();
  const [loggedIn, setLoggedIn] = useState<boolean | null>(null);
  const [canGoBack, setCanGoBack] = useState(false);

  useEffect(() => {
    setLoggedIn(getAuthToken() !== null);
    setCanGoBack(window.history.length > 1);
  }, []);

  const destinations = loggedIn ? MEMBER_DESTINATIONS : GUEST_DESTINATIONS;
  const untilKnown = loggedIn === null && "invisible";

  return (
    <div data-public-theme="" className="min-h-screen bg-background text-foreground">
      <SiteHeader overlay currentSection="" />

      <main id="main" tabIndex={-1} className="outline-none">
        <PictureHero
          compact
          title={
            <>
              This page
              <br />
              doesn’t <Underlined>exist.</Underlined>
            </>
          }
          description="The link may be broken, or the page may have moved. Head back to a place you know."
          actions={
            <>
              <PillLink href={loggedIn ? "/home" : "/"} tone="inverse" size="xl" className={cn(untilKnown, PICTURE_ACTION)}>
                <House />
                {loggedIn ? "Open workspace" : "Go to the home page"}
              </PillLink>
              {canGoBack && (
                <button
                  type="button"
                  onClick={() => router.back()}
                  className={cn(pillVariants({ tone: "outline", size: "xl" }), "border-white/30 bg-white/8 backdrop-blur-[18px]", PICTURE_ACTION)}
                >
                  <ArrowLeft />
                  Go back
                </button>
              )}
            </>
          }
          drawing={
            <PaperDrawing
              owner={
                <>
                  <LogoGlyph />
                  {BRAND.name}
                </>
              }
              kind="Error 404"
              title="Page not found"
              heading="Search result"
              before="We looked for this page and could not find it."
              after="The rest of the site is where you left it."
              passage={
                <>
                  No page at <mark>this address</mark>
                </>
              }
              location="p.404"
              pageNumber="404"
              question="Where is this page?"
              answer="Not in any source."
            />
          }
        />

        <section
          aria-labelledby="destinations-title"
          className={cn(
            "page-width grid gap-y-7 pt-[clamp(52px,5.4vw,104px)] pb-[clamp(60px,6.4vw,128px)] min-[56.25rem]:grid-cols-[48fr_52fr]",
            untilKnown,
          )}
        >
          <h2 id="destinations-title" className="type-display-lg text-balance">
            {loggedIn ? "Jump back in." : `Explore ${BRAND.name}.`}
          </h2>
          <ul className="border-b border-hairline">
            {destinations.map(({ href, icon: Icon, title, description }) => (
              <li key={href} className="border-t border-hairline">
                <Link
                  href={href}
                  className="group focus-ring grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1.5 py-[clamp(18px,1.7vw,32px)] transition-colors duration-150 hover:text-link sm:grid-cols-[1fr_1fr_auto]"
                >
                  <span className="flex items-center gap-[0.52em] font-manrope text-[clamp(22px,1.9vw,34px)]/[1.2] font-[540] tracking-[-0.045em]">
                    <Icon aria-hidden="true" className="size-[0.95em] shrink-0 stroke-[1.55] text-[#194984] dark:text-link" />
                    {title}
                  </span>
                  <span className="type-body-md text-muted-foreground max-sm:col-start-1 max-sm:row-start-2">{description}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-6 stroke-[1.55] transition-transform duration-300 ease-settle group-hover:translate-x-0.5 group-hover:-translate-y-0.5 max-sm:row-span-2"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
