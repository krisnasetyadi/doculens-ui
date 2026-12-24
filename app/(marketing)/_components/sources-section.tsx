"use client";

import { useCallback, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import { LogoGlyph } from "@/components/brand-mark";
import { cn } from "@/lib/utils";
import { useStickyProgress } from "../_hooks/use-sticky-progress";
import { ChatIcon, DatabaseIcon, PdfIcon, ScanIcon, SheetIcon, WebIcon, type SourceIcon } from "./source-icons";
import styles from "./sources-section.module.css";

/** Where each kind of source starts, as a share of the picture's width from its centre. */
const TILES: { name: string; icon: SourceIcon; color: string; x: number; y: number }[] = [
  { name: "PDF files", icon: PdfIcon, color: "var(--category-red)", x: -17, y: -27 },
  { name: "Spreadsheets", icon: SheetIcon, color: "var(--category-green)", x: 17, y: -27 },
  { name: "Databases", icon: DatabaseIcon, color: "var(--category-indigo)", x: -31, y: 0 },
  { name: "Chats", icon: ChatIcon, color: "var(--category-teal)", x: 31, y: 0 },
  { name: "Web pages", icon: WebIcon, color: "var(--category-sky)", x: -17, y: 27 },
  { name: "Scanned pages", icon: ScanIcon, color: "var(--category-violet)", x: 17, y: 27 },
];

/** Past this point the sources read as merged, and the button offers the way back. */
const MERGED = 0.72;

const ease = (value: number, from: number, to: number) => {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

/** The line from a tile to the logo, on a 400x400 grid. */
const connector = (x: number, y: number) =>
  `M${200 + x * 4} ${200 + y * 4} C${200 + x * 1.1} ${200 + y * 4} 200 ${200 + y * 1.5} 200 200`;

/** Six kinds of source move into the logo as the page scrolls, or when the button is pressed. */
export function SourcesSection() {
  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const [merged, setMerged] = useState(false);

  // Written straight to the elements: this runs on every scroll frame, and only `merged` is state.
  const render = useCallback((progress: number) => {
    const scene = sceneRef.current;
    if (!scene) return;
    stageRef.current?.style.setProperty("--fusion", ease(progress, 0.025, 0.81).toFixed(4));
    const merge = ease(progress, 0.08, 0.61);
    scene.style.setProperty("--merge", merge.toFixed(4));
    scene.style.setProperty("--result", ease(progress, 0.61, 0.88).toFixed(4));
    scene.style.setProperty("--swell", Math.sin(merge * Math.PI).toFixed(4));
    TILES.forEach(({ x, y }, index) => {
      const into = ease(progress, 0.03 + 0.03 * (index % 3), 0.55 + 0.03 * (index % 3));
      const left = x * (1 - into);
      const top = y * (1 - into * into);
      const tile = scene.querySelector<HTMLElement>(`[data-tile="${index}"]`);
      tile?.style.setProperty("transform", `translate(-50%, -50%) translate(${left}cqw, ${top}cqw) scale(${1 - 0.57 * into})`);
      tile?.style.setProperty("opacity", String(1 - ease(into, 0.55, 0.97)));
      scene.querySelector(`[data-line="${index}"]`)?.setAttribute("d", connector(left, top));
    });
    setMerged(progress > MERGED);
  }, []);

  const scrollTo = useStickyProgress(trackRef, stageRef, render);

  const toggle = () => {
    const target = merged ? 0 : 1;
    if (!scrollTo(target)) render(target);
  };

  return (
    <section ref={trackRef} id="sources" data-nav-section="" aria-labelledby="sources-title" className={styles.track}>
      <div ref={stageRef} className={cn("page-width", styles.stage)}>
        <div className="max-md:text-center">
          <h2 id="sources-title" className={cn("type-display-lg", styles.title)}>
            Many sources.
            <br />
            <span className={styles.blend}>One intelligence.</span>
          </h2>
          <p className="type-lead mt-[clamp(12px,1.8vw,29px)] max-w-[21em] text-balance text-muted-foreground max-md:mx-auto md:text-[clamp(16px,1.38vw,23px)]">
            Search PDFs, spreadsheets, chats and more in one place.
          </p>
          <button
            type="button"
            aria-controls="sources-scene"
            onClick={toggle}
            className="focus-ring mt-[clamp(12px,2vw,34px)] inline-flex min-h-11 cursor-pointer items-center gap-3 border-b border-[#87909d] font-manrope text-[clamp(15px,1.08vw,19px)] font-[540] tracking-[-0.027em] transition-colors duration-150 hover:text-link"
          >
            {merged ? "Show sources" : "Connect sources"}
            <ArrowDown className={cn("size-[1.15em] stroke-[1.75] transition-transform duration-300 ease-settle", merged && "rotate-180")} />
          </button>
        </div>

        <div ref={sceneRef} id="sources-scene" className={styles.scene}>
          <div className={styles.halo} aria-hidden="true" />
          <svg className={styles.lines} viewBox="0 0 400 400" aria-hidden="true">
            {TILES.map(({ name, x, y }, index) => (
              <path key={name} data-line={index} d={connector(x, y)} />
            ))}
          </svg>
          <ul aria-label="Kinds of source">
            {TILES.map(({ name, icon: Icon, color, x, y }, index) => (
              <li
                key={name}
                data-tile={index}
                className={styles.tile}
                style={{ color: `color-mix(in srgb, ${color} 78%, #062c66)`, transform: `translate(-50%, -50%) translate(${x}cqw, ${y}cqw)` }}
              >
                <Icon aria-hidden="true" />
                <span className="sr-only">{name}</span>
              </li>
            ))}
          </ul>
          <div className={styles.lens} aria-hidden="true">
            <LogoGlyph />
          </div>
          <p className={styles.result} aria-hidden={!merged}>
            Unified Intelligence
          </p>
        </div>
      </div>
    </section>
  );
}
