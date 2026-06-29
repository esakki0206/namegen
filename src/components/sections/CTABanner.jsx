import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import { fadeUp, viewportConfig } from '../../utils/animations';
import Button from '../ui/Button';

/**
 * Full-width CTA banner with gradient background and floating decorations.
 */
export default function CTABanner() {
  return (
    <section className="py-20 md:py-28" aria-label="Call to Action">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="relative rounded-3xl overflow-hidden gradient-bg-teal-deep py-16 md:py-20 px-6 md:px-12 text-center"
        >
          {/* Floating decorations */}
          <div className="absolute top-6 left-8 opacity-20 animate-float" aria-hidden="true">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <div className="absolute bottom-8 right-12 opacity-20 animate-float-slow" aria-hidden="true">
            <Sparkles className="w-6 h-6 text-accent-gold" />
          </div>
          <div className="absolute top-1/2 left-1/4 opacity-10 animate-float-slower" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
              <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
            </svg>
          </div>

          {/* Gradient orb */}
          <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-white/5 blur-3xl" aria-hidden="true" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="font-display font-bold text-white text-2xl sm:text-3xl md:text-4xl leading-tight">
              Ready to Find the Perfect Name?
            </h2>
            <p className="font-body text-teal-pale/90 text-base md:text-lg leading-relaxed">
              Every great brand starts with a great name. Let us craft yours — a name that resonates, endures, and inspires from the very first impression.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <Button href="/contact" variant="gold" size="lg">
                Start Your Naming Journey
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button href="/portfolio" variant="ghost" size="lg" className="text-white border-white/30 border hover:bg-white/10">
                View Our Work
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
