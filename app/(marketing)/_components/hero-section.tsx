import { ArrowDown } from "lucide-react";
import { pillVariants } from "@/components/pill";
import { cn } from "@/lib/utils";
import { PICTURE_ACTION, PictureHero, Underlined } from "../../_components/picture-hero";
import { HeroPaper } from "./hero-paper";
import { StartLink } from "./start-link";

export function HeroSection() {
  return (
    <PictureHero
      id="top"
      data-nav-section=""
      title={
        <>
          Ask anything.
          <br />
          See the <Underlined>source.</Underlined>
        </>
      }
      description="Ask across files, chats, and databases. Find the exact passage behind an answer or check a policy against your rules."
      actions={
        <>
          <StartLink className={PICTURE_ACTION} />
          <a
            href="#analysis"
            className={cn(pillVariants({ tone: "outline", size: "xl" }), "border-white/30 bg-white/8 backdrop-blur-[18px]", PICTURE_ACTION)}
          >
            How it works
            <ArrowDown />
          </a>
        </>
      }
      drawing={<HeroPaper />}
    />
  );
}
