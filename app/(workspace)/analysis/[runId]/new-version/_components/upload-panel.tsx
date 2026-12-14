"use client";

import { useRef, useState } from "react";
import { FileSearch, Loader2, NotebookPen, PenLine, RefreshCw, Upload } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { IconTile } from "@/components/icon-tile";
import { formatDate } from "@/lib/date";
import type { GapAnalysisItem } from "@/services/gap-analysis/type/gap-analysis.type";
import { STATUS_META } from "../../../_lib/runs";
import { NEW_VERSION_ACCEPT, NEW_VERSION_COPY as COPY } from "../_lib/new-version";
import type { NewVersionStage } from "../_hooks/use-new-version";

const SECTION_LABEL = "font-manrope text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground";

/** Choosing the file (MS-1118 mockup "Pilih file"): a drop zone, and beside it what happens after the
 * upload and, when the upload comes from an item, the requirements that will be checked again. */
export function UploadPanel({
  stage,
  fileName,
  revising,
  willRecheck,
  missingItem,
  onUpload,
}: {
  stage: NewVersionStage;
  fileName: string | null;
  /** The item's "<name> is revising" mark (MS-1117), when its draft was downloaded. */
  revising: GapAnalysisItem["revising"];
  willRecheck: GapAnalysisItem[];
  missingItem: boolean;
  onUpload: (file: File) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const busy = stage === "uploading" || stage === "reading";
  const take = (files: FileList | null) => {
    const file = files?.[0];
    if (file && !busy) onUpload(file);
  };

  return (
    <div className="flex flex-wrap items-start gap-5">
      <Card className="min-w-0 flex-[1.5_1_440px] gap-4 p-6">
        {revising && (
          <p className="flex items-center gap-2.5 rounded-lg border border-warning/30 bg-warning-soft px-3.5 py-3 text-sm text-warning-ink">
            <NotebookPen aria-hidden="true" className="size-5 shrink-0" />
            {COPY.revisingNote(revising.by_name, formatDate(revising.downloaded_at))}
          </p>
        )}
        <button
          type="button"
          disabled={busy}
          onClick={() => input.current?.click()}
          onDragOver={(event) => { event.preventDefault(); if (!busy) setDragging(true); }}
          onDragLeave={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDragging(false); }}
          onDrop={(event) => { event.preventDefault(); setDragging(false); take(event.dataTransfer.files); }}
          className={`flex w-full flex-col items-center gap-2 rounded-xl border-2 border-dashed px-6 py-16 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-wait ${
            dragging ? "border-primary bg-accent" : "border-primary/25 bg-info-soft/40 hover:border-primary/60"
          }`}
        >
          <IconTile size="lg" tone="primary" className="mb-1">
            {busy ? <Loader2 className="size-5 animate-spin" /> : <Upload className="size-5" />}
          </IconTile>
          <span className="font-manrope text-lg font-bold text-foreground" aria-live="polite">
            {stage === "uploading" ? COPY.uploading(fileName ?? "") : stage === "reading" ? COPY.reading : COPY.pick}
          </span>
          <span className="text-sm text-muted-foreground">{COPY.pickHint}</span>
        </button>
        <input
          ref={input}
          type="file"
          accept={NEW_VERSION_ACCEPT}
          className="sr-only"
          tabIndex={-1}
          aria-hidden="true"
          onChange={(event) => { take(event.target.files); event.target.value = ""; }}
        />
      </Card>

      <Card className="min-w-0 flex-[1_1_300px] gap-3.5 p-6">
        <h2 className={SECTION_LABEL}>{COPY.afterTitle}</h2>
        <AfterStep icon={FileSearch} title={COPY.afterRecognise} text={COPY.afterRecogniseText} hidden={missingItem} />
        <AfterStep icon={PenLine} title={COPY.afterSignOff} text={COPY.afterSignOffText} />
        <AfterStep
          icon={RefreshCw}
          title={willRecheck.length ? COPY.afterRecheck(willRecheck.length) : COPY.afterRecheckAny}
          text={COPY.afterRecheckText}
        />
        {willRecheck.length > 0 && (
          <div className="flex flex-col gap-1.5 border-t pt-3 text-sm">
            <span className="text-[13px] text-muted-foreground">{COPY.willRecheck}</span>
            <ul className="flex flex-col gap-1.5">
              {willRecheck.map((item) => (
                <li key={item.requirement_key ?? item.label} className="flex items-center gap-2">
                  {item.status !== "not_checked" && <Badge variant={STATUS_META[item.status].badge}>{STATUS_META[item.status].label}</Badge>}
                  <span className="min-w-0 truncate">{item.label}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Card>
    </div>
  );
}

function AfterStep({ icon: Icon, title, text, hidden = false }: { icon: typeof Upload; title: string; text: string; hidden?: boolean }) {
  if (hidden) return null;
  return (
    <div className="flex items-start gap-3">
      <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
      <span className="text-sm">
        <b className="font-semibold text-foreground">{title}</b>
        <br />
        <span className="text-muted-foreground">{text}</span>
      </span>
    </div>
  );
}
