import React, { memo, useCallback, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCarousel, type Website } from '../hooks/use-carousel';
import { logger } from "@shared/logger";

// Website data - moved outside component to prevent re-creation
const WEBSITES: Website[] = [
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

// Animation variants for better performance
const containerVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, delay: 0.2 }
  }
};

const headerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8 }
  }
};

const dotsVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, delay: 0.4 }
  }
};

const iframeVariants = {
  enter: { 
    opacity: 0, 
    scale: 1.02,
    transition: {
      opacity: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
      scale: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
    }
  },
  center: { 
    opacity: 1, 
    scale: 1,
    transition: {
      opacity: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
      scale: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
    }
  },
  exit: { 
    opacity: 0, 
    scale: 0.98,
    transition: {
      opacity: { duration: 0.3, ease: [0.76, 0, 0.24, 1] },
      scale: { duration: 0.3, ease: [0.76, 0, 0.24, 1] }
    }
  }
};

const loadingVariants = {
  enter: { opacity: 0 },
  center: { opacity: 1 },
  exit: { opacity: 0 }
};

interface OptimizedWebsiteCarouselProps {
  /** Auto-advance interval in milliseconds */
  autoAdvanceInterval?: number;
  /** Pause duration after manual navigation in milliseconds */
  pauseDuration?: number;
  /** Loading timeout in milliseconds */
  loadingTimeout?: number;
  /** Custom websites array (optional) */
  websites?: Website[];
  /** Custom height for iframe container */
  height?: string;
  /** Test ID for testing */
  'data-testid'?: string;
}

/**
 * Optimized WebsiteCarousel component with enhanced performance and UX
 * 
 * Features:
 * - RequestAnimationFrame-based auto-advance
 * - Intelligent preloading with timeout protection
 * - Comprehensive error handling and logging
 * - Accessibility improvements (ARIA labels, keyboard navigation)
 * - Optimized re-renders with React.memo and useCallback
 * - Responsive design with touch-friendly controls
 */
const OptimizedWebsiteCarousel: React.FC<OptimizedWebsiteCarouselProps> = memo(({
  autoAdvanceInterval = 8000,
  pauseDuration = 10000,
  loadingTimeout = 3000,
  websites = WEBSITES,
  height = '600px',
  'data-testid': testId = 'optimized-website-carousel'
}) => {
  const {
    currentIndex,
    isLoading,
    preloadedFrames,
    isPaused,
    nextSlide,
    prevSlide,
    goToSlide,
    handleIframeLoad,
    handleIframeError,
  } = useCarousel({
    websites,
    autoAdvanceInterval,
    pauseDuration,
    loadingTimeout,
  });

  const currentWebsite = websites[currentIndex];

  // Memoized handlers to prevent unnecessary re-renders
  const handleViewLive = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    window.open(currentWebsite.url, '_blank', 'noopener,noreferrer');
    
    logger.info('WebsiteCarousel', 'View live button clicked', {
      websiteTitle: currentWebsite.title,
      websiteUrl: currentWebsite.url,
      currentIndex
    });
  }, [currentWebsite.url, currentWebsite.title, currentIndex]);

  const handleIframeContainerClick = useCallback(() => {
    window.open(currentWebsite.url, '_blank', 'noopener,noreferrer');
    
    logger.info('WebsiteCarousel', 'Iframe container clicked', {
      websiteTitle: currentWebsite.title,
      websiteUrl: currentWebsite.url,
      currentIndex
    });
  }, [currentWebsite.url, currentWebsite.title, currentIndex]);

  const handlePrevClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    prevSlide();
  }, [prevSlide]);

  const handleNextClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    nextSlide();
  }, [nextSlide]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowLeft':
          e.preventDefault();
          prevSlide();
          break;
        case 'ArrowRight':
          e.preventDefault();
          nextSlide();
          break;
        case 'Home':
          e.preventDefault();
          goToSlide(0);
          break;
        case 'End':
          e.preventDefault();
          goToSlide(websites.length - 1);
          break;
        case 'Enter':
        case ' ':
          if (e.target === document.body) {
            e.preventDefault();
            window.open(currentWebsite.url, '_blank', 'noopener,noreferrer');
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [prevSlide, nextSlide, goToSlide, websites.length, currentWebsite.url]);

  // Component unmount logging
  useEffect(() => {
    return () => {
      logger.info('WebsiteCarousel', 'Component unmounted', {
        finalIndex: currentIndex,
        preloadedCount: preloadedFrames.size,
        totalWebsites: websites.length
      });
    };
  }, [currentIndex, preloadedFrames.size, websites.length]);

  if (!currentWebsite) {
    logger.error('WebsiteCarousel', 'No current website found', undefined, {
      currentIndex,
      websitesLength: websites.length
    });
    return null;
  }

  return (
    <section 
      id="past-work" 
      className="py-16 sm:py-20 lg:py-24 bg-ds-lavender/30"
      data-testid={testId}
      role="region"
      aria-label="Website portfolio carousel"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          className="text-center mb-12 sm:mb-16"
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h2 
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-ds-night mb-6" 
            data-testid="text-past-work-title"
            id="carousel-title"
          >
            Past Work
          </h2>
          <p 
            className="text-lg sm:text-xl text-ds-night/70 max-w-3xl mx-auto leading-relaxed" 
            data-testid="text-past-work-description"
          >
            Explore our collection of custom-built websites and templates
          </p>
        </motion.div>

        {/* Main Carousel Container */}
        <motion.div 
          className="relative bg-white rounded-2xl shadow-2xl overflow-hidden"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          role="application"
          aria-labelledby="carousel-title"
          aria-live="polite"
          aria-atomic="false"
        >
          {/* Iframe Container with Navigation Arrows */}
          <div 
            className="relative bg-gray-50 cursor-pointer focus:outline-none focus:ring-4 focus:ring-ds-azure/20" 
            style={{ height, overflow: 'hidden' }} 
            data-testid="carousel-iframe-container"
            onClick={handleIframeContainerClick}
            role="button"
            aria-label={`View ${currentWebsite.title} website in new tab`}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleIframeContainerClick();
              }
            }}
          >
            {/* Loading Spinner */}
            <AnimatePresence>
              {isLoading && (
                <motion.div 
                  className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-ds-lavender/10 to-ds-azure/10 z-10"
                  variants={loadingVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3 }}
                  data-testid="loading-spinner"
                  role="status"
                  aria-label="Loading website preview"
                >
                  <div className="text-center">
                    <div 
                      className="animate-spin rounded-full h-12 w-12 border-4 border-ds-azure/20 border-t-ds-azure mx-auto mb-4"
                      aria-hidden="true"
                    />
                    <p className="text-ds-night/60 font-medium">Loading website...</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            
            {/* Main Iframe */}
            <AnimatePresence mode="wait">
              <motion.iframe
                key={currentIndex}
                src={currentWebsite.url}
                title={`${currentWebsite.title} - ${currentWebsite.category}`}
                className="w-full h-full border-none pointer-events-none"
                onLoad={handleIframeLoad}
                onError={handleIframeError}
                sandbox="allow-scripts allow-same-origin"
                data-testid="website-iframe"
                style={{ 
                  overflow: 'hidden',
                  pointerEvents: 'none',
                  userSelect: 'none',
                  touchAction: 'none',
                  willChange: 'opacity, transform',
                  transform: 'translateZ(0)' // Force hardware acceleration
                }}
                scrolling="no"
                loading="eager"
                variants={iframeVariants}
                initial="enter"
                animate="center"
                exit="exit"
                aria-hidden="true"
              />
            </AnimatePresence>

            {/* View Live Button - Top Right Corner */}
            <button
              onClick={handleViewLive}
              className="absolute top-4 right-4 bg-ds-azure text-white px-4 py-2 rounded-lg shadow-lg hover:bg-ds-azure/90 transition-all duration-300 hover:scale-105 z-40 flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-ds-azure"
              data-testid="button-view-live"
              aria-label={`Open ${currentWebsite.title} in new tab`}
            >
              <span className="text-sm font-medium">View Live</span>
              <ExternalLink size={16} aria-hidden="true" />
            </button>

            {/* Navigation Arrows */}
            <button
              onClick={handlePrevClick}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-sm hover:bg-white/100 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl border border-ds-lavender/20 z-30 focus:outline-none focus:ring-2 focus:ring-ds-azure focus:ring-offset-2"
              aria-label="Previous website"
              data-testid="button-prev-slide"
            >
              <ChevronLeft size={24} className="text-ds-night" aria-hidden="true" />
            </button>

            <button
              onClick={handleNextClick}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-sm hover:bg-white/100 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl border border-ds-lavender/20 z-30 focus:outline-none focus:ring-2 focus:ring-ds-azure focus:ring-offset-2"
              aria-label="Next website"
              data-testid="button-next-slide"
            >
              <ChevronRight size={24} className="text-ds-night" aria-hidden="true" />
            </button>

            {/* Current Website Info */}
            <div
              className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg z-30"
              data-testid="website-info"
              role="status"
              aria-live="polite"
            >
              <p className="text-sm font-medium text-ds-night">
                {currentWebsite.title}
                <span className="ml-2 text-xs text-ds-night/60">
                  ({currentIndex + 1} of {websites.length})
                </span>
              </p>
              <p className="text-xs text-ds-azure font-medium">
                {currentWebsite.category}
              </p>
            </div>

            {/* Pause Indicator */}
            {isPaused && (
              <div
                className="absolute top-4 left-4 bg-amber-500 text-white px-3 py-1 rounded-lg shadow-lg z-40 text-sm font-medium"
                data-testid="pause-indicator"
                role="status"
                aria-live="polite"
              >
                Auto-advance paused
              </div>
            )}
          </div>
        </motion.div>

        {/* Dot Indicators */}
        <motion.div 
          className="flex justify-center mt-8 gap-3"
          variants={dotsVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          data-testid="carousel-dots"
          role="tablist"
          aria-label="Website navigation"
        >
          {websites.map((website, index) => (
            <button
              key={`${website.title}-${index}`}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-ds-azure focus:ring-offset-2 ${
                index === currentIndex 
                  ? 'bg-ds-azure scale-125 shadow-lg' 
                  : 'hover:scale-110 bg-ds-lavender hover:bg-ds-azure/50'
              }`}
              aria-label={`Go to ${website.title}`}
              aria-selected={index === currentIndex}
              data-testid={`dot-indicator-${index}`}
              role="tab"
              tabIndex={index === currentIndex ? 0 : -1}
            />
          ))}
        </motion.div>

        {/* Screen Reader Only Status */}
        <div className="sr-only" aria-live="polite" aria-atomic="true">
          Currently viewing {currentWebsite.title}, website {currentIndex + 1} of {websites.length}
          {isLoading && ', loading...'}
          {isPaused && ', auto-advance is paused'}
        </div>
      </div>
    </section>
  );
});

OptimizedWebsiteCarousel.displayName = 'OptimizedWebsiteCarousel';

export default OptimizedWebsiteCarousel;