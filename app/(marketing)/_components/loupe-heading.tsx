"use client";

import { useRef, type ReactNode } from "react";
import styles from "./loupe-heading.module.css";

const ZOOM = 1.45;

/**
 * A heading with a magnifying glass that follows the mouse over it. The glass shows a second,
 * enlarged copy of the text, hidden from assistive technology.
 */
export function LoupeHeading({ id, className, children }: { id: string; className?: string; children: ReactNode }) {
  const boxRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={boxRef}
      className={styles.box}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse" || !boxRef.current) return;
        const box = boxRef.current.getBoundingClientRect();
        const style = boxRef.current.style;
        style.setProperty("--x", `${event.clientX - box.left}px`);
        style.setProperty("--y", `${event.clientY - box.top}px`);
        style.setProperty("--box-width", `${box.width}px`);
      }}
    >
      <h2 id={id} className={className}>
        {children}
      </h2>
      <div aria-hidden="true" className={styles.loupe}>
        <div className={`${className} ${styles.copy}`} style={{ scale: ZOOM }}>
          {children}
        </div>
      </div>
    </div>
  );
}
