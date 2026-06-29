import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Star, ArrowRight, Users, TrendingUp, Award } from 'lucide-react';
import Button from '../ui/Button';
import Badge from '../ui/Badge';

const nameWords = ['Luminary', 'Veloria', 'Zenpeak', 'Nestify', 'Aurorix', 'Floresta'];

/**
 * Hero section with animated name reveal, gradient orbs, trust indicators,
 * and floating stat cards.
 */
export default function Hero() {
  const [currentNameIndex, setCurrentNameIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentNameIndex((prev) => (prev + 1) % nameWords.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-brand-bg" aria-label="Hero">
      {/* Background gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-teal-primary/15 to-accent-cyan/10 blur-3xl animate-float-slow" />
        <div className="absolute top-1/2 -left-48 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-teal-light/10 to-teal-pale/20 blur-3xl animate-float-slower" />
        <div className="absolute bottom-20 right-1/4 w-[400px] h-[400px] rounded-full bg-gradient-to-bl from-accent-cyan/8 to-teal-primary/5 blur-3xl animate-float" />
        {/* Dot grid pattern */}
        <div className="absolute inset-0 dot-pattern opacity-[0.03]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 md:pt-28 pb-16 md:pb-20 w-full">
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            className="space-y-6 md:space-y-8"
          >
            <Badge variant="gold" className="gap-2">
              <Sparkles className="w-3 h-3" />
              Premium Naming Agency
            </Badge>

            <h1 className="font-display font-extrabold text-text-primary text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] xl:text-[4rem] leading-[1.1] tracking-tight">
              We Name the Things{' '}
              <br className="hidden sm:block" />
              You{' '}
              <span className="gradient-text">Build</span>{' '}
              for the{' '}
              <span className="gradient-text">World</span>
            </h1>

            <p className="font-body text-text-muted text-base md:text-lg leading-relaxed max-w-xl">
              Name Nest is India&apos;s most thoughtful naming studio — blending linguistic science with creative craft to give your brand a name that resonates, endures, and grows.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Button href="/contact" variant="primary" size="lg">
                Start Your Naming Journey
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button href="/portfolio" variant="outline" size="lg">
                View Our Work
              </Button>
            </div>

            {/* Trust row */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <div className="flex -space-x-2">
                {['AS', 'RM', 'PN', 'AK'].map((initials, i) => (
                  <div
                    key={initials}
                    className="w-9 h-9 rounded-full border-2 border-white flex items-center justify-center text-xs font-display font-bold text-white shadow-sm"
                    style={{
                      background: `linear-gradient(135deg, ${
                        ['#0D9488', '#06B6D4', '#8B5CF6', '#F59E0B'][i]
                      }, ${['#06B6D4', '#0D9488', '#EC4899', '#F97316'][i]})`,
                      zIndex: 4 - i,
                    }}
                    role="img"
                    aria-label={`Team member ${initials}`}
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-3.5 h-3.5 fill-accent-gold text-accent-gold" />
                  ))}
                  <span className="font-body text-sm font-semibold text-text-secondary ml-1">4.9</span>
                </div>
                <span className="font-body text-xs text-text-muted">500+ brands named worldwide</span>
              </div>
            </div>
          </motion.div>

          {/* Right — floating card composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
            className="relative hidden lg:block"
          >
            {/* Main name reveal card */}
            <div className="relative z-10 bg-white rounded-3xl shadow-card border border-brand-border p-8 animate-float">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg gradient-bg-primary flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <span className="font-body text-sm font-semibold text-text-secondary">Name Suggestion</span>
              </div>
              <div className="h-16 flex items-center overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={currentNameIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                    className="font-display font-extrabold text-4xl gradient-text"
                  >
                    {nameWords[currentNameIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
              <div className="flex items-center gap-2 mt-4">
                <span className="px-3 py-1 rounded-full bg-teal-pale text-teal-dark text-xs font-body font-semibold">
                  .com available
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-body font-semibold">
                  Trademark clear
                </span>
              </div>
            </div>

            {/* Floating stat cards */}
            <motion.div
              className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-card border border-brand-border px-4 py-3 z-20"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-emerald-600" />
                </div>
                <div>
                  <p className="font-display font-bold text-sm text-text-primary">98%</p>
                  <p className="font-body text-xs text-text-muted">Satisfaction</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-card border border-brand-border px-4 py-3 z-20"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-accent-gold-light flex items-center justify-center">
                  <Award className="w-4 h-4 text-amber-600" />
                </div>
                <div>
                  <p className="font-display font-bold text-sm text-text-primary">500+</p>
                  <p className="font-body text-xs text-text-muted">Brands Named</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="absolute top-1/2 -right-10 bg-white rounded-2xl shadow-card border border-brand-border px-4 py-3 z-20"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center">
                  <Users className="w-4 h-4 text-purple-600" />
                </div>
                <div>
                  <p className="font-display font-bold text-sm text-text-primary">12+</p>
                  <p className="font-body text-xs text-text-muted">Industries</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
