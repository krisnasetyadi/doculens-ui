import type { ReactNode } from "react";
import Link from "next/link";
import { Check, Download, Minus, RotateCcw, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { RevisionPage } from "@/services/gap-analysis/type/gap-analysis.type";
import { newVersionHref } from "../../../_lib/results";
import { REVISION_COPY, draftName, finalLines, usedCount, usedText } from "../_lib/revision";

/** The end: what was used and skipped, then the next steps as the story numbers them (1. Download
 * to Word, 2. Upload new version) and that signing happens in Word. The item stays Incomplete
 * until the new version is uploaded and checked. */
export function ReviewSummary({
  page,
  onDownload,
  downloading,
  onRestart,
  restarting,
}: {
  page: RevisionPage;
  onDownload: () => void;
  downloading: boolean;
  onRestart: () => void;
  restarting: boolean;
}) {
  const used = usedCount(page);
  return (
    <Card className="gap-5 px-6 py-6">
      <header className="flex flex-col gap-1.5">
        <h2 className="font-manrope text-xl font-extrabold text-foreground">{REVISION_COPY.reviewTitle}</h2>
        <p className="text-sm text-muted-foreground">{used > 0 ? REVISION_COPY.reviewText : REVISION_COPY.nothingUsed}</p>
        <p className="text-[13px] font-semibold text-muted-foreground">{usedText(page)}</p>
      </header>

      <ul className="flex flex-col">
        {page.suggestions.map((s) => (
          <li key={s.id} className="flex items-start gap-2.5 border-t border-border/60 py-3 text-sm first:border-t-0">
            {s.decision === "use" ? (
              <Check aria-label="Used" className="mt-0.5 size-[18px] shrink-0 text-success" />
            ) : (
              <Minus aria-label="Skipped" className="mt-0.5 size-[18px] shrink-0 text-muted-foreground" />
            )}
            <div className="flex min-w-0 flex-col gap-1">
              <span className={s.decision === "use" ? "font-semibold text-foreground" : "text-muted-foreground line-through"}>
                {s.title}
              </span>
              {s.decision === "use" &&
                finalLines(s).map((line, i) => (
                  <span key={i} className="text-[13px] text-muted-foreground">
                    {line}
                  </span>
                ))}
            </div>
          </li>
        ))}
      </ul>

      <section className="flex flex-col gap-3 border-t pt-4">
        <h3 className="font-manrope text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
          {REVISION_COPY.nextStepsTitle}
        </h3>
        <ol className="flex flex-col gap-4">
          <NextStep number={1} text={REVISION_COPY.downloadStep} note={used > 0 ? draftName(page.file_name) : null}>
            <Button
              icon={<Download className="size-4" />}
              disabled={used === 0}
              loading={downloading}
              loadingText={REVISION_COPY.downloading}
              onClick={onDownload}
            >
              {REVISION_COPY.download}
            </Button>
          </NextStep>
          <NextStep number={2} text={REVISION_COPY.uploadStep} note={REVISION_COPY.stillIncomplete}>
            <Button asChild variant="outline">
              <Link href={newVersionHref(page.run_id, page.item_id)}>
                <Upload aria-hidden="true" className="size-4" />
                {REVISION_COPY.uploadNew}
              </Link>
            </Button>
          </NextStep>
        </ol>
        <p className="text-sm text-foreground">{REVISION_COPY.signingLine}</p>
      </section>

      <footer className="border-t pt-4">
        <Button variant="ghost" icon={<RotateCcw className="size-4" />} loading={restarting} loadingText={REVISION_COPY.restarting} onClick={onRestart}>
          {REVISION_COPY.restart}
        </Button>
      </footer>
    </Card>
  );
}

function NextStep({ number, text, note, children }: { number: number; text: string; note: string | null; children: ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span aria-hidden="true" className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
        {number}
      </span>
      <div className="flex min-w-0 flex-col items-start gap-2">
        {children}
        <p className="text-sm text-foreground">{text}</p>
        {note && <p className="text-xs text-muted-foreground">{note}</p>}
      </div>
    </li>
  );
}
