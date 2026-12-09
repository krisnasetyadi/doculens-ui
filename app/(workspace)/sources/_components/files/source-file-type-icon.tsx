import { useEffect, useState } from "react";
import { Check, FileImage, FileSpreadsheet, FileText, FileType2, Loader2, MessageCircle, Presentation, Table2, X, type LucideIcon } from "lucide-react";
import { uploadStageLabel, type UploadStage } from "@/services/upload-progress";
import type { UploadStatus } from "../../_types/sources.type";
import { IconTile } from "@/components/icon-tile";
import { RED_TEXT_CLASS, RED_WASH_CLASS } from "@/lib/danger-styles";

const TYPE_VISUALS: Record<string, { icon: LucideIcon; background: string; color: string }> = {
  PDF: { icon: FileText, background: RED_WASH_CLASS, color: RED_TEXT_CLASS },
  DOC: { icon: FileType2, background: "bg-blue-50 dark:bg-[#20365e]", color: "text-blue-600 dark:text-[#82a5ff]" },
  DOCX: { icon: FileType2, background: "bg-blue-50 dark:bg-[#20365e]", color: "text-blue-600 dark:text-[#82a5ff]" },
  CSV: { icon: Table2, background: "bg-emerald-50 dark:bg-[#17443d]", color: "text-emerald-600 dark:text-[#50d5a5]" },
  XLSX: { icon: FileSpreadsheet, background: "bg-emerald-50 dark:bg-[#17443d]", color: "text-emerald-600 dark:text-[#50d5a5]" },
  TXT: { icon: FileText, background: "bg-violet-50 dark:bg-[#342550]", color: "text-violet-700 dark:text-[#b69cff]" },
  PPTX: { icon: Presentation, background: "bg-orange-50 dark:bg-[#4a2a17]", color: "text-orange-700 dark:text-[#ffa36e]" },
  PNG: { icon: FileImage, background: "bg-sky-50 dark:bg-[#173448]", color: "text-sky-700 dark:text-[#7cc8f2]" },
  JPG: { icon: FileImage, background: "bg-sky-50 dark:bg-[#173448]", color: "text-sky-700 dark:text-[#7cc8f2]" },
  WhatsApp: { icon: MessageCircle, background: "bg-green-50 dark:bg-[#173c2b]", color: "text-green-600 dark:text-green-400" },
};

const OTHER_VISUAL = { icon: FileText, background: "bg-yellow-50 dark:bg-[#473415]", color: "text-yellow-700 dark:text-amber-400" };
const RESULT_BADGE_DURATION_MS = 2500;

export function SourceFileTypeIcon({
  type,
  status,
  progress = 0,
  stage = "reading",
  finishedAt,
}: {
  type: string;
  status: UploadStatus;
  progress?: number;
  stage?: UploadStage;
  finishedAt?: number;
}) {
  const [showBadge, setShowBadge] = useState(() =>
    status === "uploading" || (finishedAt !== undefined && Date.now() - finishedAt < RESULT_BADGE_DURATION_MS),
  );

  useEffect(() => {
    if (status === "uploading") {
      setShowBadge(true);
      return;
    }
    const remaining = finishedAt === undefined ? 0 : RESULT_BADGE_DURATION_MS - (Date.now() - finishedAt);
    setShowBadge(remaining > 0);
    if (remaining <= 0) return;
    const timer = window.setTimeout(() => setShowBadge(false), remaining);
    return () => window.clearTimeout(timer);
  }, [status, finishedAt]);

  const visual = TYPE_VISUALS[type] ?? OTHER_VISUAL;
  const Icon = visual.icon;
  const StatusGlyph = status === "uploading" ? Loader2 : status === "error" ? X : Check;
  const statusColor = status === "uploading" ? "bg-primary" : status === "error" ? "bg-destructive" : "bg-success";

  return (
    <span className="relative inline-flex size-9 shrink-0">
      <IconTile tone="none" role="img" aria-label={`${type} source`} aria-hidden={undefined} className={visual.background}>
        <Icon className={`size-[18px] ${visual.color}`} aria-hidden="true" />
      </IconTile>
      {showBadge && <span
        role={status === "uploading" ? "progressbar" : "img"}
        aria-label={status === "uploading" ? "Source preparation" : status === "error" ? "Upload failed" : "Upload complete"}
        aria-valuemin={status === "uploading" ? 0 : undefined}
        aria-valuemax={status === "uploading" ? 100 : undefined}
        aria-valuenow={status === "uploading" ? progress : undefined}
        aria-valuetext={status === "uploading" ? `${uploadStageLabel(stage, type)}: ${progress}%` : undefined}
        className={`absolute -bottom-0.5 -right-0.5 inline-flex size-3.5 items-center justify-center rounded-full border-2 border-card p-0 text-white [&>svg]:size-2 ${statusColor}`}
      >
        <StatusGlyph className={status === "uploading" ? "animate-spin motion-reduce:animate-none" : undefined} aria-hidden="true" />
      </span>}
    </span>
  );
}
