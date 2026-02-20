import Navbar from "@/components/Navbar";
import HeroSlider from "@/components/HeroSlider";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import ProjectsSection from "@/components/ProjectsSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import StatsSection from "@/components/StatsSection";
import CTABanner from "@/components/CTABanner";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { ContactDetailsSection } from "@/components/ContactDetailsSection";
import ScrollToTop from "@/components/ui/ScrollToTop";
import LenisProvider from "@/Providers/LenisProviders";
import { useState } from "react";

const Index = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <div className="min-h-screen">
      <LenisProvider>
        <ScrollToTop mobileOpen={mobileOpen} />
        <Navbar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
        <HeroSlider />
        <ContactDetailsSection />
        <ProjectsSection />
        <AboutSection />
        {/* <ServicesSection /> */}
        {/* <WhyChooseUs /> */}
        {/* <StatsSection /> */}
        <CTABanner />
        <ContactSection />
        <Footer />
      </LenisProvider>
    </div>
  );
};

export default Index;
