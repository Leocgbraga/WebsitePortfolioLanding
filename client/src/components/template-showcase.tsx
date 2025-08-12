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
          <Tabs defaultValue="serene" className="bg-white rounded-2xl shadow-xl overflow-hidden" data-testid="tabs-templates">
            <TabsList className="w-full h-auto p-0 bg-transparent border-b border-gray-200 rounded-none">
              <TabsTrigger 
                value="serene" 
                className="flex-1 py-4 px-6 text-center font-semibold text-lg rounded-none data-[state=active]:bg-ds-azure data-[state=active]:text-white data-[state=active]:border-b-2 data-[state=active]:border-ds-azure"
                data-testid="tab-serene"
              >
                Serene & Cinematic
              </TabsTrigger>
              <TabsTrigger 
                value="elegant" 
                className="flex-1 py-4 px-6 text-center font-semibold text-lg rounded-none data-[state=active]:bg-ds-azure data-[state=active]:text-white data-[state=active]:border-b-2 data-[state=active]:border-ds-azure"
                data-testid="tab-elegant"
              >
                Elegant & Simple
              </TabsTrigger>
            </TabsList>
            
            <div className="p-8">
              <TabsContent value="serene" className="mt-0" data-testid="content-serene">
                <Card className="bg-gray-100 rounded-lg overflow-hidden shadow-lg" style={{ height: "600px" }}>
                  <CardContent className="p-0 h-full">
                    <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                      <div className="text-center text-gray-600">
                        <Code className="w-16 h-16 mx-auto mb-4 text-ds-azure" />
                        <p className="text-xl font-semibold">Serene & Cinematic Template</p>
                        <p className="text-sm mt-2">Interactive preview would be displayed here</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="elegant" className="mt-0" data-testid="content-elegant">
                <Card className="bg-gray-100 rounded-lg overflow-hidden shadow-lg" style={{ height: "600px" }}>
                  <CardContent className="p-0 h-full">
                    <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                      <div className="text-center text-gray-600">
                        <Palette className="w-16 h-16 mx-auto mb-4 text-ds-azure" />
                        <p className="text-xl font-semibold">Elegant & Simple Template</p>
                        <p className="text-sm mt-2">Interactive preview would be displayed here</p>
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
