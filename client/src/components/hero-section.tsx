import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import { logger } from "@shared/logger";

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    logger.info('HeroSection', 'Component mounted', {
      viewportHeight: window.innerHeight,
      viewportWidth: window.innerWidth,
      scrollPosition: window.scrollY
    });

    return () => {
      logger.info('HeroSection', 'Component unmounted');
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    logger.info('HeroSection', 'User clicked scroll button', { 
      targetSection: sectionId,
      currentScrollY: window.scrollY 
    });
    
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      logger.warn('HeroSection', 'Target section not found', { sectionId });
    }
  };

  return (
    <section 
      ref={heroRef}
      id="hero" 
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden hero-gradient"
    >
      {/* Simplified Background Elements */}
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 rounded-full bg-ds-azure/10 animate-float"></div>
        <div className="absolute bottom-1/3 right-1/3 w-48 h-48 sm:w-64 sm:h-64 md:w-96 md:h-96 rounded-full bg-ds-lavender/20 animate-float-delayed"></div>
        <div className="absolute top-1/2 right-1/4 w-24 h-24 sm:w-32 sm:h-32 md:w-48 md:h-48 rounded-full bg-ds-azure/5 animate-float-slow"></div>
      </div>
      
      <motion.div 
        className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <motion.h1 
          className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black text-ds-night mb-6 sm:mb-8 leading-tight tracking-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          data-testid="text-hero-title"
        >
          Custom website design, <span className="text-ds-azure font-black">based in San Diego</span>
        </motion.h1>
        
        <motion.h2 
          className="text-lg xs:text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-ds-night/90 mb-12 sm:mb-16 leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          data-testid="text-hero-subtitle"
        >
          End-to-end custom solutions by Daedastream
        </motion.h2>
        
        <motion.div 
          className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center w-full max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
        >
          <Button
            onClick={() => scrollToSection("past-work")}
            className="w-full sm:w-auto bg-ds-azure text-white px-8 sm:px-12 py-4 sm:py-6 rounded-lg sm:rounded-xl font-bold text-lg sm:text-xl hover:bg-ds-azure/90 transition-all duration-200 hover:scale-105 shadow-xl hover:shadow-2xl border-2 sm:border-4 border-ds-azure"
            data-testid="button-view-past-work"
          >
            View Past Work
          </Button>
          <Button
            onClick={() => scrollToSection("services")}
            variant="outline"
            className="w-full sm:w-auto border-2 sm:border-4 border-ds-azure text-ds-azure px-8 sm:px-12 py-4 sm:py-6 rounded-lg sm:rounded-xl font-bold text-lg sm:text-xl hover:bg-ds-azure hover:text-white transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-xl"
            data-testid="button-our-services"
          >
            Our Services
          </Button>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8, ease: "easeOut" }}
      >
        <button
          onClick={() => scrollToSection("past-work")}
          className="flex flex-col items-center space-y-2 group cursor-pointer"
          data-testid="button-scroll-indicator"
          aria-label="Scroll to next section"
        >
          <span className="text-ds-night/60 text-sm font-medium group-hover:text-ds-azure transition-colors duration-200">
            Scroll to explore
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="p-2 rounded-full bg-white/80 backdrop-blur-sm shadow-lg group-hover:bg-ds-azure/10 group-hover:shadow-xl transition-all duration-200"
          >
            <ChevronDown className="w-6 h-6 text-ds-azure" />
          </motion.div>
        </button>
      </motion.div>
    </section>
  );
}