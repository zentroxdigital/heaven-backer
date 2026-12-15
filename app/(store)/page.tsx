import { HeroSlider } from "@/components/store/HeroSlider";
import { FeatureLinksStrip } from "@/components/store/FeatureLinksStrip";
import { ProductShowcase } from "@/components/store/ProductShowcase";
import { ChairmanMessage } from "@/components/store/ChairmanMessage";
import { WeeklyOffer } from "@/components/store/WeeklyOffer";
import { ServicesGrid } from "@/components/store/ServicesGrid";
import { CTABand } from "@/components/store/CTABand";
import { VideoReels } from "@/components/store/VideoReels";
import { TrustBadges } from "@/components/store/TrustBadges";

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <FeatureLinksStrip />
      <ProductShowcase />
      <ChairmanMessage />
      <WeeklyOffer />
      <ServicesGrid />
      <CTABand />
      {/* <TrustBadges />
      <VideoReels /> */}
    </>
  );
}
