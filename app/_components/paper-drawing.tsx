import type { ReactNode } from "react";
import { LogoGlyph } from "@/components/brand-mark";
import styles from "./paper-drawing.module.css";

/** A page with one passage lifted off it and the answer in front: what the product does, in one picture. */
export function PaperDrawing({
  label,
  owner,
  kind,
  title,
  heading,
  before,
  after,
  passage,
  location,
  pageNumber,
  question,
  answer,
}: {
  /** The drawing in one sentence, for a screen reader. Leave it out when the page already says it. */
  label?: string;
  /** Whose page it is, top left: an icon and a name. */
  owner: ReactNode;
  kind: string;
  title: string;
  heading: string;
  before: string;
  after: string;
  /** One short line; a <mark> inside it is drawn as the highlight. */
  passage: ReactNode;
  location: string;
  pageNumber: string;
  question: string;
  answer: string;
}) {
  return (
    <div {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })} className={styles.deck}>
      <div className={styles.stack}>
        <div className={styles.behind} />
        <div className={styles.page}>
          <div className={styles.pageHead}>
            <span>{owner}</span>
            <span className={styles.kind}>{kind}</span>
          </div>
          <div className={styles.title}>{title}</div>
          <div className={styles.rule} />
          <div className={styles.heading}>{heading}</div>
          <div className={styles.text}>{before}</div>
          <div className={`${styles.text} ${styles.after}`}>{after}</div>
          <div className={styles.lines} />
          <div className={styles.number}>{pageNumber}</div>
        </div>
      </div>
      <div className={styles.passage}>
        <span className={styles.passageText}>{passage}</span>
        <span className={styles.location}>{location}</span>
      </div>
      <div className={styles.answer}>
        <span>{question}</span>
        <span className={styles.answerText}>
          <LogoGlyph />
          {answer}
        </span>
      </div>
    </div>
  );
}
