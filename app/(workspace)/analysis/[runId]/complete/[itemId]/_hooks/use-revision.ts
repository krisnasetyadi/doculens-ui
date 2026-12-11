"use client";

import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useToast, errorToast } from "@/hooks/use-toast";
import { saveBlob } from "@/lib/save-file";
import { ApiError } from "@/services/api-error";
import { gapAnalysisMutations, gapAnalysisQueries } from "@/services/gap-analysis/handler/gap-analysis.queries";
import type { RevisionChoiceRequest, RevisionPage } from "@/services/gap-analysis/type/gap-analysis.type";
import { draftName, firstOpenStep } from "../_lib/revision";

/**
 * One item's "Complete with AI" page (MS-1117). The server stores every choice and answers with the
 * page as it now reads; the page shows one suggestion at a time. After a choice it moves to the next
 * suggestion not yet chosen, or to the review. The step shown is the user's, so going back to an
 * earlier suggestion stays there until they choose again.
 */
export function useRevision(runId: string, itemId: number) {
  const { toast } = useToast();
  const query = useQuery(gapAnalysisQueries.revision(runId, itemId));
  const chooseMutation = useMutation(gapAnalysisMutations.chooseOnSuggestion());
  const restartMutation = useMutation(gapAnalysisMutations.restartRevision());
  const downloadMutation = useMutation(gapAnalysisMutations.downloadRevision());
  // null: follow the first suggestion not yet chosen.
  const [pickedStep, setPickedStep] = useState<number | null>(null);
  const suggestions = query.data?.suggestions ?? [];
  const step = pickedStep ?? firstOpenStep(suggestions);

  /** A choice on the suggestion shown. Use and skip move on; an answer or an edit stays on it. */
  const choose = (suggestionId: string, body: RevisionChoiceRequest) =>
    chooseMutation.mutateAsync({ runId, itemId, suggestionId, body }).then(
      (page: RevisionPage) => {
        if (body.action === "use" || body.action === "skip") {
          const index = page.suggestions.findIndex((s) => s.id === suggestionId);
          const next = page.suggestions.findIndex((s, i) => i > index && !s.decision);
          setPickedStep(next === -1 ? firstOpenStep(page.suggestions) : next);
        }
      },
      (err: unknown) => {
        toast(errorToast("Couldn't save your choice", err));
        // 409: the document changed since the suggestions were written. Opening the page again
        // gets the ones for the file as it is now.
        if (err instanceof ApiError && err.status === 409) {
          setPickedStep(null);
          void query.refetch();
        }
        throw err;
      },
    );

  const restart = () =>
    restartMutation.mutate(
      { runId, itemId },
      {
        onSuccess: () => setPickedStep(0),
        onError: (err) => toast(errorToast("Couldn't start again", err)),
      },
    );

  const download = (fileName: string) =>
    downloadMutation.mutate(
      { runId, itemId },
      {
        onSuccess: (blob) => saveBlob(blob, draftName(fileName)),
        onError: (err) => toast(errorToast("Couldn't prepare the Word file", err)),
      },
    );

  return {
    query,
    step,
    goTo: setPickedStep,
    /** Resolves when saved; rejects after its own toast, so a form keeps what was typed. */
    choose,
    choosing: chooseMutation.isPending ? (chooseMutation.variables?.body.action ?? null) : null,
    restart,
    restarting: restartMutation.isPending,
    download,
    downloading: downloadMutation.isPending,
  };
}
