import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { FormFieldset } from "@/components/forms/form-fieldset";
import { FormInput } from "@/components/forms/form-input";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { runNameSchema, type RunNameValues } from "../_lib/runs";

/** Analysis → row menu → Rename (MS-1239). Opens on the run's current name; Cancel, Escape or a
 * click outside closes it and the next opening starts from the saved name again.
 *
 * `onSubmit` resolves when the name was saved (the dialog closes), or rejects after its own toast
 * (the dialog stays open with the typed name for another try). */
export function RenameRunDialog({
  open,
  onOpenChange,
  currentName,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentName: string;
  onSubmit: (name: string) => Promise<void>;
}) {
  const form = useForm<RunNameValues>({
    resolver: zodResolver(runNameSchema),
    defaultValues: { name: currentName },
  });
  const saving = form.formState.isSubmitting;

  useEffect(() => {
    if (open) form.reset({ name: currentName });
  }, [open, currentName, form]);

  const submit = form.handleSubmit(async ({ name }) => {
    // The same name needs no request.
    if (name === currentName) return onOpenChange(false);
    try {
      await onSubmit(name);
      onOpenChange(false);
    } catch {
      // The caller showed the failure as a toast; keep the dialog open with the name for another try.
    }
  });

  return (
    <Dialog open={open} onOpenChange={(next) => { if (!saving) onOpenChange(next); }}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Rename analysis</DialogTitle>
          <DialogDescription>Only the name changes. The result and what it was checked against stay the same.</DialogDescription>
        </DialogHeader>

        <form noValidate onSubmit={submit} className="contents">
          <FormFieldset busy={saving}>
            <div className="py-1">
              <FormInput
                control={form.control}
                name="name"
                label="Analysis name"
                placeholder="ISO 27001 internal audit, October"
                autoFocus
              />
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button type="submit" loading={saving} loadingText="Saving…">
                Save
              </Button>
            </DialogFooter>
          </FormFieldset>
        </form>
      </DialogContent>
    </Dialog>
  );
}
