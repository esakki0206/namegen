import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { fadeUp, viewportConfig } from '../../utils/animations';
import { services } from '../../data/services';
import Button from '../ui/Button';

/**
 * Service categories — group services into 3 tabs for exploration.
 */
const CATEGORIES = [
  {
    id: 'brands',
    label: 'Brands & Business',
    description: 'Commanding identities for companies, startups, products, and enterprises.',
    serviceIds: ['brand-naming', 'startup-naming', 'product-naming', 'business-naming'],
    accent: 'from-teal-primary to-accent-cyan',
    accentBg: 'bg-teal-pale',
    accentText: 'text-teal-dark',
  },
  {
    id: 'digital',
    label: 'Creators & Digital',
    description: 'Handle-first identity strategy for apps, channels, and digital-first brands.',
    serviceIds: ['app-naming', 'domain-consulting', 'youtube-naming', 'creator-naming'],
    accent: 'from-purple-500 to-pink-500',
    accentBg: 'bg-purple-50',
    accentText: 'text-purple-700',
  },
  {
    id: 'special',
    label: 'Personal & Special',
    description: 'Meaningful names for the moments and causes that matter most.',
    serviceIds: ['baby-naming', 'personal-brand', 'event-naming', 'nonprofit-naming'],
    accent: 'from-accent-gold to-accent-warm',
    accentBg: 'bg-accent-gold-light',
    accentText: 'text-amber-700',
  },
];

/**
 * CraftShowcase — Interactive tabbed service explorer.
 *
 * Services are grouped into 3 categories displayed as tabs. Clicking a category
 * reveals a rich detail panel with individual services. On mobile, this transforms
 * into an accordion layout for better usability.
 */
export default function CraftShowcase() {
  const [activeCategory, setActiveCategory] = useState('brands');

  const category = CATEGORIES.find((c) => c.id === activeCategory);
  const categoryServices = category
    ? category.serviceIds
        .map((id) => services.find((s) => s.id === id))
        .filter(Boolean)
    : [];

  return (
    <section
      className="py-20 md:py-32 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #FAFAF5, #F0FDFA)' }}
      aria-label="Our Services"
      id="services-preview"
    >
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
            What We Do
          </span>
          <h2 className="font-display font-bold text-text-primary text-section-title mb-4">
            Naming Services for{' '}
            <span className="gradient-text">Every Vision</span>
          </h2>
          <p className="font-body text-text-muted text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            From startups to babies, we craft names that carry meaning,
            spark recognition, and build lasting brands across every domain.
          </p>
        </motion.div>

        {/* Tab/Accordion layout */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          {/* Desktop: Horizontal tabs + panel */}
          <div className="hidden md:block">
            {/* Tab bar */}
            <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-white border border-brand-border shadow-sm mb-10 max-w-2xl mx-auto">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex-1 px-5 py-3 rounded-xl font-display font-semibold text-sm transition-all duration-300 ${
                    activeCategory === cat.id
                      ? 'bg-gradient-to-r ' + cat.accent + ' text-white shadow-md'
                      : 'text-text-muted hover:text-text-primary hover:bg-brand-bg-alt'
                  }`}
                  aria-pressed={activeCategory === cat.id}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Service panel */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Category description */}
                <p className="text-center font-body text-text-muted text-base mb-10 max-w-xl mx-auto">
                  {category?.description}
                </p>

                {/* Service cards grid */}
                <div className="grid md:grid-cols-2 gap-5">
                  {categoryServices.map((service) => {
                    const Icon = service.icon;
                    return (
                      <div
                        key={service.id}
                        className="group bg-white rounded-2xl border border-brand-border p-6 shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300 relative overflow-hidden"
                      >
                        {/* Top hover accent line */}
                        <div
                          className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${category?.accent} scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`}
                          aria-hidden="true"
                        />

                        <div className="flex items-start gap-4">
                          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${category?.accent} flex items-center justify-center flex-shrink-0 shadow-sm group-hover:shadow-md transition-shadow duration-300`}>
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2 mb-2">
                              <h3 className="font-display font-semibold text-text-primary text-base">
                                {service.title}
                              </h3>
                              <ArrowUpRight className="w-4 h-4 text-text-placeholder opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex-shrink-0 mt-0.5" />
                            </div>
                            <p className="font-body text-text-muted text-sm leading-relaxed mb-3">
                              {service.shortDesc}
                            </p>
                            <span className="font-body font-semibold text-teal-primary text-sm">
                              {service.price}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Mobile: Accordion layout */}
          <div className="md:hidden space-y-4">
            {CATEGORIES.map((cat) => {
              const isOpen = activeCategory === cat.id;
              const catServices = cat.serviceIds
                .map((id) => services.find((s) => s.id === id))
                .filter(Boolean);

              return (
                <div
                  key={cat.id}
                  className="rounded-2xl border border-brand-border bg-white shadow-card overflow-hidden"
                >
                  <button
                    onClick={() => setActiveCategory(cat.id)}
                    className={`w-full px-5 py-4 flex items-center justify-between text-left transition-colors duration-200 ${
                      isOpen ? 'bg-brand-bg-alt' : ''
                    }`}
                    aria-expanded={isOpen}
                  >
                    <span className="font-display font-semibold text-text-primary text-base">
                      {cat.label}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="text-text-muted"
                    >
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </motion.span>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 space-y-3">
                          <p className="font-body text-text-muted text-sm mb-4">
                            {cat.description}
                          </p>
                          {catServices.map((service) => {
                            const Icon = service.icon;
                            return (
                              <div
                                key={service.id}
                                className="flex items-start gap-3 p-3 rounded-xl border border-brand-border bg-brand-bg"
                              >
                                <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${cat.accent} flex items-center justify-center flex-shrink-0`}>
                                  <Icon className="w-4 h-4 text-white" />
                                </div>
                                <div>
                                  <h4 className="font-display font-semibold text-text-primary text-sm mb-0.5">
                                    {service.title}
                                  </h4>
                                  <p className="font-body text-text-muted text-xs leading-relaxed">
                                    {service.shortDesc.substring(0, 80)}...
                                  </p>
                                  <span className="font-body font-semibold text-teal-primary text-xs mt-1 inline-block">
                                    {service.price}
                                  </span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="text-center mt-12 md:mt-16"
        >
          <Button href="/services" variant="outline" size="md">
            View All 12 Services
            <ArrowRight className="w-4 h-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
