import { motion } from 'framer-motion';
import { Home, Sparkles } from 'lucide-react';
import { pageTransition } from '../utils/animations';
import Button from '../components/ui/Button';

/**
 * Fun, on-brand 404 page with gradient text and floating decorations.
 */
export default function NotFound() {
  return (
    <motion.div
      {...pageTransition}
      className="min-h-screen flex items-center justify-center bg-brand-bg relative overflow-hidden"
    >
      {/* Floating decorations */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-teal-primary/5 blur-3xl animate-float" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-accent-cyan/5 blur-3xl animate-float-slow" />
        <div className="absolute top-20 right-20 opacity-20 animate-float-slower">
          <Sparkles className="w-8 h-8 text-accent-gold" />
        </div>
        <div className="absolute bottom-32 left-16 opacity-15 animate-float">
          <Sparkles className="w-6 h-6 text-teal-primary" />
        </div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-lg">
        <h1 className="font-display font-extrabold text-8xl sm:text-9xl gradient-text mb-6 select-none">
          404
        </h1>
        <h2 className="font-display font-bold text-text-primary text-2xl sm:text-3xl mb-4">
          This name doesn&apos;t exist... yet.
        </h2>
        <p className="font-body text-text-muted text-base md:text-lg leading-relaxed mb-8">
          Even the best names sometimes get lost. Let&apos;s find yours — or at least find your way back home.
        </p>
        <Button href="/" variant="primary" size="lg">
          <Home className="w-5 h-5" />
          Back to Home
        </Button>
      </div>
    </motion.div>
  );
}
