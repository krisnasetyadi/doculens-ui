"use client";

import { useCallback, useRef, useState } from "react";
import { ArtBackground } from "@/components/art-background";
import { cn } from "@/lib/utils";
import { useStickyProgress } from "../_hooks/use-sticky-progress";
import { AnalysisPanel } from "./analysis-panel";
import { ANALYSIS_STEPS } from "./analysis-screen";
import styles from "./analysis-section.module.css";

/** On a phone the middle word of a title is left out, so three of them fit side by side. */
const STEPS = [
  {
    title: ["Choose", "your", "rules"],
    text: "Pair your policies with a rule file, such as an ISO 27001 control list. Review the rules before you start.",
  },
  {
    title: ["Trace", "the", "evidence"],
    text: "Open the passage behind each finding. See which rules the document meets and where evidence is missing.",
  },
  {
    title: ["Close", "the", "gap"],
    keepWhole: true,
    text: "Review the suggested edit in context. Accepted edits appear as tracked changes in a Word copy.",
  },
];

/** The middle of each step's share of the scroll, so a click lands well inside it. */
const STEP_POSITIONS = [0.16, 0.5, 0.86];

/** How a policy review works, in three steps that follow the scroll or the buttons. */
export function AnalysisSection() {
  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [accepted, setAccepted] = useState(false);

  const followScroll = useCallback((progress: number) => {
    setStep(Math.min(ANALYSIS_STEPS - 1, Math.floor(progress * ANALYSIS_STEPS)));
  }, []);
  const scrollTo = useStickyProgress(trackRef, stageRef, followScroll);

  const goTo = (next: number) => {
    // While the scene is pinned the scroll position owns the step, so the button moves the page.
    if (!scrollTo(STEP_POSITIONS[next])) setStep(next);
  };

  return (
    <section
      ref={trackRef}
      id="analysis"
      data-nav-section=""
      data-header-tone="ink"
      aria-labelledby="analysis-title"
      className={cn("on-ink mx-(--frame-gap) mt-(--frame-gap)", styles.track)}
    >
      <div ref={stageRef} className={cn("relative isolate overflow-clip rounded-(--frame-radius) bg-ink dark:shadow-[0_0_0_1px_#ffffff14]", styles.stage)}>
        <ArtBackground src="/marketing/light-arc.webp" className="object-[83%_79%]" tintClassName={styles.tint} />
        <div className={styles.columns}>
          <div>
            <h2 id="analysis-title" className={cn("type-display-lg", styles.title)}>
              Check every rule.
              <br />
              See every gap.
            </h2>
            <ol aria-label="Steps of a policy review" className={styles.steps}>
              {STEPS.map(({ title: [verb, article, object], keepWhole, text }, index) => {
                const current = index === step;
                return (
                  <li key={object} className="min-w-0">
                    <button
                      type="button"
                      aria-current={current ? "step" : undefined}
                      onClick={() => goTo(index)}
                      className={cn("focus-ring", styles.step)}
                    >
                      <span className={styles.number}>0{index + 1}</span>
                      <span className="min-w-0">
                        <span className={styles.name}>
                          {verb} <span className={cn(!keepWhole && styles.long)}>{article} </span>
                          {object}
                        </span>
                        <span className={styles.detail}>
                          <span className="overflow-hidden">
                            <span className={styles.text}>{text}</span>
                          </span>
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
          <AnalysisPanel step={step} accepted={accepted} onStepChange={goTo} onAcceptedChange={setAccepted} />
        </div>
      </div>
    </section>
  );
}
