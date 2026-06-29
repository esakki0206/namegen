import { motion } from 'framer-motion';
import { fadeUp, viewportConfig } from '../../utils/animations';

/**
 * Section title component with consistent styling across all sections.
 * Renders a label chip, heading, and optional subtitle.
 *
 * @param {string} label - Small uppercase label text
 * @param {string} title - Main heading text
 * @param {string} subtitle - Supporting paragraph text
 * @param {'center'|'left'} align - Text alignment
 * @param {string} className - Additional CSS classes
 */
export default function SectionTitle({
  label,
  title,
  subtitle,
  align = 'center',
  className = '',
}) {
  const alignClasses = align === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      className={`flex flex-col gap-4 mb-12 md:mb-16 ${alignClasses} ${className}`}
    >
      {label && (
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-teal-pale text-teal-dark text-xs font-body font-semibold uppercase tracking-wider border border-brand-border w-fit">
          {label}
        </span>
      )}
      <h2 className="font-display font-bold text-text-primary text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] leading-tight max-w-3xl">
        {title}
      </h2>
      {subtitle && (
        <p className="font-body text-text-muted text-base md:text-lg max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className="w-16 h-1 rounded-full gradient-bg-primary mt-2" />
    </motion.div>
  );
}
