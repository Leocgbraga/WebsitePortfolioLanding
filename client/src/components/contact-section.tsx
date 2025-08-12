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
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-start">
            {/* Contact Information */}
            <div className="lg:col-span-1 space-y-8">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8"
              >
                <h3 className="text-2xl font-bold text-ds-night mb-6">Get in Touch</h3>
                
                <div className="space-y-6">
                  {/* Email */}
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-ds-azure/10 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-ds-azure" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-ds-night mb-1">Email</h4>
                      <p className="text-ds-night/70 text-sm mb-2">Send us a message anytime</p>
                      <a 
                        href="mailto:hello@daedastream.com" 
                        className="text-ds-azure hover:text-ds-azure/80 transition-colors font-medium"
                        data-testid="contact-email"
                      >
                        hello@daedastream.com
                      </a>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-ds-azure/10 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-ds-azure" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-ds-night mb-1">Phone</h4>
                      <p className="text-ds-night/70 text-sm mb-2">Call for immediate assistance</p>
                      <a 
                        href="tel:+1-555-DAEDA-STREAM" 
                        className="text-ds-azure hover:text-ds-azure/80 transition-colors font-medium"
                        data-testid="contact-phone"
                      >
                        +1 (555) DAEDA-STREAM
                      </a>
                    </div>
                  </div>

                  {/* Office Hours */}
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-ds-azure/10 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-ds-azure" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-ds-night mb-1">Office Hours</h4>
                      <p className="text-ds-night/70 text-sm">Monday - Friday: 9AM - 6PM PST</p>
                      <p className="text-ds-night/70 text-sm">Saturday: 10AM - 4PM PST</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Calendly Widget */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
              >
                <div 
                  className="calendly-inline-widget" 
                  data-url="https://calendly.com/leobraga-daedastream/30min?hide_event_type_details=1&hide_gdpr_banner=1&text_color=0a0a0a&primary_color=2d80ff" 
                  style={{ minWidth: '320px', height: '700px' }}
                  data-testid="calendly-widget"
                ></div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
