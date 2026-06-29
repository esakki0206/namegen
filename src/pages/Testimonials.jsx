import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, ChevronLeft, Star, Quote, Grid, Rows3 } from 'lucide-react';
import { pageTransition, fadeUp, stagger, viewportConfig } from '../utils/animations';
import SectionTitle from '../components/ui/SectionTitle';
import CTABanner from '../components/sections/CTABanner';
import { testimonials } from '../data/testimonials';

/**
 * Full testimonials page with featured testimonial, carousel, and grid toggle.
 */
export default function Testimonials() {
  const [viewMode, setViewMode] = useState('grid');
  const [current, setCurrent] = useState(0);
  const featured = testimonials[0];
  const rest = testimonials.slice(1);

  const next = () => setCurrent((prev) => (prev + 1) % rest.length);
  const prev = () => setCurrent((prev) => (prev === 0 ? rest.length - 1 : prev - 1));

  return (
    <motion.div {...pageTransition}>
      {/* Page Hero */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 gradient-bg-primary overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-[0.05]" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav className="flex items-center justify-center gap-2 text-sm text-white/70 mb-6" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">Testimonials</span>
          </nav>
          <h1 className="font-display font-extrabold text-white text-3xl sm:text-4xl md:text-5xl mb-4">
            Client Stories
          </h1>
          <p className="font-body text-white/80 text-base md:text-lg max-w-2xl mx-auto">
            Hear from the founders, creators, and families who trusted Name Nest with their most important naming decisions.
          </p>
        </div>
      </section>

      {/* Featured Testimonial */}
      <section className="py-20 md:py-28 bg-brand-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="relative bg-white rounded-3xl border border-brand-border shadow-card p-8 md:p-12 overflow-hidden"
          >
            <Quote className="absolute top-4 left-4 w-24 h-24 text-teal-pale opacity-50" aria-hidden="true" />
            <div className="relative z-10">
              <div className="flex gap-1 mb-6">
                {Array.from({ length: featured.rating }).map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-accent-gold text-accent-gold" />
                ))}
              </div>
              <blockquote className="font-display font-medium italic text-text-primary text-xl md:text-2xl leading-relaxed mb-8">
                &ldquo;{featured.quote}&rdquo;
              </blockquote>
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${featured.gradient} flex items-center justify-center text-white font-display font-bold text-lg flex-shrink-0`}
                  role="img" aria-label={`${featured.name} avatar`}
                >
                  {featured.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </div>
                <div>
                  <p className="font-display font-semibold text-text-primary">{featured.name}</p>
                  <p className="font-body text-text-muted text-sm">{featured.role}, {featured.company}</p>
                </div>
                <span className="ml-auto px-3 py-1 rounded-full bg-teal-pale text-teal-dark text-xs font-body font-semibold hidden sm:inline">
                  {featured.useCase}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Toggle + Testimonials */}
      <section className="py-10 md:py-16 bg-brand-bg-alt">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <SectionTitle
              label="All Reviews"
              title="What Our Clients Say"
              align="left"
              className="mb-0"
            />
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                  viewMode === 'grid' ? 'bg-teal-primary text-white' : 'bg-white border border-brand-border text-text-muted hover:text-teal-primary'
                }`}
                aria-label="Grid view"
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('carousel')}
                className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                  viewMode === 'carousel' ? 'bg-teal-primary text-white' : 'bg-white border border-brand-border text-text-muted hover:text-teal-primary'
                }`}
                aria-label="Carousel view"
              >
                <Rows3 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {viewMode === 'grid' ? (
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {rest.map((t) => (
                <motion.div
                  key={t.id}
                  variants={fadeUp}
                  className="bg-white rounded-2xl border border-brand-border shadow-card p-6 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-accent-gold text-accent-gold" />
                    ))}
                  </div>
                  <blockquote className="font-body text-text-secondary text-sm leading-relaxed mb-6 italic">
                    &ldquo;{t.quote.length > 180 ? t.quote.substring(0, 180) + '...' : t.quote}&rdquo;
                  </blockquote>
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-white font-display font-bold text-xs flex-shrink-0`}
                      role="img" aria-label={`${t.name} avatar`}
                    >
                      {t.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </div>
                    <div>
                      <p className="font-display font-semibold text-text-primary text-sm">{t.name}</p>
                      <p className="font-body text-text-muted text-xs">{t.role}, {t.company}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="max-w-3xl mx-auto">
              <div className="relative bg-white rounded-3xl border border-brand-border shadow-card p-8 md:p-10 overflow-hidden">
                <Quote className="absolute top-4 right-4 w-16 h-16 text-teal-pale opacity-40" aria-hidden="true" />
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.4 }}
                    className="relative z-10"
                  >
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: rest[current].rating }).map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-accent-gold text-accent-gold" />
                      ))}
                    </div>
                    <blockquote className="font-display font-medium italic text-text-primary text-lg leading-relaxed mb-6">
                      &ldquo;{rest[current].quote}&rdquo;
                    </blockquote>
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${rest[current].gradient} flex items-center justify-center text-white font-display font-bold text-sm flex-shrink-0`}
                        role="img" aria-label={`${rest[current].name} avatar`}
                      >
                        {rest[current].name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                      <div>
                        <p className="font-display font-semibold text-text-primary text-sm">{rest[current].name}</p>
                        <p className="font-body text-text-muted text-xs">{rest[current].role}, {rest[current].company}</p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="flex items-center justify-center gap-4 mt-6">
                <button onClick={prev} className="w-10 h-10 rounded-full border border-brand-border bg-white flex items-center justify-center text-text-muted hover:text-teal-primary hover:border-teal-primary transition-colors" aria-label="Previous">
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="font-body text-text-muted text-sm">{current + 1} / {rest.length}</span>
                <button onClick={next} className="w-10 h-10 rounded-full border border-brand-border bg-white flex items-center justify-center text-text-muted hover:text-teal-primary hover:border-teal-primary transition-colors" aria-label="Next">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      <CTABanner />
    </motion.div>
  );
}
