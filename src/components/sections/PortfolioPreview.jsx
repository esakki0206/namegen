import { motion } from 'framer-motion';
import { ArrowRight, MoveRight } from 'lucide-react';
import { stagger, fadeUp, viewportConfig } from '../../utils/animations';
import SectionTitle from '../ui/SectionTitle';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { portfolio } from '../../data/portfolio';

/**
 * Portfolio preview showing 4 case studies with before/after names.
 */
export default function PortfolioPreview() {
  const previewPortfolio = portfolio.slice(0, 4);

  return (
    <section className="py-20 md:py-28 bg-brand-bg" aria-label="Our Work">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          label="Our Work"
          title="Names That Transformed Brands"
          subtitle="Real naming projects. Real impact. See how the right name changed everything for these brands."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid sm:grid-cols-2 gap-6 md:gap-8"
        >
          {previewPortfolio.map((project) => (
            <motion.div
              key={project.id}
              variants={fadeUp}
              className="group bg-white rounded-2xl border border-brand-border shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 overflow-hidden"
            >
              {/* Gradient image placeholder */}
              <div
                className={`h-40 bg-gradient-to-br ${project.gradient} relative`}
                role="img"
                aria-label={`${project.newName} brand visual`}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-display font-extrabold text-white/20 text-6xl select-none">
                    {project.newName}
                  </span>
                </div>
              </div>

              <div className="p-6 md:p-8">
                <Badge variant="teal" className="mb-4">
                  {project.industry}
                </Badge>

                {/* Before → After */}
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-body text-text-muted line-through text-base">
                    {project.oldName}
                  </span>
                  <MoveRight className="w-4 h-4 text-teal-primary flex-shrink-0" />
                  <span className="font-display font-bold text-teal-primary text-xl">
                    {project.newName}
                  </span>
                </div>

                <p className="font-body text-xs text-text-muted italic mb-3">
                  &ldquo;{project.tagline}&rdquo;
                </p>

                <p className="font-body text-text-muted text-sm leading-relaxed">
                  {project.brandStory.substring(0, 120)}...
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="text-center mt-12">
          <Button href="/portfolio" variant="outline" size="md">
            View Full Portfolio
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
