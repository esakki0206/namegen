import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { pageTransition, fadeUp, viewportConfig } from '../utils/animations';
import SectionTitle from '../components/ui/SectionTitle';
import FAQAccordion from '../components/sections/FAQAccordion';
import CTABanner from '../components/sections/CTABanner';
import Button from '../components/ui/Button';
import { faqs, faqCategories } from '../data/faqs';

/**
 * Full FAQs page with tabbed categories and accordion.
 */
export default function FAQs() {
  const [activeCategory, setActiveCategory] = useState('General');

  const filteredFaqs = faqs.filter((faq) => faq.category === activeCategory);

  return (
    <motion.div {...pageTransition}>
      {/* Page Hero */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 gradient-bg-primary overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-[0.05]" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav className="flex items-center justify-center gap-2 text-sm text-white/70 mb-6" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">FAQs</span>
          </nav>
          <h1 className="font-display font-extrabold text-white text-3xl sm:text-4xl md:text-5xl mb-4">
            Frequently Asked Questions
          </h1>
          <p className="font-body text-white/80 text-base md:text-lg max-w-2xl mx-auto">
            Everything you need to know about working with Name Nest. Browse by category or search for your question.
          </p>
        </div>
      </section>

      {/* Category tabs + Accordion */}
      <section className="py-20 md:py-28 bg-brand-bg">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Tabs */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="flex flex-wrap justify-center gap-2 mb-12"
          >
            {faqCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-body font-medium transition-all duration-200 ${
                  activeCategory === cat
                    ? 'gradient-bg-primary text-white shadow-md'
                    : 'bg-white border border-brand-border text-text-muted hover:text-teal-primary hover:border-teal-primary'
                }`}
              >
                {cat}
                <span className="ml-1.5 text-xs opacity-70">
                  ({faqs.filter((f) => f.category === cat).length})
                </span>
              </button>
            ))}
          </motion.div>

          {/* FAQ List */}
          <FAQAccordion items={filteredFaqs} showTitle={false} maxItems={20} />
        </div>
      </section>

      {/* Still have questions? */}
      <section className="py-16 md:py-20 bg-brand-bg-alt">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionTitle
            label="Need More Help?"
            title="Still Have Questions?"
            subtitle="Our team is always happy to chat. Reach out and we will get back to you within 24 hours."
          />
          <Button href="/contact" variant="primary" size="lg">
            Contact Us
          </Button>
        </div>
      </section>

      <CTABanner />
    </motion.div>
  );
}
