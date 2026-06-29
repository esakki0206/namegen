import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, MoveRight } from 'lucide-react';
import { pageTransition, fadeUp, stagger, viewportConfig } from '../utils/animations';
import SectionTitle from '../components/ui/SectionTitle';
import Badge from '../components/ui/Badge';
import CTABanner from '../components/sections/CTABanner';
import { portfolio } from '../data/portfolio';

const categories = ['All', 'Tech', 'Food', 'Home', 'Education', 'Fitness', 'Finance', 'Travel', 'Legal', 'Design'];

/**
 * Portfolio page with all 12 case studies and category filtering.
 */
export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredPortfolio = activeCategory === 'All'
    ? portfolio
    : portfolio.filter((p) => p.category === activeCategory);

  return (
    <motion.div {...pageTransition}>
      {/* Page Hero */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 gradient-bg-primary overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-[0.05]" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav className="flex items-center justify-center gap-2 text-sm text-white/70 mb-6" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">Portfolio</span>
          </nav>
          <h1 className="font-display font-extrabold text-white text-3xl sm:text-4xl md:text-5xl mb-4">
            Our Portfolio
          </h1>
          <p className="font-body text-white/80 text-base md:text-lg max-w-2xl mx-auto">
            Explore the naming transformations that helped brands find their voice, stand out, and grow.
          </p>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-20 md:py-28 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter buttons */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-body font-medium transition-all duration-200 ${
                  activeCategory === cat
                    ? 'gradient-bg-primary text-white shadow-md'
                    : 'bg-white border border-brand-border text-text-muted hover:text-teal-primary hover:border-teal-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
            layout
          >
            {filteredPortfolio.map((project) => (
              <motion.div
                key={project.id}
                variants={fadeUp}
                layout
                className="group bg-white rounded-2xl border border-brand-border shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 overflow-hidden"
              >
                {/* Gradient placeholder */}
                <div
                  className={`h-44 bg-gradient-to-br ${project.gradient} relative`}
                  role="img"
                  aria-label={`${project.newName} brand visual`}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display font-extrabold text-white/20 text-5xl select-none">
                      {project.newName}
                    </span>
                  </div>
                </div>

                <div className="p-6 md:p-8">
                  <div className="flex items-center gap-2 mb-4">
                    <Badge variant="teal">{project.industry}</Badge>
                    <Badge variant="gray">{project.category}</Badge>
                  </div>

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

                  <p className="font-body text-text-muted text-sm leading-relaxed mb-4">
                    {project.brandStory}
                  </p>

                  <button className="inline-flex items-center gap-1 text-teal-primary text-sm font-body font-medium hover:text-teal-dark transition-colors group/link">
                    View Case Study
                    <ChevronRight className="w-4 h-4 group-hover/link:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {filteredPortfolio.length === 0 && (
            <div className="text-center py-16">
              <p className="font-body text-text-muted text-lg">No projects found in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      <CTABanner />
    </motion.div>
  );
}
