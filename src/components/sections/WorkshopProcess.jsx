import { motion } from 'framer-motion';
import { Search, Lightbulb, Filter, Presentation } from 'lucide-react';
import { panelFromLeft, panelFromRight, fadeUp, viewportConfig } from '../../utils/animations';
import Button from '../ui/Button';
import { ArrowRight } from 'lucide-react';

/**
 * Process steps — each has a unique accent color for visual variety.
 */
const STEPS = [
  {
    number: '01',
    title: 'Discovery',
    description:
      'We deep-dive into your brand vision, audience, values, and competitive landscape. Through an immersive workshop, we map the emotional territory your name needs to occupy.',
    icon: Search,
    accent: 'from-forge-teal to-forge-cyan',
    accentBorder: 'border-forge-teal/30',
    accentText: 'text-forge-teal',
  },
  {
    number: '02',
    title: 'Research & Brainstorm',
    description:
      'Our linguists and strategists generate 100+ name candidates through etymological research, creative wordplay, phonetic analysis, and cross-cultural screening across 40+ languages.',
    icon: Lightbulb,
    accent: 'from-amber-400 to-orange-400',
    accentBorder: 'border-amber-400/30',
    accentText: 'text-amber-500',
  },
  {
    number: '03',
    title: 'Filter & Screen',
    description:
      'We strategically narrow to 20 names, screening each for trademark conflicts, domain availability, cultural connotations, and phonetic memorability — keeping only the strongest.',
    icon: Filter,
    accent: 'from-purple-400 to-pink-400',
    accentBorder: 'border-purple-400/30',
    accentText: 'text-purple-500',
  },
  {
    number: '04',
    title: 'Present & Deliver',
    description:
      'You receive our top 10 names with detailed rationale decks, trademark reports, domain options, and brand voice guidance — everything you need to launch with confidence.',
    icon: Presentation,
    accent: 'from-teal-primary to-accent-cyan',
    accentBorder: 'border-teal-primary/30',
    accentText: 'text-teal-primary',
  },
];

/**
 * WorkshopProcess — Zigzag alternating panel layout with scroll-driven progress.
 *
 * Instead of a boring 4-column grid, the process steps appear as offset panels
 * that alternate left/right, creating a dynamic reading path. A vertical progress
 * line on the left anchors the journey, and large watermark step numbers create depth.
 */
export default function WorkshopProcess() {
  return (
    <section
      className="py-20 md:py-32 bg-cream relative overflow-hidden"
      aria-label="Our Naming Process"
      id="process-preview"
    >
      {/* Subtle dot pattern */}
      <div className="absolute inset-0 dot-pattern opacity-[0.02]" aria-hidden="true" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="text-center mb-16 md:mb-24"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-pale text-teal-dark text-xs font-body font-semibold uppercase tracking-wider border border-brand-border mb-6">
            How It Works
          </span>
          <h2 className="font-display font-bold text-text-primary text-section-title mb-4">
            A Proven Process, Refined{' '}
            <span className="gradient-text">Over 500 Projects</span>
          </h2>
          <p className="font-body text-text-muted text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Every great name follows a journey. Here is ours — distilled into
            four powerful phases that transform raw vision into the perfect word.
          </p>
        </motion.div>

        {/* Zigzag steps */}
        <div className="relative">
          {/* Vertical progress line — desktop only */}
          <div
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
            aria-hidden="true"
          >
            <div className="w-full h-full bg-gradient-to-b from-transparent via-teal-light/20 to-transparent" />
          </div>

          <div className="space-y-12 md:space-y-0">
            {STEPS.map((step, index) => {
              const isEven = index % 2 === 0;
              const Icon = step.icon;
              const panelVariant = isEven ? panelFromLeft : panelFromRight;

              return (
                <motion.div
                  key={step.number}
                  variants={panelVariant}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportConfig}
                  className={`relative md:grid md:grid-cols-2 md:gap-16 md:items-center md:py-12 ${
                    isEven ? '' : 'md:direction-rtl'
                  }`}
                >
                  {/* Center dot on timeline — desktop */}
                  <div
                    className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
                    aria-hidden="true"
                  >
                    <div className={`w-4 h-4 rounded-full bg-gradient-to-br ${step.accent} shadow-md ring-4 ring-cream`} />
                  </div>

                  {/* Content panel */}
                  <div
                    className={`relative bg-white rounded-2xl md:rounded-3xl border border-brand-border shadow-card p-6 md:p-8 group hover:shadow-card-hover transition-shadow duration-300 ${
                      isEven ? 'md:col-start-1' : 'md:col-start-2 md:direction-ltr'
                    }`}
                  >
                    {/* Accent border strip */}
                    <div
                      className={`absolute top-0 ${isEven ? 'right-0 rounded-tr-2xl md:rounded-tr-3xl' : 'left-0 rounded-tl-2xl md:rounded-tl-3xl'} w-1 h-16 bg-gradient-to-b ${step.accent}`}
                      aria-hidden="true"
                    />

                    {/* Icon + step number */}
                    <div className="flex items-center gap-4 mb-5">
                      <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${step.accent} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <span className={`font-display font-bold text-sm ${step.accentText}`}>
                        Step {step.number}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-text-primary text-xl md:text-2xl mb-3">
                      {step.title}
                    </h3>

                    <p className="font-body text-text-muted text-sm md:text-base leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Watermark number — opposite side */}
                  <div
                    className={`hidden md:flex items-center justify-center ${
                      isEven ? 'md:col-start-2' : 'md:col-start-1 md:direction-ltr'
                    }`}
                    aria-hidden="true"
                  >
                    <span className="font-display font-extrabold text-watermark text-teal-pale/40 select-none">
                      {step.number}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="text-center mt-16 md:mt-24"
        >
          <Button href="/process" variant="outline" size="md">
            See Full Process Details
            <ArrowRight className="w-4 h-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
