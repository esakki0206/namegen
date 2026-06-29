import { motion } from 'framer-motion';
import { pageTransition } from '../utils/animations';
import Hero from '../components/sections/Hero';
import LogoMarquee from '../components/sections/LogoMarquee';
import StatsBar from '../components/sections/StatsBar';
import ServicesPreview from '../components/sections/ServicesPreview';
import AboutPreview from '../components/sections/AboutPreview';
import ProcessTimeline from '../components/sections/ProcessTimeline';
import PortfolioPreview from '../components/sections/PortfolioPreview';
import TestimonialsCarousel from '../components/sections/TestimonialsCarousel';
import TeamPreview from '../components/sections/TeamPreview';
import FAQAccordion from '../components/sections/FAQAccordion';
import CTABanner from '../components/sections/CTABanner';

/**
 * Home page assembling all section components in the specified order.
 * Each section alternates between #FAFFFE and #F0FDFA backgrounds.
 */
export default function Home() {
  return (
    <motion.div {...pageTransition}>
      <Hero />
      <LogoMarquee />
      <StatsBar />
      <ServicesPreview />
      <AboutPreview />
      <ProcessTimeline />
      <PortfolioPreview />
      <TestimonialsCarousel />
      <TeamPreview />
      <FAQAccordion />
      <CTABanner />
    </motion.div>
  );
}
