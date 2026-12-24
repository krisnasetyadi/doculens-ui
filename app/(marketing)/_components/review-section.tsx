"use client";

import { useState } from "react";
import { FileText } from "lucide-react";
import { pillVariants } from "@/components/pill";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { SAMPLE_EDIT } from "../_lib/samples";
import { AddedText } from "./analysis-screen";
import { LoupeHeading } from "./loupe-heading";

const VERSIONS = ["Original", "Suggested"] as const;

export function ReviewSection() {
  const [version, setVersion] = useState<(typeof VERSIONS)[number]>("Suggested");
  const [accepted, setAccepted] = useState(false);
  const suggested = version === "Suggested";

  const act = () => {
    if (!suggested) return setVersion("Suggested");
    setAccepted(!accepted);
  };

  return (
    <section
      id="review"
      aria-labelledby="review-title"
      className="scroll-mt-10 py-[clamp(68px,7.2vw,146px)] text-center dark:bg-[radial-gradient(ellipse_46%_34%_at_50%_14%,#3a6ee812,transparent_72%)]"
    >
      <div className="page-width">
        <LoupeHeading
          id="review-title"
          className="font-manrope text-[clamp(36px,11.5vw,54px)]/[1.07] font-[480] tracking-[-0.063em] text-balance md:text-[clamp(52px,5.2vw,78px)]/[1.08] dark:font-[460]"
        >
          You make <span className="max-md:block">the final call.</span>
        </LoupeHeading>
        <p className="type-lead mx-auto mt-6.5 max-w-[33em] text-balance text-muted-foreground">
          Correct a finding and record your reason. {BRAND.name} keeps your decision on later checks unless the source
          changes.
        </p>

        <div className="reveal mx-auto mt-[clamp(34px,3vw,58px)] max-w-[670px] rounded-[22px] border border-[#13295222] bg-card text-left font-manrope font-medium tracking-[-0.02em] shadow-[0_22px_52px_-22px_#0b245124] dark:border-border dark:bg-(image:--sheen) dark:shadow-raised">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4.5 py-4.5 text-sm font-[620] max-sm:justify-center sm:px-6.75">
            <span className="flex items-center gap-2.5">
              <FileText aria-hidden="true" className="size-5 stroke-[1.6] text-link" />
              {SAMPLE_EDIT.file}
            </span>
            <div role="group" aria-label="Compare versions" className="flex gap-[3px] rounded-full bg-[#f0f4fb] p-1 max-sm:w-full dark:bg-track">
              {VERSIONS.map((name) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={version === name}
                  onClick={() => setVersion(name)}
                  className={cn(
                    "focus-ring h-9 cursor-pointer rounded-full px-4 text-[13px] transition-colors duration-150 max-sm:flex-1 pointer-coarse:h-11",
                    version === name
                      ? "bg-inverse text-inverse-foreground"
                      : "text-foreground hover:bg-white/70 dark:text-muted-foreground dark:hover:bg-white/8 dark:hover:text-foreground",
                  )}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
          <div className="px-4.5 py-5 text-[15px]/[1.6] text-[#334463] sm:px-8 sm:py-6.75 sm:text-[17px]/[1.6] dark:text-muted-foreground">
            <h3 className="mb-2 text-[1.25em]/[1.35] font-[620] tracking-[-0.04em] text-foreground">{SAMPLE_EDIT.heading}</h3>
            <p>{SAMPLE_EDIT.text}</p>
            {/* Both versions share one grid cell, so the card keeps its height when they are swapped. */}
            <div aria-live="polite" className="mt-3.5 grid">
              <p className={cn("col-start-1 row-start-1", !suggested && "invisible")}>
                <AddedText />
              </p>
              <p
                className={cn(
                  "col-start-1 row-start-1 flex items-center gap-3.5 self-start text-sm text-subtle-foreground before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border",
                  suggested && "invisible",
                )}
              >
                End of procedure
              </p>
            </div>
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-border px-3.5 py-3.5 sm:px-6.75 sm:py-4.5">
            <span role="status" className="text-[13px] text-muted-foreground sm:text-sm">
              {accepted ? "Tracked change added to the copy." : suggested ? "1 suggested edit" : "Original document"}
            </span>
            <button type="button" onClick={act} className={pillVariants({ size: "lg", tone: accepted || !suggested ? "secondary" : "primary" })}>
              {!suggested ? "View suggestion" : accepted ? "Undo change" : "Use suggestion"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
