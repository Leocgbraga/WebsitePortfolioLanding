import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";

export default function TemplateShowcase() {
  const [churchCarouselIndex, setChurchCarouselIndex] = useState(0);
  const [businessCarouselIndex, setBusinessCarouselIndex] = useState(0);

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
                Business
              </TabsTrigger>
              <TabsTrigger 
                value="business" 
                className="flex-1 py-4 px-6 text-center font-semibold text-lg rounded-none data-[state=active]:bg-ds-azure data-[state=active]:text-white data-[state=active]:border-b-2 data-[state=active]:border-ds-azure"
                data-testid="tab-business"
              >
                Professional Services
              </TabsTrigger>
            </TabsList>
            
            <div className="p-8">
              <TabsContent value="church" className="mt-0" data-testid="content-church">
                <div className="relative">
                  <Card className="rounded-lg overflow-hidden shadow-xl">
                    <CardContent className="p-0">
                      <div className="relative" style={{ height: "500px" }}>
                        <iframe 
                          src={churchWebsites[churchCarouselIndex].url}
                          className="w-full h-full border-0 pointer-events-none"
                          title={churchWebsites[churchCarouselIndex].title}
                          loading="lazy"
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
                      </div>
                      <div className="p-6 bg-white">
                        <div className="flex justify-between items-center mb-4">
                          <div>
                            <h4 className="text-xl font-semibold text-ds-night">{churchWebsites[churchCarouselIndex].title}</h4>
                            <p className="text-ds-night/70">{churchWebsites[churchCarouselIndex].description}</p>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              onClick={() => setChurchCarouselIndex(prev => prev === 0 ? churchWebsites.length - 1 : prev - 1)}
                              variant="outline"
                              size="sm"
                              disabled={churchWebsites.length <= 1}
                              data-testid="button-carousel-prev-church"
                            >
                              <ChevronLeft className="w-4 h-4" />
                            </Button>
                            <Button
                              onClick={() => setChurchCarouselIndex(prev => prev === churchWebsites.length - 1 ? 0 : prev + 1)}
                              variant="outline"
                              size="sm"
                              disabled={churchWebsites.length <= 1}
                              data-testid="button-carousel-next-church"
                            >
                              <ChevronRight className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                        <div className="flex justify-center gap-2">
                          {churchWebsites.map((_, index) => (
                            <button
                              key={index}
                              onClick={() => setChurchCarouselIndex(index)}
                              className={`w-3 h-3 rounded-full transition-colors ${
                                index === churchCarouselIndex ? 'bg-ds-azure' : 'bg-gray-300'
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
                      <div className="relative" style={{ height: "500px" }}>
                        <iframe 
                          src={businessWebsites[businessCarouselIndex].url}
                          className="w-full h-full border-0 pointer-events-none"
                          title={businessWebsites[businessCarouselIndex].title}
                          loading="lazy"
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
                      </div>
                      <div className="p-6 bg-white">
                        <div className="flex justify-between items-center mb-4">
                          <div>
                            <h4 className="text-xl font-semibold text-ds-night">{businessWebsites[businessCarouselIndex].title}</h4>
                            <p className="text-ds-night/70">{businessWebsites[businessCarouselIndex].description}</p>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              onClick={() => setBusinessCarouselIndex(prev => prev === 0 ? businessWebsites.length - 1 : prev - 1)}
                              variant="outline"
                              size="sm"
                              disabled={businessWebsites.length <= 1}
                              data-testid="button-carousel-prev-business"
                            >
                              <ChevronLeft className="w-4 h-4" />
                            </Button>
                            <Button
                              onClick={() => setBusinessCarouselIndex(prev => prev === businessWebsites.length - 1 ? 0 : prev + 1)}
                              variant="outline"
                              size="sm"
                              disabled={businessWebsites.length <= 1}
                              data-testid="button-carousel-next-business"
                            >
                              <ChevronRight className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                        <div className="flex justify-center gap-2">
                          {businessWebsites.map((_, index) => (
                            <button
                              key={index}
                              onClick={() => setBusinessCarouselIndex(index)}
                              className={`w-3 h-3 rounded-full transition-colors ${
                                index === businessCarouselIndex ? 'bg-ds-azure' : 'bg-gray-300'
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
