"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { pdfCollectionsQueries } from "@/services/pdf-collections/handler/pdf-collections.queries";

const SEPARATOR = "\u0000";

/** "Choose from Sources": one of the user's files, this run's documents first. Files already
 * attached are left out. The dialog closes at once; the page shows the file being checked. */
export function SourcesPickerDialog({
  open,
  onOpenChange,
  runDocumentIds,
  isAttached,
  onPick,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  runDocumentIds: string[];
  isAttached: (collectionId: string, fileName: string) => boolean;
  onPick: (collectionId: string, fileName: string) => void;
}) {
  const collectionsQuery = useQuery({ ...pdfCollectionsQueries.list(), enabled: open });
  const [value, setValue] = useState("");
  useEffect(() => {
    if (open) setValue("");
  }, [open]);

  const options = useMemo(() => {
    const rank = (id: string) => (runDocumentIds.includes(id) ? 0 : 1);
    return [...(collectionsQuery.data ?? [])]
      .sort((a, b) => rank(a.collection_id) - rank(b.collection_id))
      .flatMap((collection) =>
        collection.file_names
          .filter((fileName) => !isAttached(collection.collection_id, fileName))
          .map((fileName) => ({
            value: `${collection.collection_id}${SEPARATOR}${fileName}`,
            label: collection.title && collection.title !== fileName ? `${fileName} · ${collection.title}` : fileName,
          })),
      );
  }, [collectionsQuery.data, runDocumentIds, isAttached]);

  const pick = () => {
    const [collectionId, fileName] = value.split(SEPARATOR);
    if (!collectionId || !fileName) return;
    onOpenChange(false);
    onPick(collectionId, fileName);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Choose from Sources</DialogTitle>
          <DialogDescription>Pick the record that shows this was carried out. The AI reads it and says what it covers.</DialogDescription>
        </DialogHeader>
        <Select value={value} onValueChange={setValue}>
          <SelectTrigger aria-label="File" className="w-full min-w-0">
            <SelectValue
              placeholder={
                collectionsQuery.isPending
                  ? "Loading your files…"
                  : collectionsQuery.isError
                    ? "Couldn't load your files"
                    : options.length === 0
                      ? "No other files in Sources"
                      : "Choose a file"
              }
            />
          </SelectTrigger>
          <SelectContent>
            {options.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="button" onClick={pick} disabled={!value}>
            Add as evidence
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/** "Write a note": what was done, and where the original record is kept. A note is kept as
 * self-declared, with its author and date, and never covers a need on its own. */
export function NoteDialog({
  open,
  onOpenChange,
  onSave,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Resolves when the note is stored (the dialog closes); rejects after its own toast. */
  onSave: (note: string, recordLocation: string | null) => Promise<void>;
}) {
  const noteId = useId();
  const locationId = useId();
  const [note, setNote] = useState("");
  const [location, setLocation] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    if (open) {
      setNote("");
      setLocation("");
      setError(null);
    }
  }, [open]);

  const save = () => {
    if (!note.trim()) {
      setError("Write what was done");
      return;
    }
    setSaving(true);
    onSave(note.trim(), location.trim() || null)
      .then(() => onOpenChange(false))
      .catch(() => {
        // The toast said what failed; keep what was typed.
      })
      .finally(() => setSaving(false));
  };

  return (
    <Dialog open={open} onOpenChange={(next) => { if (!saving) onOpenChange(next); }}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Write a note</DialogTitle>
          <DialogDescription>
            A note is kept as self-declared, with your name and the date. It is on record for the auditor, but it
            doesn&apos;t cover a need: the status changes only with the record itself.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor={noteId}>What was done</Label>
            <Textarea
              id={noteId}
              rows={4}
              value={note}
              onChange={(event) => {
                setNote(event.target.value);
                setError(null);
              }}
              aria-invalid={!!error}
              aria-describedby={error ? `${noteId}-error` : undefined}
              placeholder="The restore of the March backup was tested on 12 March by Budi and checked by Dewi."
              maxLength={2000}
            />
            {error && (
              <p id={`${noteId}-error`} className="text-xs text-destructive">
                {error}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor={locationId}>Where is the original record kept?</Label>
            <Input
              id={locationId}
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              placeholder="IT binder, shelf 2 · or the system it is in"
              maxLength={500}
            />
            <p className="text-xs text-muted-foreground">So the auditor can ask for it.</p>
          </div>
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={saving}>
            Cancel
          </Button>
          <Button type="button" onClick={save} loading={saving} loadingText="Saving…">
            Save note
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
