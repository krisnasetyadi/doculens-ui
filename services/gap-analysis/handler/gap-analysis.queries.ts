import { mutationOptions, queryOptions, type QueryClient } from "@tanstack/react-query";
import type { EvidencePage, GapAnalysisResponse, GapAnalysisRunListItem, RevisionPage } from "../type/gap-analysis.type";
import { gapAnalysisApi } from "./gap-analysis.api";
import { pdfCollectionsKeys } from "@/services/pdf-collections/handler/pdf-collections.keys";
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

  /** One item's evidence page (MS-1116). Not retried: opening it can ask the AI (what the
   * requirement needs, a changed file checked again), so a failure is shown with Try again
   * instead of paying for the same AI call three more times. */
  evidence: (runId: string, itemId: number) =>
    queryOptions({
      queryKey: gapAnalysisKeys.evidence(runId, itemId),
      queryFn: () => gapAnalysisApi.getEvidence({ runId, itemId }),
      retry: false,
    }),

  /** One item's "Complete with AI" page (MS-1117). Not retried, like the evidence page: opening it
   * can ask the AI to write the suggestions. */
  revision: (runId: string, itemId: number) =>
    queryOptions({
      queryKey: gapAnalysisKeys.revision(runId, itemId),
      queryFn: () => gapAnalysisApi.getRevision({ runId, itemId }),
      retry: false,
    }),

  /** Rule sets a new check can reuse (MS-1114). */
  analyses: () =>
    queryOptions({
      queryKey: gapAnalysisKeys.analyses(),
      queryFn: gapAnalysisApi.listAnalyses,
    }),
};

/** Put the evidence page the server answered with in the cache, and refetch the run it belongs to
 * (exact: not the evidence page itself, which is under the run's key). */
function syncEvidence(client: QueryClient, runId: string, itemId: number, page: EvidencePage) {
  client.setQueryData(gapAnalysisKeys.evidence(runId, itemId), page);
  return client.invalidateQueries({ queryKey: gapAnalysisKeys.run(runId), exact: true });
}

function syncRevision(client: QueryClient, runId: string, itemId: number, page: RevisionPage) {
  client.setQueryData(gapAnalysisKeys.revision(runId, itemId), page);
}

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

  /** The saved name replaces the one in the cached list and result at once, so the table and the
   * result's heading change without a refetch (MS-1239). */
  rename: () =>
    mutationOptions({
      mutationFn: gapAnalysisApi.renameRun,
      onSuccess: ({ run_id, name }, _vars, _onMutateResult, { client }) => {
        client.setQueryData<GapAnalysisRunListItem[]>(gapAnalysisKeys.runs(), (runs) =>
          runs?.map((run) => (run.run_id === run_id ? { ...run, name } : run)),
        );
        client.setQueryData<GapAnalysisResponse>(gapAnalysisKeys.run(run_id), (result) =>
          result && { ...result, run: { ...result.run, name } },
        );
      },
      meta: { invalidates: [gapAnalysisKeys.runs()] },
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

  /** Adding or removing evidence (MS-1116) answers with the evidence page as it now reads, which
   * replaces the cached one. The item's status may have changed, so its run and the history list's
   * counts refetch. */
  addEvidence: () =>
    mutationOptions({
      mutationFn: gapAnalysisApi.addEvidence,
      onSuccess: (page, { runId, itemId }, _onMutateResult, { client }) => syncEvidence(client, runId, itemId, page),
      meta: { invalidates: [gapAnalysisKeys.runs()] },
    }),

  removeEvidence: () =>
    mutationOptions({
      mutationFn: gapAnalysisApi.removeEvidence,
      onSuccess: (page, { runId, itemId }, _onMutateResult, { client }) => syncEvidence(client, runId, itemId, page),
      meta: { invalidates: [gapAnalysisKeys.runs()] },
    }),

  /** A choice on a suggestion (MS-1117) answers with the page as it now reads, which replaces the
   * cached one. The item's status does not change, so the run is left alone. */
  chooseOnSuggestion: () =>
    mutationOptions({
      mutationFn: gapAnalysisApi.chooseOnSuggestion,
      onSuccess: (page, { runId, itemId }, _onMutateResult, { client }) => syncRevision(client, runId, itemId, page),
    }),

  restartRevision: () =>
    mutationOptions({
      mutationFn: gapAnalysisApi.restartRevision,
      onSuccess: (page, { runId, itemId }, _onMutateResult, { client }) => syncRevision(client, runId, itemId, page),
    }),

  /** The download marks the item "<name> is revising", shown on this page and on the run. */
  downloadRevision: () =>
    mutationOptions({
      mutationFn: gapAnalysisApi.downloadRevision,
      onSuccess: (_blob, { runId, itemId }, _onMutateResult, { client }) =>
        Promise.all([
          client.invalidateQueries({ queryKey: gapAnalysisKeys.revision(runId, itemId) }),
          client.invalidateQueries({ queryKey: gapAnalysisKeys.run(runId), exact: true }),
        ]),
    }),

  /** Reads only: the AI's reading of an uploaded file is stored until confirmed, nothing cached changes. */
  recogniseNewVersion: () =>
    mutationOptions({
      mutationFn: gapAnalysisApi.recogniseNewVersion,
    }),

  /** Confirming a new version (MS-1118) makes a new run: it is cached under its own id, the run it
   * started from refetches (its newest run moved on), and the history list, the analyses and Sources
   * (the replaced file is switched off) refetch. */
  confirmNewVersion: () =>
    mutationOptions({
      mutationFn: gapAnalysisApi.confirmNewVersion,
      onSuccess: (result, { runId }, _onMutateResult, { client }) => {
        client.setQueryData(gapAnalysisKeys.run(result.run.run_id), result);
        return client.invalidateQueries({ queryKey: gapAnalysisKeys.run(runId), exact: true });
      },
      meta: { invalidates: [gapAnalysisKeys.runs(), gapAnalysisKeys.analyses(), pdfCollectionsKeys.list()] },
    }),

  /** Downloads the report; nothing cached changes. */
  export: () =>
    mutationOptions({
      mutationFn: gapAnalysisApi.exportRun,
    }),
};
