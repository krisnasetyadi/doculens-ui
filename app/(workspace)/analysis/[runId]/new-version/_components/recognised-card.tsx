"use client";

import { CircleAlert, CircleCheck, FileText, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { NewVersionPage } from "@/services/gap-analysis/type/gap-analysis.type";
import { NEW_VERSION_COPY as COPY, oldVersionName, versionName } from "../_lib/new-version";
import { VersionQuestion } from "./version-question";

const SECTION_LABEL = "font-manrope text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground";

/** The file the AI read (MS-1118 mockup "File dikenali" / "Belum disahkan"): which document it is a
 * new revision of, its approval block, then the question that confirms it. */
export function RecognisedCard({
  page,
  onChangeFile,
  onConfirm,
  checking,
  blocked,
}: {
  page: NewVersionPage;
  onChangeFile: () => void;
  onConfirm: (replaces: { collection_id: string; file_name: string } | null) => void;
  checking: boolean;
  blocked: boolean;
}) {
  const names = page.rechecks.map((r) => r.label).join(", ");
  return (
    <Card className="max-w-3xl gap-1.5 p-6">
      <div className="flex items-center gap-3 pb-2">
        <FileText aria-hidden="true" className="size-7 shrink-0 text-primary" />
        <div className="flex min-w-0 flex-1 flex-col">
          <b className="truncate">{page.file_name}</b>
          <span className="text-[13px] text-muted-foreground">{page.title}</span>
        </div>
        <Button variant="ghost" size="sm" onClick={onChangeFile} disabled={checking}>
          {COPY.changeFile}
        </Button>
      </div>

      <h2 className={SECTION_LABEL}>{COPY.recognisedTitle}</h2>
      {!page.missing_item && <Identity page={page} />}
      <SignOff page={page} names={names || (page.from_item?.label ?? "")} />

      <VersionQuestion page={page} onConfirm={onConfirm} checking={checking} blocked={blocked} />
    </Card>
  );
}

function Identity({ page }: { page: NewVersionPage }) {
  if (!page.match) {
    return <Line tone="info" title={page.read ? COPY.noMatch : COPY.notRead} />;
  }
  const from = page.match.revision ? versionName(page.match.revision, "") : null;
  const to = page.revision ? versionName(page.revision, "") : null;
  return (
    <>
      <Line tone="ok" title={COPY.sameDocument(page.title, oldVersionName(page, page.match))} text={COPY.sameDocumentWhy(from, to)} />
      {page.newer === false && <Line tone="warn" title={COPY.notNewer(from, to)} />}
    </>
  );
}

function SignOff({ page, names }: { page: NewVersionPage; names: string }) {
  const { sign_off: signOff } = page;
  if (signOff.state === "signed") return <Line tone="ok" title={COPY.signed} text={COPY.signedBy(signOff) || null} />;
  if (signOff.state === "not_signed") return <Line tone="warn" title={COPY.notSigned} text={COPY.notSignedText(names)} />;
  return <Line tone="info" title={COPY.noBlock} text={COPY.noBlockText} />;
}

const TONE = {
  ok: { Icon: CircleCheck, className: "text-success" },
  warn: { Icon: CircleAlert, className: "text-warning" },
  info: { Icon: Info, className: "text-muted-foreground" },
} as const;

function Line({ tone, title, text = null }: { tone: keyof typeof TONE; title: string; text?: string | null }) {
  const { Icon, className } = TONE[tone];
  return (
    <div className="flex items-start gap-3 border-t border-border/60 py-3 text-sm">
      <Icon aria-hidden="true" className={`mt-0.5 size-5 shrink-0 ${className}`} />
      <span className="flex-1">
        <span className={tone === "warn" ? "font-semibold" : undefined}>{title}</span>
        {text && (
          <>
            <br />
            <span className="text-[13px] text-muted-foreground">{text}</span>
          </>
        )}
      </span>
    </div>
  );
}
