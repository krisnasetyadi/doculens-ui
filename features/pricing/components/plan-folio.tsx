import { cn } from "@/lib/utils";

/** A small stack of pages, one more for each plan. Decorative: the plan's name is right under it. */
export function PlanFolio({ sheets, warm = false }: { sheets: number; /** Peach pages, for the dark card. */ warm?: boolean }) {
  return (
    <span aria-hidden="true" className="relative block h-9.75 w-13">
      {Array.from({ length: sheets }, (_, index) => {
        const front = index === sheets - 1;
        return (
          <span
            key={index}
            className={cn(
              "absolute top-[3px] left-px h-8 w-6.25 origin-bottom rounded-[4px] shadow-[0_3px_6px_#142b651f,inset_0_0_0_1px_#1a4ba035] transition-transform duration-500 ease-settle",
              "[transform:translateX(calc(var(--layer)*5px))_rotate(calc(-9deg+var(--layer)*9deg))] motion-safe:group-hover:[transform:translate(calc(var(--layer)*7px),-2px)_rotate(calc(-12deg+var(--layer)*13deg))]",
              warm
                ? front
                  ? "bg-[linear-gradient(140deg,#fffdf9,#ffebd7_65%,#ffc497)]"
                  : "bg-[linear-gradient(130deg,#fff,#81a9ff)]"
                : front
                  ? "bg-[linear-gradient(140deg,#f5faff,#accbff_77%,#ffdec7)]"
                  : "bg-[linear-gradient(120deg,#b5d1ff,#4076e8)]",
            )}
            style={{ "--layer": sheets - 1 - index } as React.CSSProperties}
          >
            {front && (
              <span className="mx-1.25 mt-1.75 grid gap-[4.5px]">
                {["w-[70%]", "w-full", "w-[86%]"].map((width) => (
                  <span key={width} className={cn("h-[1.5px] bg-[#3460ac]", width)} />
                ))}
              </span>
            )}
          </span>
        );
      })}
    </span>
  );
}
