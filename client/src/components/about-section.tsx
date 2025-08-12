import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section id="about" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-ds-night mb-4" data-testid="text-about-title">Our Strength is Collaboration</h2>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="prose prose-lg text-ds-night/80" data-testid="text-about-content">
              <p>
                Daedastream was started by two passionate developers who recognized the need for high-quality, 
                custom digital solutions in today's competitive landscape. We believe that every business 
                deserves a digital presence that truly represents their unique value proposition and connects 
                meaningfully with their audience.
              </p>
              <p>
                Our approach combines technical expertise with creative vision, ensuring that every project 
                we undertake not only meets but exceeds expectations. We pride ourselves on building 
                long-term partnerships with our clients, becoming an extension of their team.
              </p>
            </div>
          </motion.div>
          
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="bg-ds-lavender/30 p-6 sm:p-8 rounded-xl sm:rounded-2xl" data-testid="card-name-story">
              <h3 className="text-xl sm:text-2xl font-bold text-ds-night mb-4">The Name Story</h3>
              <p className="text-ds-night/80 leading-relaxed">
                "Daeda" comes from the mythical inventor Daedalus, master craftsman and architect of ancient Greek 
                legend. Known for his incredible skill and innovation, Daedalus represents the perfect blend of 
                technical mastery and creative vision that we strive to embody in every project. The "stream" 
                represents the continuous flow of ideas, collaboration, and digital solutions that connect 
                businesses with their communities.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
