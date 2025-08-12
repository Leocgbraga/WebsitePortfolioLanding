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
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <a 
                    href="https://cute-flan-2a4d7b.netlify.app/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="group"
                    data-testid="link-church-template-1"
                  >
                    <Card className="rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                      <CardContent className="p-0">
                        <div className="relative overflow-hidden" style={{ height: "200px" }}>
                          <div 
                            className="w-full h-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center"
                            style={{
                              backgroundImage: `url(https://cute-flan-2a4d7b.netlify.app/)`,
                              backgroundSize: 'cover',
                              backgroundPosition: 'center'
                            }}
                          >
                            <div className="bg-white/90 p-4 rounded-lg text-center">
                              <h4 className="font-semibold text-ds-night text-lg">Modern Church</h4>
                              <p className="text-xs text-ds-azure mt-1">Click to view live site</p>
                            </div>
                          </div>
                        </div>
                        <div className="p-4 bg-white">
                          <h4 className="font-semibold text-ds-night group-hover:text-ds-azure transition-colors">Modern Church Design</h4>
                          <p className="text-sm text-ds-night/70">Clean, contemporary layout with inspiring visuals</p>
                        </div>
                      </CardContent>
                    </Card>
                  </a>
                  
                  <a 
                    href="https://sacred-harbor-7s9hcqhq5z.replit.app" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="group"
                    data-testid="link-church-template-2"
                  >
                    <Card className="rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                      <CardContent className="p-0">
                        <div className="relative overflow-hidden" style={{ height: "200px" }}>
                          <div className="w-full h-full bg-gradient-to-br from-purple-100 to-purple-200 flex items-center justify-center">
                            <div className="bg-white/90 p-4 rounded-lg text-center">
                              <h4 className="font-semibold text-ds-night text-lg">Sacred Harbor</h4>
                              <p className="text-xs text-ds-azure mt-1">Click to view live site</p>
                            </div>
                          </div>
                        </div>
                        <div className="p-4 bg-white">
                          <h4 className="font-semibold text-ds-night group-hover:text-ds-azure transition-colors">Sacred Harbor</h4>
                          <p className="text-sm text-ds-night/70">Elegant spiritual community design</p>
                        </div>
                      </CardContent>
                    </Card>
                  </a>
                  
                  <a 
                    href="https://churchtemplate-2-simpler-7s9hcqhq5z.replit.app" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="group"
                    data-testid="link-church-template-3"
                  >
                    <Card className="rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                      <CardContent className="p-0">
                        <div className="relative overflow-hidden" style={{ height: "200px" }}>
                          <div className="w-full h-full bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center">
                            <div className="bg-white/90 p-4 rounded-lg text-center">
                              <h4 className="font-semibold text-ds-night text-lg">Simple Church</h4>
                              <p className="text-xs text-ds-azure mt-1">Click to view live site</p>
                            </div>
                          </div>
                        </div>
                        <div className="p-4 bg-white">
                          <h4 className="font-semibold text-ds-night group-hover:text-ds-azure transition-colors">Simple Church Layout</h4>
                          <p className="text-sm text-ds-night/70">Minimalist approach focusing on community and worship</p>
                        </div>
                      </CardContent>
                    </Card>
                  </a>
                </div>
              </TabsContent>
              
              <TabsContent value="business" className="mt-0" data-testid="content-business">
                <div className="grid md:grid-cols-2 gap-6">
                  <a 
                    href="https://ellaryandoula.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="group"
                    data-testid="link-business-ellary"
                  >
                    <Card className="rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                      <CardContent className="p-0">
                        <div className="relative overflow-hidden" style={{ height: "250px" }}>
                          <div className="w-full h-full bg-gradient-to-br from-pink-100 to-rose-200 flex items-center justify-center">
                            <div className="bg-white/90 p-4 rounded-lg text-center">
                              <h4 className="font-semibold text-ds-night text-lg">Ellary Doula</h4>
                              <p className="text-xs text-ds-azure mt-1">Click to view live site</p>
                            </div>
                          </div>
                        </div>
                        <div className="p-4 bg-white">
                          <h4 className="font-semibold text-ds-night group-hover:text-ds-azure transition-colors">Ellary Doula</h4>
                          <p className="text-sm text-ds-night/70">Professional doula services with warm, caring design</p>
                        </div>
                      </CardContent>
                    </Card>
                  </a>
                  
                  <a 
                    href="https://aerocell.replit.app" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="group"
                    data-testid="link-business-aerocell"
                  >
                    <Card className="rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                      <CardContent className="p-0">
                        <div className="relative overflow-hidden" style={{ height: "250px" }}>
                          <div className="w-full h-full bg-gradient-to-br from-blue-100 to-indigo-200 flex items-center justify-center">
                            <div className="bg-white/90 p-4 rounded-lg text-center">
                              <h4 className="font-semibold text-ds-night text-lg">Aerocell</h4>
                              <p className="text-xs text-ds-azure mt-1">Click to view live site</p>
                            </div>
                          </div>
                        </div>
                        <div className="p-4 bg-white">
                          <h4 className="font-semibold text-ds-night group-hover:text-ds-azure transition-colors">Aerocell</h4>
                          <p className="text-sm text-ds-night/70">Technology-focused business solution</p>
                        </div>
                      </CardContent>
                    </Card>
                  </a>
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
}
