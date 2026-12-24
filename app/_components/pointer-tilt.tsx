"use client";

import { useRef, type ReactNode } from "react";

/**
 * Turns its content a few degrees towards the mouse, through the CSS variables --tilt, --lean and
 * --pan. Nothing happens with touch or with reduced motion.
 */
export function PointerTilt({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  const move = (x: number, y: number) => {
    const style = ref.current?.style;
    style?.setProperty("--tilt", `${(x * 5).toFixed(2)}deg`);
    style?.setProperty("--lean", `${(y * -4).toFixed(2)}deg`);
    style?.setProperty("--pan", `${(x * 9).toFixed(1)}px`);
  };

  return (
    <div
      ref={ref}
      className={className}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const box = event.currentTarget.getBoundingClientRect();
        move((event.clientX - box.left) / box.width - 0.5, (event.clientY - box.top) / box.height - 0.5);
      }}
      onPointerLeave={() => move(0, 0)}
    >
      {children}
    </div>
  );
}
