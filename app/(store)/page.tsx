import { HeroSlider } from "@/components/store/HeroSlider";
import { FeatureLinksStrip } from "@/components/store/FeatureLinksStrip";
import { ProductShowcase } from "@/components/store/ProductShowcase";
import { WeeklyOffer } from "@/components/store/WeeklyOffer";
import { ServicesGrid } from "@/components/store/ServicesGrid";
import { VideoReels } from "@/components/store/VideoReels";
import { TrustBadges } from "@/components/store/TrustBadges";

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <FeatureLinksStrip />
      <ProductShowcase />
      <WeeklyOffer />
      <ServicesGrid />
      {/* <TrustBadges />
      <VideoReels /> */}
    </>
  );
}
