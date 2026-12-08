import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AudiovisualPillar } from "@/components/AudiovisualPillar";
import { CrmAutomationSection } from "@/components/CrmAutomationSection";
import { RivieraMayaSection } from "@/components/RivieraMayaSection";
import { MediaGallery } from "@/components/MediaGallery";
import { MeetingCta } from "@/components/MeetingCta";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <AudiovisualPillar />
        <CrmAutomationSection />
        <RivieraMayaSection />
        <MediaGallery />
        <MeetingCta />
      </main>
      <Footer />
    </div>
  );
}
