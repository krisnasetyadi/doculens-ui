import { cn } from "@/lib/utils";
import { SAMPLE_COMPANY, type Sample } from "../_lib/samples";
import styles from "./source-page.module.css";

/** The page an answer came from, with the passage marked. It keeps its paper colours in dark mode. */
export function SourcePage({ source, className }: { source: Sample["source"]; className?: string }) {
  return (
    <article className={cn("on-paper", styles.page, className)}>
      <h3 className={styles.heading}>{source.heading}</h3>
      <p>{source.before}</p>
      <p className="text-foreground">
        <mark className={styles.mark}>{source.passage}</mark>
      </p>
      <p>{source.after}</p>
      <footer className={styles.footer}>
        <span>{SAMPLE_COMPANY}</span>
        <span>{source.location}</span>
      </footer>
    </article>
  );
}
