import { ArtBackground } from "@/components/art-background";
import { FirstQuestion } from "./first-question";

/** The last invitation, above the footer it runs into. The header steps aside once it is reached. */
export function ClosingSection() {
  return (
    <section
      data-header-tone="ink"
      data-header-hides=""
      aria-labelledby="closing-title"
      className="on-ink frame relative isolate grid min-h-[520px] grid-cols-1 place-items-center rounded-b-none bg-ink px-[5%] py-20 text-center md:min-h-[clamp(370px,min(44vw,54svh),700px)]"
    >
      <ArtBackground
        src="/marketing/light-arc.webp"
        className="object-[62%_77%] max-md:object-[78%_55%]"
        tintClassName="bg-[linear-gradient(#050e2426,#050e2400_55%,#050e2455_78%,#050e24),radial-gradient(ellipse_52%_83%_at_50%_43%,#050e24ab,#050e2471_53%,transparent_93%)]"
      />
      <div className="reveal mb-[3.2%] w-full">
        <h2
          id="closing-title"
          className="mx-auto font-manrope text-[clamp(38px,11.5vw,60px)]/[1.08] font-[480] tracking-[-0.058em] max-md:max-w-[7em] md:text-[clamp(48px,4.8vw,80px)]/[1.03]"
        >
          Ask your first question.
        </h2>
        <FirstQuestion className="mt-7 md:mt-9" />
      </div>
    </section>
  );
}
