import { motion } from 'framer-motion';
import { fadeIn, viewportConfig } from '../../utils/animations';

const clientNames = [
  'NexaForge', 'SnapSavor', 'Nestora', 'Luminara', 'PulseForge',
  'Verdanta', 'Vaultr', 'Wayfara', 'PawNest', 'Nimbusoft',
  'Lexora', 'Visaya', 'Aurorix', 'Floresta', 'Zenpeak',
];

/**
 * Infinite scrolling logo marquee with frosted glass pills.
 * Uses CSS animation for seamless looping.
 */
export default function LogoMarquee() {
  const doubled = [...clientNames, ...clientNames];

  return (
    <section className="py-14 md:py-18 bg-brand-bg-alt overflow-hidden" aria-label="Trusted Clients">
      <motion.div
        variants={fadeIn}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
      >
        <p className="text-center font-body text-text-muted text-sm mb-8 tracking-wide">
          Trusted by innovative brands worldwide
        </p>

        <div className="relative marquee-fade">
          <div className="flex animate-marquee gap-6 w-max">
            {doubled.map((name, i) => (
              <div
                key={`${name}-${i}`}
                className="flex-shrink-0 px-6 py-3 rounded-full bg-white/60 backdrop-blur-sm border border-brand-border"
              >
                <span className="font-display font-semibold text-text-secondary text-sm whitespace-nowrap">
                  {name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
