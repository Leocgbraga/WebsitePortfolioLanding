import { motion } from "framer-motion";
import { Github, Linkedin } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-ds-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-ds-night mb-8" data-testid="text-contact-title">Let's Build Something Together</h2>
          <p className="text-xl text-ds-night/70 mb-12" data-testid="text-contact-subtitle">Ready to transform your digital presence? Get in touch and let's discuss your project.</p>
          
          <div className="space-y-8">
            {/* Email Contact */}
            <div>
              <p className="text-lg text-ds-night/70 mb-4">Reach out to us directly:</p>
              <a 
                href="mailto:hello@daedastream.com" 
                className="text-2xl font-semibold text-ds-azure hover:text-ds-azure/80 transition-colors duration-200"
                data-testid="link-email"
              >
                hello@daedastream.com
              </a>
            </div>
            
            {/* Social Links */}
            <div className="flex justify-center space-x-8 pt-8">
              <a 
                href="#" 
                className="text-ds-night/60 hover:text-ds-azure transition-colors duration-200 transform hover:scale-110"
                data-testid="link-linkedin"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-8 h-8" />
              </a>
              <a 
                href="#" 
                className="text-ds-night/60 hover:text-ds-azure transition-colors duration-200 transform hover:scale-110"
                data-testid="link-github"
                aria-label="GitHub"
              >
                <Github className="w-8 h-8" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
