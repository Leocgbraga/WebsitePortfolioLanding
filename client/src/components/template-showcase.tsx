import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Code, Palette } from "lucide-react";

export default function TemplateShowcase() {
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
          <h2 className="text-4xl font-bold text-ds-night mb-4" data-testid="text-section-title">Template Showcase</h2>
          <p className="text-xl text-ds-night/70 max-w-2xl mx-auto" data-testid="text-section-description">
            Explore our carefully crafted website templates that demonstrate our design expertise and attention to detail.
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
                Church Templates
              </TabsTrigger>
              <TabsTrigger 
                value="business" 
                className="flex-1 py-4 px-6 text-center font-semibold text-lg rounded-none data-[state=active]:bg-ds-azure data-[state=active]:text-white data-[state=active]:border-b-2 data-[state=active]:border-ds-azure"
                data-testid="tab-business"
              >
                Business Websites
              </TabsTrigger>
            </TabsList>
            
            <div className="p-8">
              <TabsContent value="church" className="mt-0" data-testid="content-church">
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <Card className="rounded-lg overflow-hidden shadow-lg" data-testid="card-church-template-1">
                      <CardContent className="p-0">
                        <div className="relative" style={{ height: "250px" }}>
                          <iframe 
                            src="https://cute-flan-2a4d7b.netlify.app/"
                            className="w-full h-full border-0"
                            title="Church Template 1"
                            loading="lazy"
                          />
                        </div>
                        <div className="p-4 bg-white">
                          <h4 className="font-semibold text-ds-night">Modern Church Design</h4>
                          <p className="text-sm text-ds-night/70">Clean, contemporary layout with inspiring visuals</p>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card className="rounded-lg overflow-hidden shadow-lg" data-testid="card-church-template-2">
                      <CardContent className="p-0">
                        <div className="relative" style={{ height: "250px" }}>
                          <iframe 
                            src="https://sacred-harbor-7s9hcqhq5z.replit.app"
                            className="w-full h-full border-0"
                            title="Church Template 2"
                            loading="lazy"
                          />
                        </div>
                        <div className="p-4 bg-white">
                          <h4 className="font-semibold text-ds-night">Sacred Harbor</h4>
                          <p className="text-sm text-ds-night/70">Elegant spiritual community design</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                  
                  <Card className="rounded-lg overflow-hidden shadow-lg" data-testid="card-church-template-3">
                    <CardContent className="p-0">
                      <div className="relative" style={{ height: "300px" }}>
                        <iframe 
                          src="https://churchtemplate-2-simpler-7s9hcqhq5z.replit.app"
                          className="w-full h-full border-0"
                          title="Church Template 3"
                          loading="lazy"
                        />
                      </div>
                      <div className="p-4 bg-white">
                        <h4 className="font-semibold text-ds-night">Simple Church Layout</h4>
                        <p className="text-sm text-ds-night/70">Minimalist approach focusing on community and worship</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
              
              <TabsContent value="business" className="mt-0" data-testid="content-business">
                <div className="grid md:grid-cols-2 gap-6">
                  <Card className="rounded-lg overflow-hidden shadow-lg" data-testid="card-business-ellary">
                    <CardContent className="p-0">
                      <div className="relative" style={{ height: "300px" }}>
                        <iframe 
                          src="https://ellaryandoula.com"
                          className="w-full h-full border-0"
                          title="Ellary Doula Website"
                          loading="lazy"
                        />
                      </div>
                      <div className="p-4 bg-white">
                        <h4 className="font-semibold text-ds-night">Ellary Doula</h4>
                        <p className="text-sm text-ds-night/70">Professional doula services with warm, caring design</p>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="rounded-lg overflow-hidden shadow-lg" data-testid="card-business-aerocell">
                    <CardContent className="p-0">
                      <div className="relative" style={{ height: "300px" }}>
                        <iframe 
                          src="https://aerocell.replit.app"
                          className="w-full h-full border-0"
                          title="Aerocell Website"
                          loading="lazy"
                        />
                      </div>
                      <div className="p-4 bg-white">
                        <h4 className="font-semibold text-ds-night">Aerocell</h4>
                        <p className="text-sm text-ds-night/70">Technology-focused business solution</p>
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
