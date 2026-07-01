import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Button from '../ui/Button';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/process', label: 'Process' },
  { to: '/team', label: 'Team' },
  { to: '/contact', label: 'Contact' },
];

/**
 * Logo component with bird nest SVG icon.
 */
function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 group" aria-label="Name Nest Home">
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transition-transform duration-300 group-hover:scale-110"
        role="img"
        aria-label="Name Nest bird icon"
      >
        <circle cx="18" cy="18" r="18" fill="url(#logo-gradient)" opacity="0.12" />
        <path
          d="M18 8C14 8 10 11 10 15C10 15 9 15 8 16C7 17 7 19 8 20C9 21 11 21 12 20C12 23 14 26 18 28C22 26 24 23 24 20C25 21 27 21 28 20C29 19 29 17 28 16C27 15 26 15 26 15C26 11 22 8 18 8Z"
          fill="#0D9488"
        />
        <circle cx="15" cy="14" r="1.5" fill="white" />
        <path
          d="M13 18C13 18 15 20 18 20C21 20 23 18 23 18"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />
        <defs>
          <linearGradient id="logo-gradient" x1="0" y1="0" x2="36" y2="36">
            <stop stopColor="#0D9488" />
            <stop offset="1" stopColor="#06B6D4" />
          </linearGradient>
        </defs>
      </svg>
      <span className="font-display text-xl font-bold">
        <span className="text-teal-primary">Name</span>
        <span className="text-text-primary">Nest</span>
      </span>
    </Link>
  );
}

/**
 * NavLinkItem with animated teal underline that grows from center on hover.
 */
function NavLinkItem({ to, label, onClick }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        `relative font-body font-medium text-[15px] py-2 transition-colors duration-200 ${
          isActive ? 'text-teal-primary' : 'text-text-secondary hover:text-teal-primary'
        }`
      }
    >
      {({ isActive }) => (
        <>
          {label}
          <motion.span
            className="absolute bottom-0 left-0 h-0.5 bg-teal-primary rounded-full"
            initial={{ width: 0, left: '50%', x: '-50%' }}
            animate={
              isActive
                ? { width: '100%', left: '0%', x: '0%' }
                : { width: 0, left: '50%', x: '-50%' }
            }
            transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
          />
        </>
      )}
    </NavLink>
  );
}

/**
 * Sticky Navbar with glass effect on scroll, mobile drawer, and animated hamburger.
 */
export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isMobileOpen
          ? 'bg-white border-b border-brand-border shadow-sm'
          : isScrolled
            ? 'bg-white/90 backdrop-blur-xl border-b border-brand-border shadow-sm'
            : 'bg-transparent'
      }`}
    >
      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between"
        aria-label="Main navigation"
      >
        <Logo />

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLinkItem key={link.to} to={link.to} label={link.label} />
          ))}
        </div>

        <div className="hidden lg:block">
          <Button href="/contact" size="sm" variant="primary">
            Get Started
          </Button>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="lg:hidden relative w-10 h-10 flex items-center justify-center rounded-lg hover:bg-teal-pale/50 transition-colors"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMobileOpen}
        >
          <AnimatePresence mode="wait">
            {isMobileOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X className="w-6 h-6 text-text-primary" />
              </motion.div>
            ) : (
              <motion.div
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Menu className="w-6 h-6 text-text-primary" />
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setIsMobileOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="fixed top-0 right-0 bottom-0 w-80 max-w-[85vw] bg-white backdrop-blur-xl z-50 lg:hidden shadow-2xl"
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between px-6 h-16 border-b border-brand-border">
                  <Logo />
                  <button
                    onClick={() => setIsMobileOpen(false)}
                    className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-teal-pale/50"
                    aria-label="Close menu"
                  >
                    <X className="w-5 h-5 text-text-primary" />
                  </button>
                </div>

                <nav className="flex-1 px-6 py-8 flex flex-col gap-2" aria-label="Mobile navigation">
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.to}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 + 0.1, duration: 0.3 }}
                    >
                      <NavLink
                        to={link.to}
                        onClick={() => setIsMobileOpen(false)}
                        className={({ isActive }) =>
                          `block py-3 px-4 rounded-xl font-body font-medium text-base transition-all duration-200 ${
                            isActive
                              ? 'text-teal-primary bg-teal-pale/40'
                              : 'text-text-secondary hover:text-teal-primary hover:bg-teal-pale/20'
                          }`
                        }
                      >
                        {link.label}
                      </NavLink>
                    </motion.div>
                  ))}
                </nav>

                <div className="px-6 pb-8">
                  <Button href="/contact" variant="primary" size="md" className="w-full">
                    Get Started
                  </Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
