import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-ds-lavender/20 via-ds-white to-ds-azure/10"></div>
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-ds-azure/10 animate-float"></div>
          <div className="absolute bottom-1/3 right-1/3 w-96 h-96 rounded-full bg-ds-lavender/20 animate-float-delayed"></div>
          <div className="absolute top-1/2 right-1/4 w-48 h-48 rounded-full bg-ds-azure/5 animate-float-slow"></div>
        </div>
      </div>
      
      <motion.div 
        className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.h1 
          className="text-4xl sm:text-5xl lg:text-6xl font-bold text-ds-night mb-6 leading-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          data-testid="text-hero-title"
        >
          Digital development studio<br />
          <span className="text-ds-azure">based in San Diego, California</span>
        </motion.h1>
        
        <motion.h2 
          className="text-xl sm:text-2xl lg:text-3xl text-ds-night/80 mb-12 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          data-testid="text-hero-subtitle"
        >
          End-to-end custom software solutions by Daedastream
        </motion.h2>
        
        <motion.div 
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Button
            onClick={() => scrollToSection("templates")}
            className="bg-ds-azure text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-ds-azure/90 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
            data-testid="button-view-work"
          >
            View Our Work
          </Button>
          <Button
            onClick={() => scrollToSection("services")}
            variant="outline"
            className="border-2 border-ds-azure text-ds-azure px-8 py-4 rounded-lg font-semibold text-lg hover:bg-ds-azure hover:text-white transition-all duration-200 transform hover:scale-105"
            data-testid="button-our-services"
          >
            Our Services
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}
