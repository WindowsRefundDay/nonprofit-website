import HeroSection from "@/components/page/home/hero-section";
import ValuesSection from "@/components/page/home/values-section";
import EventsSection from "@/components/page/home/events-section";
import ImpactSection from "@/components/page/home/impact-section";
import CtaSection from "@/components/page/home/cta-section";

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <ValuesSection />
      <EventsSection />
      <ImpactSection />
      <CtaSection />
    </div>
  );
}
