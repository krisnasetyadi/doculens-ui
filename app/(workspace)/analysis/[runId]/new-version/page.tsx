"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, FileSearch, Loader2, RotateCw, TriangleAlert } from "lucide-react";
import { isMissingError } from "@/services/api-error";
import { EmptyState } from "@/components/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { gapAnalysisQueries } from "@/services/gap-analysis/handler/gap-analysis.queries";
import type { GapAnalysisResponse } from "@/services/gap-analysis/type/gap-analysis.type";
import { NEW_VERSION_COPY as COPY, itemDocument, itemsUsing } from "./_lib/new-version";
import { useNewVersion } from "./_hooks/use-new-version";
import { UploadPanel } from "./_components/upload-panel";
import { runTitle } from "../../_lib/runs";
import { RecognisedCard } from "./_components/recognised-card";

/** "Upload new version" (MS-1118), from an item (?item=<item id>) or from the results page: the
 * revised file goes to Sources, the AI recognises it and reads its approval block, and once the user
 * confirms what it replaces, only the requirements that use it are checked again. For a Missing item
 * it is "Upload document", without the replace question. */
export default function NewVersionRoute() {
  const { runId } = useParams<{ runId: string }>();
  const router = useRouter();
  const itemParam = useSearchParams().get("item");
  const itemId = itemParam && /^\d+$/.test(itemParam) ? Number(itemParam) : null;
  const runQuery = useQuery(gapAnalysisQueries.run(runId));

  return (
    <div className="h-full overflow-y-auto bg-background [scrollbar-gutter:stable_both-edges]">
      <div className="mx-auto flex min-h-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-8">
        {runQuery.isPending && <Skeleton className="h-[420px] w-full" />}
        {runQuery.isError && (
          <div className="flex flex-1 items-center justify-center">
            {isMissingError(runQuery.error) ? (
              <EmptyState
                icon={FileSearch}
                heading="Result not found"
                description="This analysis may have been deleted, or it belongs to another account."
                action={{ label: "Back to Analysis", onClick: () => router.push("/analysis"), icon: ArrowLeft }}
                ctaVariant="primary"
              />
            ) : (
              <EmptyState
                icon={TriangleAlert}
                heading="Could not load this result"
                description="Something went wrong while loading it. Try again in a moment."
                action={{ label: "Try again", onClick: () => void runQuery.refetch(), icon: RotateCw }}
                ctaVariant="primary"
              />
            )}
          </div>
        )}
        {runQuery.data && <NewVersion result={runQuery.data} itemId={itemId} />}
      </div>
    </div>
  );
}

function NewVersion({ result, itemId }: { result: GapAnalysisResponse; itemId: number | null }) {
  const { run } = result;
  const item = itemId === null ? null : result.items.find((i) => i.item_id === itemId) ?? null;
  const missingItem = item?.status === "missing";
  const willRecheck = useMemo(() => (item ? itemsUsing(result.items, itemDocument(item)) : []), [item, result.items]);
  const state = useNewVersion(run, item ? itemId : null);
  const back = `/analysis/${encodeURIComponent(run.run_id)}${item?.requirement_key ? `?item=${encodeURIComponent(item.requirement_key)}` : ""}`;

  if (!run.analysis_id) {
    return (
      <EmptyState
        icon={FileSearch}
        heading="Run the analysis again first"
        description="This result was stored before new versions could be added."
        className="my-10"
      />
    );
  }

  return (
    <>
      <Link href={back} className="flex items-center gap-1.5 self-start text-sm text-muted-foreground transition-colors hover:text-foreground">
        <ArrowLeft className="h-4 w-4" />
        {runTitle(run)}
      </Link>
      <header className="flex max-w-3xl flex-col gap-2">
        <h1 className="font-manrope text-3xl font-extrabold text-foreground">{missingItem ? COPY.titleMissing : COPY.title}</h1>
        <p className="text-base text-muted-foreground">{missingItem ? COPY.introMissing : COPY.intro}</p>
        {item && <p className="text-sm text-muted-foreground">{[item.code, item.label].filter(Boolean).join(" · ")}</p>}
      </header>

      {state.stage === "recognised" && state.page ? (
        <>
          <RecognisedCard
            page={state.page}
            onChangeFile={state.reset}
            onConfirm={state.confirm}
            checking={state.checking}
            blocked={state.blocked}
          />
          {state.checking && (
            <p role="status" className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 aria-hidden="true" className="size-4 animate-spin" />
              {COPY.checkingText}
            </p>
          )}
        </>
      ) : (
        <UploadPanel
          stage={state.stage}
          fileName={state.fileName}
          revising={item?.revising ?? null}
          willRecheck={willRecheck}
          missingItem={missingItem}
          onUpload={state.upload}
        />
      )}
    </>
  );
}
