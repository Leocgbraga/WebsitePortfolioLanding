import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const WebsiteCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const websites = [
    {
      title: "Church Template 1",
      url: "https://cute-flan-2a4d7b.netlify.app/",
      category: "Church Template"
    },
    {
      title: "Ellary and Doula",
      url: "https://ellaryandoula.com",
      category: "Website Design"
    },
    {
      title: "Church Template 2",
      url: "https://sacred-harbor-7s9hcqhq5z.replit.app",
      category: "Church Template"
    },
    {
      title: "Aerocell",
      url: "https://aerocell.replit.app",
      category: "Website Design"
    },
    {
      title: "Church Template 3",
      url: "https://churchtemplate-2-simpler-7s9hcqhq5z.replit.app",
      category: "Church Template"
    },
    {
      title: "NAI Wireless",
      url: "https://nai-wireless-landing-7s9hcqhq5z.replit.app",
      category: "Website Design"
    },
    {
      title: "Play or Draw",
      url: "https://www.playordraw.com",
      category: "Website Design"
    }
  ];

  const nextSlide = () => {
    setIsLoading(true);
    setCurrentIndex((prevIndex) => 
      prevIndex === websites.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setIsLoading(true);
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? websites.length - 1 : prevIndex - 1
    );
  };

  const goToSlide = (index: number) => {
    setIsLoading(true);
    setCurrentIndex(index);
  };

  // Auto-advance carousel every 8 seconds
  useEffect(() => {
    const interval = setInterval(nextSlide, 8000);
    return () => clearInterval(interval);
  }, []);

  // Handle iframe loading
  const handleIframeLoad = () => {
    setIsLoading(false);
  };

  const handleIframeError = () => {
    setIsLoading(false);
  };

  // Reset loading when index changes
  useEffect(() => {
    setIsLoading(true);
  }, [currentIndex]);

  return (
    <section id="past-work" className="py-16 sm:py-20 lg:py-24 bg-ds-lavender/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-ds-night mb-6" data-testid="text-past-work-title">
            Past Work
          </h2>
          <p className="text-lg sm:text-xl text-ds-night/70 max-w-3xl mx-auto leading-relaxed" data-testid="text-past-work-description">
            Explore our collection of custom-built websites, from elegant church templates to modern business solutions. Each project showcases our commitment to exceptional design and functionality.
          </p>
        </motion.div>

        {/* Main Carousel Container */}
        <motion.div 
          className="relative bg-white rounded-2xl shadow-2xl overflow-hidden"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          
          {/* Website Info Bar */}
          <div className="bg-ds-lavender/20 px-6 py-4 border-b border-ds-lavender/30 flex items-center justify-between" data-testid="carousel-info-bar">
            <div className="website-info">
              <h3 className="font-bold text-lg sm:text-xl text-ds-night" data-testid="text-website-title">
                {websites[currentIndex].title}
              </h3>
              <span className="text-sm sm:text-base text-ds-night/60 font-medium" data-testid="text-website-category">
                {websites[currentIndex].category}
              </span>
            </div>
            <a 
              href={websites[currentIndex].url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-ds-azure hover:text-ds-azure/80 transition-colors duration-300 bg-white px-4 py-2 rounded-lg shadow-sm hover:shadow-md"
              data-testid="link-view-live"
            >
              <span className="text-sm sm:text-base font-medium">View Live</span>
              <ExternalLink size={16} />
            </a>
          </div>

          {/* Iframe Container with Navigation Arrows */}
          <div className="relative bg-gray-50" style={{ height: '600px' }} data-testid="carousel-iframe-container">
            <AnimatePresence mode="wait">
              {isLoading && (
                <motion.div 
                  className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-ds-lavender/10 to-ds-azure/10 z-10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  data-testid="loading-spinner"
                >
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-4 border-ds-azure/20 border-t-ds-azure mx-auto mb-4"></div>
                    <p className="text-ds-night/60 font-medium">Loading website...</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            
            <iframe
              key={currentIndex}
              src={websites[currentIndex].url}
              title={websites[currentIndex].title}
              className="w-full h-full border-none pointer-events-none"
              onLoad={handleIframeLoad}
              onError={handleIframeError}
              sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
              data-testid="website-iframe"
              style={{ overflow: 'hidden' }}
            />

            {/* Navigation Arrows - positioned within iframe container */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl border border-ds-lavender/20 z-30"
              aria-label="Previous website"
              data-testid="button-prev-slide"
            >
              <ChevronLeft size={24} className="text-ds-night" />
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl border border-ds-lavender/20 z-30"
              aria-label="Next website"
              data-testid="button-next-slide"
            >
              <ChevronRight size={24} className="text-ds-night" />
            </button>
          </div>
        </motion.div>

        {/* Dot Indicators */}
        <motion.div 
          className="flex justify-center mt-8 gap-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          data-testid="carousel-dots"
        >
          {websites.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-ds-azure scale-125 shadow-lg' 
                  : 'bg-ds-night/30 hover:bg-ds-night/50 hover:scale-110'
              }`}
              aria-label={`Go to website ${index + 1}`}
              data-testid={`dot-indicator-${index}`}
            />
          ))}
        </motion.div>

        {/* Website Grid Preview */}
        <motion.div 
          className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          data-testid="website-grid"
        >
          {websites.map((website, index) => (
            <motion.div
              key={index}
              onClick={() => goToSlide(index)}
              className={`bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-105 border-2 ${
                index === currentIndex 
                  ? 'border-ds-azure ring-4 ring-ds-azure/20' 
                  : 'border-transparent hover:border-ds-lavender/50'
              }`}
              whileHover={{ y: -5 }}
              data-testid={`grid-item-${index}`}
            >
              <div className="p-4">
                <h4 className="font-bold text-sm mb-1 text-ds-night" data-testid={`grid-title-${index}`}>
                  {website.title}
                </h4>
                <p className="text-xs text-ds-night/60 mb-3 font-medium" data-testid={`grid-category-${index}`}>
                  {website.category}
                </p>
                <div className="aspect-video bg-gradient-to-br from-ds-lavender/10 to-ds-azure/10 rounded-lg overflow-hidden">
                  <iframe
                    src={website.url}
                    title={website.title}
                    className="w-full h-full border-none pointer-events-none scale-50 origin-top-left"
                    style={{ width: '200%', height: '200%', overflow: 'hidden' }}
                    sandbox="allow-scripts allow-same-origin"
                    data-testid={`grid-iframe-${index}`}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WebsiteCarousel;