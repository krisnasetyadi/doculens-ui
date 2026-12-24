import { ShellCard } from "@/components/brand-shell";
import { Skeleton } from "@/components/ui/skeleton";
import { SKELETON_TONE } from "@/lib/skeleton-tones";
import { cn } from "@/lib/utils";

// Page fallback for the login and register cards, shown while the search params resolve. The title
// and description are static, so they render for real; the fields, button and links are placeholders
// in the sizes of the real card: a field block is a 20px label, a 6px gap and a 46px input (72px),
// the button is 44px, and the two lines under it are 21px and 20px.

/** Heights of the field blocks; a field with a hint under it is taller (register's password). */
export const LOGIN_FIELDS = [72, 72];
export const REGISTER_FIELDS = [72, 72, 94, 72];

export function AuthCardSkeleton({
  title,
  description,
  fields,
  label,
}: {
  title: string;
  description: string;
  fields: number[];
  label: string;
}) {
  return (
    <ShellCard role="status" aria-busy="true">
      <span className="sr-only">{label}</span>
      <h1 className="type-card-title">{title}</h1>
      <p className="type-body-md mt-2 text-muted-foreground">{description}</p>
      <div aria-hidden="true">
        <div className={cn("mt-5.5 grid gap-4", fields === REGISTER_FIELDS && "short:mt-4 short:gap-2.5")}>
          {fields.map((height, index) => (
            <div key={index} className="grid content-start gap-1.5" style={{ height }}>
              <div className="flex h-5 items-center">
                <Skeleton className={cn("h-[7px]", index % 2 === 0 ? "w-10" : "w-16")} />
              </div>
              {/* The input box is real chrome, not data: a plain bordered shape. */}
              <div className="h-11.5 rounded-lg border border-input" />
            </div>
          ))}
          <Skeleton className={cn("mt-1.5 h-11 w-full rounded-full", SKELETON_TONE.chip)} />
        </div>
        <div className="mt-4.5 flex h-[21px] items-center justify-center short:mt-3.5">
          <Skeleton className="h-[9px] w-[216px]" />
        </div>
        <div className="mt-2 flex h-5 items-center justify-center">
          <Skeleton className="h-[7px] w-[151px]" />
        </div>
      </div>
    </ShellCard>
  );
}
