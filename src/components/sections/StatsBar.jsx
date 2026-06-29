import { motion } from 'framer-motion';
import { stagger, fadeUp, viewportConfig } from '../../utils/animations';
import AnimatedCounter from '../ui/AnimatedCounter';
import { stats } from '../../data/stats';

/**
 * Horizontal stats bar with animated counters.
 * Shows 4 key metrics with dividers on desktop.
 */
export default function StatsBar() {
  return (
    <section className="py-16 md:py-20 bg-brand-bg" aria-label="Company Statistics">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              variants={fadeUp}
              className={`flex flex-col items-center text-center ${
                index < stats.length - 1
                  ? 'lg:border-r lg:border-brand-border'
                  : ''
              }`}
            >
              <AnimatedCounter
                value={stat.value}
                suffix={stat.suffix}
                className="text-3xl sm:text-4xl md:text-5xl"
              />
              <p className="font-body font-medium text-text-secondary text-sm md:text-base mt-2">
                {stat.label}
              </p>
              <p className="font-body text-text-muted text-xs md:text-sm mt-1 max-w-[200px] hidden md:block">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
