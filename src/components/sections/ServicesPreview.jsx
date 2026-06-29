import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { stagger, fadeUp, viewportConfig } from '../../utils/animations';
import SectionTitle from '../ui/SectionTitle';
import { services } from '../../data/services';
import Button from '../ui/Button';

/**
 * Services preview grid showing first 6 services with hover effects.
 */
export default function ServicesPreview() {
  const previewServices = services.slice(0, 6);

  return (
    <section className="py-20 md:py-28 bg-brand-bg-alt" aria-label="Our Services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          label="What We Do"
          title="Naming Services for Every Vision"
          subtitle="From startups to babies, we craft names that carry meaning, spark recognition, and build lasting brands."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {previewServices.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                variants={fadeUp}
                className="group bg-white rounded-2xl border border-brand-border p-6 md:p-8 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
              >
                {/* Hover top border */}
                <div className="absolute top-0 left-0 right-0 h-[3px] gradient-bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                <div className="w-12 h-12 rounded-xl gradient-bg-primary flex items-center justify-center mb-5 group-hover:shadow-teal-glow transition-shadow duration-300">
                  <Icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="font-display font-semibold text-text-primary text-lg mb-3">
                  {service.title}
                </h3>

                <p className="font-body text-text-muted text-sm leading-relaxed mb-4">
                  {service.shortDesc}
                </p>

                <div className="flex items-center justify-between">
                  <span className="font-body font-semibold text-teal-primary text-sm">
                    {service.price}
                  </span>
                  <span className="inline-flex items-center gap-1 text-teal-primary text-sm font-body font-medium opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                    Learn more
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="text-center mt-12">
          <Button href="/services" variant="outline" size="md">
            View All Services
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
