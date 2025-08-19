import { useEffect } from "react";
import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import WebsiteCarousel from "@/components/website-carousel";
import ServicesSection from "@/components/services-section";
import TeamSection from "@/components/team-section";
import ContactSection from "@/components/contact-section";

export default function Home() {
  useEffect(() => {
    // Smooth scroll behavior for the entire page
    document.documentElement.style.scrollBehavior = "smooth";
    
    return () => {
      document.documentElement.style.scrollBehavior = "auto";
    };
  }, []);

  return (
    <div className="min-h-screen bg-ds-white">
      <Navigation />
      <main role="main">
        <HeroSection />
        <section aria-labelledby="portfolio-heading">
          <WebsiteCarousel />
        </section>
        <ServicesSection />
        <TeamSection />
        <ContactSection />
      </main>
      
      <footer className="border-t border-gray-200 py-8 bg-white/80 backdrop-blur-sm" data-testid="footer" role="contentinfo">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-ds-night/60">
            <p data-testid="text-copyright">&copy; 2025 Daedastream. All Rights Reserved. San Diego, CA</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
