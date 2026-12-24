"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import { NativeSelect } from "@/components/native-select";
import { COMPARISON_ROWS, PLANS, type Plan } from "@/lib/pricing-plans";
import { cn } from "@/lib/utils";

/** The recommended plan's column is tinted from top to bottom. */
const TEAM_COLUMN = "bg-[#edf3ff] text-[#194997] dark:bg-secondary dark:text-secondary-foreground";

/**
 * Feature by feature, plan by plan. Four columns do not fit on a phone, so there the table has two,
 * and the plan in each is chosen from its header.
 */
export function PlanComparison() {
  const [pair, setPair] = useState<[Plan["id"], Plan["id"]]>(["individual", "team"]);

  return (
    <>
      <ComparisonTable planIds={PLANS.map((plan) => plan.id)} className="max-md:hidden" />
      <ComparisonTable
        planIds={pair}
        className="md:hidden"
        onPick={(column, planId) => {
          // Picking the plan already shown in the other column swaps the two.
          const other = pair[1 - column];
          const next: [Plan["id"], Plan["id"]] = [...pair];
          next[column] = planId;
          if (planId === other) next[1 - column] = pair[column];
          setPair(next);
        }}
      />
    </>
  );
}

function ComparisonTable({
  planIds,
  className,
  onPick,
}: {
  planIds: Plan["id"][];
  className?: string;
  onPick?: (column: number, planId: Plan["id"]) => void;
}) {
  const plans = planIds.map((id) => PLANS.find((plan) => plan.id === id) as Plan);

  return (
    <table className={cn("w-full table-fixed border-separate border-spacing-0 text-left font-manrope text-[clamp(14px,1.02vw,18px)]/[1.45] font-[540] tracking-[-0.02em]", className)}>
      <caption className="sr-only">What each plan includes</caption>
      <thead>
        <tr>
          <th scope="col" className="w-[31%] border-b border-border py-[1.16em] pr-3 align-bottom text-muted-foreground max-[359px]:w-[28%] md:w-[22%] md:px-[1.2em]">
            Feature
          </th>
          {plans.map((plan, column) => (
            <th
              key={column}
              scope="col"
              className={cn("border-b border-border py-[1.16em] pr-2 pl-3 align-bottom font-[650] max-[359px]:pr-1 max-[359px]:pl-2 md:px-[1.2em]", plan.highlight && TEAM_COLUMN, plan.highlight && "rounded-t-2xl")}
            >
              {onPick ? (
                <NativeSelect
                  flush
                  aria-label={`Plan in column ${column + 1}`}
                  value={plan.id}
                  onChange={(event) => onPick(column, event.target.value as Plan["id"])}
                  className="focus-ring rounded-md bg-transparent text-base font-semibold max-[359px]:tracking-[-0.05em]"
                >
                  {PLANS.map((option) => (
                    <option key={option.id} value={option.id} className="bg-card text-foreground">
                      {option.name}
                    </option>
                  ))}
                </NativeSelect>
              ) : (
                plan.name
              )}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {COMPARISON_ROWS.map((row, index) => (
          <tr key={row.label}>
            <th scope="row" className="border-b border-border py-[1.16em] pr-3 font-[540] text-muted-foreground md:px-[1.2em]">
              {row.label}
            </th>
            {plans.map((plan, column) => (
              <td
                key={column}
                className={cn(
                  "border-b border-border px-3 py-[1.16em] break-words tabular-nums max-[359px]:pr-1 max-[359px]:pl-2 md:px-[1.2em]",
                  plan.highlight && TEAM_COLUMN,
                  plan.highlight && index === COMPARISON_ROWS.length - 1 && "rounded-b-2xl",
                )}
              >
                <Value value={row.values[plan.id]} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Value({ value }: { value: string | boolean }) {
  if (typeof value === "string") return value;
  const Icon = value ? Check : X;
  return (
    <>
      <Icon aria-hidden="true" className={cn("size-[1.15em] stroke-2", value ? "text-link" : "text-subtle-foreground opacity-70")} />
      <span className="sr-only">{value ? "Included" : "Not included"}</span>
    </>
  );
}
