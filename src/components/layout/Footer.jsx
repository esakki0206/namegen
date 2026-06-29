import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Twitter, Linkedin, Instagram, Youtube, Send, ArrowUpRight } from 'lucide-react';
import { fadeUp, stagger, viewportConfig } from '../../utils/animations';

const companyLinks = [
  { to: '/about', label: 'About Us' },
  { to: '/team', label: 'Our Team' },
  { to: '/process', label: 'Our Process' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/testimonials', label: 'Testimonials' },
  { to: '/contact', label: 'Contact' },
];

const serviceLinks = [
  { to: '/services', label: 'Brand Naming' },
  { to: '/services', label: 'Startup Naming' },
  { to: '/services', label: 'Product Naming' },
  { to: '/services', label: 'Baby Naming' },
  { to: '/services', label: 'App Naming' },
  { to: '/services', label: 'Domain Consulting' },
];

const resourceLinks = [
  { to: '/faqs', label: 'FAQs' },
  { to: '/process', label: 'How It Works' },
  { to: '/testimonials', label: 'Client Stories' },
  { to: '/portfolio', label: 'Case Studies' },
];

const socialLinks = [
  { icon: Twitter, href: 'https://twitter.com/namenest', label: 'Twitter' },
  { icon: Linkedin, href: 'https://linkedin.com/company/namenest', label: 'LinkedIn' },
  { icon: Instagram, href: 'https://instagram.com/namenest', label: 'Instagram' },
  { icon: Youtube, href: 'https://youtube.com/@namenest', label: 'YouTube' },
];

/**
 * Footer with dark background, 4-column layout, newsletter signup, and social links.
 */
export default function Footer() {
  return (
    <footer className="bg-[#0F172A] relative overflow-hidden">
      {/* Dot pattern overlay */}
      <div className="absolute inset-0 dot-pattern opacity-[0.03]" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-20 pb-8">
        {/* Main grid */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-12 border-b border-white/10"
        >
          {/* Company info */}
          <motion.div variants={fadeUp} className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2 mb-4">
              <svg width="32" height="32" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Name Nest logo">
                <circle cx="18" cy="18" r="18" fill="#0D9488" opacity="0.2" />
                <path d="M18 8C14 8 10 11 10 15C10 15 9 15 8 16C7 17 7 19 8 20C9 21 11 21 12 20C12 23 14 26 18 28C22 26 24 23 24 20C25 21 27 21 28 20C29 19 29 17 28 16C27 15 26 15 26 15C26 11 22 8 18 8Z" fill="#14B8A6" />
                <circle cx="15" cy="14" r="1.5" fill="#0F172A" />
              </svg>
              <span className="font-display text-lg font-bold">
                <span className="text-teal-light">Name</span>
                <span className="text-white">Nest</span>
              </span>
            </Link>
            <p className="font-body text-slate-400 text-sm leading-relaxed mb-6 max-w-xs">
              Where every dream is named. We craft meaningful, memorable names for startups, brands, products, and dreamers worldwide.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-teal-light hover:bg-teal-primary/20 hover:border-teal-primary/30 transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={fadeUp}>
            <h3 className="font-display font-semibold text-white text-sm uppercase tracking-wider mb-4">
              Company
            </h3>
            <ul className="space-y-2.5">
              {companyLinks.map(({ to, label }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="font-body text-slate-400 text-sm hover:text-teal-light transition-colors duration-200 inline-flex items-center gap-1 group"
                  >
                    {label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div variants={fadeUp}>
            <h3 className="font-display font-semibold text-white text-sm uppercase tracking-wider mb-4">
              Services
            </h3>
            <ul className="space-y-2.5">
              {serviceLinks.map(({ to, label }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="font-body text-slate-400 text-sm hover:text-teal-light transition-colors duration-200 inline-flex items-center gap-1 group"
                  >
                    {label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div variants={fadeUp}>
            <h3 className="font-display font-semibold text-white text-sm uppercase tracking-wider mb-4">
              Stay Updated
            </h3>
            <p className="font-body text-slate-400 text-sm mb-4 leading-relaxed">
              Get naming tips, brand insights, and studio news delivered weekly.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex gap-2"
              aria-label="Newsletter signup"
            >
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 min-w-0 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 font-body text-sm focus:outline-none focus:border-teal-primary/50 focus:ring-1 focus:ring-teal-primary/30 transition-all duration-200"
                aria-label="Email address for newsletter"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl gradient-bg-primary text-white hover:shadow-button-glow transition-all duration-300 flex-shrink-0"
                aria-label="Subscribe to newsletter"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

            <div className="mt-6">
              <h4 className="font-display font-semibold text-white text-sm uppercase tracking-wider mb-3">
                Resources
              </h4>
              <ul className="space-y-2">
                {resourceLinks.map(({ to, label }) => (
                  <li key={label}>
                    <Link
                      to={to}
                      className="font-body text-slate-400 text-sm hover:text-teal-light transition-colors duration-200"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8">
          <p className="font-body text-slate-500 text-xs">
            © 2025 Name Nest. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/faqs" className="font-body text-slate-500 text-xs hover:text-teal-light transition-colors">
              Privacy Policy
            </Link>
            <Link to="/faqs" className="font-body text-slate-500 text-xs hover:text-teal-light transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
