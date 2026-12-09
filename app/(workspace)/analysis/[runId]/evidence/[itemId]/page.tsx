"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, CircleCheck, FileSearch, FolderOpen, Info, NotebookPen, RotateCw, TriangleAlert, Upload, X } from "lucide-react";
import { isMissingError } from "@/services/api-error";
import { EmptyState } from "@/components/empty-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { gapAnalysisQueries } from "@/services/gap-analysis/handler/gap-analysis.queries";
import type { EvidencePage } from "@/services/gap-analysis/type/gap-analysis.type";
import { STATUS_META } from "../../../_lib/runs";
import { coverageText, isAttached, statusLabel, type SaveMessage } from "./_lib/evidence";
import { useEvidence } from "./_hooks/use-evidence";
import { EvidenceList, EvidencePreview, NeedsChecklist, Suggestions } from "./_components/evidence-panels";
import { NoteDialog, SourcesPickerDialog } from "./_components/add-evidence-dialogs";

const UPLOAD_ACCEPT = ".pdf,.doc,.docx,.csv,.xlsx,.txt,.pptx,.png,.jpg,.jpeg";

/** "Add evidence" on a requirement (MS-1116): what is needed in plain words, a checklist of what is
 * covered, the evidence so far with what the AI checked in each file, and four ways to add more:
 * from Sources, an upload, a file the AI found in the same folder, or a self-declared note. */
export default function EvidencePageRoute() {
  const { runId, itemId: itemParam } = useParams<{ runId: string; itemId: string }>();
  const itemId = Number(itemParam);
  const router = useRouter();
  const evidence = useEvidence(runId, itemId);
  const { query } = evidence;
  const back = `/analysis/${encodeURIComponent(runId)}${query.data ? `?item=${encodeURIComponent(query.data.requirement_key)}` : ""}`;

  return (
    <div className="h-full overflow-y-auto bg-background [scrollbar-gutter:stable_both-edges]">
      <div className="mx-auto flex min-h-full max-w-6xl flex-col gap-4 px-4 py-8 sm:px-8">
        <Link
          href={back}
          className="flex items-center gap-1.5 self-start text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to results
        </Link>

        {query.isPending && <EvidenceSkeleton />}
        {query.isError && (
          <div className="-mb-8 -mt-4 flex flex-1 items-center justify-center">
            {isMissingError(query.error) ? (
              <EmptyState
                icon={FileSearch}
                heading="Requirement not found"
                description="This result may have been deleted, or it belongs to another account."
                action={{ label: "Back to Analysis", onClick: () => router.push("/analysis"), icon: ArrowLeft }}
                ctaVariant="primary"
              />
            ) : (
              <EmptyState
                icon={TriangleAlert}
                heading="Could not open the evidence"
                description={query.error instanceof Error ? query.error.message : "Try again in a moment."}
                action={{ label: "Try again", onClick: () => void query.refetch(), icon: RotateCw }}
                ctaVariant="primary"
              />
            )}
          </div>
        )}
        {query.data && <Evidence page={query.data} state={evidence} />}
      </div>
    </div>
  );
}

function Evidence({ page, state }: { page: EvidencePage; state: ReturnType<typeof useEvidence> }) {
  // The run's own documents are offered first in "Choose from Sources".
  const runQuery = useQuery(gapAnalysisQueries.run(page.run_id));
  const [picking, setPicking] = useState(false);
  const [writing, setWriting] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const selected = page.evidence.find((e) => e.evidence_id === state.selectedId) ?? page.evidence[0] ?? null;
  const busy = state.busy !== null;
  const meta = STATUS_META[page.status as keyof typeof STATUS_META];

  return (
    <>
      <Card className="gap-2 px-6 py-6">
        <div className="flex flex-wrap items-center gap-2">
          {meta && <Badge variant={meta.badge}>{meta.label}</Badge>}
          {page.code && <span className="text-[13px] text-muted-foreground">{page.code}</span>}
          {page.status !== page.ai_status && (
            <span className="text-[13px] text-muted-foreground">AI said {statusLabel(page.ai_status)}</span>
          )}
        </div>
        <h1 className="font-manrope text-2xl font-extrabold text-foreground">Add evidence: {page.label}</h1>
        {page.headline && <p className="text-[15px] font-semibold text-foreground">{page.headline}</p>}
        <p className="text-sm text-muted-foreground">
          {page.explain ??
            "A written procedure says what should happen. Evidence shows it did: a filled-in record, a log, a signed form or minutes."}
        </p>
      </Card>

      {state.message && <SavedBanner message={state.message} onDismiss={state.dismissMessage} />}

      <div className="flex flex-wrap items-start gap-4">
        <Card className="min-w-0 flex-[1_1_420px] gap-5 px-6 py-6">
          <NeedsChecklist needs={page.needs} evidence={page.evidence} />
          <p className="-mt-2 text-xs font-semibold text-muted-foreground">{coverageText(page)}</p>
          <EvidenceList evidence={page.evidence} selectedId={selected?.evidence_id ?? null} onSelect={state.select} busy={state.busy} />
          <Suggestions
            suggestions={page.suggestions}
            disabled={busy}
            onAdd={(s) => void state.addFile("suggested", s.collection_id, s.file_name)}
          />
          <section className="flex flex-col gap-2 border-t pt-4">
            <h2 className="font-manrope text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">Add evidence</h2>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" icon={<FolderOpen className="size-4" />} disabled={busy} onClick={() => setPicking(true)}>
                Choose from Sources
              </Button>
              <Button variant="outline" size="sm" icon={<Upload className="size-4" />} disabled={busy} onClick={() => fileInput.current?.click()}>
                Upload file
              </Button>
              <Button variant="outline" size="sm" icon={<NotebookPen className="size-4" />} disabled={busy} onClick={() => setWriting(true)}>
                Write a note
              </Button>
              <input
                ref={fileInput}
                type="file"
                accept={UPLOAD_ACCEPT}
                className="hidden"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  event.target.value = "";
                  if (file) void state.upload(file);
                }}
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Uploaded files are added to Sources. Photos and scans (PNG, JPG) are read with OCR.
            </p>
          </section>
        </Card>

        <div className="min-w-0 flex-[1.2_1_420px]">
          <EvidencePreview
            evidence={selected}
            needs={page.needs}
            onRemove={state.remove}
            removing={!!selected && state.removingId === selected.evidence_id}
          />
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        Each change is saved at once and the requirement&apos;s status is recalculated. Evidence stays with this analysis,
        so the next check keeps it; a file that changes is checked again.
      </p>

      <SourcesPickerDialog
        open={picking}
        onOpenChange={setPicking}
        runDocumentIds={runQuery.data?.run.target_collection_ids ?? []}
        isAttached={(collectionId, fileName) => isAttached(page, collectionId, fileName)}
        onPick={(collectionId, fileName) => void state.addFile("sources", collectionId, fileName)}
      />
      <NoteDialog open={writing} onOpenChange={setWriting} onSave={state.addNote} />
    </>
  );
}

const BANNER_STYLE: Record<SaveMessage["tone"], { box: string; Icon: typeof CircleCheck }> = {
  success: { box: "border-success/25 bg-success-soft text-success-ink", Icon: CircleCheck },
  warning: { box: "border-warning/30 bg-warning-soft text-warning-ink", Icon: TriangleAlert },
  info: { box: "border-info-ink/20 bg-info-soft text-info-ink", Icon: Info },
};

/** What the last save did to the status; still incomplete says so plainly. */
function SavedBanner({ message, onDismiss }: { message: SaveMessage; onDismiss: () => void }) {
  const { box, Icon } = BANNER_STYLE[message.tone];
  return (
    <div role="status" className={cn("flex items-start gap-2.5 rounded-lg border px-4 py-3", box)}>
      <Icon aria-hidden="true" className="mt-0.5 size-[18px] shrink-0" />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold">{message.title}</p>
        <p className="text-[13px] text-foreground">{message.text}</p>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss"
        className="rounded p-0.5 opacity-70 hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <X aria-hidden="true" className="size-4" />
      </button>
    </div>
  );
}

function EvidenceSkeleton() {
  return (
    <div role="status" className="space-y-4">
      <span className="sr-only">Loading evidence…</span>
      <div aria-hidden="true" className="space-y-4">
        <Skeleton className="h-[120px] w-full" />
        <div className="flex flex-wrap gap-4">
          <Skeleton className="h-[420px] min-w-0 flex-[1_1_420px]" />
          <Skeleton className="h-[420px] min-w-0 flex-[1.2_1_420px]" />
        </div>
      </div>
    </div>
  );
}
