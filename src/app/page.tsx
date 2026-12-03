import { getCvAvailability } from "@/lib/cv";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { HighlightsStrip } from "@/components/sections/HighlightsStrip";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ResearchSection } from "@/components/sections/ResearchSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { LeadershipSection } from "@/components/sections/LeadershipSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  const cv = getCvAvailability();

  return (
    <>
      <Navbar cv={cv} />
      <main id="main-content" className="flex-1">
        <HeroSection cv={cv} />
        <HighlightsStrip />
        <ProjectsSection />
        <AboutSection cv={cv} />
        <SkillsSection />
        <ResearchSection />
        <CertificationsSection />
        <LeadershipSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
