import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Eye, Target, Heart, Users, Shield, Zap, CheckCircle,
  ChevronRight, Sparkles, Globe, Award, Lightbulb,
} from 'lucide-react';
import { pageTransition, fadeUp, stagger, slideInLeft, slideInRight, viewportConfig } from '../utils/animations';
import SectionTitle from '../components/ui/SectionTitle';
import ScrollReveal from '../components/ui/ScrollReveal';
import CTABanner from '../components/sections/CTABanner';

const coreValues = [
  { icon: Heart, title: 'Empathy First', description: 'We listen deeply to understand your vision before we name it. Your story shapes every name we create.' },
  { icon: Lightbulb, title: 'Creative Rigor', description: 'Creativity without strategy is decoration. We combine wild ideation with disciplined filtering for names that work.' },
  { icon: Shield, title: 'Trust & Transparency', description: 'No hidden fees, no black-box processes. You see exactly how we work, what we deliver, and what it costs.' },
  { icon: Globe, title: 'Cultural Intelligence', description: 'Every name is screened across 40+ languages for negative connotations. Names that travel well, worldwide.' },
  { icon: Zap, title: 'Speed Without Sacrifice', description: 'We deliver premium naming in 2-3 weeks. Our accelerated sprint option delivers in just 7 days.' },
  { icon: Award, title: 'Excellence Always', description: 'Our 98% satisfaction rate reflects our refusal to settle. Every name must earn its place in the final presentation.' },
];

const timeline = [
  { year: '2018', title: 'The Beginning', description: 'Founded in Bangalore by Aanya Sharma with a team of 3, driven by the belief that great names should be accessible to everyone.' },
  { year: '2019', title: 'First 50 Clients', description: 'Reached our first 50 naming projects, establishing a reputation for thoughtful, research-backed naming across Bangalore\'s startup ecosystem.' },
  { year: '2020', title: 'Went Global', description: 'Expanded beyond India to serve clients in the US, UK, UAE, and Singapore. Remote work made our expertise borderless.' },
  { year: '2021', title: '500+ Names Delivered', description: 'Crossed the milestone of 500 names created, spanning 10 industries from fintech to baby naming.' },
  { year: '2022', title: 'Award Recognition', description: 'Received the Brand India Naming Excellence Award and was featured in Entrepreneur India\'s "Top 10 Creative Agencies".' },
  { year: '2023', title: 'Team of 15', description: 'Grew to a full team of 15 specialists including linguists, brand strategists, designers, and developers.' },
  { year: '2024', title: '1000+ Brands Named', description: 'Reached the landmark of 1000 naming projects completed, with a 98% client satisfaction rate maintained throughout.' },
  { year: '2025', title: 'New Horizons', description: 'Expanding into baby and personal naming services, bringing the same rigor to life\'s most personal naming decisions.' },
];

const whyChooseUs = [
  '40+ language connotation screening on every name',
  'Trademark preliminary clearance included in every project',
  'Domain availability check and acquisition support',
  'Detailed naming rationale document with every delivery',
  '2 free revision rounds included in every project',
  'Post-delivery support for 30 days after final name selection',
  'Transparent pricing with no hidden fees or surprise charges',
  'Collaborative process with client involvement at every stage',
];

/**
 * About page with story, mission, values, timeline, and why choose us.
 */
export default function About() {
  return (
    <motion.div {...pageTransition}>
      {/* Page Hero */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 gradient-bg-primary overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-[0.05]" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav className="flex items-center justify-center gap-2 text-sm text-white/70 mb-6" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">About</span>
          </nav>
          <h1 className="font-display font-extrabold text-white text-3xl sm:text-4xl md:text-5xl mb-4">
            Our Story
          </h1>
          <p className="font-body text-white/80 text-base md:text-lg max-w-2xl mx-auto">
            How a small team with a big dream became India&apos;s most thoughtful naming studio.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 md:py-28 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            <motion.div
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="space-y-6"
            >
              <h2 className="font-display font-bold text-text-primary text-2xl md:text-3xl leading-tight">
                We started with a simple belief: that the right name can change everything.
              </h2>
              <p className="font-body text-text-muted leading-relaxed">
                A name is not just a label — it is a first impression, a story, a promise. In 2018, our founder Aanya Sharma looked at the naming landscape and saw an industry dominated by expensive agencies serving only Fortune 500 clients. The startup ecosystem, small businesses, creators, and even parents seeking meaningful names were underserved.
              </p>
              <p className="font-body text-text-muted leading-relaxed">
                Name Nest was born from the conviction that every brand, every product, every child deserves a name crafted with care, research, and creative excellence. We built a studio that combines the rigor of a research lab with the soul of an artist&apos;s workshop.
              </p>
            </motion.div>
            <motion.div
              variants={slideInRight}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="space-y-6"
            >
              <p className="font-body text-text-muted leading-relaxed">
                Today, with over 1,000 names delivered across 12 industries and 18 countries, we are proud to be India&apos;s most thoughtful naming studio. Our team of 15 includes linguists who speak seven languages, brand strategists with Fortune 100 experience, and a certified onomastician — one of fewer than 200 in the world.
              </p>
              <p className="font-body text-text-muted leading-relaxed">
                But what truly sets us apart is not our credentials — it&apos;s our care. Every naming project receives the same level of attention, whether it&apos;s a ₹7,999 baby name consultation or a ₹2,00,000 enterprise brand architecture. Because we believe that every name matters.
              </p>
              <p className="font-body text-text-secondary leading-relaxed font-medium italic">
                &ldquo;The right name doesn&apos;t just describe what you do — it declares who you are.&rdquo;
              </p>
              <p className="font-body text-teal-primary font-semibold text-sm">
                — Aanya Sharma, Founder & CEO
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 md:py-28 bg-brand-bg-alt">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="grid md:grid-cols-2 gap-6 md:gap-8"
          >
            <motion.div variants={fadeUp} className="bg-white rounded-2xl border border-brand-border shadow-card p-8 md:p-10">
              <div className="w-12 h-12 rounded-xl gradient-bg-primary flex items-center justify-center mb-6">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-display font-bold text-text-primary text-xl md:text-2xl mb-4">Our Mission</h3>
              <p className="font-body text-text-muted leading-relaxed">
                To democratize premium naming by making world-class naming research, creative excellence, and strategic guidance accessible to every creator, founder, and parent. We believe that the right name is the single most powerful brand asset, and everyone deserves one crafted with care.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="bg-white rounded-2xl border border-brand-border shadow-card p-8 md:p-10">
              <div className="w-12 h-12 rounded-xl bg-accent-gold-light flex items-center justify-center mb-6">
                <Eye className="w-6 h-6 text-amber-600" />
              </div>
              <h3 className="font-display font-bold text-text-primary text-xl md:text-2xl mb-4">Our Vision</h3>
              <p className="font-body text-text-muted leading-relaxed">
                To become the world&apos;s most trusted naming partner — the studio that founders, parents, and creators turn to when they want a name that means something. We envision a world where every brand carries a name that tells its true story.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 md:py-28 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            label="What We Stand For"
            title="Core Values That Guide Every Name"
            subtitle="Six principles that shape how we work, create, and serve our clients."
          />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            {coreValues.map(({ icon: Icon, title, description }) => (
              <motion.div
                key={title}
                variants={fadeUp}
                className="bg-white rounded-2xl border border-brand-border shadow-card p-6 md:p-8 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl gradient-bg-primary flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-display font-semibold text-text-primary text-lg mb-2">{title}</h3>
                <p className="font-body text-text-muted text-sm leading-relaxed">{description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-20 md:py-28 bg-brand-bg-alt">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            label="Our Journey"
            title="From Startup to Studio"
            subtitle="Key milestones that shaped Name Nest into what it is today."
          />

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-brand-border-strong" aria-hidden="true" />

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <ScrollReveal key={item.year}>
                  <div className={`relative flex items-start gap-6 md:gap-12 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}>
                    {/* Dot */}
                    <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full gradient-bg-primary -translate-x-1/2 mt-2 z-10 ring-4 ring-white" aria-hidden="true" />

                    {/* Content */}
                    <div className={`ml-10 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                      <span className="font-display font-extrabold text-teal-primary text-sm">{item.year}</span>
                      <h3 className="font-display font-semibold text-text-primary text-lg mt-1">{item.title}</h3>
                      <p className="font-body text-text-muted text-sm leading-relaxed mt-2">{item.description}</p>
                    </div>

                    {/* Spacer for alternating */}
                    <div className="hidden md:block md:w-1/2" />
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-28 bg-brand-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            label="Why Name Nest"
            title="What Sets Us Apart"
            subtitle="Eight reasons why 500+ brands chose Name Nest for their most important naming decisions."
          />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="grid sm:grid-cols-2 gap-4"
          >
            {whyChooseUs.map((item) => (
              <motion.div
                key={item}
                variants={fadeUp}
                className="flex items-start gap-3 p-4 rounded-xl hover:bg-teal-pale/20 transition-colors duration-200"
              >
                <CheckCircle className="w-5 h-5 text-teal-primary flex-shrink-0 mt-0.5" />
                <span className="font-body text-text-secondary text-sm leading-relaxed">{item}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team Culture placeholder */}
      <section className="py-20 md:py-28 bg-brand-bg-alt">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            label="Life at Name Nest"
            title="A Culture of Curiosity and Craft"
            subtitle="We believe the best names come from diverse minds working together in an environment of trust and creative freedom."
          />
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {[
              { gradient: 'from-teal-primary to-accent-cyan', label: 'Brainstorm sessions' },
              { gradient: 'from-accent-gold to-accent-warm', label: 'Team collaboration' },
              { gradient: 'from-purple-500 to-pink-500', label: 'Creative workshops' },
              { gradient: 'from-teal-light to-emerald-400', label: 'Naming celebrations' },
            ].map(({ gradient, label }) => (
              <div
                key={label}
                className={`aspect-square rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center p-4`}
                role="img"
                aria-label={label}
              >
                <span className="font-display font-semibold text-white text-sm text-center">{label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <CTABanner />
    </motion.div>
  );
}
