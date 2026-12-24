import { SiteFooter } from "../_components/site-footer";
import { SiteHeader } from "../_components/site-header";
import { AnalysisSection } from "./_components/analysis-section";
import { AskSection } from "./_components/ask-section";
import { ClosingSection } from "./_components/closing-section";
import { HeroSection } from "./_components/hero-section";
import { PricingSection } from "./_components/pricing-section";
import { ReviewSection } from "./_components/review-section";
import { SourceTicker } from "./_components/source-ticker";
import { SourcesSection } from "./_components/sources-section";
import { VideoSection } from "./_components/video-section";
import { PRODUCT_VIDEO } from "./_lib/product-video";

export default function LandingPage() {
  return (
    <>
      <SiteHeader overlay />
      <main id="main" tabIndex={-1} className="outline-none">
        <HeroSection />
        <SourceTicker />
        {PRODUCT_VIDEO && <VideoSection video={PRODUCT_VIDEO} />}
        <SourcesSection />
        <AskSection />
        <AnalysisSection />
        <ReviewSection />
        <PricingSection />
        <ClosingSection />
      </main>
      <SiteFooter joined />
    </>
  );
}
