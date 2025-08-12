import { useState, useRef, useCallback, useEffect } from "react";
import type { WheelEvent } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";

export default function TemplateShowcase() {
  const [organizationIndex, setOrganizationIndex] = useState(0);
  const [businessIndex, setBusinessIndex] = useState(0);
  
  // Motion values for smooth animated sliding
  const organizationX = useMotionValue(0);
  const businessX = useMotionValue(0);
  
  // Initialize motion values with correct starting positions
  useEffect(() => {
    organizationX.set(0);
    businessX.set(0);
  }, [organizationX, businessX]);
  
  // Refs for gesture tracking
  const orgScrollTimeout = useRef<NodeJS.Timeout>();
  const busScrollTimeout = useRef<NodeJS.Timeout>();
  const orgVelocity = useRef(0);
  const busVelocity = useRef(0);
  const orgLastScrollTime = useRef(0);
  const busLastScrollTime = useRef(0);



  const organizationWebsites = [
    {
      url: "https://cute-flan-2a4d7b.netlify.app/",
      title: "Modern Church",
      description: "Clean, contemporary layout with inspiring visuals"
    },
    {
      url: "https://sacred-harbor-7s9hcqhq5z.replit.app",
      title: "Sacred Harbor",
      description: "Elegant spiritual community design"
    },
    {
      url: "https://churchtemplate-2-simpler-7s9hcqhq5z.replit.app",
      title: "Simple Church",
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

  // Advanced slide management with momentum and smooth snapping
  const animateToSlide = useCallback((index: number, type: 'organization' | 'business') => {
    const motionValue = type === 'organization' ? organizationX : businessX;
    const websites = type === 'organization' ? organizationWebsites : businessWebsites;
    const targetX = -index * (100 / websites.length);
    
    animate(motionValue, targetX, {
      type: "spring",
      stiffness: 400,
      damping: 40,
      mass: 1,
      velocity: 0
    });
    
    if (type === 'organization') {
      setOrganizationIndex(index);
    } else {
      setBusinessIndex(index);
    }
  }, [organizationX, businessX]);

  const nextOrganization = useCallback(() => {
    const nextIndex = (organizationIndex + 1) % organizationWebsites.length;
    animateToSlide(nextIndex, 'organization');
  }, [organizationIndex, animateToSlide]);

  const prevOrganization = useCallback(() => {
    const prevIndex = (organizationIndex - 1 + organizationWebsites.length) % organizationWebsites.length;
    animateToSlide(prevIndex, 'organization');
  }, [organizationIndex, animateToSlide]);

  const nextBusiness = useCallback(() => {
    const nextIndex = (businessIndex + 1) % businessWebsites.length;
    animateToSlide(nextIndex, 'business');
  }, [businessIndex, animateToSlide]);

  const prevBusiness = useCallback(() => {
    const prevIndex = (businessIndex - 1 + businessWebsites.length) % businessWebsites.length;
    animateToSlide(prevIndex, 'business');
  }, [businessIndex, animateToSlide]);

  // Advanced gesture handling with momentum and smooth scrolling
  const handleAdvancedScroll = useCallback((e: WheelEvent, type: 'organization' | 'business') => {
    e.preventDefault();
    
    const isOrganization = type === 'organization';
    const currentTime = Date.now();
    const deltaX = e.deltaX;
    const motionValue = isOrganization ? organizationX : businessX;
    const websites = isOrganization ? organizationWebsites : businessWebsites;
    const currentIndex = isOrganization ? organizationIndex : businessIndex;
    const velocity = isOrganization ? orgVelocity : busVelocity;
    const lastScrollTime = isOrganization ? orgLastScrollTime : busLastScrollTime;
    const scrollTimeout = isOrganization ? orgScrollTimeout : busScrollTimeout;
    
    // Calculate velocity for momentum
    const timeDelta = currentTime - lastScrollTime.current;
    if (timeDelta > 0) {
      velocity.current = deltaX / timeDelta;
    }
    lastScrollTime.current = currentTime;
    
    // Clear existing timeout
    if (scrollTimeout.current) {
      clearTimeout(scrollTimeout.current);
    }
    
    // Immediate responsive movement
    const currentX = motionValue.get();
    const sensitivity = Math.abs(deltaX) > 50 ? 0.8 : 0.4; // More sensitive for bigger gestures
    const newX = currentX - (deltaX * sensitivity);
    
    // Apply immediate movement without snapping
    motionValue.set(newX);
    
    // Momentum-based settling with smart snapping
    scrollTimeout.current = setTimeout(() => {
      const slideWidth = 100 / websites.length;
      const currentPosition = -motionValue.get() / slideWidth;
      
      // Determine target slide based on position and velocity
      let targetSlide: number;
      const velocityThreshold = 0.1;
      
      if (Math.abs(velocity.current) > velocityThreshold) {
        // High velocity - move in velocity direction
        if (velocity.current > 0) {
          targetSlide = Math.min(Math.ceil(currentPosition), websites.length - 1);
        } else {
          targetSlide = Math.max(Math.floor(currentPosition), 0);
        }
      } else {
        // Low velocity - snap to nearest
        targetSlide = Math.round(currentPosition);
      }
      
      // Clamp to valid range
      targetSlide = Math.max(0, Math.min(targetSlide, websites.length - 1));
      
      // Animate to final position
      animateToSlide(targetSlide, type);
      
      // Reset velocity
      velocity.current = 0;
    }, 100); // Short delay for responsive feel
  }, [organizationX, businessX, organizationIndex, businessIndex, animateToSlide]);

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
          <h2 className="text-4xl font-bold text-ds-night mb-4">Past Work</h2>
          <p className="text-xl text-ds-night/70 max-w-2xl mx-auto">
            Explore our carefully crafted websites that demonstrate our design expertise and attention to detail.
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Tabs defaultValue="organizations" className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <TabsList className="w-full h-auto p-0 bg-transparent border-b border-gray-200 rounded-none">
              <TabsTrigger 
                value="organizations" 
                className="flex-1 py-4 px-6 text-center font-semibold text-lg rounded-none data-[state=active]:bg-ds-azure data-[state=active]:text-white"
              >
                Organizations
              </TabsTrigger>
              <TabsTrigger 
                value="businesses" 
                className="flex-1 py-4 px-6 text-center font-semibold text-lg rounded-none data-[state=active]:bg-ds-azure data-[state=active]:text-white"
              >
                Businesses
              </TabsTrigger>
            </TabsList>
            
            <div className="p-8">
              <TabsContent value="organizations" className="mt-0">
                <Card className="rounded-lg overflow-hidden shadow-xl">
                  <CardContent className="p-0">
                    <div 
                      className="relative overflow-hidden" 
                      style={{ height: "500px" }}
                      onWheel={(e) => handleAdvancedScroll(e, 'organization')}
                    >
                      {/* Sliding container with all iframes */}
                      <motion.div 
                        className="flex"
                        style={{ 
                          width: `${organizationWebsites.length * 100}%`,
                          x: organizationX
                        }}
                      >
                        {organizationWebsites.map((website, index) => (
                          <div 
                            key={index}
                            className="relative"
                            style={{ width: `${100 / organizationWebsites.length}%` }}
                          >
                            <iframe 
                              src={website.url}
                              className="w-full h-full border-0"
                              title={website.title}
                              loading="eager"
                              style={{ height: "500px" }}
                            />
                            
                            {/* Click overlay to visit site - only on current slide */}
                            {index === organizationIndex && (
                              <div 
                                className="absolute inset-0 bg-transparent cursor-pointer" 
                                onClick={() => window.open(website.url, '_blank')}
                                title="Click to visit site"
                              />
                            )}
                          </div>
                        ))}
                      </motion.div>
                      
                      {/* Visit button */}
                      <div className="absolute top-4 right-4 z-10">
                        <Button
                          onClick={() => window.open(organizationWebsites[organizationIndex].url, '_blank')}
                          className="bg-ds-azure text-white hover:bg-ds-azure/90 shadow-lg"
                          size="sm"
                        >
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Visit Site
                        </Button>
                      </div>

                      {/* Left arrow */}
                      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10">
                        <Button
                          onClick={prevOrganization}
                          variant="ghost"
                          size="sm"
                          className="h-12 w-12 p-0 rounded-full bg-ds-white/95 backdrop-blur-sm border border-gray-100 shadow-sm hover:bg-ds-azure hover:text-white transition-all duration-200"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </Button>
                      </div>

                      {/* Right arrow */}
                      <div className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10">
                        <Button
                          onClick={nextOrganization}
                          variant="ghost"
                          size="sm"
                          className="h-12 w-12 p-0 rounded-full bg-ds-white/95 backdrop-blur-sm border border-gray-100 shadow-sm hover:bg-ds-azure hover:text-white transition-all duration-200"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </Button>
                      </div>

                      {/* Dots */}
                      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 bg-ds-white/95 backdrop-blur-sm rounded-full px-3 py-2 border border-gray-100 shadow-sm z-10">
                        {organizationWebsites.map((_, index) => (
                          <button
                            key={index}
                            onClick={() => animateToSlide(index, 'organization')}
                            className={`w-2 h-2 rounded-full transition-colors ${
                              index === organizationIndex ? 'bg-ds-azure' : 'bg-gray-400'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="businesses" className="mt-0">
                <Card className="rounded-lg overflow-hidden shadow-xl">
                  <CardContent className="p-0">
                    <div 
                      className="relative overflow-hidden" 
                      style={{ height: "500px" }}
                      onWheel={(e) => handleAdvancedScroll(e, 'business')}
                    >
                      {/* Sliding container with all iframes */}
                      <motion.div 
                        className="flex"
                        style={{ 
                          width: `${businessWebsites.length * 100}%`,
                          x: businessX
                        }}
                      >
                        {businessWebsites.map((website, index) => (
                          <div 
                            key={index}
                            className="relative"
                            style={{ width: `${100 / businessWebsites.length}%` }}
                          >
                            <iframe 
                              src={website.url}
                              className="w-full h-full border-0"
                              title={website.title}
                              loading="eager"
                              style={{ height: "500px" }}
                            />
                            
                            {/* Click overlay to visit site - only on current slide */}
                            {index === businessIndex && (
                              <div 
                                className="absolute inset-0 bg-transparent cursor-pointer" 
                                onClick={() => window.open(website.url, '_blank')}
                                title="Click to visit site"
                              />
                            )}
                          </div>
                        ))}
                      </motion.div>
                      
                      {/* Visit button */}
                      <div className="absolute top-4 right-4 z-10">
                        <Button
                          onClick={() => window.open(businessWebsites[businessIndex].url, '_blank')}
                          className="bg-ds-azure text-white hover:bg-ds-azure/90 shadow-lg"
                          size="sm"
                        >
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Visit Site
                        </Button>
                      </div>

                      {/* Left arrow */}
                      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10">
                        <Button
                          onClick={prevBusiness}
                          variant="ghost"
                          size="sm"
                          className="h-12 w-12 p-0 rounded-full bg-ds-white/95 backdrop-blur-sm border border-gray-100 shadow-sm hover:bg-ds-azure hover:text-white transition-all duration-200"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </Button>
                      </div>

                      {/* Right arrow */}
                      <div className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10">
                        <Button
                          onClick={nextBusiness}
                          variant="ghost"
                          size="sm"
                          className="h-12 w-12 p-0 rounded-full bg-ds-white/95 backdrop-blur-sm border border-gray-100 shadow-sm hover:bg-ds-azure hover:text-white transition-all duration-200"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </Button>
                      </div>

                      {/* Dots */}
                      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 bg-ds-white/95 backdrop-blur-sm rounded-full px-3 py-2 border border-gray-100 shadow-sm z-10">
                        {businessWebsites.map((_, index) => (
                          <button
                            key={index}
                            onClick={() => animateToSlide(index, 'business')}
                            className={`w-2 h-2 rounded-full transition-colors ${
                              index === businessIndex ? 'bg-ds-azure' : 'bg-gray-400'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </div>
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
}