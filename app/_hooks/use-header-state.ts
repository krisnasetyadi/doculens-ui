import { useEffect, useState } from "react";

export interface HeaderState {
  /** The page has moved, so the header needs its own background to stay readable. */
  scrolled: boolean;
  /** The section under the header is a dark picture (`data-header-tone="ink"`). */
  overInk: boolean;
  /** The last section (`data-header-hides`) has nearly reached the header, which then steps aside. */
  atEnd: boolean;
  /** The id of the section being read, for the current item in the navigation. */
  section: string | null;
}

/** How far from the top the header's middle sits, in pixels. */
const HEADER_LINE = 44;
/** How close the top of the last section comes before the header steps aside, in pixels. */
const HIDE_LINE = 120;

/**
 * Follows the page under a fixed header. Sections opt in with attributes: `data-header-tone="ink"`
 * for a dark picture, `data-nav-section` with an id for one that has an item in the navigation, and
 * `data-header-hides` for the one that ends the page.
 */
export function useHeaderState(): HeaderState {
  const [state, setState] = useState<HeaderState>({ scrolled: false, overInk: false, atEnd: false, section: null });

  useEffect(() => {
    let frame = 0;

    const read = () => {
      frame = 0;
      const covers = (element: Element, line: number) => {
        const { top, bottom } = element.getBoundingClientRect();
        return top <= line && bottom > line;
      };
      const readingLine = window.innerHeight * 0.45;
      // The last section that has passed the reading line stays current through the ones without an
      // item of their own.
      const passed = [...document.querySelectorAll("[data-nav-section]")].filter(
        (element) => element.getBoundingClientRect().top <= readingLine,
      );
      const next: HeaderState = {
        scrolled: window.scrollY > 24,
        overInk: [...document.querySelectorAll('[data-header-tone="ink"]')].some((element) => covers(element, HEADER_LINE)),
        atEnd: [...document.querySelectorAll("[data-header-hides]")].some((element) => element.getBoundingClientRect().top < HIDE_LINE),
        section: passed.at(-1)?.id ?? null,
      };
      setState((current) =>
        current.scrolled === next.scrolled && current.overInk === next.overInk && current.atEnd === next.atEnd && current.section === next.section
          ? current
          : next,
      );
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };

    read();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return state;
}
