import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { SimpleParticleField } from "./simple-particle-field";
import { logger } from "@shared/logger";

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const [showParticles, setShowParticles] = useState(false);

  useEffect(() => {
    logger.info('HeroSection', 'Component mounted', {
      viewportHeight: window.innerHeight,
      viewportWidth: window.innerWidth,
      scrollPosition: window.scrollY
    });

    // Delay particle field to avoid competing with initial animations
    const particleTimer = setTimeout(() => {
      setShowParticles(true);
    }, 800); // Start after main animations complete

    return () => {
      logger.info('HeroSection', 'Component unmounted');
      clearTimeout(particleTimer);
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
      {/* Interactive Particle Field Background - Delayed for Performance */}
      {showParticles && <SimpleParticleField className="absolute inset-0 z-0" />}
      
      {/* Main Content Container - Perfectly Centered */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center w-full min-h-screen px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="flex flex-col items-center justify-center text-center max-w-6xl mx-auto w-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          style={{ willChange: "opacity" }}
        >
          <motion.h1 
            className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black text-ds-night mb-6 sm:mb-8 leading-tight tracking-tight text-center w-full"
            initial={{ opacity: 0, transform: "translateY(20px)" }}
            animate={{ opacity: 1, transform: "translateY(0px)" }}
            transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
            style={{ willChange: "opacity, transform" }}
            data-testid="text-hero-title"
          >
            Custom website design, <span className="text-ds-azure font-black">for faith communities</span>
          </motion.h1>
          
          <motion.h2 
            className="text-lg xs:text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-ds-night/90 mb-12 sm:mb-16 leading-relaxed text-center w-full"
            initial={{ opacity: 0, transform: "translateY(20px)" }}
            animate={{ opacity: 1, transform: "translateY(0px)" }}
            transition={{ duration: 0.4, delay: 0.2, ease: "easeOut" }}
            style={{ willChange: "opacity, transform" }}
            data-testid="text-hero-subtitle"
          >
            Development and maintenance made effortless
          </motion.h2>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center w-full max-w-2xl mx-auto"
            initial={{ opacity: 0, transform: "translateY(20px)" }}
            animate={{ opacity: 1, transform: "translateY(0px)" }}
            transition={{ duration: 0.4, delay: 0.3, ease: "easeOut" }}
            style={{ willChange: "opacity, transform" }}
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
      </div>

      {/* Scroll Indicator - Perfectly Centered */}
      <motion.div 
        className="absolute bottom-8 left-0 right-0 z-20 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.5, ease: "easeOut" }}
        style={{ willChange: "opacity" }}
      >
        <div className="flex justify-center items-center w-full">
          <button
            onClick={() => scrollToSection("past-work")}
            className="flex flex-col items-center justify-center space-y-2 group cursor-pointer pointer-events-auto"
            data-testid="button-scroll-indicator"
            aria-label="Scroll to next section"
          >
            <span className="text-ds-night/60 text-sm font-medium group-hover:text-ds-azure transition-colors duration-200 block text-center">
              Scroll to explore
            </span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="flex items-center justify-center p-2 rounded-full bg-white/80 backdrop-blur-sm shadow-lg group-hover:bg-ds-azure/10 group-hover:shadow-xl transition-all duration-200"
            >
              <ChevronDown className="w-6 h-6 text-ds-azure" />
            </motion.div>
          </button>
        </div>
      </motion.div>
    </section>
  );
}