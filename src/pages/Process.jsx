import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ChevronRight, Phone, Search, Lightbulb, Brain, Filter,
  ShieldCheck, Presentation, MessageCircle, Package,
} from 'lucide-react';
import { pageTransition, fadeUp, stagger, slideInLeft, slideInRight, viewportConfig } from '../utils/animations';
import SectionTitle from '../components/ui/SectionTitle';
import ScrollReveal from '../components/ui/ScrollReveal';
import CTABanner from '../components/sections/CTABanner';
import Button from '../components/ui/Button';

const processSteps = [
  {
    number: '01',
    title: 'Discovery Call',
    description: 'A 30-minute deep dive into your brand, vision, goals, target audience, and competitive landscape. We ask the questions that uncover what your name needs to achieve — who it speaks to, how it should feel, and where it will live.',
    icon: Phone,
  },
  {
    number: '02',
    title: 'Research & Analysis',
    description: 'Our research team conducts a comprehensive analysis of competitor names, linguistic patterns, market gaps, and cultural context. We study phonetic psychology, syllable structures, and naming trends in your industry to build the foundation for creative work.',
    icon: Search,
  },
  {
    number: '03',
    title: 'Creative Brainstorm',
    description: 'Our naming team generates 100+ name candidates through etymological mining, portmanteau creation, metaphorical exploration, and phonetic invention. Every brainstorm session combines diverse perspectives from linguists, strategists, and industry specialists.',
    icon: Lightbulb,
  },
  {
    number: '04',
    title: 'Strategic Filtering',
    description: 'From 100+ candidates, we strategically filter down to 20 strong names using our proprietary scoring framework. Each name is evaluated for memorability, pronounceability, emotional resonance, strategic fit, and distinctiveness.',
    icon: Filter,
  },
  {
    number: '05',
    title: 'Trademark Screening',
    description: 'Every shortlisted name undergoes preliminary trademark clearance screening across Indian and major international trademark databases. We flag potential conflicts and remove any names with significant legal risk before presentation.',
    icon: ShieldCheck,
  },
  {
    number: '06',
    title: 'Client Presentation',
    description: 'We present our top 10 names with detailed rationale decks for each. Every name comes with etymology, meaning analysis, strategic reasoning, competitive differentiation notes, domain availability, and social handle checks.',
    icon: Presentation,
  },
  {
    number: '07',
    title: 'Feedback & Refinement',
    description: 'Based on your feedback, we iterate and refine. This may involve exploring new directions inspired by your reactions, combining elements from different candidates, or deep-diving into a specific naming territory you responded strongly to.',
    icon: MessageCircle,
  },
  {
    number: '08',
    title: 'Final Delivery',
    description: 'You receive your chosen name with a comprehensive delivery package: detailed rationale document, etymology report, trademark screening results, domain options and acquisition recommendations, naming usage guide, and brand voice direction.',
    icon: Package,
  },
];

/**
 * Full process page with 8-step alternating timeline.
 */
export default function Process() {
  return (
    <motion.div {...pageTransition}>
      {/* Page Hero */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 gradient-bg-primary overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-[0.05]" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav className="flex items-center justify-center gap-2 text-sm text-white/70 mb-6" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">Process</span>
          </nav>
          <h1 className="font-display font-extrabold text-white text-3xl sm:text-4xl md:text-5xl mb-4">
            Our Process
          </h1>
          <p className="font-body text-white/80 text-base md:text-lg max-w-2xl mx-auto">
            Eight carefully crafted steps that turn your vision into a name that resonates. Every step is designed to ensure clarity, creativity, and confidence.
          </p>
        </div>
      </section>

      {/* Full Timeline */}
      <section className="py-20 md:py-28 bg-brand-bg">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            label="Step by Step"
            title="From Discovery to Delivery"
            subtitle="A transparent, collaborative process refined over 500+ naming projects."
          />

          <div className="relative">
            {/* Vertical connecting line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px border-l-2 border-dashed border-brand-border-strong" aria-hidden="true" />

            <div className="space-y-16">
              {processSteps.map((step, index) => {
                const Icon = step.icon;
                const isLeft = index % 2 === 0;

                return (
                  <ScrollReveal key={step.number}>
                    <div className={`relative flex items-start gap-6 md:gap-12 ${
                      isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}>
                      {/* Dot on timeline */}
                      <div className="absolute left-6 md:left-1/2 w-4 h-4 rounded-full gradient-bg-primary -translate-x-1/2 mt-6 z-10 ring-4 ring-white shadow-sm" aria-hidden="true" />

                      {/* Content card */}
                      <div className={`ml-14 md:ml-0 md:w-1/2 ${isLeft ? 'md:pr-16' : 'md:pl-16'}`}>
                        <div className="bg-white rounded-2xl border border-brand-border shadow-card p-6 md:p-8 hover:shadow-card-hover transition-shadow duration-300">
                          <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 rounded-xl gradient-bg-primary flex items-center justify-center flex-shrink-0">
                              <Icon className="w-5 h-5 text-white" />
                            </div>
                            <span className="font-display font-extrabold text-teal-pale text-3xl select-none" aria-hidden="true">
                              {step.number}
                            </span>
                          </div>
                          <h3 className="font-display font-semibold text-text-primary text-lg mb-3">
                            {step.title}
                          </h3>
                          <p className="font-body text-text-muted text-sm leading-relaxed">
                            {step.description}
                          </p>
                        </div>
                      </div>

                      {/* Spacer */}
                      <div className="hidden md:block md:w-1/2" />
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Teaser */}
      <section className="py-20 md:py-28 bg-brand-bg-alt">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionTitle
            label="Questions?"
            title="Have Questions About Our Process?"
            subtitle="We have answered the most common questions about timelines, revisions, pricing, and deliverables."
          />
          <Button href="/faqs" variant="primary" size="lg">
            View FAQs
          </Button>
        </div>
      </section>

      <CTABanner />
    </motion.div>
  );
}
