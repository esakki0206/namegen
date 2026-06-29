/**
 * Badge/Pill component for labels, tags, and status indicators.
 *
 * @param {'teal'|'gold'|'gray'|'green'|'purple'} variant - Color variant
 * @param {React.ReactNode} children - Badge content
 * @param {string} className - Additional CSS classes
 */
export default function Badge({ variant = 'teal', children, className = '' }) {
  const variantClasses = {
    teal: 'bg-teal-pale text-teal-dark border border-brand-border',
    gold: 'bg-accent-gold-light text-amber-800 border border-amber-200',
    gray: 'bg-slate-100 text-text-secondary border border-slate-200',
    green: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
    purple: 'bg-purple-50 text-purple-700 border border-purple-200',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-body font-semibold uppercase tracking-wider ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
