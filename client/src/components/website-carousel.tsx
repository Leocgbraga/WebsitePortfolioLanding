import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const WebsiteCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [preloadedFrames, setPreloadedFrames] = useState<Set<number>>(new Set());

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

  // Preload iframes when component mounts and as user navigates
  useEffect(() => {
    const preloadFrame = (index: number) => {
      if (preloadedFrames.has(index)) return;
      
      const iframe = document.createElement('iframe');
      iframe.src = websites[index].url;
      iframe.style.display = 'none';
      iframe.onload = () => {
        setPreloadedFrames(prev => new Set(prev).add(index));
        document.body.removeChild(iframe);
      };
      iframe.onerror = () => {
        document.body.removeChild(iframe);
      };
      document.body.appendChild(iframe);
    };

    // Preload current and next 2 frames
    const framesToPreload = [
      currentIndex,
      (currentIndex + 1) % websites.length,
      (currentIndex + 2) % websites.length
    ];
    
    framesToPreload.forEach(index => preloadFrame(index));
  }, [currentIndex, websites.length, preloadedFrames]);

  // Initial preloading on component mount
  useEffect(() => {
    // Start preloading first 3 iframes immediately
    [0, 1, 2].forEach(index => {
      if (index < websites.length) {
        const iframe = document.createElement('iframe');
        iframe.src = websites[index].url;
        iframe.style.display = 'none';
        iframe.onload = () => {
          setPreloadedFrames(prev => new Set(prev).add(index));
          document.body.removeChild(iframe);
        };
        iframe.onerror = () => {
          document.body.removeChild(iframe);
        };
        document.body.appendChild(iframe);
      }
    });
  }, []);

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

  // Reset loading when index changes, but check if preloaded
  useEffect(() => {
    if (preloadedFrames.has(currentIndex)) {
      setIsLoading(false);
    } else {
      setIsLoading(true);
    }
  }, [currentIndex, preloadedFrames]);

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
            Explore our collection of custom-built websites and templates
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
          


          {/* Iframe Container with Navigation Arrows */}
          <div 
            className="relative bg-gray-50 cursor-pointer" 
            style={{ height: '600px', overflow: 'hidden' }} 
            data-testid="carousel-iframe-container"
            onClick={() => window.open(websites[currentIndex].url, '_blank')}
          >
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
            
            <AnimatePresence mode="wait">
              <motion.iframe
                key={currentIndex}
                src={websites[currentIndex].url}
                title={websites[currentIndex].title}
                className="w-full h-full border-none pointer-events-none"
                onLoad={handleIframeLoad}
                onError={handleIframeError}
                sandbox="allow-scripts allow-same-origin"
                data-testid="website-iframe"
                style={{ 
                  overflow: 'hidden',
                  pointerEvents: 'none',
                  userSelect: 'none',
                  touchAction: 'none'
                }}
                scrolling="no"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
              />
            </AnimatePresence>

            {/* View Live Button - Top Right Corner */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                window.open(websites[currentIndex].url, '_blank');
              }}
              className="absolute top-4 right-4 bg-ds-azure text-white px-4 py-2 rounded-lg shadow-lg hover:bg-ds-azure/90 transition-all duration-300 hover:scale-105 z-40 flex items-center gap-2"
              data-testid="button-view-live"
            >
              <span className="text-sm font-medium">View Live</span>
              <ExternalLink size={16} />
            </button>

            {/* Navigation Arrows - positioned within iframe container */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevSlide();
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-sm hover:bg-white/100 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl border border-ds-lavender/20 z-30"
              aria-label="Previous website"
              data-testid="button-prev-slide"
            >
              <ChevronLeft size={24} className="text-ds-night" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                nextSlide();
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-sm hover:bg-white/100 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl border border-ds-lavender/20 z-30"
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
                  : 'hover:scale-110'
              }`}
              style={{
                backgroundColor: index === currentIndex ? undefined : 'hsl(215, 100%, 92%)'
              }}
              aria-label={`Go to website ${index + 1}`}
              data-testid={`dot-indicator-${index}`}
            />
          ))}
        </motion.div>


      </div>
    </section>
  );
};

export default WebsiteCarousel;