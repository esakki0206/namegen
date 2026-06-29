import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { fadeUp, stagger, viewportConfig } from '../../utils/animations';
import SectionTitle from '../ui/SectionTitle';
import { faqs } from '../../data/faqs';

/**
 * FAQ accordion with smooth height animation.
 * Shows first 5 FAQs on the home page.
 */
export default function FAQAccordion({ items, showTitle = true, maxItems = 5 }) {
  const [openId, setOpenId] = useState(null);
  const displayFaqs = items || faqs.slice(0, maxItems);

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className={showTitle ? 'py-20 md:py-28 bg-brand-bg-alt' : ''} aria-label="Frequently Asked Questions">
      <div className={showTitle ? 'max-w-3xl mx-auto px-4 sm:px-6 lg:px-8' : 'max-w-3xl mx-auto'}>
        {showTitle && (
          <SectionTitle
            label="FAQs"
            title="Questions We Love Answering"
            subtitle="Everything you need to know about working with Name Nest. Can't find your answer? Reach out to us."
          />
        )}

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="space-y-0"
        >
          {displayFaqs.map((faq) => (
            <motion.div
              key={faq.id}
              variants={fadeUp}
              className="border-b border-brand-border"
            >
              <button
                onClick={() => toggle(faq.id)}
                className="w-full flex items-center justify-between py-5 md:py-6 text-left group hover:bg-teal-pale/20 px-4 -mx-4 rounded-lg transition-colors duration-200"
                aria-expanded={openId === faq.id}
                aria-controls={`faq-answer-${faq.id}`}
              >
                <span className="font-display font-semibold text-text-primary text-sm md:text-base pr-8 leading-snug">
                  {faq.question}
                </span>
                <motion.span
                  animate={{ rotate: openId === faq.id ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex-shrink-0 w-8 h-8 rounded-full border border-brand-border flex items-center justify-center text-text-muted group-hover:border-teal-primary group-hover:text-teal-primary transition-colors"
                >
                  {openId === faq.id ? (
                    <Minus className="w-4 h-4" />
                  ) : (
                    <Plus className="w-4 h-4" />
                  )}
                </motion.span>
              </button>

              <AnimatePresence>
                {openId === faq.id && (
                  <motion.div
                    id={`faq-answer-${faq.id}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="font-body text-text-muted text-sm md:text-base leading-relaxed pb-5 md:pb-6 px-4 -mx-4">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
