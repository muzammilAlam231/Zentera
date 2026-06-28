import NavBar from "@/components/NavBar";
import SceneLayer from "@/components/SceneLayer";
import GlassBackdrop from "@/components/GlassBackdrop";
import ScrollProgress from "@/components/ScrollProgress";
import WhatsAppButton from "@/components/WhatsAppButton";
import ServicesBackgroundSync from "@/components/ServicesBackgroundSync";
import Dog from "./Dog";
import HeroSection from "./HeroSection";
import ProjectSection from "./ProjectSection";
import StatsBar from "./StatsBar";
import PortfolioSection from "./PortfolioSection";
import AboutSection from "./AboutSection";
import ContactSection from "./ContactSection";
import BackGroundImages from "./BackGroundImages";
import FooterSection from "./FooterSection";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <NavBar />
      <main className="relative overflow-x-clip">
        <ServicesBackgroundSync />
        <SceneLayer>
          <BackGroundImages />
          <Dog />
        </SceneLayer>
        <GlassBackdrop />

        <HeroSection />
        <ProjectSection />

        <div className="content-layer relative z-10 overflow-x-clip">
          <StatsBar />
          <PortfolioSection />
          <AboutSection />
          <ContactSection />
          <FooterSection />
        </div>
      </main>
      <WhatsAppButton />
    </>
  );
}
