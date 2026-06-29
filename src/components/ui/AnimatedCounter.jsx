import { useCountUp } from '../../hooks/useCountUp';

/**
 * Animated counter component that counts up when scrolled into view.
 *
 * @param {number} value - Target number
 * @param {string} suffix - Suffix character (e.g., '+', '%')
 * @param {number} duration - Animation duration in ms
 * @param {string} className - Additional CSS classes
 */
export default function AnimatedCounter({
  value,
  suffix = '',
  duration = 2000,
  className = '',
}) {
  const { count, ref } = useCountUp(value, duration);

  return (
    <span
      ref={ref}
      className={`font-display font-extrabold text-teal-primary tabular-nums ${className}`}
    >
      {count}
      {suffix}
    </span>
  );
}
