import { HeroSlider } from "@/components/store/HeroSlider";
import { CategoryGrid } from "@/components/store/CategoryGrid";
import { ProductShowcase } from "@/components/store/ProductShowcase";
import { BakeryStory } from "@/components/store/BakeryStory";
import { VideoReels } from "@/components/store/VideoReels";
import { TrustBadges } from "@/components/store/TrustBadges";

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <ProductShowcase />
      <CategoryGrid />
      <BakeryStory />
      {/* <TrustBadges />
      <VideoReels /> */}
    </>
  );
}
