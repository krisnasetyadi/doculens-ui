import { useCallback, useEffect, useRef, type RefObject } from "react";

/**
 * Follows a scene that stays in place while the page scrolls past it. The track is the tall outer
 * element, the stage is the sticky one inside it, and `onProgress` gets 0 when the stage arrives and
 * 1 when it is about to leave.
 *
 * A track no taller than its stage is not pinned (a short window, or reduced motion; the CSS decides).
 * Then nothing is reported and `scrollTo` returns false, and the caller's own buttons do the work.
 */
export function useStickyProgress(
  track: RefObject<HTMLElement | null>,
  stage: RefObject<HTMLElement | null>,
  onProgress: (progress: number) => void,
) {
  const latest = useRef(onProgress);
  useEffect(() => {
    latest.current = onProgress;
  }, [onProgress]);

  const distance = useCallback(
    () => (track.current && stage.current ? track.current.offsetHeight - stage.current.offsetHeight : 0),
    [track, stage],
  );

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const length = distance();
      if (!track.current || length < 2) return;
      latest.current(Math.min(1, Math.max(0, -track.current.getBoundingClientRect().top / length)));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };

    // Listen only while the scene is near the window.
    const observer = new IntersectionObserver(
      (entries) => {
        // After a fast jump several changes arrive at once, oldest first: only the last one still holds.
        const near = entries.at(-1)?.isIntersecting;
        window[near ? "addEventListener" : "removeEventListener"]("scroll", schedule);
        schedule();
      },
      { rootMargin: "20%" },
    );
    if (track.current) observer.observe(track.current);
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [track, distance]);

  /** Scrolls the page to a point of the scene. False when the scene is not pinned. */
  return useCallback(
    (progress: number) => {
      const length = distance();
      if (!track.current || length < 2) return false;
      window.scrollTo({
        top: window.scrollY + track.current.getBoundingClientRect().top + length * progress,
        behavior: "smooth",
      });
      return true;
    },
    [track, distance],
  );
}
