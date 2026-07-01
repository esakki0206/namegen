import { useRef, useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { counterReveal, staggerWide, viewportConfig } from '../../utils/animations';

/**
 * Stats displayed as constellation nodes with varying visual weight.
 */
const STATS = [
  {
    value: 500,
    suffix: '+',
    label: 'Brands Named',
    detail: 'Startups, products, and companies since 2018',
    size: 'large',
  },
  {
    value: 98,
    suffix: '%',
    label: 'Client Satisfaction',
    detail: 'Our clients love the names we create',
    size: 'medium',
  },
  {
    value: 12,
    suffix: '+',
    label: 'Industries Served',
    detail: 'From fintech to baby names, across every sector',
    size: 'medium',
  },
  {
    value: 6,
    suffix: '+',
    label: 'Years of Excellence',
    detail: 'Refining the art and science of naming',
    size: 'small',
  },
];

/**
 * Animated counter that counts up to target value when in viewport.
 */
function AnimatedStat({ value, suffix, label, detail, size, isVisible }) {
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!isVisible || hasAnimated.current) return;
    hasAnimated.current = true;

    const duration = 1500;
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * value));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, value]);

  const sizeClasses = {
    large: 'text-stat-xl',
    medium: 'text-3xl md:text-4xl',
    small: 'text-2xl md:text-3xl',
  };

  return (
    <div className="text-center">
      <div className={`font-display font-extrabold text-white ${sizeClasses[size]} mb-2`}>
        {count}
        <span className="text-forge-teal">{suffix}</span>
      </div>
      <p className="font-display font-semibold text-white/80 text-sm mb-1">
        {label}
      </p>
      <p className="font-body text-white/35 text-xs leading-relaxed max-w-[180px] mx-auto hidden md:block">
        {detail}
      </p>
    </div>
  );
}

/**
 * ConstellationStats — Dark teal card with constellation-style stat layout.
 *
 * Stats become art rather than a boring data strip. Numbers animate up on scroll,
 * vary in scale based on impressiveness, and are connected by subtle dotted lines
 * in a constellation pattern. The whole composition sits inside a glassmorphism card.
 */
export default function ConstellationStats() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  const handleIntersection = useCallback((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
      }
    });
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(handleIntersection, {
      threshold: 0.3,
    });

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [handleIntersection]);

  return (
    <section
      className="py-16 md:py-24 bg-brand-bg-alt relative"
      aria-label="Company Statistics"
      id="stats"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={sectionRef}
          variants={staggerWide}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="relative rounded-3xl md:rounded-[2rem] overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #0C1220 0%, #0A2E2B 50%, #134E4A 100%)',
          }}
        >
          {/* Grain overlay */}
          <div className="absolute inset-0 grain-overlay pointer-events-none opacity-20" aria-hidden="true" />

          {/* Decorative floating circles */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
            <div className="absolute top-8 left-8 w-32 h-32 rounded-full bg-forge-teal/5 blur-2xl animate-drift" />
            <div className="absolute bottom-8 right-12 w-40 h-40 rounded-full bg-forge-cyan/5 blur-2xl animate-drift-reverse" />
            <div className="absolute top-1/2 left-1/3 w-24 h-24 rounded-full bg-white/[0.02] blur-xl animate-float-slower" />
          </div>

          {/* Constellation connector lines — desktop */}
          <div className="hidden lg:block absolute inset-0 pointer-events-none" aria-hidden="true">
            <svg className="w-full h-full" preserveAspectRatio="none">
              <line x1="25%" y1="50%" x2="42%" y2="50%" stroke="rgba(45,212,191,0.1)" strokeWidth="1" strokeDasharray="4 6" />
              <line x1="58%" y1="50%" x2="75%" y2="50%" stroke="rgba(45,212,191,0.1)" strokeWidth="1" strokeDasharray="4 6" />
              <line x1="42%" y1="50%" x2="58%" y2="50%" stroke="rgba(45,212,191,0.08)" strokeWidth="1" strokeDasharray="4 6" />
            </svg>
          </div>

          {/* Stats grid */}
          <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-6 py-12 md:py-20 px-4 sm:px-8 md:px-12">
            {STATS.map((stat, index) => (
              <motion.div
                key={stat.label}
                variants={counterReveal}
                className={`relative ${
                  index < STATS.length - 1
                    ? 'lg:border-r lg:border-white/[0.06]'
                    : ''
                }`}
              >
                {/* Node dot */}
                <div className="hidden lg:block absolute -top-3 left-1/2 -translate-x-1/2" aria-hidden="true">
                  <div className="w-2 h-2 rounded-full bg-forge-teal/40" />
                </div>

                <AnimatedStat {...stat} isVisible={isVisible} />
              </motion.div>
            ))}
          </div>

          {/* Inner glow */}
          <div className="absolute inset-0 shadow-inner-glow rounded-3xl md:rounded-[2rem] pointer-events-none" aria-hidden="true" />
        </motion.div>
      </div>
    </section>
  );
}
