import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Plus, Sparkles, Palette, MapPin } from "lucide-react";

export default function ServicesSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="services" className="py-20 bg-ds-lavender" aria-labelledby="services-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 id="services-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-ds-night mb-4" data-testid="text-services-title">Our Packages</h2>
          <p className="text-lg sm:text-xl text-ds-night/70" data-testid="text-services-subtitle">Clear pricing for foundational web services</p>
        </motion.div>
        
        {/* Pricing Cards */}
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {/* Website Refresh Card */}
          {/* PERFORMANCE WARNING: Animating 'transform: translateY()' with hover triggers layout recalculations. Consider using 'transform: translate3d()' for better GPU acceleration. */}
          <Card className="bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1" data-testid="card-website-refresh">
            <CardHeader className="text-center mb-4 sm:mb-6 p-0">
              <CardTitle className="text-xl sm:text-2xl font-bold text-ds-night mb-2">Website Refresh</CardTitle>
              <div className="text-3xl sm:text-4xl font-bold text-ds-azure mb-4" data-testid="text-price-refresh">Starting at $1,000</div>
              <p className="text-ds-night/70 leading-relaxed">
                Perfect for giving your existing website a modern, welcoming new look. We use your current content and gently refresh the design, making it feel new without losing your church's unique identity.
              </p>
            </CardHeader>
            <CardContent className="p-0">
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-ds-night/80">
                  <Check className="text-ds-azure mr-3 w-5 h-5" />
                  Modern responsive design
                </li>
                <li className="flex items-center text-ds-night/80">
                  <Check className="text-ds-azure mr-3 w-5 h-5" />
                  Content optimization
                </li>
                <li className="flex items-center text-ds-night/80">
                  <Check className="text-ds-azure mr-3 w-5 h-5" />
                  Performance improvements
                </li>
                <li className="flex items-center text-ds-night/80">
                  <Check className="text-ds-azure mr-3 w-5 h-5" />
                  Mobile optimization
                </li>
              </ul>
              <Button 
                className="w-full bg-ds-azure text-white py-3 rounded-lg font-semibold hover:bg-ds-azure/90 transition-colors duration-200"
                data-testid="button-get-started-refresh"
                onClick={() => scrollToSection('contact')}
              >
                Get Started
              </Button>
            </CardContent>
          </Card>
          
          {/* Complete Overhaul Card */}
          {/* PERFORMANCE WARNING: Animating 'transform: translateY()' with hover triggers layout recalculations. Consider using 'transform: translate3d()' for better GPU acceleration. */}
          <Card className="bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border-2 border-ds-azure" data-testid="card-complete-overhaul">
            <CardHeader className="text-center mb-4 sm:mb-6 p-0">
              <CardTitle className="text-xl sm:text-2xl font-bold text-ds-night mb-2">Built From Scratch</CardTitle>
              <div className="text-3xl sm:text-4xl font-bold text-ds-azure mb-4" data-testid="text-price-overhaul">Starting at $2,000</div>
              <p className="text-ds-night/70 leading-relaxed">
                For when you need a brand new digital home for your ministry. We'll partner with you to create a stunning, strategic website from the ground up that truly tells your story.
              </p>
            </CardHeader>
            <CardContent className="p-0">
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-ds-night/80">
                  <Check className="text-ds-azure mr-3 w-5 h-5" />
                  Everything in our refresh package
                </li>
                <li className="flex items-center text-ds-night/80">
                  <Check className="text-ds-azure mr-3 w-5 h-5" />
                  Complete architecture build
                </li>
                <li className="flex items-center text-ds-night/80">
                  <Check className="text-ds-azure mr-3 w-5 h-5" />
                  Content consulting
                </li>
                <li className="flex items-center text-ds-night/80">
                  <Plus className="text-ds-azure mr-3 w-5 h-5" />
                  Much more!
                </li>
              </ul>
              <Button 
                className="w-full bg-ds-azure text-white py-3 rounded-lg font-semibold hover:bg-ds-azure/90 transition-colors duration-200"
                data-testid="button-get-started-overhaul"
                onClick={() => scrollToSection('contact')}
              >
                Get Started
              </Button>
            </CardContent>
          </Card>
        </motion.div>
        
        {/* Available Enhancements */}
        <motion.div 
          className="bg-white rounded-2xl p-8 shadow-lg"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          data-testid="card-enhancements"
        >
          <h3 className="text-2xl font-bold text-ds-night text-center mb-8">Additional Services</h3>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="text-center">
              <Palette className="text-ds-azure text-3xl mb-4 mx-auto w-12 h-12" />
              <h4 className="font-semibold text-ds-night mb-2">Logo & Graphic Design</h4>
              <p className="text-ds-night/70 text-sm">Custom visual identity and branding</p>
            </div>
            <div className="text-center">
              <MapPin className="text-ds-azure text-3xl mb-4 mx-auto w-12 h-12" />
              <h4 className="font-semibold text-ds-night mb-2">Google Business Management</h4>
              <p className="text-ds-night/70 text-sm">Optimize your local business presence</p>
            </div>
            <div className="text-center">
              <Sparkles className="text-ds-azure text-3xl mb-4 mx-auto w-12 h-12" />
              <h4 className="font-semibold text-ds-night mb-2">Much More</h4>
              <p className="text-ds-night/70 text-sm">Anything you dream of, we can build!</p>
            </div>
          </div>
          
          {/* CTA */}
          <div className="text-center">
            <h4 className="text-xl font-semibold text-ds-night mb-6">Have something in mind?</h4>
            <Button 
              onClick={() => scrollToSection("contact")}
              className="bg-ds-azure text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-ds-azure/90 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
              data-testid="button-book-consultation"
            >
              Book a Free Consultation
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
