import Home from "./components/Home";
import HeadingSection from "./components/HeadingSection";
import HeroSection from "./components/HeroSection";
import FAQSection from "./components/FAQSection";
import LeadTrackingSection from "./components/LeadTrackingSection";
import FinalCTASection from "./components/FinalCTASection";
import CollaborationSection from "./components/CollaborationSection";
import IntegrationsSection from "./components/IntegrationsSection";
import FooterSection from "./components/FooterSection";

export default function page() {
  return (
    <main>
      <Home />
      <HeroSection />
      <HeadingSection />
      <LeadTrackingSection />
      <CollaborationSection />
      <IntegrationsSection />
      <FAQSection />
      <FinalCTASection />
      <FooterSection/>
    </main>
  );
}
