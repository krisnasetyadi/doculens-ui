export const gapAnalysisKeys = {
  all: ["gap-analysis"] as const,
  runs: () => [...gapAnalysisKeys.all, "runs"] as const,
  run: (runId: string) => [...gapAnalysisKeys.all, "run", runId] as const,
  /** One item's evidence page (MS-1116). */
  evidence: (runId: string, itemId: number) => [...gapAnalysisKeys.run(runId), "evidence", itemId] as const,
  /** One item's "Complete with AI" page (MS-1117). */
  revision: (runId: string, itemId: number) => [...gapAnalysisKeys.run(runId), "revision", itemId] as const,
  /** Analyses whose rule set a new check can reuse (MS-1114). */
  analyses: () => [...gapAnalysisKeys.all, "analyses"] as const,
};
