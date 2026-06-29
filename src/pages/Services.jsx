import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, ChevronDown, ChevronUp, Check, ArrowRight } from 'lucide-react';
import { pageTransition, fadeUp, stagger, viewportConfig } from '../utils/animations';
import SectionTitle from '../components/ui/SectionTitle';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import CTABanner from '../components/sections/CTABanner';
import { services } from '../data/services';

/**
 * Full services page with expandable detail per service.
 */
export default function Services() {
  const [expandedId, setExpandedId] = useState(null);

  const toggle = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <motion.div {...pageTransition}>
      {/* Page Hero */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 gradient-bg-primary overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-[0.05]" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav className="flex items-center justify-center gap-2 text-sm text-white/70 mb-6" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">Services</span>
          </nav>
          <h1 className="font-display font-extrabold text-white text-3xl sm:text-4xl md:text-5xl mb-4">
            Our Services
          </h1>
          <p className="font-body text-white/80 text-base md:text-lg max-w-2xl mx-auto">
            12 specialized naming services, each backed by deep research and creative excellence. Find the perfect service for your naming needs.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 md:py-28 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            label="All Services"
            title="Naming Solutions for Every Need"
            subtitle="Whether you are launching a startup, naming a baby, or building a personal brand — we have the expertise."
          />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            {services.map((service) => {
              const Icon = service.icon;
              const isExpanded = expandedId === service.id;

              return (
                <motion.div
                  key={service.id}
                  variants={fadeUp}
                  layout
                  className="group bg-white rounded-2xl border border-brand-border shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden relative"
                >
                  {/* Hover top border */}
                  <div className="absolute top-0 left-0 right-0 h-[3px] gradient-bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                  <div className="p-6 md:p-8">
                    <div className="w-12 h-12 rounded-xl gradient-bg-primary flex items-center justify-center mb-5 group-hover:shadow-teal-glow transition-shadow duration-300">
                      <Icon className="w-6 h-6 text-white" />
                    </div>

                    <h3 className="font-display font-semibold text-text-primary text-lg mb-2">
                      {service.title}
                    </h3>

                    <p className="font-body text-text-muted text-sm leading-relaxed mb-4">
                      {service.shortDesc}
                    </p>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="font-body text-text-muted text-sm leading-relaxed mb-4">
                            {service.fullDesc}
                          </p>

                          <h4 className="font-display font-semibold text-text-primary text-sm mb-3">Key Benefits</h4>
                          <ul className="space-y-2 mb-4">
                            {service.benefits.map((benefit) => (
                              <li key={benefit} className="flex items-start gap-2">
                                <Check className="w-4 h-4 text-teal-primary flex-shrink-0 mt-0.5" />
                                <span className="font-body text-text-muted text-xs leading-relaxed">{benefit}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="flex flex-wrap gap-2 mb-4">
                            {service.features.map((feature) => (
                              <span key={feature} className="px-2 py-1 rounded-full bg-teal-pale text-teal-dark text-[10px] font-body font-semibold">
                                {feature}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="flex items-center justify-between pt-2 border-t border-brand-border mt-2">
                      <span className="font-body font-semibold text-teal-primary text-sm">
                        {service.price}
                      </span>
                      <button
                        onClick={() => toggle(service.id)}
                        className="inline-flex items-center gap-1 text-teal-primary text-sm font-body font-medium hover:text-teal-dark transition-colors"
                        aria-expanded={isExpanded}
                        aria-label={isExpanded ? `Collapse ${service.title}` : `Expand ${service.title}`}
                      >
                        {isExpanded ? 'Show Less' : 'Learn More'}
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Process Snapshot */}
      <section className="py-20 md:py-28 bg-brand-bg-alt">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionTitle
            label="Our Process"
            title="Every Service Follows Our Proven Process"
            subtitle="Discovery, Research, Brainstorm, Filter, Screen, Present, Refine, Deliver — eight steps to your perfect name."
          />
          <Button href="/process" variant="primary" size="lg">
            See How We Work
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </section>

      <CTABanner />
    </motion.div>
  );
}
