import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { fadeUp, viewportConfig } from '../../utils/animations';
import { team } from '../../data/team';
import Button from '../ui/Button';

/**
 * TeamCluster — Overlapping gradient circles with hover-reveal tooltips.
 *
 * Instead of full team cards, this presents the team as a compact but elegant
 * cluster of overlapping gradient circles that expand on hover to reveal
 * name and role. Creates visual intrigue without consuming excessive space.
 */
export default function TeamCluster() {
  const [hoveredId, setHoveredId] = useState(null);
  const displayTeam = team.slice(0, 6);

  return (
    <section
      className="py-20 md:py-32 bg-cream relative overflow-hidden"
      aria-label="Our Team"
      id="team-preview"
    >
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Section header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mb-14 md:mb-20"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-pale text-teal-dark text-xs font-body font-semibold uppercase tracking-wider border border-brand-border mb-6">
            Meet the Team
          </span>
          <h2 className="font-display font-bold text-text-primary text-section-title mb-4">
            The Minds Behind{' '}
            <span className="gradient-text">the Names</span>
          </h2>
          <p className="font-body text-text-muted text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            A team of linguists, strategists, designers, and dreamers who believe
            every name tells a story worth perfecting.
          </p>
        </motion.div>

        {/* Overlapping circle cluster */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="flex items-center justify-center mb-12 md:mb-16"
        >
          <div className="flex items-center -space-x-4 md:-space-x-5">
            {displayTeam.map((member, index) => (
              <motion.div
                key={member.id}
                className="relative cursor-pointer"
                onMouseEnter={() => setHoveredId(member.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(member.id)}
                onBlur={() => setHoveredId(null)}
                animate={{
                  y: hoveredId === member.id ? -8 : 0,
                  scale: hoveredId === member.id ? 1.1 : 1,
                  zIndex: hoveredId === member.id ? 30 : 10 - index,
                }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                tabIndex={0}
                role="button"
                aria-label={`${member.name}, ${member.role}`}
              >
                {/* Circle avatar */}
                <div
                  className={`w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br ${member.gradient} flex items-center justify-center ring-4 ring-cream shadow-lg transition-shadow duration-300 ${
                    hoveredId === member.id ? 'shadow-xl' : ''
                  }`}
                >
                  <span className="font-display font-bold text-white text-lg md:text-xl">
                    {member.initials}
                  </span>
                </div>

                {/* Hover tooltip */}
                <AnimatePresence>
                  {hoveredId === member.id && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.97 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute top-full mt-3 left-1/2 -translate-x-1/2 px-4 py-2.5 rounded-xl bg-white border border-brand-border shadow-card-hover whitespace-nowrap z-40"
                    >
                      <p className="font-display font-semibold text-text-primary text-sm">
                        {member.name}
                      </p>
                      <p className="font-body text-teal-primary text-xs font-medium">
                        {member.role}
                      </p>
                      {/* Tooltip arrow */}
                      <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-l border-t border-brand-border rotate-45" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Description + link */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <p className="font-body text-text-muted text-base mb-8 max-w-md mx-auto">
            A multidisciplinary team of {team.length} specialists across linguistics,
            brand strategy, design, and cultural research — united by a passion for
            finding the perfect word.
          </p>
          <Button href="/team" variant="outline" size="md">
            Meet the Full Team
            <ArrowRight className="w-4 h-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
