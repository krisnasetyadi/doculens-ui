"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, FileSearch, RotateCw, Sparkles, TriangleAlert } from "lucide-react";
import { isMissingError } from "@/services/api-error";
import { EmptyState } from "@/components/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import type { RevisionPage } from "@/services/gap-analysis/type/gap-analysis.type";
import { REVISION_COPY, isReviewStep } from "./_lib/revision";
import { useRevision } from "./_hooks/use-revision";
import { ProgressDots, RevisionHeader } from "./_components/revision-header";
import { ReviewSummary } from "./_components/review-summary";
import { SuggestionCard } from "./_components/suggestion-card";

/** "Complete with AI" on an Incomplete requirement whose document is a .docx (MS-1117): the AI's
 * suggestions one step at a time (answer its question, edit, use or skip), then the review and the
 * download, a copy of the document with the used ones as tracked changes. */
export default function CompleteWithAiRoute() {
  const { runId, itemId: itemParam } = useParams<{ runId: string; itemId: string }>();
  const itemId = Number(itemParam);
  const router = useRouter();
  const revision = useRevision(runId, itemId);
  const { query } = revision;
  const back = `/analysis/${encodeURIComponent(runId)}${query.data ? `?item=${encodeURIComponent(query.data.requirement_key)}` : ""}`;

  return (
    <div className="h-full overflow-y-auto bg-background [scrollbar-gutter:stable_both-edges]">
      <div className="mx-auto flex min-h-full max-w-4xl flex-col gap-4 px-4 py-8 sm:px-8">
        <Link
          href={back}
          className="flex items-center gap-1.5 self-start text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to results
        </Link>

        {query.isPending && <RevisionSkeleton />}
        {query.isError && (
          <div className="-mb-8 -mt-4 flex flex-1 items-center justify-center">
            {isMissingError(query.error) ? (
              <EmptyState
                icon={FileSearch}
                heading="Document not found"
                description="This result or its document may have been deleted, or it belongs to another account."
                action={{ label: "Back to Analysis", onClick: () => router.push("/analysis"), icon: ArrowLeft }}
                ctaVariant="primary"
              />
            ) : (
              <EmptyState
                icon={TriangleAlert}
                heading="Could not prepare the suggestions"
                description={query.error instanceof Error ? query.error.message : "Try again in a moment."}
                action={{ label: "Try again", onClick: () => void query.refetch(), icon: RotateCw }}
                ctaVariant="primary"
              />
            )}
          </div>
        )}
        {query.data && <Revision page={query.data} state={revision} />}
      </div>
    </div>
  );
}

function Revision({ page, state }: { page: RevisionPage; state: ReturnType<typeof useRevision> }) {
  const { step } = state;
  const suggestion = page.suggestions[step];
  return (
    <>
      <RevisionHeader page={page} />
      <ProgressDots page={page} step={step} onGoTo={state.goTo} />
      {isReviewStep(step, page.suggestions) || !suggestion ? (
        <ReviewSummary
          page={page}
          onDownload={() => state.download(page.file_name)}
          downloading={state.downloading}
          onRestart={state.restart}
          restarting={state.restarting}
        />
      ) : (
        <SuggestionCard
          key={suggestion.id}
          suggestion={suggestion}
          choosing={state.choosing}
          onChoose={(body) => state.choose(suggestion.id, body)}
          onBack={step > 0 ? () => state.goTo(step - 1) : null}
        />
      )}
    </>
  );
}

function RevisionSkeleton() {
  return (
    <div role="status" className="space-y-4">
      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        <Sparkles aria-hidden="true" className="size-4 animate-pulse" />
        {REVISION_COPY.writing}
      </p>
      <div aria-hidden="true" className="space-y-4">
        <Skeleton className="h-[140px] w-full" />
        <Skeleton className="h-[420px] w-full" />
      </div>
    </div>
  );
}
