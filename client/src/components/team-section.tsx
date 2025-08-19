import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import louisImage from "@assets/1719714942408_1755108131138.jpeg";
import leonardoImage from "@assets/1753645713921_1755108131138.jpeg";

export default function TeamSection() {
  return (
    <section id="team" className="py-20 bg-ds-lavender" aria-labelledby="team-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 id="team-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-ds-night mb-4" data-testid="text-team-title">Our Team</h2>
          <p className="text-lg sm:text-xl text-ds-night/70" data-testid="text-team-subtitle">Meet the passionate developers behind Daedastream</p>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 max-w-4xl mx-auto">
          {/* Louis Profile */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {/* PERFORMANCE WARNING: Animating 'transform: translateY()' with hover triggers layout recalculations. Consider using 'transform: translate3d()' for better GPU acceleration. */}
            <Card className="bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-xl text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1" data-testid="card-team-louis">
              <CardContent className="p-0">
                <div className="w-24 h-24 sm:w-32 sm:h-32 mx-auto mb-4 sm:mb-6">
                  <img 
                    src={leonardoImage} 
                    alt="Louis - Lead Developer and Co-founder of Daedastream, specializing in web development and user experience design" 
                    className="w-full h-full object-cover rounded-full shadow-lg border-4 border-white"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-ds-night mb-2" data-testid="text-team-louis-name">Louis</h3>
                <p className="text-ds-azure font-semibold mb-4" data-testid="text-team-louis-title">Lead Developer</p>
                <p className="text-ds-night/70 leading-relaxed" data-testid="text-team-louis-bio">
                  With years of experience in web development, Louis specializes in creating elegant websites 
                  and bringing complex ideas to life. He's passionate about clean code, user experience, 
                  and innovative problem-solving.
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
            {/* PERFORMANCE WARNING: Animating 'transform: translateY()' with hover triggers layout recalculations. Consider using 'transform: translate3d()' for better GPU acceleration. */}
            <Card className="bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-xl text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1" data-testid="card-team-leonardo">
              <CardContent className="p-0">
                <div className="w-24 h-24 sm:w-32 sm:h-32 mx-auto mb-4 sm:mb-6">
                  <img 
                    src={louisImage} 
                    alt="Leonardo - Creative Director and Co-founder of Daedastream, bringing design expertise and technical vision to web projects" 
                    className="w-full h-full object-cover rounded-full shadow-lg border-4 border-white"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-ds-night mb-2" data-testid="text-team-leonardo-name">Leonardo</h3>
                <p className="text-ds-azure font-semibold mb-4" data-testid="text-team-leonardo-title">Creative Director</p>
                <p className="text-ds-night/70 leading-relaxed" data-testid="text-team-leonardo-bio">
                  Leonardo brings a unique blend of technical expertise and creative vision to every project. 
                  With a background in design and frontend development, he ensures that every solution is 
                  both beautiful and functional.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
        
        {/* Team Description */}
        <motion.div 
          className="mt-12 sm:mt-16 max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <p className="text-lg text-ds-night/80 leading-relaxed" data-testid="text-team-description">
            We're a small, dedicated team who believes that good people doing good work deserve a great website. We saw too many churches and local non-profits struggling with outdated, stressful technology, and we knew there was a better way. Our mission is simple: to be your trusted partner, taking care of all the tech so you can focus on what matters most: your community.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
