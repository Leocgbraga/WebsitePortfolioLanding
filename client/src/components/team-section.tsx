import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { User } from "lucide-react";

export default function TeamSection() {
  return (
    <section id="team" className="py-20 bg-ds-lavender">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-ds-night mb-4" data-testid="text-team-title">Our Team</h2>
          <p className="text-xl text-ds-night/70" data-testid="text-team-subtitle">Meet the passionate developers behind Daedastream</p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {/* Louis Profile */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="bg-white rounded-2xl p-8 shadow-xl text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1" data-testid="card-team-louis">
              <CardContent className="p-0">
                <div className="w-32 h-32 bg-gradient-to-br from-ds-azure/20 to-ds-lavender/40 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <User className="w-16 h-16 text-ds-azure" />
                </div>
                <h3 className="text-2xl font-bold text-ds-night mb-2" data-testid="text-team-louis-name">Louis</h3>
                <p className="text-ds-azure font-semibold mb-4" data-testid="text-team-louis-title">Co-Founder & Lead Developer</p>
                <p className="text-ds-night/70 leading-relaxed" data-testid="text-team-louis-bio">
                  With over 8 years of experience in full-stack development, Louis specializes in creating 
                  scalable web applications and bringing complex ideas to life. He's passionate about clean 
                  code, user experience, and innovative problem-solving.
                </p>
              </CardContent>
            </Card>
          </motion.div>
          
          {/* Leonardo Profile */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Card className="bg-white rounded-2xl p-8 shadow-xl text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1" data-testid="card-team-leonardo">
              <CardContent className="p-0">
                <div className="w-32 h-32 bg-gradient-to-br from-ds-azure/20 to-ds-lavender/40 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <User className="w-16 h-16 text-ds-azure" />
                </div>
                <h3 className="text-2xl font-bold text-ds-night mb-2" data-testid="text-team-leonardo-name">Leonardo</h3>
                <p className="text-ds-azure font-semibold mb-4" data-testid="text-team-leonardo-title">Co-Founder & Creative Director</p>
                <p className="text-ds-night/70 leading-relaxed" data-testid="text-team-leonardo-bio">
                  Leonardo brings a unique blend of technical expertise and creative vision to every project. 
                  With a background in design and frontend development, he ensures that every solution is 
                  both beautiful and functional.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
