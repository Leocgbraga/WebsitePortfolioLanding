import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";

export default function TemplateShowcase() {
  const [organizationIndex, setOrganizationIndex] = useState(0);
  const [businessIndex, setBusinessIndex] = useState(0);
  const [activeTab, setActiveTab] = useState("organizations");

  // Debug function to log tab changes
  const handleTabChange = (value: string) => {
    console.log("Tab changing to:", value);
    setActiveTab(value);
  };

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
      title: "Community Center",
      description: "Welcoming space for community organizations"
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
    },
    {
      url: "https://nai-wireless-landing-7s9hcqhq5z.replit.app",
      title: "NAI Wireless",
      description: "Professional wireless technology services"
    },
    {
      url: "https://www.playordraw.com",
      title: "Play or Draw",
      description: "Interactive gaming platform"
    }
  ];

  const nextOrganization = () => {
    setOrganizationIndex(prev => prev === organizationWebsites.length - 1 ? 0 : prev + 1);
  };

  const prevOrganization = () => {
    setOrganizationIndex(prev => prev === 0 ? organizationWebsites.length - 1 : prev - 1);
  };

  const nextBusiness = () => {
    setBusinessIndex(prev => prev === businessWebsites.length - 1 ? 0 : prev + 1);
  };

  const prevBusiness = () => {
    setBusinessIndex(prev => prev === 0 ? businessWebsites.length - 1 : prev - 1);
  };

  const handleWheel = (e: any, type: 'organization' | 'business') => {
    // Simple horizontal scroll detection
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      e.preventDefault();
      if (e.deltaX > 0) {
        type === 'organization' ? nextOrganization() : nextBusiness();
      } else {
        type === 'organization' ? prevOrganization() : prevBusiness();
      }
    }
  };

  return (
    <section id="templates" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-ds-night mb-4">Past Work</h2>
          <p className="text-lg sm:text-xl text-ds-night/70 max-w-2xl mx-auto px-4">
            Explore our carefully crafted websites that demonstrate our design expertise and attention to detail.
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Tabs value={activeTab} onValueChange={handleTabChange} className="bg-white rounded-lg sm:rounded-2xl shadow-xl overflow-hidden">
            <TabsList className="w-full h-auto p-0 bg-transparent border-b border-gray-200 rounded-none">
              <TabsTrigger 
                value="organizations" 
                className="flex-1 py-3 sm:py-4 px-4 sm:px-6 text-center font-semibold text-base sm:text-lg rounded-none data-[state=active]:bg-ds-azure data-[state=active]:text-white"
                data-testid="tab-organizations"
              >
                Organizations
              </TabsTrigger>
              <TabsTrigger 
                value="businesses" 
                className="flex-1 py-3 sm:py-4 px-4 sm:px-6 text-center font-semibold text-base sm:text-lg rounded-none data-[state=active]:bg-ds-azure data-[state=active]:text-white"
                data-testid="tab-businesses"
              >
                Businesses
              </TabsTrigger>
            </TabsList>
            
            <div className="p-4 sm:p-6 lg:p-8">
              <TabsContent value="organizations" className="mt-0">
                <Card className="rounded-lg overflow-hidden shadow-xl">
                  <CardContent className="p-0">
                    <div 
                      className="relative" 
                      style={{ height: "600px" }}
                      onWheel={(e) => handleWheel(e, 'organization')}
                    >
                      {/* Render all organization iframes, but only show the current one */}
                      {organizationWebsites.map((website, index) => (
                        <iframe 
                          key={`org-${index}-${website.title}`}
                          src={website.url}
                          className={`absolute inset-0 w-full h-full border-0 transition-opacity duration-300 ${
                            index === organizationIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
                          }`}
                          title={website.title}
                          loading="eager"
                          sandbox="allow-same-origin allow-scripts allow-forms allow-navigation allow-top-navigation"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        />
                      ))}
                      
                      {/* Click overlay to visit site */}
                      <div 
                        className="absolute inset-0 bg-transparent cursor-pointer z-20" 
                        onClick={() => window.open(organizationWebsites[organizationIndex].url, '_blank')}
                        title="Click to visit site"
                      />
                      
                      {/* Visit button */}
                      <div className="absolute top-4 right-4 z-30">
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
                      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-30">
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
                      <div className="absolute right-4 top-1/2 transform -translate-y-1/2 z-30">
                        <Button
                          onClick={nextOrganization}
                          variant="ghost"
                          size="sm"
                          className="h-12 w-12 p-0 rounded-full bg-ds-white/95 backdrop-blur-sm border border-gray-100 shadow-sm hover:bg-ds-azure hover:text-white transition-all duration-200"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </Button>
                      </div>

                      {/* Current website info */}
                      <div className="absolute bottom-4 left-4 z-30 bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-xl max-w-sm">
                        <h3 className="font-bold text-ds-night text-lg mb-2">
                          {organizationWebsites[organizationIndex].title}
                        </h3>
                        <p className="text-ds-night/70 text-sm leading-relaxed mb-2">
                          {organizationWebsites[organizationIndex].description}
                        </p>
                        <div className="text-xs text-ds-azure font-medium">
                          {organizationIndex + 1} of {organizationWebsites.length}
                        </div>
                      </div>

                      {/* Dots */}
                      <div className="absolute bottom-4 right-4 flex gap-2 bg-ds-white/95 backdrop-blur-sm rounded-full px-3 py-2 border border-gray-100 shadow-sm z-30">
                        {organizationWebsites.map((_, index) => (
                          <button
                            key={index}
                            onClick={() => setOrganizationIndex(index)}
                            className={`w-3 h-3 rounded-full transition-colors ${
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
                      className="relative" 
                      style={{ height: "600px" }}
                      onWheel={(e) => handleWheel(e, 'business')}
                    >
                      {/* Debug info */}
                      <div className="absolute top-2 left-2 z-50 bg-red-500 text-white p-2 rounded text-xs">
                        Business Tab Active: {activeTab === "businesses" ? "YES" : "NO"} | Index: {businessIndex}
                      </div>
                      
                      {/* Render all business iframes, but only show the current one */}
                      {businessWebsites.map((website, index) => (
                        <iframe 
                          key={`biz-${index}-${website.title}`}
                          src={website.url}
                          className={`absolute inset-0 w-full h-full border-0 transition-opacity duration-300 ${
                            index === businessIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
                          }`}
                          title={website.title}
                          loading="eager"
                          sandbox="allow-same-origin allow-scripts allow-forms allow-navigation allow-top-navigation"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        />
                      ))}
                      
                      {/* Click overlay to visit site */}
                      <div 
                        className="absolute inset-0 bg-transparent cursor-pointer z-20" 
                        onClick={() => window.open(businessWebsites[businessIndex].url, '_blank')}
                        title="Click to visit site"
                      />
                      
                      {/* Visit button */}
                      <div className="absolute top-4 right-4 z-30">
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
                      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-30">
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
                      <div className="absolute right-4 top-1/2 transform -translate-y-1/2 z-30">
                        <Button
                          onClick={nextBusiness}
                          variant="ghost"
                          size="sm"
                          className="h-12 w-12 p-0 rounded-full bg-ds-white/95 backdrop-blur-sm border border-gray-100 shadow-sm hover:bg-ds-azure hover:text-white transition-all duration-200"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </Button>
                      </div>

                      {/* Current website info */}
                      <div className="absolute bottom-4 left-4 z-30 bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-xl max-w-sm">
                        <h3 className="font-bold text-ds-night text-lg mb-2">
                          {businessWebsites[businessIndex].title}
                        </h3>
                        <p className="text-ds-night/70 text-sm leading-relaxed mb-2">
                          {businessWebsites[businessIndex].description}
                        </p>
                        <div className="text-xs text-ds-azure font-medium">
                          {businessIndex + 1} of {businessWebsites.length}
                        </div>
                      </div>

                      {/* Dots */}
                      <div className="absolute bottom-4 right-4 flex gap-2 bg-ds-white/95 backdrop-blur-sm rounded-full px-3 py-2 border border-gray-100 shadow-sm z-30">
                        {businessWebsites.map((_, index) => (
                          <button
                            key={index}
                            onClick={() => setBusinessIndex(index)}
                            className={`w-3 h-3 rounded-full transition-colors ${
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