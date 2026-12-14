"use client";

import { useState } from "react";
import { Check, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { NewVersionPage } from "@/services/gap-analysis/type/gap-analysis.type";
import {
  NEW_VERSION_COPY as COPY,
  documentFromValue,
  documentValue,
  oldVersionName,
  questionFor,
} from "../_lib/new-version";

type Replaces = { collection_id: string; file_name: string } | null;

const BOX = "mt-2.5 flex flex-col gap-2.5 rounded-lg border border-primary/20 bg-info-soft/40 px-4 py-3.5";

/** The question that confirms the upload: "Replace Rev. 00 with this?" when the AI matched the
 * document; for a Missing item, whether to check it with this document; otherwise which document it
 * replaces, or that it is a new one. */
export function VersionQuestion({
  page,
  onConfirm,
  checking,
  blocked,
}: {
  page: NewVersionPage;
  onConfirm: (replaces: Replaces) => void;
  checking: boolean;
  blocked: boolean;
}) {
  const question = questionFor(page);
  const [picking, setPicking] = useState(question === "pick");
  const busy = { loading: checking, loadingText: COPY.checking, disabled: blocked || checking };

  return (
    <section className={BOX} aria-live="polite">
      {question === "missing" && (
        <>
          <b>{COPY.missingQuestion(page.from_item?.label ?? "")}</b>
          <span className="text-[13px] text-muted-foreground">{COPY.missingText}</span>
          <Actions blocked={blocked}>
            <Button onClick={() => onConfirm(null)} icon={<RefreshCw className="size-4" />} {...busy}>
              {COPY.confirmMissing}
            </Button>
          </Actions>
        </>
      )}
      {question === "replace" && page.match && !picking && (
        <>
          <b>{COPY.replaceQuestion(oldVersionName(page, page.match))}</b>
          <span className="text-[13px] text-muted-foreground">
            {page.rechecks.length
              ? COPY.replaceText(oldVersionName(page, page.match), page.rechecks.length)
              : COPY.replaceTextNone(oldVersionName(page, page.match))}
          </span>
          <Actions blocked={blocked}>
            <Button onClick={() => onConfirm({ collection_id: page.match!.collection_id, file_name: page.match!.file_name })} icon={<Check className="size-4" />} {...busy}>
              {COPY.confirmReplace}
            </Button>
            <Button variant="ghost" onClick={() => setPicking(true)} disabled={checking}>
              {COPY.differentDocument}
            </Button>
          </Actions>
        </>
      )}
      {(question === "pick" || picking) && question !== "missing" && (
        <PickDocument page={page} onConfirm={onConfirm} busy={busy} blocked={blocked} />
      )}
    </section>
  );
}

const NEW = "new";

/** "Which document does this replace?": one of the analysis's documents, or a new one. */
function PickDocument({
  page,
  onConfirm,
  busy,
  blocked,
}: {
  page: NewVersionPage;
  onConfirm: (replaces: Replaces) => void;
  busy: { loading: boolean; loadingText: string; disabled: boolean };
  blocked: boolean;
}) {
  const [mode, setMode] = useState<"replace" | typeof NEW>(page.documents.length ? "replace" : NEW);
  const [picked, setPicked] = useState("");
  const replaces = mode === NEW ? null : documentFromValue(picked);
  const ready = mode === NEW || !!replaces;

  return (
    <>
      <b>{COPY.pickQuestion}</b>
      <RadioGroup value={mode} onValueChange={(value) => setMode(value as typeof mode)} className="gap-2">
        {page.documents.length > 0 && (
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <RadioGroupItem id="nv-replace" value="replace" />
              <Label htmlFor="nv-replace">{COPY.pickLabel}</Label>
            </div>
            {mode === "replace" && (
              <Select value={picked} onValueChange={setPicked}>
                <SelectTrigger className="ml-6 max-w-md bg-background" aria-label={COPY.pickLabel}>
                  <SelectValue placeholder={COPY.pickPlaceholder} />
                </SelectTrigger>
                <SelectContent>
                  {page.documents.map((d) => (
                    <SelectItem key={documentValue(d)} value={documentValue(d)}>
                      {d.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </div>
        )}
        <div className="flex items-start gap-2">
          <RadioGroupItem id="nv-new" value={NEW} className="mt-0.5" />
          <Label htmlFor="nv-new" className="flex flex-col items-start gap-0.5">
            {COPY.newDocument}
            <span className="text-[13px] font-normal text-muted-foreground">{COPY.newDocumentText}</span>
          </Label>
        </div>
      </RadioGroup>
      <Actions blocked={blocked}>
        <Button onClick={() => onConfirm(replaces)} icon={<Check className="size-4" />} {...busy} disabled={busy.disabled || !ready}>
          {mode === NEW ? COPY.confirmNew : COPY.confirmPicked}
        </Button>
      </Actions>
    </>
  );
}

function Actions({ blocked, children }: { blocked: boolean; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex flex-wrap gap-2.5">{children}</div>
      {blocked && <span className="text-[13px] text-muted-foreground">{COPY.blocked}</span>}
    </div>
  );
}
