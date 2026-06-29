import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, Heart, Lightbulb, Globe } from 'lucide-react';
import { fadeUp, slideInLeft, slideInRight, viewportConfig } from '../../utils/animations';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';

const milestones = [
  { year: '2018', event: 'Founded in Bangalore with a team of 3' },
  { year: '2020', event: 'Expanded to serve global clients' },
  { year: '2022', event: 'Named 500+ brands across 12 industries' },
  { year: '2025', event: 'Leading naming studio in South Asia' },
];

/**
 * About preview section with split layout — content left, visual placeholder right.
 */
export default function AboutPreview() {
  return (
    <section className="py-20 md:py-28 bg-brand-bg" aria-label="About Name Nest">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — visual */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-3xl bg-gradient-to-br from-teal-pale via-white to-brand-bg-alt border border-brand-border overflow-hidden relative">
              {/* Decorative elements */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="grid grid-cols-2 gap-6 p-8 w-full max-w-md">
                  <div className="bg-white rounded-2xl p-5 shadow-card border border-brand-border flex flex-col items-center gap-3">
                    <div className="w-10 h-10 rounded-xl gradient-bg-primary flex items-center justify-center">
                      <Heart className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-display font-bold text-2xl text-teal-primary">500+</span>
                    <span className="font-body text-xs text-text-muted text-center">Brands Named</span>
                  </div>
                  <div className="bg-white rounded-2xl p-5 shadow-card border border-brand-border flex flex-col items-center gap-3 mt-8">
                    <div className="w-10 h-10 rounded-xl bg-accent-gold-light flex items-center justify-center">
                      <Lightbulb className="w-5 h-5 text-amber-600" />
                    </div>
                    <span className="font-display font-bold text-2xl text-accent-gold">6K+</span>
                    <span className="font-body text-xs text-text-muted text-center">Names Created</span>
                  </div>
                  <div className="bg-white rounded-2xl p-5 shadow-card border border-brand-border flex flex-col items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                      <Globe className="w-5 h-5 text-purple-600" />
                    </div>
                    <span className="font-display font-bold text-2xl text-purple-600">18</span>
                    <span className="font-body text-xs text-text-muted text-center">Countries Served</span>
                  </div>
                  <div className="bg-white rounded-2xl p-5 shadow-card border border-brand-border flex flex-col items-center gap-3 -mt-4">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-emerald-600" />
                    </div>
                    <span className="font-display font-bold text-2xl text-emerald-600">98%</span>
                    <span className="font-body text-xs text-text-muted text-center">Satisfaction</span>
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 dot-pattern opacity-[0.03]" aria-hidden="true" />
            </div>
          </motion.div>

          {/* Right — content */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="space-y-6"
          >
            <SectionTitle
              label="Our Story"
              title="Crafting Names That Shape the Future"
              subtitle="We started with a simple belief: that the right name can change everything. A name is not just a label — it is a first impression, a story, a promise."
              align="left"
            />

            <p className="font-body text-text-muted leading-relaxed">
              Since 2018, we have helped over 500 startups, brands, products, and parents find names that feel exactly right. Our team of linguists, strategists, and creatives brings together the rigor of research with the magic of creativity.
            </p>

            {/* Milestones */}
            <div className="space-y-3 pt-2">
              {milestones.map(({ year, event }) => (
                <div key={year} className="flex items-start gap-3">
                  <span className="font-display font-bold text-teal-primary text-sm mt-0.5 w-12 flex-shrink-0">
                    {year}
                  </span>
                  <div className="w-2 h-2 rounded-full bg-teal-light mt-2 flex-shrink-0" />
                  <span className="font-body text-text-secondary text-sm">{event}</span>
                </div>
              ))}
            </div>

            <Button href="/about" variant="outline" size="md">
              Learn More About Us
              <ArrowRight className="w-4 h-4" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
