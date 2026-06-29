import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ChevronRight, MapPin, Mail, Phone, Clock,
  Twitter, Linkedin, Instagram, Youtube,
  Send, CheckCircle, AlertCircle,
} from 'lucide-react';
import { pageTransition, fadeUp, slideInLeft, slideInRight, stagger, viewportConfig } from '../utils/animations';
import SectionTitle from '../components/ui/SectionTitle';
import Button from '../components/ui/Button';

const contactInfo = [
  {
    icon: MapPin,
    label: 'Address',
    value: '42 Innovation Hub, Koramangala 5th Block, Bangalore 560095',
    href: null,
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'hello@namenest.in',
    href: 'mailto:hello@namenest.in',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 98765 43210',
    href: 'tel:+919876543210',
  },
  {
    icon: Clock,
    label: 'Hours',
    value: 'Mon–Sat, 9 AM – 7 PM IST',
    href: null,
  },
];

const socialLinks = [
  { icon: Twitter, href: 'https://twitter.com/namenest', label: 'Twitter' },
  { icon: Linkedin, href: 'https://linkedin.com/company/namenest', label: 'LinkedIn' },
  { icon: Instagram, href: 'https://instagram.com/namenest', label: 'Instagram' },
  { icon: Youtube, href: 'https://youtube.com/@namenest', label: 'YouTube' },
];

const serviceOptions = [
  'Brand Naming',
  'Startup Naming',
  'Product Naming',
  'App & Software Naming',
  'Website & Domain Consulting',
  'Business Naming',
  'Baby Naming',
  'YouTube Channel Naming',
  'Instagram & Creator Naming',
  'Personal Brand Naming',
  'Event & Campaign Naming',
  'Non-Profit & NGO Naming',
];

const budgetOptions = [
  'Under ₹10,000',
  '₹10,000 – ₹25,000',
  '₹25,000 – ₹50,000',
  '₹50,000 – ₹1,00,000',
  'Above ₹1,00,000',
];

const hearOptions = [
  'Google Search',
  'Social Media',
  'Friend / Referral',
  'Blog / Article',
  'Event / Conference',
  'Other',
];

/**
 * Contact page with form, info cards, map placeholder, and social links.
 */
export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    budget: '',
    description: '',
    hearAbout: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.service) newErrors.service = 'Please select a service';
    if (!formData.description.trim()) newErrors.description = 'Please describe your project';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      setIsSubmitted(true);
    }
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  };

  return (
    <motion.div {...pageTransition}>
      {/* Page Hero */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 gradient-bg-primary overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-[0.05]" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav className="flex items-center justify-center gap-2 text-sm text-white/70 mb-6" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">Contact</span>
          </nav>
          <h1 className="font-display font-extrabold text-white text-3xl sm:text-4xl md:text-5xl mb-4">
            Get in Touch
          </h1>
          <p className="font-body text-white/80 text-base md:text-lg max-w-2xl mx-auto">
            Ready to find the perfect name? Tell us about your project and we will get back to you within 24 hours.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 md:py-28 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-16">
            {/* Left — Info */}
            <motion.div
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="space-y-6"
            >
              <SectionTitle
                label="Contact Info"
                title="Let's Start a Conversation"
                align="left"
                className="mb-8"
              />

              <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={viewportConfig} className="space-y-4">
                {contactInfo.map(({ icon: Icon, label, value, href }) => (
                  <motion.div
                    key={label}
                    variants={fadeUp}
                    className="flex items-start gap-4 p-4 bg-white rounded-xl border border-brand-border shadow-card hover:shadow-card-hover transition-shadow duration-300"
                  >
                    <div className="w-10 h-10 rounded-lg gradient-bg-primary flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-body text-text-muted text-xs uppercase tracking-wider font-semibold mb-0.5">{label}</p>
                      {href ? (
                        <a href={href} className="font-body text-text-primary text-sm hover:text-teal-primary transition-colors">
                          {value}
                        </a>
                      ) : (
                        <p className="font-body text-text-primary text-sm">{value}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Social */}
              <div className="pt-4">
                <p className="font-body text-text-muted text-sm mb-3 font-medium">Follow us</p>
                <div className="flex gap-3">
                  {socialLinks.map(({ icon: Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-lg bg-white border border-brand-border flex items-center justify-center text-text-muted hover:text-teal-primary hover:border-teal-primary hover:shadow-teal-glow transition-all duration-300"
                      aria-label={label}
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Map placeholder */}
              <div className="mt-6 rounded-2xl overflow-hidden border border-brand-border h-48 bg-gradient-to-br from-teal-pale via-white to-brand-bg-alt flex items-center justify-center relative">
                <div className="absolute inset-0 dot-pattern opacity-[0.05]" aria-hidden="true" />
                <div className="text-center z-10">
                  <MapPin className="w-8 h-8 text-teal-primary mx-auto mb-2" />
                  <p className="font-body text-text-muted text-sm">Koramangala, Bangalore</p>
                </div>
              </div>
            </motion.div>

            {/* Right — Form */}
            <motion.div
              variants={slideInRight}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
            >
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white rounded-2xl border border-brand-border shadow-card p-8 md:p-12 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-8 h-8 text-emerald-600" />
                  </div>
                  <h3 className="font-display font-bold text-text-primary text-xl mb-3">
                    Message Sent Successfully!
                  </h3>
                  <p className="font-body text-text-muted leading-relaxed mb-6">
                    Thank you for reaching out! Our team will review your project details and get back to you within 24 hours. We are excited to help you find the perfect name.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({ name: '', email: '', phone: '', service: '', budget: '', description: '', hearAbout: '' });
                    }}
                  >
                    Send Another Message
                  </Button>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="bg-white rounded-2xl border border-brand-border shadow-card p-6 md:p-10 space-y-5"
                  noValidate
                >
                  <h3 className="font-display font-bold text-text-primary text-xl mb-2">
                    Tell Us About Your Project
                  </h3>

                  {/* Name */}
                  <div>
                    <label htmlFor="contact-name" className="block font-body text-text-secondary text-sm font-medium mb-1.5">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border ${errors.name ? 'border-red-400 bg-red-50/30' : 'border-brand-border'} bg-white font-body text-text-primary text-sm focus:outline-none focus:border-teal-primary focus:ring-1 focus:ring-teal-primary/30 transition-colors placeholder-text-placeholder`}
                      placeholder="Your full name"
                    />
                    {errors.name && <p className="mt-1 text-red-500 text-xs font-body flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.name}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="contact-email" className="block font-body text-text-secondary text-sm font-medium mb-1.5">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border ${errors.email ? 'border-red-400 bg-red-50/30' : 'border-brand-border'} bg-white font-body text-text-primary text-sm focus:outline-none focus:border-teal-primary focus:ring-1 focus:ring-teal-primary/30 transition-colors placeholder-text-placeholder`}
                      placeholder="you@company.com"
                    />
                    {errors.email && <p className="mt-1 text-red-500 text-xs font-body flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.email}</p>}
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="contact-phone" className="block font-body text-text-secondary text-sm font-medium mb-1.5">
                      Phone Number <span className="text-text-muted text-xs">(optional)</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-brand-border bg-white font-body text-text-primary text-sm focus:outline-none focus:border-teal-primary focus:ring-1 focus:ring-teal-primary/30 transition-colors placeholder-text-placeholder"
                      placeholder="+91 98765 43210"
                    />
                  </div>

                  {/* Service */}
                  <div>
                    <label htmlFor="contact-service" className="block font-body text-text-secondary text-sm font-medium mb-1.5">
                      Service Needed <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="contact-service"
                      value={formData.service}
                      onChange={(e) => handleChange('service', e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border ${errors.service ? 'border-red-400 bg-red-50/30' : 'border-brand-border'} bg-white font-body text-text-primary text-sm focus:outline-none focus:border-teal-primary focus:ring-1 focus:ring-teal-primary/30 transition-colors appearance-none cursor-pointer`}
                    >
                      <option value="">Select a service</option>
                      {serviceOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                    {errors.service && <p className="mt-1 text-red-500 text-xs font-body flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.service}</p>}
                  </div>

                  {/* Budget */}
                  <div>
                    <label htmlFor="contact-budget" className="block font-body text-text-secondary text-sm font-medium mb-1.5">
                      Budget Range
                    </label>
                    <select
                      id="contact-budget"
                      value={formData.budget}
                      onChange={(e) => handleChange('budget', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-brand-border bg-white font-body text-text-primary text-sm focus:outline-none focus:border-teal-primary focus:ring-1 focus:ring-teal-primary/30 transition-colors appearance-none cursor-pointer"
                    >
                      <option value="">Select budget range</option>
                      {budgetOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  {/* Description */}
                  <div>
                    <label htmlFor="contact-description" className="block font-body text-text-secondary text-sm font-medium mb-1.5">
                      Project Description <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="contact-description"
                      rows={4}
                      value={formData.description}
                      onChange={(e) => handleChange('description', e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border ${errors.description ? 'border-red-400 bg-red-50/30' : 'border-brand-border'} bg-white font-body text-text-primary text-sm focus:outline-none focus:border-teal-primary focus:ring-1 focus:ring-teal-primary/30 transition-colors placeholder-text-placeholder resize-none`}
                      placeholder="Tell us about your project, brand, audience, and what kind of name you are looking for..."
                    />
                    {errors.description && <p className="mt-1 text-red-500 text-xs font-body flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.description}</p>}
                  </div>

                  {/* How did you hear */}
                  <div>
                    <label htmlFor="contact-hear" className="block font-body text-text-secondary text-sm font-medium mb-1.5">
                      How did you hear about us?
                    </label>
                    <select
                      id="contact-hear"
                      value={formData.hearAbout}
                      onChange={(e) => handleChange('hearAbout', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-brand-border bg-white font-body text-text-primary text-sm focus:outline-none focus:border-teal-primary focus:ring-1 focus:ring-teal-primary/30 transition-colors appearance-none cursor-pointer"
                    >
                      <option value="">Select an option</option>
                      {hearOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <Button type="submit" variant="primary" size="lg" className="w-full mt-2">
                    <Send className="w-5 h-5" />
                    Send Message
                  </Button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
