import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { heroReveal, letterStagger, letterReveal } from '../../utils/animations';
import Button from '../ui/Button';

/**
 * Floating glyphs that mirror the hero — completing the visual loop.
 */
const CLOSING_GLYPHS = [
  { char: 'Σ', x: '10%', y: '20%', size: 'text-xl', delay: 0 },
  { char: 'ξ', x: '88%', y: '25%', size: 'text-2xl', delay: 1.5 },
  { char: 'ṁ', x: '15%', y: '75%', size: 'text-lg', delay: 3 },
  { char: '詩', x: '82%', y: '70%', size: 'text-2xl', delay: 2 },
  { char: 'ø', x: '90%', y: '50%', size: 'text-xl', delay: 4 },
  { char: 'β', x: '5%', y: '50%', size: 'text-lg', delay: 1 },
];

/**
 * StoryBeginsCTA — Full-viewport dark closing section.
 *
 * The page ends where it began — returning to the dark atmosphere,
 * but now warm and inviting. Large typographic CTA mirrors the hero's energy,
 * creating a bookend effect that gives the homepage a sense of completion.
 * Floating world-script letters return, and subtle spark particles rise.
 */
export default function StoryBeginsCTA() {
  return (
    <section
      className="relative min-h-[80vh] md:min-h-screen flex items-center justify-center overflow-hidden bg-ink grain-overlay"
      aria-label="Begin your naming journey"
      id="cta"
    >
      {/* Morphing gradient orb — warm this time */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
        <div
          className="w-[400px] h-[400px] md:w-[600px] md:h-[600px] morph-orb opacity-20"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(45,212,191,0.2) 0%, rgba(251,191,36,0.08) 40%, transparent 70%)',
          }}
        />
      </div>

      {/* Floating glyphs */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {CLOSING_GLYPHS.map((glyph, i) => (
          <motion.span
            key={i}
            className={`absolute font-display font-light text-white/[0.03] ${glyph.size} select-none`}
            style={{ left: glyph.x, top: glyph.y }}
            animate={{
              y: [0, -12, 8, -6, 0],
              x: [0, 6, -4, 2, 0],
            }}
            transition={{
              duration: 16 + i * 2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: glyph.delay,
            }}
          >
            {glyph.char}
          </motion.span>
        ))}
      </div>

      {/* Rising spark particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-forge-teal/40"
            style={{
              left: `${20 + i * 12}%`,
              bottom: '10%',
            }}
            animate={{
              y: [0, -80, -160],
              opacity: [0, 0.8, 0],
              scale: [0.5, 1, 0],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.8,
              ease: 'easeOut',
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Large display typography */}
        <motion.h2
          variants={letterStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="font-display font-extrabold text-white mb-6"
          style={{ fontSize: 'clamp(2rem, 6vw, 4.5rem)', lineHeight: '1.1', letterSpacing: '-0.03em' }}
        >
          {'Every great story'.split('').map((char, i) => (
            <motion.span
              key={`line1-${i}`}
              variants={letterReveal}
              className="inline-block"
              style={{ marginRight: char === ' ' ? '0.25em' : '0' }}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
          <br />
          {'starts with a '.split('').map((char, i) => (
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
            {'name.'.split('').map((char, i) => (
              <motion.span
                key={`line2b-${i}`}
                variants={letterReveal}
                className="inline-block"
              >
                {char}
              </motion.span>
            ))}
          </span>
        </motion.h2>

        {/* Subline */}
        <motion.p
          variants={heroReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="font-display font-medium text-ink-muted text-lg md:text-2xl mb-10 md:mb-14"
          style={{ letterSpacing: '-0.01em' }}
        >
          What&apos;s yours?
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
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
            className="text-white/60 border border-white/10 hover:bg-white/[0.06] hover:text-white"
          >
            View Our Work
          </Button>
        </motion.div>

        {/* Contact info */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-12 font-body text-ink-subtle text-sm"
        >
          Or reach out directly at{' '}
          <a
            href="mailto:hello@namenest.in"
            className="text-forge-teal hover:text-forge-cyan transition-colors duration-200 underline decoration-forge-teal/30 underline-offset-4"
          >
            hello@namenest.in
          </a>
        </motion.p>
      </div>

      {/* Top gradient fade from previous section */}
      <div
        className="absolute top-0 left-0 right-0 h-24 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, #F5F0E8, transparent)' }}
        aria-hidden="true"
      />
    </section>
  );
}
