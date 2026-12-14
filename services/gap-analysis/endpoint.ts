import { ENDPOINT } from "@/services/endpoint";

export const GAP_ANALYSIS_ENDPOINT = {
  BASE: ENDPOINT.GAP_ANALYSIS,
  RUNS: "runs",
  EXPORT: "export",
  ITEMS: "items",
  CORRECTION: "correction",
  EVIDENCE: "evidence",
  REVISION: "revision",
  NEW_VERSION: "new-version",
  SETUP_SUGGEST: "setup/suggest",
  SETUP_DRAFT: "setup/draft",
  ANALYSES: "analyses",
} as const;
