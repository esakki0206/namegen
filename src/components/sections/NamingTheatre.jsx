import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { heroReveal, letterStagger, letterReveal } from '../../utils/animations';
import Button from '../ui/Button';

/**
 * Names that cycle through the morphing display.
 * Each represents a real Name Nest creation.
 */
const MORPH_NAMES = ['Luminara', 'NexaForge', 'Verdanta', 'Wayfara', 'Vaultr', 'Nestora'];

/**
 * Floating glyphs from world scripts — representing linguistic depth.
 */
const WORLD_GLYPHS = [
  { char: 'А', x: '12%', y: '18%', size: 'text-2xl', delay: 0 },
  { char: 'Ω', x: '85%', y: '22%', size: 'text-3xl', delay: 2 },
  { char: 'ñ', x: '8%', y: '72%', size: 'text-xl', delay: 4 },
  { char: '字', x: '78%', y: '68%', size: 'text-2xl', delay: 1 },
  { char: 'ш', x: '92%', y: '45%', size: 'text-lg', delay: 3 },
  { char: 'ā', x: '18%', y: '48%', size: 'text-xl', delay: 5 },
  { char: 'λ', x: '65%', y: '82%', size: 'text-2xl', delay: 2.5 },
  { char: 'ζ', x: '42%', y: '12%', size: 'text-lg', delay: 1.5 },
];

/**
 * NamingTheatre — Full-viewport immersive hero section.
 *
 * A dark, cinematic stage where typography performs. The word display
 * morphs through name creations while floating world-script glyphs
 * drift in the background, suggesting linguistic depth and craftsmanship.
 */
export default function NamingTheatre() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % MORPH_NAMES.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const scrollToNext = () => {
    const section = sectionRef.current;
    if (section) {
      const nextSection = section.nextElementSibling;
      if (nextSection) {
        nextSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-ink grain-overlay pt-20 md:pt-24"
      aria-label="Name Nest — Where every dream is named"
      id="hero"
    >
      {/* Morphing gradient orb behind typography */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
        <div
          className="w-[500px] h-[500px] md:w-[700px] md:h-[700px] morph-orb opacity-30"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(45,212,191,0.25) 0%, rgba(34,211,238,0.1) 40%, transparent 70%)',
          }}
        />
      </div>

      {/* Floating world-script glyphs */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {WORLD_GLYPHS.map((glyph, i) => (
          <motion.span
            key={i}
            className={`absolute font-display font-light text-white/[0.04] ${glyph.size} select-none`}
            style={{ left: glyph.x, top: glyph.y }}
            animate={{
              y: [0, -15, 5, -10, 0],
              x: [0, 8, -5, 3, 0],
              rotate: [0, 5, -3, 2, 0],
            }}
            transition={{
              duration: 18 + i * 2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: glyph.delay,
            }}
          >
            {glyph.char}
          </motion.span>
        ))}
      </div>

      {/* Main content — centered, typographic */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Top label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-5 md:mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-sm text-forge-teal text-xs font-body font-medium tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-forge-teal animate-pulse" />
            Premium Naming Studio
          </span>
        </motion.div>

        {/* Main headline — letter stagger */}
        <motion.h1
          variants={letterStagger}
          initial="hidden"
          animate="visible"
          className="font-display font-extrabold text-hero-lg text-white mb-4 md:mb-6"
        >
          {'We Name'.split('').map((char, i) => (
            <motion.span
              key={`line1-${i}`}
              variants={letterReveal}
              className="inline-block"
              style={{ marginRight: char === ' ' ? '0.25em' : '0' }}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
          <br className="hidden sm:block" />
          {'the '.split('').map((char, i) => (
            <motion.span
              key={`line2a-${i}`}
              variants={letterReveal}
              className="inline-block"
              style={{ marginRight: char === ' ' ? '0.25em' : '0' }}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
          <span className="gradient-text-light">
            {'Future'.split('').map((char, i) => (
              <motion.span
                key={`line2b-${i}`}
                variants={letterReveal}
                className="inline-block"
              >
                {char}
              </motion.span>
            ))}
          </span>
        </motion.h1>

        {/* Morphing name display */}
        <motion.div
          variants={heroReveal}
          initial="hidden"
          animate="visible"
          className="mb-5 md:mb-6"
        >
          <div className="h-12 sm:h-16 md:h-20 flex items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.span
                key={currentIndex}
                initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -30, filter: 'blur(8px)' }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="font-display font-extrabold text-hero-sm gradient-text-light block"
              >
                {MORPH_NAMES[currentIndex]}
              </motion.span>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="font-body text-ink-muted text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-8 md:mb-10"
        >
          India&apos;s most thoughtful naming studio — blending linguistic science
          with creative craft to give your brand a name that resonates, endures, and grows.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Button href="/contact" variant="primary" size="lg" className="btn-liquid-shimmer">
            Start Your Naming Journey
            <ArrowRight className="w-5 h-5" />
          </Button>
          <Button
            href="/portfolio"
            variant="ghost"
            size="lg"
            className="text-white/80 border border-white/15 hover:bg-white/[0.06] hover:text-white"
          >
            View Our Work
          </Button>
        </motion.div>

        {/* Trust signal */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-8 md:mt-12 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-ink-subtle"
        >
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-forge-teal text-lg">500+</span>
            <span className="font-body text-xs">Brands Named</span>
          </div>
          <div className="w-px h-4 bg-white/10" />
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-forge-teal text-lg">98%</span>
            <span className="font-body text-xs">Satisfaction</span>
          </div>
          <div className="w-px h-4 bg-white/10" />
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-forge-teal text-lg">12+</span>
            <span className="font-body text-xs">Industries</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-ink-subtle hover:text-forge-teal transition-colors duration-300 group"
        aria-label="Scroll to next section"
      >
        <span className="font-body text-[10px] tracking-[0.2em] uppercase">Scroll</span>
        <ChevronDown className="w-4 h-4 scroll-indicator" />
      </motion.button>

      {/* Bottom gradient fade into next section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, #0A2E2B)' }}
        aria-hidden="true"
      />
    </section>
  );
}
