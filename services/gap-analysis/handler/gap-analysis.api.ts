import RequestHandler from "@/services/request-handler";
import { GAP_ANALYSIS_ENDPOINT } from "../endpoint";
import type {
  EvidenceAddRequest,
  EvidencePage,
  GapAnalysisCorrectionRequest,
  GapAnalysisExportFormat,
  NewVersionConfirmRequest,
  NewVersionPage,
  NewVersionRequest,
  ReusableAnalysis,
  RevisionChoiceRequest,
  RevisionPage,
  SetupDraft,
  SetupDraftRequest,
  SetupSuggestion,
  GapAnalysisRequest,
  GapAnalysisResponse,
  GapAnalysisRunListItem,
  RunDeletedResponse,
  RunRenamedResponse,
} from "../type/gap-analysis.type";

const api = new RequestHandler(GAP_ANALYSIS_ENDPOINT.BASE);

const correctionPath = (runId: string, itemId: number) =>
  `${encodeURIComponent(runId)}/${GAP_ANALYSIS_ENDPOINT.ITEMS}/${itemId}/${GAP_ANALYSIS_ENDPOINT.CORRECTION}`;

const evidencePath = (runId: string, itemId: number) =>
  `${encodeURIComponent(runId)}/${GAP_ANALYSIS_ENDPOINT.ITEMS}/${itemId}/${GAP_ANALYSIS_ENDPOINT.EVIDENCE}`;

const revisionPath = (runId: string, itemId: number) =>
  `${encodeURIComponent(runId)}/${GAP_ANALYSIS_ENDPOINT.ITEMS}/${itemId}/${GAP_ANALYSIS_ENDPOINT.REVISION}`;

const newVersionPath = (runId: string) => `${encodeURIComponent(runId)}/${GAP_ANALYSIS_ENDPOINT.NEW_VERSION}`;

export const gapAnalysisApi = {
  run: (body: GapAnalysisRequest): Promise<GapAnalysisResponse> => api.store<GapAnalysisResponse>(body),

  listRuns: async (): Promise<GapAnalysisRunListItem[]> => {
    const data = await api.find<GapAnalysisRunListItem[]>(GAP_ANALYSIS_ENDPOINT.RUNS);
    return Array.isArray(data) ? data : [];
  },

  getRun: (runId: string): Promise<GapAnalysisResponse> =>
    api.find<GapAnalysisResponse>(encodeURIComponent(runId)),

  /** Give a run its own name (MS-1239); the server answers with the name as saved. */
  renameRun: ({ runId, name }: { runId: string; name: string }): Promise<RunRenamedResponse> =>
    api.patchAt<RunRenamedResponse>(encodeURIComponent(runId), { name }),

  deleteRun: (runId: string): Promise<RunDeletedResponse> =>
    api.delete<RunDeletedResponse>(encodeURIComponent(runId)),

  /** Correct an item's status (MS-1115); resolves with the whole run as it now reads. */
  correctItem: ({ runId, itemId, body }: { runId: string; itemId: number; body: GapAnalysisCorrectionRequest }): Promise<GapAnalysisResponse> =>
    api.update<GapAnalysisResponse>(correctionPath(runId, itemId), body),

  /** Undo an item's correction; resolves with the whole run as it now reads. */
  undoCorrection: ({ runId, itemId }: { runId: string; itemId: number }): Promise<GapAnalysisResponse> =>
    api.delete<GapAnalysisResponse>(correctionPath(runId, itemId)),

  /** What a requirement needs as proof, its evidence so far and files to add (MS-1116). */
  getEvidence: ({ runId, itemId }: { runId: string; itemId: number }): Promise<EvidencePage> =>
    api.find<EvidencePage>(evidencePath(runId, itemId)),

  /** Attach a file (the AI rates it) or a self-declared note; resolves with the page as it now reads. */
  addEvidence: ({ runId, itemId, body }: { runId: string; itemId: number; body: EvidenceAddRequest }): Promise<EvidencePage> =>
    api.storeAt<EvidencePage>(evidencePath(runId, itemId), body),

  /** Take a piece of evidence off the requirement; resolves with the page as it now reads. */
  removeEvidence: ({ runId, itemId, evidenceId }: { runId: string; itemId: number; evidenceId: string }): Promise<EvidencePage> =>
    api.delete<EvidencePage>(`${evidencePath(runId, itemId)}/${encodeURIComponent(evidenceId)}`),

  /** The AI's suggestions to complete the item's Word document, one step each (MS-1117). Opening it
   * the first time, or after the file changed, asks the AI to write them. */
  getRevision: ({ runId, itemId }: { runId: string; itemId: number }): Promise<RevisionPage> =>
    api.find<RevisionPage>(revisionPath(runId, itemId)),

  /** Answer a suggestion's question, edit its text, use or skip it; resolves with the page as it now reads. */
  chooseOnSuggestion: ({
    runId,
    itemId,
    suggestionId,
    body,
  }: {
    runId: string;
    itemId: number;
    suggestionId: string;
    body: RevisionChoiceRequest;
  }): Promise<RevisionPage> =>
    api.update<RevisionPage>(`${revisionPath(runId, itemId)}/suggestions/${encodeURIComponent(suggestionId)}`, body),

  /** "Review the suggestions again": every choice cleared, answers and edits kept. */
  restartRevision: ({ runId, itemId }: { runId: string; itemId: number }): Promise<RevisionPage> =>
    api.storeAt<RevisionPage>(`${revisionPath(runId, itemId)}/restart`, {}),

  /** The original document with the used suggestions as tracked changes, for the caller to save. */
  downloadRevision: ({ runId, itemId }: { runId: string; itemId: number }): Promise<Blob> =>
    api.findBlob(`${revisionPath(runId, itemId)}/download`),

  /** A file just uploaded to Sources, read by the AI: the document of the analysis it replaces,
   * its revision and approval block, and what confirming it would recheck (MS-1118). */
  recogniseNewVersion: ({ runId, body }: { runId: string; body: NewVersionRequest }): Promise<NewVersionPage> =>
    api.storeAt<NewVersionPage>(`${newVersionPath(runId)}/recognise`, body),

  /** Record the new version and recheck the requirements that use the document it replaces;
   * resolves with the new run. */
  confirmNewVersion: ({ runId, body }: { runId: string; body: NewVersionConfirmRequest }): Promise<GapAnalysisResponse> =>
    api.storeAt<GapAnalysisResponse>(newVersionPath(runId), body),

  /** From "What do you want to check?": the rule file and folders the AI suggests (MS-1114). */
  suggestSetup: (goal: string): Promise<SetupSuggestion> =>
    api.storeAt<SetupSuggestion>(GAP_ANALYSIS_ENDPOINT.SETUP_SUGGEST, { goal }),

  /** The requirement list a new analysis would check, for the user to read first (MS-1114). */
  draftRequirements: (body: SetupDraftRequest): Promise<SetupDraft> =>
    api.storeAt<SetupDraft>(GAP_ANALYSIS_ENDPOINT.SETUP_DRAFT, body),

  listAnalyses: async (): Promise<ReusableAnalysis[]> => {
    const data = await api.find<ReusableAnalysis[]>(GAP_ANALYSIS_ENDPOINT.ANALYSES);
    return Array.isArray(data) ? data : [];
  },

  /** The report as a file, for the caller to save. */
  exportRun: ({ runId, format }: { runId: string; format: GapAnalysisExportFormat }): Promise<Blob> =>
    api.findBlob(`${encodeURIComponent(runId)}/${GAP_ANALYSIS_ENDPOINT.EXPORT}`, { format }),
};
