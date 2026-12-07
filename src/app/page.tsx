import { AboutSection } from "@/components/sections/about-section";
import { ActivitiesSection } from "@/components/sections/activities-section";
import { ContactSection } from "@/components/sections/contact-section";
import { GallerySection } from "@/components/sections/gallery-section";
import { HeroSection } from "@/components/sections/hero-section";
import { MiniGamesSection } from "@/components/sections/mini-games-section";
import { ReviewsSection } from "@/components/sections/reviews-section";
import { resolveAvailableActivityImages } from "@/lib/game-images";

export default function Home() {
  const activityImages = resolveAvailableActivityImages();

  return (
    <>
      <HeroSection />
      <AboutSection />
      <ActivitiesSection activityImages={activityImages} />
      <MiniGamesSection />
      <GallerySection />
      <ReviewsSection />
      <ContactSection />
    </>
  );
}
