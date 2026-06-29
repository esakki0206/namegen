import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { fadeUp, viewportConfig } from '../../utils/animations';
import SectionTitle from '../ui/SectionTitle';
import { testimonials } from '../../data/testimonials';

/**
 * Testimonials carousel with auto-play, dot navigation, and arrow controls.
 */
export default function TestimonialsCarousel() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const displayTestimonials = testimonials.slice(0, 6);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % displayTestimonials.length);
  }, [displayTestimonials.length]);

  const prev = useCallback(() => {
    setCurrent((prev) =>
      prev === 0 ? displayTestimonials.length - 1 : prev - 1
    );
  }, [displayTestimonials.length]);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(next, 4000);
    return () => clearInterval(interval);
  }, [isPaused, next]);

  const testimonial = displayTestimonials[current];

  return (
    <section className="py-20 md:py-28 bg-brand-bg-alt" aria-label="Client Testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          label="What Clients Say"
          title="Names That Speak for Themselves"
          subtitle="Hear from the founders, creators, and parents who trusted us with their most important naming decisions."
        />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="max-w-4xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="relative bg-white rounded-3xl border border-brand-border shadow-card p-8 md:p-12 overflow-hidden">
            {/* Decorative quote */}
            <Quote
              className="absolute top-4 left-4 w-20 h-20 text-teal-pale opacity-60"
              aria-hidden="true"
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                className="relative z-10"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-accent-gold text-accent-gold"
                    />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="font-display font-medium italic text-text-primary text-lg md:text-xl leading-relaxed mb-8">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonial.gradient} flex items-center justify-center text-white font-display font-bold text-sm flex-shrink-0`}
                    role="img"
                    aria-label={`${testimonial.name} avatar`}
                  >
                    {testimonial.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')
                      .slice(0, 2)}
                  </div>
                  <div>
                    <p className="font-display font-semibold text-text-primary text-sm">
                      {testimonial.name}
                    </p>
                    <p className="font-body text-text-muted text-sm">
                      {testimonial.role}, {testimonial.company}
                    </p>
                  </div>
                  <span className="ml-auto px-3 py-1 rounded-full bg-teal-pale text-teal-dark text-xs font-body font-semibold hidden sm:inline">
                    {testimonial.useCase}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-brand-border bg-white flex items-center justify-center text-text-muted hover:text-teal-primary hover:border-teal-primary transition-colors duration-200"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2">
              {displayTestimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === current
                      ? 'w-8 bg-teal-primary'
                      : 'w-2 bg-brand-border hover:bg-teal-light'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                  aria-current={i === current ? 'true' : undefined}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-brand-border bg-white flex items-center justify-center text-text-muted hover:text-teal-primary hover:border-teal-primary transition-colors duration-200"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
