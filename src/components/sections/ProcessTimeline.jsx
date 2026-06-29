import { motion } from 'framer-motion';
import { Search, Lightbulb, Filter, Presentation } from 'lucide-react';
import { stagger, fadeUp, viewportConfig } from '../../utils/animations';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';
import { ArrowRight } from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Discovery',
    description: 'We deep-dive into your brand vision, audience, values, and competitive landscape to understand what your name needs to achieve.',
    icon: Search,
  },
  {
    number: '02',
    title: 'Research & Brainstorm',
    description: 'Our linguists and strategists generate 100+ name candidates through etymological research, creative wordplay, and phonetic analysis.',
    icon: Lightbulb,
  },
  {
    number: '03',
    title: 'Filter & Screen',
    description: 'We strategically filter down to 20 names, screening each for trademark conflicts, domain availability, and cultural connotations.',
    icon: Filter,
  },
  {
    number: '04',
    title: 'Present & Deliver',
    description: 'You receive our top 10 names with detailed rationale decks, trademark reports, domain options, and brand voice guidance.',
    icon: Presentation,
  },
];

/**
 * Abbreviated 4-step process timeline for the home page.
 */
export default function ProcessTimeline() {
  return (
    <section className="py-20 md:py-28 bg-brand-bg-alt" aria-label="Our Process">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          label="How It Works"
          title="A Proven Process, Refined Over 500 Projects"
          subtitle="Every great name follows a journey. Here is ours — distilled into four powerful phases."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 relative"
        >
          {/* Connecting line on desktop */}
          <div className="hidden lg:block absolute top-14 left-[12%] right-[12%] h-[2px] border-t-2 border-dashed border-brand-border" aria-hidden="true" />

          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                variants={fadeUp}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative z-10 w-12 h-12 rounded-2xl gradient-bg-primary flex items-center justify-center mb-5 shadow-md">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <span className="font-display font-extrabold text-teal-pale text-5xl absolute -top-2 right-4 opacity-40 select-none pointer-events-none" aria-hidden="true">
                  {step.number}
                </span>
                <h3 className="font-display font-semibold text-text-primary text-lg mb-2">
                  {step.title}
                </h3>
                <p className="font-body text-text-muted text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="text-center mt-12">
          <Button href="/process" variant="outline" size="md">
            See Full Process
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
