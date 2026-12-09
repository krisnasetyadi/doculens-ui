"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useToast, errorToast } from "@/hooks/use-toast";
import { gapAnalysisMutations, gapAnalysisQueries } from "@/services/gap-analysis/handler/gap-analysis.queries";
import type { EvidencePage, EvidenceSource } from "@/services/gap-analysis/type/gap-analysis.type";
import { pdfCollectionsApi } from "@/services/pdf-collections/handler/pdf-collections.api";
import { pdfCollectionsKeys } from "@/services/pdf-collections/handler/pdf-collections.keys";
import { saveMessage, type SaveMessage } from "../_lib/evidence";

/**
 * One item's evidence page (MS-1116). Every change is saved at once: the server stores it, rates a
 * file, recalculates the item and answers with the page as it now reads, whose message says what
 * the save did to the status (saveMessage). The run behind it refetches, so the result page shows
 * the new status on the way back.
 *
 * `busy` names what is being added while the AI reads it ("Checking log.xlsx…"); one change runs at
 * a time, as each one recalculates the same item.
 */
export function useEvidence(runId: string, itemId: number) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const query = useQuery(gapAnalysisQueries.evidence(runId, itemId));
  const addMutation = useMutation(gapAnalysisMutations.addEvidence());
  const removeMutation = useMutation(gapAnalysisMutations.removeEvidence());
  const [message, setMessage] = useState<SaveMessage | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [uploading, setUploading] = useState<string | null>(null);

  const saved = (page: EvidencePage, selectId: string | null) => {
    setMessage(saveMessage(page));
    setSelectedId(selectId);
  };

  /** Attach a file the user can open; resolves once it is rated and saved. */
  const addFile = (source: EvidenceSource, collectionId: string, fileName: string) =>
    addMutation
      .mutateAsync({ runId, itemId, body: { kind: "file", source, collection_id: collectionId, file_name: fileName } })
      .then(
        (page) => {
          const added = page.evidence.find((e) => e.collection_id === collectionId && e.file_name === fileName);
          saved(page, added?.evidence_id ?? null);
        },
        (err: unknown) => {
          toast(errorToast("Couldn't add the evidence", err));
          throw err;
        },
      );

  /** Save a self-declared note; rejects after its own toast, so the dialog keeps what was typed. */
  const addNote = (note: string, recordLocation: string | null) =>
    addMutation.mutateAsync({ runId, itemId, body: { kind: "note", note, record_location: recordLocation } }).then(
      (page) => saved(page, page.evidence.at(-1)?.evidence_id ?? null),
      (err: unknown) => {
        toast(errorToast("Couldn't save the note", err));
        throw err;
      },
    );

  /** Upload a file to Sources like the Sources page does, then attach it. */
  const upload = (file: File) => {
    const body = new FormData();
    body.append("files", file);
    setUploading(file.name);
    return pdfCollectionsApi
      .uploadSource(body, "database", () => {})
      .then(
        (data) => {
          void queryClient.invalidateQueries({ queryKey: pdfCollectionsKeys.list() });
          setUploading(null);
          return addFile("upload", data.collection_id, data.file_names?.[0] ?? file.name);
        },
        (err: unknown) => {
          setUploading(null);
          toast(errorToast("Couldn't upload the file", err));
        },
      )
      .catch(() => {
        // addFile's own toast said what failed.
      });
  };

  const remove = (evidenceId: string) =>
    removeMutation.mutate(
      { runId, itemId, evidenceId },
      {
        onSuccess: (page) => saved(page, null),
        onError: (err) => toast(errorToast("Couldn't remove the evidence", err)),
      },
    );

  const adding = addMutation.isPending ? addMutation.variables?.body : null;
  const busy = uploading
    ? `Uploading ${uploading}…`
    : adding
      ? adding.kind === "file"
        ? `Checking ${adding.file_name}…`
        : "Saving the note…"
      : removeMutation.isPending
        ? "Removing…"
        : null;

  return {
    query,
    message,
    dismissMessage: () => setMessage(null),
    selectedId,
    select: setSelectedId,
    addFile: (source: EvidenceSource, collectionId: string, fileName: string) =>
      addFile(source, collectionId, fileName).catch(() => {}),
    addNote,
    upload,
    remove,
    busy,
    removingId: removeMutation.isPending ? (removeMutation.variables?.evidenceId ?? null) : null,
  };
}
