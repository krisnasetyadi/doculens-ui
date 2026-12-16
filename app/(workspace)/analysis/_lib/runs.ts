import { z } from "zod";

import type { GapItemStatus } from "@/services/gap-analysis/type/gap-analysis.type";

interface NamedRun {
  framework_name: string;
  name?: string | null;
  goal?: string | null;
}

interface SearchableRun extends NamedRun {
  reference_collection_ids: string[];
  target_collection_ids: string[];
}

/** A run as the Analysis table names it: the name the user gave it (MS-1239), else its framework. */
export const runLabel = (run: NamedRun) => run.name || run.framework_name;

/** A run's heading on its result pages: the name the user gave it, else its goal, else its framework. */
export const runTitle = (run: NamedRun) => run.name || run.goal || run.framework_name;

/** Analysis → row menu → Rename (MS-1239). Same 200 characters the server allows. */
export const runNameSchema = z.object({
  name: z.string().trim().min(1, "Enter a name").max(200, "Use 200 characters or fewer"),
});
export type RunNameValues = z.infer<typeof runNameSchema>;

/** Runs whose name, framework or any of whose documents (reference or company) contains `query`,
 * ignoring case and the spaces around it. `labelOf` turns a collection id into its name. */
export function filterRuns<T extends SearchableRun>(runs: T[], query: string, labelOf: (id: string) => string): T[] {
  const needle = query.trim().toLocaleLowerCase();
  if (!needle) return runs;
  return runs.filter((run) =>
    [run.name ?? "", run.framework_name, ...[...run.reference_collection_ids, ...run.target_collection_ids].map(labelOf)].some(
      (text) => text.toLocaleLowerCase().includes(needle),
    ),
  );
}


/** "45s", "3m 05s", "1h 02m": how long an analysis has been running. */
export function formatElapsed(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  if (hours > 0) return `${hours}h ${pad(minutes)}m`;
  if (minutes > 0) return `${minutes}m ${pad(seconds)}s`;
  return `${seconds}s`;
}

/** How each status reads on the results page (MS-1112). */
export const STATUS_META: Record<
  GapItemStatus,
  { label: string; hint: string; badge: "success" | "warning" | "destructive" | "secondary"; detailTitle: string }
> = {
  missing: {
    label: "Missing",
    hint: "no document covers it yet",
    badge: "destructive",
    detailTitle: "What is missing",
  },
  incomplete: {
    label: "Incomplete",
    hint: "the document exists, but something is missing",
    badge: "warning",
    detailTitle: "What is missing",
  },
  needs_decision: {
    label: "Needs your decision",
    hint: "the AI is not sure, you decide",
    badge: "secondary",
    detailTitle: "Why you need to decide",
  },
  done: {
    label: "Done",
    hint: "nothing to do",
    badge: "success",
    detailTitle: "Why it is done",
  },
  not_applicable: {
    label: "Not applicable",
    hint: "not counted",
    badge: "secondary",
    detailTitle: "Why it does not apply",
  },
};

/** The order a run's counts are shown in, best first. */
export const SUMMARY_ORDER: GapItemStatus[] = ["done", "incomplete", "missing", "needs_decision", "not_applicable"];
