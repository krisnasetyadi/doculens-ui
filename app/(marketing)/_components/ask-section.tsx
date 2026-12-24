"use client";

import { useState } from "react";
import { FileText } from "lucide-react";
import { ArtBackground } from "@/components/art-background";
import { LogoGlyph } from "@/components/brand-mark";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { SAMPLES } from "../_lib/samples";
import { AnswerExample } from "./answer-example";
import { SamplePicker } from "./sample-picker";
import { SourcePage } from "./source-page";
import styles from "./ask-section.module.css";

type Language = "en" | "id";

const LANGUAGES: { value: Language; short: string; name: string }[] = [
  { value: "en", short: "EN", name: "English" },
  { value: "id", short: "ID", name: "Bahasa Indonesia" },
];

export function AskSection() {
  const [sample, setSample] = useState(SAMPLES[0]);
  const [language, setLanguage] = useState<Language>("en");

  return (
    <section
      id="ask"
      data-nav-section=""
      aria-labelledby="ask-title"
      className="frame relative isolate scroll-mt-0 bg-[#d9e8f5] dark:bg-[#0a1220] dark:shadow-[0_0_0_1px_#ffffff14]"
    >
      <ArtBackground
        src="/marketing/light-water.webp"
        className="object-[57%_90%] dark:brightness-[.34] dark:contrast-[1.08] dark:saturate-75"
        tintClassName={styles.tint}
      />
      <div className="px-[5%] pt-[clamp(88px,8vw,120px)] pb-[clamp(60px,8vw,160px)]">
        <div className="reveal text-center">
          <h2 id="ask-title" className={cn("type-display-lg mx-auto", styles.title)}>
            Every answer links to its page.
          </h2>
          <p className="type-lead mx-auto mt-5 max-w-[32em] text-balance text-[#1b2e4a] dark:text-muted-foreground">
            Ask in English or Bahasa Indonesia. Follow the answer to the highlighted passage.
          </p>
        </div>

        <div className="mx-auto mt-[clamp(24px,2.5vw,40px)] max-w-[1150px]">
          <SamplePicker selected={sample} onSelect={setSample} />

          <div className={cn("mt-[clamp(26px,2.4vw,44px)]", styles.pair)}>
            <div className="rounded-[20px] bg-card text-foreground shadow-[0_22px_64px_#10234436] sm:rounded-[25px] dark:shadow-overlay">
              <div className={cn("justify-between border-b border-border", styles.head)}>
                <span className="flex items-center gap-2.5">
                  <LogoGlyph className="size-5.5 text-link" />
                  Ask {BRAND.name}
                </span>
                <div role="group" aria-label="Answer language" className="flex rounded-full bg-track p-[3px]">
                  {LANGUAGES.map(({ value, short, name }) => (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={language === value}
                      onClick={() => setLanguage(value)}
                      className={cn(
                        "focus-ring h-8 min-w-9 cursor-pointer rounded-full border border-transparent px-2.5 text-xs font-[620] tracking-normal transition-colors duration-150 pointer-coarse:h-11 pointer-coarse:min-w-11",
                        language === value
                          ? "bg-white text-[#194eb8] shadow-[0_1px_6px_#23386823] dark:border-border dark:bg-card dark:text-link"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      <span aria-hidden="true">{short}</span>
                      <span className="sr-only">{name}</span>
                    </button>
                  ))}
                </div>
              </div>
              <AnswerExample sample={sample} language={language} className="p-4.25 sm:p-[clamp(20px,2vw,32px)]" />
            </div>

            <div className={styles.thread} aria-hidden="true" />

            <div className={cn("on-paper", styles.paper)}>
              <div className={styles.sheet}>
                <div className={cn("border-b border-border text-[#253d62]", styles.head, styles.fileName)}>
                  <FileText aria-hidden="true" className="size-5 stroke-[1.6] text-link" />
                  {sample.source.file}
                </div>
                <SourcePage key={sample.id} source={sample.source} className={styles.page} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
