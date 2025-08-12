import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";

export default function TemplateShowcase() {
  const [churchCarouselIndex, setChurchCarouselIndex] = useState(0);
  const [businessCarouselIndex, setBusinessCarouselIndex] = useState(0);
  const churchTouchStart = useRef(0);
  const businessTouchStart = useRef(0);
  const churchRef = useRef<HTMLDivElement>(null);
  const businessRef = useRef<HTMLDivElement>(null);
  const lastScrollTime = useRef(0);
  const wheelDeltaAccumulator = useRef({ church: 0, business: 0 });
  const wheelTimeout = useRef<{ church?: NodeJS.Timeout, business?: NodeJS.Timeout }>({});

  // Preload all iframes after component mounts
  useEffect(() => {
    const preloadContainer = document.createElement('div');
    preloadContainer.style.position = 'absolute';
    preloadContainer.style.left = '-9999px';
    preloadContainer.style.top = '-9999px';
    preloadContainer.style.width = '1px';
    preloadContainer.style.height = '1px';
    preloadContainer.style.overflow = 'hidden';
    document.body.appendChild(preloadContainer);

    // Preload all church websites
    churchWebsites.forEach((website, index) => {
      const iframe = document.createElement('iframe');
      iframe.src = website.url;
      iframe.style.width = '100%';
      iframe.style.height = '500px';
      iframe.style.border = 'none';
      iframe.loading = 'eager';
      iframe.id = `preload-church-${index}`;
      preloadContainer.appendChild(iframe);
    });

    // Preload all business websites  
    businessWebsites.forEach((website, index) => {
      const iframe = document.createElement('iframe');
      iframe.src = website.url;
      iframe.style.width = '100%';
      iframe.style.height = '500px';
      iframe.style.border = 'none';
      iframe.loading = 'eager';
      iframe.id = `preload-business-${index}`;
      preloadContainer.appendChild(iframe);
    });

    // Cleanup function
    return () => {
      if (document.body.contains(preloadContainer)) {
        document.body.removeChild(preloadContainer);
      }
    };
  }, []);

  const churchWebsites = [
    {
      url: "https://cute-flan-2a4d7b.netlify.app/",
      title: "Modern Church Design",
      description: "Clean, contemporary layout with inspiring visuals"
    },
    {
      url: "https://sacred-harbor-7s9hcqhq5z.replit.app",
      title: "Sacred Harbor",
      description: "Elegant spiritual community design"
    },
    {
      url: "https://churchtemplate-2-simpler-7s9hcqhq5z.replit.app",
      title: "Simple Church Layout",
      description: "Minimalist approach focusing on community and worship"
    }
  ];

  const businessWebsites = [
    {
      url: "https://ellaryandoula.com",
      title: "Ellary Doula",
      description: "Professional doula services with warm, caring design"
    },
    {
      url: "https://aerocell.replit.app",
      title: "Aerocell",
      description: "Technology-focused business solution"
    }
  ];

  const handleTouchStart = (e: React.TouchEvent, type: 'church' | 'business') => {
    const touchStart = e.touches[0].clientX;
    if (type === 'church') {
      churchTouchStart.current = touchStart;
    } else {
      businessTouchStart.current = touchStart;
    }
  };

  const handleTouchEnd = (e: React.TouchEvent, type: 'church' | 'business') => {
    const touchEnd = e.changedTouches[0].clientX;
    const touchStart = type === 'church' ? churchTouchStart.current : businessTouchStart.current;
    const diff = touchStart - touchEnd;
    const threshold = 30; // Lower threshold for easier swiping

    if (Math.abs(diff) > threshold) {
      if (type === 'church') {
        if (diff > 0) {
          // Swipe left - next
          setChurchCarouselIndex(prev => prev === churchWebsites.length - 1 ? 0 : prev + 1);
        } else {
          // Swipe right - previous
          setChurchCarouselIndex(prev => prev === 0 ? churchWebsites.length - 1 : prev - 1);
        }
      } else {
        if (diff > 0) {
          // Swipe left - next
          setBusinessCarouselIndex(prev => prev === businessWebsites.length - 1 ? 0 : prev + 1);
        } else {
          // Swipe right - previous
          setBusinessCarouselIndex(prev => prev === 0 ? businessWebsites.length - 1 : prev - 1);
        }
      }
    }
  };

  // Add pointer event handlers for even more responsive trackpad support
  const handlePointerMove = (e: React.PointerEvent, type: 'church' | 'business') => {
    // Only handle trackpad/touchpad events
    if (e.pointerType === 'mouse' && e.pressure === 0) {
      const movementX = e.movementX;
      if (Math.abs(movementX) > 2) { // Very sensitive movement detection
        wheelDeltaAccumulator.current[type] += movementX * 2; // Amplify movement
        
        const threshold = 15; // Very low threshold for immediate response
        const currentAccumulator = Math.abs(wheelDeltaAccumulator.current[type]);
        
        if (currentAccumulator >= threshold) {
          const direction = wheelDeltaAccumulator.current[type] > 0 ? 1 : -1;
          wheelDeltaAccumulator.current[type] = 0;
          
          if (type === 'church') {
            if (direction > 0) {
              setChurchCarouselIndex(prev => prev === churchWebsites.length - 1 ? 0 : prev + 1);
            } else {
              setChurchCarouselIndex(prev => prev === 0 ? churchWebsites.length - 1 : prev - 1);
            }
          } else {
            if (direction > 0) {
              setBusinessCarouselIndex(prev => prev === businessWebsites.length - 1 ? 0 : prev + 1);
            } else {
              setBusinessCarouselIndex(prev => prev === 0 ? businessWebsites.length - 1 : prev - 1);
            }
          }
        }
      }
    }
  };

  const handleWheel = (e: React.WheelEvent, type: 'church' | 'business') => {
    e.preventDefault();
    
    // Use deltaX for horizontal gestures, deltaY for vertical
    const deltaX = e.deltaX;
    const deltaY = e.deltaY;
    
    // Determine primary scroll direction and magnitude
    const isHorizontal = Math.abs(deltaX) > Math.abs(deltaY);
    const delta = isHorizontal ? deltaX : deltaY;
    
    // Accumulate delta values for smoother gesture detection
    wheelDeltaAccumulator.current[type] += delta;
    
    // Clear any existing timeout
    if (wheelTimeout.current[type]) {
      clearTimeout(wheelTimeout.current[type]);
    }
    
    // Set new timeout to reset accumulator
    wheelTimeout.current[type] = setTimeout(() => {
      wheelDeltaAccumulator.current[type] = 0;
    }, 150);
    
    // Trigger navigation when accumulator reaches threshold
    const threshold = 30; // Much lower threshold for responsiveness
    const currentAccumulator = Math.abs(wheelDeltaAccumulator.current[type]);
    
    if (currentAccumulator >= threshold) {
      const direction = wheelDeltaAccumulator.current[type] > 0 ? 1 : -1;
      
      // Reset accumulator after triggering
      wheelDeltaAccumulator.current[type] = 0;
      
      if (type === 'church') {
        if (direction > 0) {
          // Next
          setChurchCarouselIndex(prev => prev === churchWebsites.length - 1 ? 0 : prev + 1);
        } else {
          // Previous
          setChurchCarouselIndex(prev => prev === 0 ? churchWebsites.length - 1 : prev - 1);
        }
      } else {
        if (direction > 0) {
          // Next
          setBusinessCarouselIndex(prev => prev === businessWebsites.length - 1 ? 0 : prev + 1);
        } else {
          // Previous
          setBusinessCarouselIndex(prev => prev === 0 ? businessWebsites.length - 1 : prev - 1);
        }
      }
    }
  };

  return (
    <section id="templates" className="py-20 bg-ds-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-ds-night mb-4" data-testid="text-section-title">Past Work</h2>
          <p className="text-xl text-ds-night/70 max-w-2xl mx-auto" data-testid="text-section-description">
            Explore our carefully crafted websites that demonstrate our design expertise and attention to detail.
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Tabs defaultValue="church" className="bg-white rounded-2xl shadow-xl overflow-hidden" data-testid="tabs-templates">
            <TabsList className="w-full h-auto p-0 bg-transparent border-b border-gray-200 rounded-none">
              <TabsTrigger 
                value="church" 
                className="flex-1 py-4 px-6 text-center font-semibold text-lg rounded-none data-[state=active]:bg-ds-azure data-[state=active]:text-white data-[state=active]:border-b-2 data-[state=active]:border-ds-azure"
                data-testid="tab-church"
              >
                Organizations
              </TabsTrigger>
              <TabsTrigger 
                value="business" 
                className="flex-1 py-4 px-6 text-center font-semibold text-lg rounded-none data-[state=active]:bg-ds-azure data-[state=active]:text-white data-[state=active]:border-b-2 data-[state=active]:border-ds-azure"
                data-testid="tab-business"
              >
                Businesses
              </TabsTrigger>
            </TabsList>
            
            <div className="p-8">
              <TabsContent value="church" className="mt-0" data-testid="content-church">
                <div className="relative">
                  <Card className="rounded-lg overflow-hidden shadow-xl">
                    <CardContent className="p-0">
                      <div 
                        ref={churchRef}
                        className="relative cursor-grab active:cursor-grabbing" 
                        style={{ height: "500px", touchAction: "pan-y" }}
                        onTouchStart={(e) => handleTouchStart(e, 'church')}
                        onTouchEnd={(e) => handleTouchEnd(e, 'church')}
                        onWheel={(e) => handleWheel(e, 'church')}
                        onPointerMove={(e) => handlePointerMove(e, 'church')}
                      >
                        <iframe 
                          src={churchWebsites[churchCarouselIndex].url}
                          className="w-full h-full border-0 pointer-events-none"
                          title={churchWebsites[churchCarouselIndex].title}
                          loading="eager"
                        />
                        <div className="absolute inset-0 bg-transparent cursor-pointer" 
                             onClick={() => window.open(churchWebsites[churchCarouselIndex].url, '_blank')}
                             data-testid={`link-church-template-${churchCarouselIndex + 1}`}
                        />
                        <div className="absolute top-4 right-4">
                          <Button
                            onClick={() => window.open(churchWebsites[churchCarouselIndex].url, '_blank')}
                            className="bg-ds-azure text-white hover:bg-ds-azure/90 shadow-lg"
                            size="sm"
                            data-testid="button-view-live-site"
                          >
                            <ExternalLink className="w-4 h-4 mr-2" />
                            View Live Site
                          </Button>
                        </div>
                        
                        {/* Left Navigation Control */}
                        <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                          <Button
                            onClick={() => setChurchCarouselIndex(prev => prev === 0 ? churchWebsites.length - 1 : prev - 1)}
                            variant="ghost"
                            size="sm"
                            disabled={churchWebsites.length <= 1}
                            data-testid="button-carousel-prev-church"
                            className="h-12 w-12 p-0 rounded-full bg-ds-white/95 backdrop-blur-sm border border-gray-100 shadow-sm hover:bg-ds-azure hover:text-white transition-all duration-200"
                          >
                            <ChevronLeft className="w-5 h-5" />
                          </Button>
                        </div>

                        {/* Right Navigation Control */}
                        <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                          <Button
                            onClick={() => setChurchCarouselIndex(prev => prev === churchWebsites.length - 1 ? 0 : prev + 1)}
                            variant="ghost"
                            size="sm"
                            disabled={churchWebsites.length <= 1}
                            data-testid="button-carousel-next-church"
                            className="h-12 w-12 p-0 rounded-full bg-ds-white/95 backdrop-blur-sm border border-gray-100 shadow-sm hover:bg-ds-azure hover:text-white transition-all duration-200"
                          >
                            <ChevronRight className="w-5 h-5" />
                          </Button>
                        </div>

                        {/* Bottom Indicators */}
                        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 bg-ds-white/95 backdrop-blur-sm rounded-full px-3 py-2 border border-gray-100 shadow-sm">
                          {churchWebsites.map((_, index) => (
                            <button
                              key={index}
                              onClick={() => setChurchCarouselIndex(index)}
                              className={`w-2 h-2 rounded-full transition-colors ${
                                index === churchCarouselIndex ? 'bg-ds-azure' : 'bg-gray-400'
                              }`}
                              data-testid={`indicator-church-${index}`}
                            />
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
              
              <TabsContent value="business" className="mt-0" data-testid="content-business">
                <div className="relative">
                  <Card className="rounded-lg overflow-hidden shadow-xl">
                    <CardContent className="p-0">
                      <div 
                        ref={businessRef}
                        className="relative cursor-grab active:cursor-grabbing" 
                        style={{ height: "500px", touchAction: "pan-y" }}
                        onTouchStart={(e) => handleTouchStart(e, 'business')}
                        onTouchEnd={(e) => handleTouchEnd(e, 'business')}
                        onWheel={(e) => handleWheel(e, 'business')}
                        onPointerMove={(e) => handlePointerMove(e, 'business')}
                      >
                        <iframe 
                          src={businessWebsites[businessCarouselIndex].url}
                          className="w-full h-full border-0 pointer-events-none"
                          title={businessWebsites[businessCarouselIndex].title}
                          loading="eager"
                        />
                        <div className="absolute inset-0 bg-transparent cursor-pointer" 
                             onClick={() => window.open(businessWebsites[businessCarouselIndex].url, '_blank')}
                             data-testid={`link-business-template-${businessCarouselIndex + 1}`}
                        />
                        <div className="absolute top-4 right-4">
                          <Button
                            onClick={() => window.open(businessWebsites[businessCarouselIndex].url, '_blank')}
                            className="bg-ds-azure text-white hover:bg-ds-azure/90 shadow-lg"
                            size="sm"
                            data-testid="button-view-live-site-business"
                          >
                            <ExternalLink className="w-4 h-4 mr-2" />
                            View Live Site
                          </Button>
                        </div>
                        
                        {/* Left Navigation Control */}
                        <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                          <Button
                            onClick={() => setBusinessCarouselIndex(prev => prev === 0 ? businessWebsites.length - 1 : prev - 1)}
                            variant="ghost"
                            size="sm"
                            disabled={businessWebsites.length <= 1}
                            data-testid="button-carousel-prev-business"
                            className="h-12 w-12 p-0 rounded-full bg-ds-white/95 backdrop-blur-sm border border-gray-100 shadow-sm hover:bg-ds-azure hover:text-white transition-all duration-200"
                          >
                            <ChevronLeft className="w-5 h-5" />
                          </Button>
                        </div>

                        {/* Right Navigation Control */}
                        <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                          <Button
                            onClick={() => setBusinessCarouselIndex(prev => prev === businessWebsites.length - 1 ? 0 : prev + 1)}
                            variant="ghost"
                            size="sm"
                            disabled={businessWebsites.length <= 1}
                            data-testid="button-carousel-next-business"
                            className="h-12 w-12 p-0 rounded-full bg-ds-white/95 backdrop-blur-sm border border-gray-100 shadow-sm hover:bg-ds-azure hover:text-white transition-all duration-200"
                          >
                            <ChevronRight className="w-5 h-5" />
                          </Button>
                        </div>

                        {/* Bottom Indicators */}
                        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 bg-ds-white/95 backdrop-blur-sm rounded-full px-3 py-2 border border-gray-100 shadow-sm">
                          {businessWebsites.map((_, index) => (
                            <button
                              key={index}
                              onClick={() => setBusinessCarouselIndex(index)}
                              className={`w-2 h-2 rounded-full transition-colors ${
                                index === businessCarouselIndex ? 'bg-ds-azure' : 'bg-gray-400'
                              }`}
                              data-testid={`indicator-business-${index}`}
                            />
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
}
