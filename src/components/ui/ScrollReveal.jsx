import { motion } from 'framer-motion';
import { fadeUp, stagger, viewportConfig } from '../../utils/animations';

/**
 * ScrollReveal wrapper component for entrance animations.
 * Wraps children in a Framer Motion container with viewport detection.
 *
 * @param {React.ReactNode} children - Content to reveal
 * @param {number} delay - Animation delay in seconds
 * @param {string} className - Additional CSS classes
 * @param {'fadeUp'|'stagger'} variant - Animation variant
 */
export default function ScrollReveal({
  children,
  delay = 0,
  className = '',
  variant = 'fadeUp',
}) {
  const variants = variant === 'stagger' ? stagger : fadeUp;
  const delayedVariants = delay
    ? {
        ...variants,
        visible: {
          ...variants.visible,
          transition: {
            ...variants.visible?.transition,
            delay,
          },
        },
      }
    : variants;

  return (
    <motion.div
      variants={delayedVariants}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      className={className}
    >
      {children}
    </motion.div>
  );
}
