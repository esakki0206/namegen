import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MoveRight } from 'lucide-react';
import { cardReveal, staggerWide, viewportConfig, heroReveal } from '../../utils/animations';
import { portfolio } from '../../data/portfolio';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

/**
 * Gradient maps for portfolio cards — provides visual variety.
 */
const CARD_GRADIENTS = [
  'from-blue-500/20 to-cyan-500/10',
  'from-amber-500/20 to-orange-500/10',
  'from-teal-500/20 to-emerald-500/10',
  'from-yellow-500/20 to-amber-500/10',
  'from-red-500/20 to-orange-500/10',
  'from-green-500/20 to-teal-500/10',
];

/**
 * TransmutationWall — Horizontal scroll gallery of naming transformations.
 *
 * Each card shows a before/after naming transformation with dramatic visual
 * treatment. Cards are asymmetrically sized for visual rhythm. The section
 * transitions from the hero's dark teal into a lighter atmosphere.
 */
export default function TransmutationWall() {
  const scrollRef = useRef(null);
  const displayPortfolio = portfolio.slice(0, 6);

  const scrollGallery = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'right' ? 400 : -400;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section
      className="py-20 md:py-32 relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #0A2E2B 0%, #0F3D38 30%, #134E4A 100%)',
      }}
      aria-label="Naming Transformations"
      id="portfolio-preview"
    >
      {/* Subtle grain */}
      <div className="absolute inset-0 grain-overlay pointer-events-none opacity-30" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          variants={heroReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mb-12 md:mb-16 max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-forge-teal/20 bg-forge-teal/[0.06] text-forge-teal text-xs font-body font-medium tracking-widest uppercase mb-6">
            Our Transformations
          </span>
          <h2 className="font-display font-bold text-white text-section-title mb-4">
            Names That Changed{' '}
            <span className="gradient-text-light">Everything</span>
          </h2>
          <p className="font-body text-white/50 text-base md:text-lg leading-relaxed">
            Every great brand was once just an idea without a name. See how we transmuted
            vision into words the world remembers.
          </p>
        </motion.div>

        {/* Scroll controls — desktop */}
        <div className="hidden md:flex items-center gap-3 mb-8 justify-end">
          <button
            onClick={() => scrollGallery('left')}
            className="w-10 h-10 rounded-full border border-white/10 bg-white/[0.04] flex items-center justify-center text-white/40 hover:text-forge-teal hover:border-forge-teal/30 transition-all duration-300"
            aria-label="Scroll gallery left"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M10 4L6 8L10 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            onClick={() => scrollGallery('right')}
            className="w-10 h-10 rounded-full border border-white/10 bg-white/[0.04] flex items-center justify-center text-white/40 hover:text-forge-teal hover:border-forge-teal/30 transition-all duration-300"
            aria-label="Scroll gallery right"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* Horizontal scroll gallery */}
        <motion.div
          variants={staggerWide}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          ref={scrollRef}
          className="scroll-x-gallery"
        >
          {displayPortfolio.map((project, index) => {
            const isLarge = index === 0 || index === 3;
            return (
              <motion.div
                key={project.id}
                variants={cardReveal}
                className={`group relative rounded-2xl md:rounded-3xl overflow-hidden border border-white/[0.06] bg-white/[0.03] backdrop-blur-sm hover:border-forge-teal/20 transition-all duration-500 ${
                  isLarge ? 'w-[280px] sm:w-[340px] md:w-[440px]' : 'w-[260px] sm:w-[300px] md:w-[360px]'
                }`}
              >
                {/* Card gradient header */}
                <div
                  className={`h-32 md:h-40 bg-gradient-to-br ${CARD_GRADIENTS[index]} relative flex items-center justify-center overflow-hidden`}
                >
                  {/* Large faded new name as background */}
                  <span className="font-display font-extrabold text-white/[0.06] text-5xl md:text-7xl select-none whitespace-nowrap">
                    {project.newName}
                  </span>

                  {/* Industry badge */}
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/20 backdrop-blur-sm text-white/80 text-[10px] font-body font-medium tracking-wider uppercase">
                    {project.industry}
                  </span>
                </div>

                {/* Card body */}
                <div className="p-5 md:p-6">
                  {/* Transmutation arrow: old → new */}
                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-body text-white/30 line-through text-sm">
                      {project.oldName}
                    </span>
                    <MoveRight className="w-4 h-4 text-forge-teal/60 flex-shrink-0" />
                    <span className="font-display font-bold text-forge-teal text-lg">
                      {project.newName}
                    </span>
                  </div>

                  {/* Tagline */}
                  <p className="font-body text-white/30 text-xs italic mb-3">
                    &ldquo;{project.tagline}&rdquo;
                  </p>

                  {/* Story excerpt */}
                  <p className="font-body text-white/40 text-sm leading-relaxed line-clamp-3">
                    {project.brandStory.substring(0, 140)}...
                  </p>
                </div>

                {/* Hover glow effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute -inset-1 bg-gradient-to-br from-forge-teal/5 to-transparent rounded-3xl" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* View all link */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportConfig}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 md:mt-14 text-center sm:text-left"
        >
          <Button
            href="/portfolio"
            variant="ghost"
            size="md"
            className="text-white/60 border border-white/10 hover:bg-white/[0.04] hover:text-forge-teal hover:border-forge-teal/20"
          >
            View Full Portfolio
            <ArrowRight className="w-4 h-4" />
          </Button>
        </motion.div>
      </div>

      {/* Bottom gradient fade into light section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, #F5F0E8)' }}
        aria-hidden="true"
      />
    </section>
  );
}
