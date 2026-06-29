import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

/**
 * Reusable Button component with multiple variants and sizes.
 * Supports both button and link rendering via href prop.
 *
 * @param {'primary'|'outline'|'ghost'|'gold'} variant - Visual style
 * @param {'sm'|'md'|'lg'} size - Size variant
 * @param {string} href - If provided, renders as React Router Link
 * @param {boolean} disabled - Disabled state
 * @param {React.ReactNode} children - Button content
 * @param {string} className - Additional CSS classes
 * @param {Function} onClick - Click handler
 * @param {string} ariaLabel - Accessible label
 * @param {string} type - Button type attribute
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  href,
  disabled = false,
  children,
  className = '',
  onClick,
  ariaLabel,
  type = 'button',
}) {
  const baseClasses =
    'inline-flex items-center justify-center font-body font-semibold rounded-full transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-primary select-none';

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm gap-1.5',
    md: 'px-6 py-3 text-base gap-2',
    lg: 'px-8 py-4 text-lg gap-2.5',
  };

  const variantClasses = {
    primary:
      'gradient-bg-primary text-white shadow-md hover:shadow-button-glow hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-md',
    outline:
      'border-2 border-teal-primary text-teal-primary bg-transparent hover:bg-teal-primary hover:text-white active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed',
    ghost:
      'text-teal-primary bg-transparent hover:bg-teal-pale/50 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed',
    gold:
      'gradient-bg-gold text-white shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed',
  };

  const combinedClasses = `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;

  const motionProps = {
    whileHover: disabled ? {} : { scale: 1.02 },
    whileTap: disabled ? {} : { scale: 0.98 },
    transition: { duration: 0.2 },
  };

  if (href && !disabled) {
    return (
      <motion.div {...motionProps} className="inline-block">
        <Link
          to={href}
          className={combinedClasses}
          aria-label={ariaLabel}
        >
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      {...motionProps}
      type={type}
      className={combinedClasses}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {children}
    </motion.button>
  );
}
