"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ChevronDown, Download, FileSpreadsheet, FileText, RefreshCw, Trash2, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { ActionMenuContent, ActionMenuItem } from "@/components/action-menu";
import { MENU_LUCIDE, MenuIcon } from "@/components/ui/menu-icons";
import { DeleteConfirmDialog } from "@/components/delete-confirm-dialog";
import { useToast, errorToast } from "@/hooks/use-toast";
import { formatDateTime } from "@/lib/date";
import { saveBlob } from "@/lib/save-file";
import { gapAnalysisKeys } from "@/services/gap-analysis/handler/gap-analysis.keys";
import { gapAnalysisMutations } from "@/services/gap-analysis/handler/gap-analysis.queries";
import type { GapAnalysisExportFormat, GapAnalysisRun } from "@/services/gap-analysis/type/gap-analysis.type";
import { EXPORT_COPY, EXPORT_OPTIONS, exportFileName, newVersionHref, searchedText } from "../_lib/results";
import { useCheckAgain } from "../_hooks/use-check-again";
import { runTitle } from "../../_lib/runs";

/** A result's title (the name the user gave it, else its goal, else its framework), what was checked and when, and what can be
 * done with the whole run: download it, check it again, delete it. */
export function ResultHeader({ run }: { run: GapAnalysisRun }) {
  const title = runTitle(run);
  const scope = searchedText(run.searched);
  const checkAgain = useCheckAgain(run);

  return (
    <div className="flex w-full flex-wrap items-start justify-between gap-3">
      <div className="min-w-0">
        <p className="font-manrope text-[11px] font-bold uppercase tracking-[0.2em] text-primary">Gap analysis</p>
        <h1 className="mt-1 font-manrope text-2xl font-extrabold text-foreground">{title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {scope ? `${scope} checked against ` : "Checked against "}
          {run.framework_name} · {formatDateTime(run.created_at)}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <DownloadMenu runId={run.run_id} title={title} />
        {/* A new version rechecks the requirements that use it (MS-1118); it needs an analysis to go to. */}
        {run.skill_id === "compliance_gap_check" && run.analysis_id && (
          <Button asChild variant="outline">
            <Link href={newVersionHref(run.run_id, null)}>
              <Upload aria-hidden="true" className="h-4 w-4" />
              Upload new version
            </Link>
          </Button>
        )}
        {/* The scenario skill is still a scaffold with nothing to check again. */}
        {run.skill_id === "compliance_gap_check" && (
          <Button
            variant="outline"
            onClick={checkAgain.start}
            loading={checkAgain.checking}
            loadingText="Checking…"
            disabled={checkAgain.blocked}
            title={checkAgain.blocked ? "Another analysis is running. Check again when it finishes." : undefined}
            icon={<RefreshCw className="h-4 w-4" />}
          >
            Check again
          </Button>
        )}
        <DeleteRunButton runId={run.run_id} title={title} />
      </div>
    </div>
  );
}

function DownloadMenu({ runId, title }: { runId: string; title: string }) {
  const { toast } = useToast();
  const exportMutation = useMutation(gapAnalysisMutations.export());

  const download = (format: GapAnalysisExportFormat) => {
    // shortcut: accented letters become hyphens; the minute keeps two same-day exports apart.
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 60).replace(/^-|-$/g, "");
    const when = new Date().toLocaleString("sv-SE").slice(0, 16).replace(" ", "-").replace(":", "");
    const name = ["gap-analysis", slug, when].filter(Boolean).join("-");
    exportMutation.mutate(
      { runId, format },
      {
        // MS-1238's readable name, with the extension of the format chosen (MS-1119: .xlsx too).
        onSuccess: (blob) => saveBlob(blob, exportFileName(name, format)),
        onError: (err) => toast(errorToast("Couldn't download the result", err)),
      },
    );
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          loading={exportMutation.isPending}
          loadingText="Downloading…"
          icon={<Download className="h-4 w-4" />}
        >
          {EXPORT_COPY.button}
          <ChevronDown className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <ActionMenuContent align="end">
        {EXPORT_OPTIONS.map((option) => (
          <ActionMenuItem key={option.format} onClick={() => download(option.format)}>
            <MenuIcon>
              {option.format === "xlsx" ? <FileSpreadsheet {...MENU_LUCIDE} /> : <FileText {...MENU_LUCIDE} />}
            </MenuIcon>
            {option.label}
          </ActionMenuItem>
        ))}
      </ActionMenuContent>
    </DropdownMenu>
  );
}

function DeleteRunButton({ runId, title }: { runId: string; title: string }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const deleteMutation = useMutation(gapAnalysisMutations.delete());
  const [confirming, setConfirming] = useState(false);

  /** Resolves to false on failure, so the confirmation stays open for another try. */
  const deleteRun = () =>
    deleteMutation
      .mutateAsync(runId)
      .then(() => {
        router.push("/analysis");
        // The page is leaving; drop its cached result instead of refetching a run that is gone.
        queryClient.removeQueries({ queryKey: gapAnalysisKeys.run(runId) });
        toast({ title: "Analysis deleted", variant: "success" });
        return true;
      })
      .catch((err: unknown) => {
        toast(errorToast("Couldn't delete this analysis", err));
        return false;
      });

  return (
    <>
      <Button variant="outline" onClick={() => setConfirming(true)} icon={<Trash2 className="h-4 w-4" />}>
        Delete
      </Button>
      <DeleteConfirmDialog
        open={confirming}
        onOpenChange={setConfirming}
        title="Delete this analysis?"
        description={`"${title}" and its result will be removed. This cannot be undone.`}
        onConfirm={deleteRun}
      />
    </>
  );
}
