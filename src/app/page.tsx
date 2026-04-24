import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { SiteHeader } from "@/components/SiteHeader";
import { StaycationShowcase } from "@/components/StaycationShowcase";
import { TopBanner } from "@/components/TopBanner";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <TopBanner />
      <SiteHeader />

      <main className="mx-auto w-full max-w-6xl px-4 pt-8">
        <HeroSection />

        <StaycationShowcase />
      </main>

      <Footer />
    </div>
  );
}
