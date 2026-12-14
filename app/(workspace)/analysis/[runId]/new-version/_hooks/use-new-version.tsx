"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { ToastAction } from "@/components/ui/toast";
import { useToast, errorToast } from "@/hooks/use-toast";
import { gapAnalysisMutations } from "@/services/gap-analysis/handler/gap-analysis.queries";
import type { GapAnalysisRun, NewVersionPage } from "@/services/gap-analysis/type/gap-analysis.type";
import { pdfCollectionsApi } from "@/services/pdf-collections/handler/pdf-collections.api";
import { pdfCollectionsKeys } from "@/services/pdf-collections/handler/pdf-collections.keys";
import { useAnalysisRunStore } from "@/stores/analysis-run-store";

export type NewVersionStage = "pick" | "uploading" | "reading" | "recognised";

/**
 * "Upload new version" (MS-1118): the file goes to Sources like any upload, the AI reads it
 * (recognise), and the user answers the replace question. Confirming rechecks the requirements that
 * use the replaced document as one request, tracked in the analysis run store like "Check again", so
 * only one analysis runs at a time and the result still opens if the user left the page.
 */
export function useNewVersion(run: GapAnalysisRun | null, itemId: number | null) {
  const router = useRouter();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const recogniseMutation = useMutation(gapAnalysisMutations.recogniseNewVersion());
  const confirmMutation = useMutation(gapAnalysisMutations.confirmNewVersion());
  const active = useAnalysisRunStore((s) => (s.active?.status === "running" ? s.active : null));
  const setActive = useAnalysisRunStore((s) => s.setActive);
  const [stage, setStage] = useState<NewVersionStage>("pick");
  const [fileName, setFileName] = useState<string | null>(null);
  const [page, setPage] = useState<NewVersionPage | null>(null);

  const runId = run?.run_id ?? "";
  const checking = !!run && active?.repeatsRunId === runId;
  const blocked = !!active && !checking;

  const reset = () => {
    setStage("pick");
    setFileName(null);
    setPage(null);
  };

  /** Upload to Sources, then let the AI read it. */
  const upload = (file: File) => {
    if (!run) return;
    const body = new FormData();
    body.append("files", file);
    setFileName(file.name);
    setStage("uploading");
    pdfCollectionsApi
      .uploadSource(body, "database", () => {})
      .then((data) => {
        void queryClient.invalidateQueries({ queryKey: pdfCollectionsKeys.list() });
        setStage("reading");
        return recogniseMutation.mutateAsync({
          runId,
          body: { collection_id: data.collection_id, file_name: data.file_names?.[0] ?? file.name, item_id: itemId },
        });
      })
      .then(
        (recognised) => {
          setPage(recognised);
          setStage("recognised");
        },
        (err: unknown) => {
          reset();
          toast(errorToast("Couldn't read the new version", err));
        },
      );
  };

  /** Record the version (replacing `replaces`, or nothing) and recheck what uses it. */
  const confirm = (replaces: { collection_id: string; file_name: string } | null) => {
    if (!run || !page || useAnalysisRunStore.getState().active?.status === "running") return;
    const startedAt = Date.now();
    setActive({
      frameworkName: run.framework_name,
      documentNames: [page.file_name],
      startedAt,
      status: "running",
      repeatsRunId: runId,
    });
    const isCurrent = () => useAnalysisRunStore.getState().active?.startedAt === startedAt;
    const from = window.location.pathname;
    // Settled on the promise, not mutate()'s callbacks: those are dropped when the page unmounts.
    confirmMutation
      .mutateAsync({ runId, body: { collection_id: page.collection_id, file_name: page.file_name, item_id: itemId, replaces } })
      .then(
        (result) => {
          if (!isCurrent()) return;
          setActive(null);
          const next = `/analysis/${encodeURIComponent(result.run.run_id)}`;
          if (window.location.pathname === from) {
            router.push(next);
            toast({ title: "Checked again", description: "The requirements that use this document were checked again.", variant: "success" });
            return;
          }
          toast({
            title: "Checked again",
            description: `"${page.title}" was added to the analysis.`,
            variant: "success",
            action: <ToastAction altText="View result" onClick={() => router.push(next)}>View result</ToastAction>,
          });
        },
        (err: unknown) => {
          if (!isCurrent()) return;
          setActive(null);
          toast(errorToast("Couldn't check again", err));
        },
      );
  };

  return { stage, fileName, page, upload, confirm, reset, checking, blocked };
}
