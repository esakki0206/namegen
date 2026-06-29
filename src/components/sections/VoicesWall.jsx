import { motion } from 'framer-motion';
import { Quote, Star, ArrowRight } from 'lucide-react';
import { masonryStagger, masonryCard, fadeUp, viewportConfig } from '../../utils/animations';
import { testimonials } from '../../data/testimonials';
import Button from '../ui/Button';

/**
 * VoicesWall — Masonry testimonial wall with staggered reveals.
 *
 * Instead of a generic carousel, testimonials appear as a living wall of voices —
 * like a constellation of praise. Different sizes and emphasis levels create
 * visual rhythm, and the masonry layout feels authentic and abundant.
 */
export default function VoicesWall() {
  const displayTestimonials = testimonials.slice(0, 9);

  return (
    <section
      className="py-20 md:py-32 bg-cream-light relative overflow-hidden"
      aria-label="Client Testimonials"
      id="testimonials-preview"
    >
      {/* Large decorative quote mark */}
      <div className="absolute top-12 left-8 md:left-16 pointer-events-none" aria-hidden="true">
        <Quote className="w-32 h-32 md:w-48 md:h-48 text-teal-pale/30 rotate-180" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="text-center mb-14 md:mb-20"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-pale text-teal-dark text-xs font-body font-semibold uppercase tracking-wider border border-brand-border mb-6">
            What Clients Say
          </span>
          <h2 className="font-display font-bold text-text-primary text-section-title mb-4">
            Names That Speak{' '}
            <span className="gradient-text">for Themselves</span>
          </h2>
          <p className="font-body text-text-muted text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Hear from the founders, creators, and parents who trusted us with
            their most important naming decisions.
          </p>
        </motion.div>

        {/* Masonry wall */}
        <motion.div
          variants={masonryStagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="masonry-wall"
        >
          {displayTestimonials.map((testimonial, index) => {
            const isFeatured = index === 0;

            return (
              <motion.div
                key={testimonial.id}
                variants={masonryCard}
                className={`group rounded-2xl border transition-all duration-300 ${
                  isFeatured
                    ? 'bg-white border-teal-primary/20 shadow-card hover:shadow-card-hover p-6 md:p-8'
                    : 'bg-white border-brand-border shadow-card hover:shadow-card-hover p-5 md:p-6'
                }`}
              >
                {/* Stars */}
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className={`fill-accent-gold text-accent-gold ${
                        isFeatured ? 'w-4 h-4' : 'w-3.5 h-3.5'
                      }`}
                    />
                  ))}
                </div>

                {/* Quote */}
                <blockquote
                  className={`font-display font-medium text-text-primary leading-relaxed mb-5 ${
                    isFeatured
                      ? 'text-base md:text-lg italic'
                      : 'text-sm'
                  }`}
                >
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full bg-gradient-to-br ${testimonial.gradient} flex items-center justify-center text-white font-display font-bold text-xs flex-shrink-0`}
                    role="img"
                    aria-label={`${testimonial.name} avatar`}
                  >
                    {testimonial.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')
                      .slice(0, 2)}
                  </div>
                  <div className="min-w-0">
                    <p className="font-display font-semibold text-text-primary text-sm truncate">
                      {testimonial.name}
                    </p>
                    <p className="font-body text-text-muted text-xs truncate">
                      {testimonial.role}, {testimonial.company}
                    </p>
                  </div>
                  <span className="ml-auto px-2.5 py-0.5 rounded-full bg-teal-pale text-teal-dark text-[10px] font-body font-semibold hidden sm:inline flex-shrink-0">
                    {testimonial.useCase}
                  </span>
                </div>

                {/* Featured accent border */}
                {isFeatured && (
                  <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-teal-primary to-accent-cyan rounded-l-2xl" />
                )}
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom link */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="text-center mt-12 md:mt-16"
        >
          <Button href="/testimonials" variant="outline" size="md">
            Read All Testimonials
            <ArrowRight className="w-4 h-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
