import { motion } from "framer-motion";
import { useEffect } from "react";

export default function ContactSection() {
  useEffect(() => {
    // Load Calendly script
    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Cleanup script on unmount
      const existingScript = document.querySelector('script[src="https://assets.calendly.com/assets/external/widget.js"]');
      if (existingScript) {
        document.body.removeChild(existingScript);
      }
    };
  }, []);

  return (
    <section id="contact" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-ds-night mb-6 sm:mb-8" data-testid="text-contact-title">
            Let's Build Something Together
          </h2>
          <p className="text-lg sm:text-xl text-ds-night/70 mb-8 sm:mb-12" data-testid="text-contact-subtitle">
            Ready to transform your digital presence? Schedule a call and let's discuss your project.
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          {/* Calendly inline widget */}
          <div 
            className="calendly-inline-widget" 
            data-url="https://calendly.com/leobraga-daedastream/30min?hide_event_type_details=1&hide_gdpr_banner=1&text_color=0a0a0a&primary_color=2d80ff" 
            style={{ minWidth: '320px', height: '700px' }}
            data-testid="calendly-widget"
          ></div>
        </motion.div>
      </div>
    </section>
  );
}
