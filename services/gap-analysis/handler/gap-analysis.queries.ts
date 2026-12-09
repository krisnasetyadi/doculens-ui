import { mutationOptions, queryOptions } from "@tanstack/react-query";
import { gapAnalysisApi } from "./gap-analysis.api";
import { gapAnalysisKeys } from "./gap-analysis.keys";

export const gapAnalysisQueries = {
  runs: () =>
    queryOptions({
      queryKey: gapAnalysisKeys.runs(),
      queryFn: gapAnalysisApi.listRuns,
    }),

  run: (runId: string) =>
    queryOptions({
      queryKey: gapAnalysisKeys.run(runId),
      queryFn: () => gapAnalysisApi.getRun(runId),
    }),

  /** Rule sets a new check can reuse (MS-1114). */
  analyses: () =>
    queryOptions({
      queryKey: gapAnalysisKeys.analyses(),
      queryFn: gapAnalysisApi.listAnalyses,
    }),
};

export const gapAnalysisMutations = {
  /** A finished run is saved by the server, so the history list gains it, and its analysis can be reused. */
  run: () =>
    mutationOptions({
      mutationFn: gapAnalysisApi.run,
      meta: { invalidates: [gapAnalysisKeys.runs(), gapAnalysisKeys.analyses()] },
    }),

  /** Reads only: what the AI suggests changes nothing cached. */
  suggestSetup: () =>
    mutationOptions({
      mutationFn: gapAnalysisApi.suggestSetup,
    }),

  draftRequirements: () =>
    mutationOptions({
      mutationFn: gapAnalysisApi.draftRequirements,
    }),

  delete: () =>
    mutationOptions({
      mutationFn: gapAnalysisApi.deleteRun,
      meta: { invalidates: [gapAnalysisKeys.runs()] },
    }),

  /** A correction (MS-1115) answers with the whole run as it now reads, which replaces the cached
   * one, so its counts and groups update at once; the history list's counts refetch. */
  correct: () =>
    mutationOptions({
      mutationFn: gapAnalysisApi.correctItem,
      onSuccess: (run, { runId }, _onMutateResult, { client }) => client.setQueryData(gapAnalysisKeys.run(runId), run),
      meta: { invalidates: [gapAnalysisKeys.runs()] },
    }),

  undoCorrection: () =>
    mutationOptions({
      mutationFn: gapAnalysisApi.undoCorrection,
      onSuccess: (run, { runId }, _onMutateResult, { client }) => client.setQueryData(gapAnalysisKeys.run(runId), run),
      meta: { invalidates: [gapAnalysisKeys.runs()] },
    }),

  /** Downloads the report; nothing cached changes. */
  export: () =>
    mutationOptions({
      mutationFn: gapAnalysisApi.exportRun,
    }),
};
