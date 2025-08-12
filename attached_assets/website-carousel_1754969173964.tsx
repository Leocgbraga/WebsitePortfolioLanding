import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';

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
    setCurrentIndex((prevIndex) => 
      prevIndex === websites.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? websites.length - 1 : prevIndex - 1
    );
  };

  const goToSlide = (index) => {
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

  return (
    <div className="website-carousel w-full max-w-6xl mx-auto">
      {/* Header */}
      <div className="carousel-header text-center mb-8">
        <h2 className="text-3xl font-bold mb-4">Our Website Portfolio</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Explore our collection of custom-built websites, from elegant church templates 
          to modern business solutions.
        </p>
      </div>

      {/* Main Carousel Container */}
      <div className="carousel-container relative bg-white rounded-lg shadow-lg overflow-hidden">
        
        {/* Website Info Bar */}
        <div className="info-bar bg-gray-50 px-6 py-4 border-b flex items-center justify-between">
          <div className="website-info">
            <h3 className="font-semibold text-lg">{websites[currentIndex].title}</h3>
            <span className="text-sm text-gray-500">{websites[currentIndex].category}</span>
          </div>
          <a 
            href={websites[currentIndex].url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors"
          >
            <span className="text-sm">View Live</span>
            <ExternalLink size={16} />
          </a>
        </div>

        {/* Iframe Container */}
        <div className="iframe-container relative" style={{ height: '600px' }}>
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                <p className="text-gray-600">Loading website...</p>
              </div>
            </div>
          )}
          
          <iframe
            src={websites[currentIndex].url}
            title={websites[currentIndex].title}
            className="w-full h-full border-none"
            onLoad={handleIframeLoad}
            onError={handleIframeError}
            sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
          />
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="nav-arrow nav-arrow-left absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
          aria-label="Previous website"
        >
          <ChevronLeft size={24} className="text-gray-700" />
        </button>

        <button
          onClick={nextSlide}
          className="nav-arrow nav-arrow-right absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
          aria-label="Next website"
        >
          <ChevronRight size={24} className="text-gray-700" />
        </button>
      </div>

      {/* Dot Indicators */}
      <div className="dot-indicators flex justify-center mt-6 gap-2">
        {websites.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`dot w-3 h-3 rounded-full transition-all duration-200 ${
              index === currentIndex 
                ? 'bg-blue-600 scale-125' 
                : 'bg-gray-300 hover:bg-gray-400'
            }`}
            aria-label={`Go to website ${index + 1}`}
          />
        ))}
      </div>

      {/* Website Grid (Optional - shows all at once) */}
      <div className="website-grid mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {websites.map((website, index) => (
          <div
            key={index}
            onClick={() => goToSlide(index)}
            className={`grid-item bg-white rounded-lg shadow-md overflow-hidden cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-105 ${
              index === currentIndex ? 'ring-2 ring-blue-500' : ''
            }`}
          >
            <div className="p-4">
              <h4 className="font-medium text-sm mb-1">{website.title}</h4>
              <p className="text-xs text-gray-500 mb-3">{website.category}</p>
              <div className="aspect-video bg-gray-100 rounded overflow-hidden">
                <iframe
                  src={website.url}
                  title={website.title}
                  className="w-full h-full border-none pointer-events-none scale-50 origin-top-left"
                  style={{ width: '200%', height: '200%' }}
                  sandbox="allow-scripts allow-same-origin"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WebsiteCarousel;