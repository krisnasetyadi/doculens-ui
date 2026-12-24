import type { ComponentProps, ReactNode } from "react";
import { ArtBackground } from "@/components/art-background";
import { cn } from "@/lib/utils";
import styles from "./picture-hero.module.css";
import { PointerTilt } from "./pointer-tilt";

/** The size of a pill on one of the dark pictures, on top of its `xl` size. */
export const PICTURE_ACTION = styles.action;

/**
 * The top of a public page: a headline and its buttons on the dark picture, with a drawing beside
 * them that leans towards the mouse. The page's header goes over it (SiteHeader with `overlay`).
 */
export function PictureHero({
  title,
  description,
  actions,
  drawing,
  compact = false,
  className,
  ...props
}: Omit<ComponentProps<"section">, "title" | "children"> & {
  /** Two short lines; the type is as wide as the column. */
  title: ReactNode;
  description: ReactNode;
  actions: ReactNode;
  drawing: ReactNode;
  /** Lower, so the first row of what follows is on the screen too. */
  compact?: boolean;
}) {
  return (
    <section
      data-header-tone="ink"
      aria-labelledby="hero-title"
      className={cn("on-ink frame relative isolate mt-(--frame-gap) bg-ink", className)}
      {...props}
    >
      <ArtBackground
        src="/marketing/light-trails.webp"
        priority
        className="object-[60%_59%] max-md:object-[60%_52%]"
        tintClassName={styles.tint}
      />
      <PointerTilt
        className={cn(
          "mx-auto grid max-w-[calc(600px+2*(var(--page-gutter)-var(--frame-gap)))] items-center gap-8 px-[calc(var(--page-gutter)-var(--frame-gap))] pt-28 pb-11 max-md:max-w-[524px] max-md:gap-7.5 max-md:pt-24.5 max-md:pb-8.5 min-[56.25rem]:max-w-[calc(1480px+2*(var(--page-gutter)-var(--frame-gap)))] min-[56.25rem]:grid-cols-[48fr_52fr] min-[56.25rem]:gap-0 min-[56.25rem]:pt-25 min-[56.25rem]:pb-12",
          compact
            ? "min-[56.25rem]:min-h-[clamp(520px,calc(100svh-250px),760px)]"
            : "min-[56.25rem]:min-h-[clamp(550px,calc(100svh-96px),900px)]",
        )}
      >
        <div>
          <h1 id="hero-title" className="type-display-xl -ml-[0.045em] whitespace-nowrap">
            {title}
          </h1>
          <p className="mt-4.5 max-w-[28em] font-manrope text-base/[1.6] font-medium tracking-[-0.017em] text-pretty text-[#f8faffed] md:mt-6 md:text-lg/[1.6] min-[56.25rem]:text-[clamp(16px,1.23vw,20px)]">
            {description}
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5 md:mt-7 md:gap-3">{actions}</div>
        </div>
        <div className="justify-self-center max-[899px]:-translate-x-[3%]">{drawing}</div>
      </PointerTilt>
    </section>
  );
}

/** The word of the title that carries it, with a hand-drawn stroke under it. */
export function Underlined({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block">
      {children}
      <svg className={styles.underline} viewBox="0 0 276 17" preserveAspectRatio="none" aria-hidden="true">
        <path pathLength="1" d="M4 13 Q117 -1 271 8" />
      </svg>
    </span>
  );
}
