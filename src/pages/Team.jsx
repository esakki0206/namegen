import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, Linkedin, Mail, Twitter } from 'lucide-react';
import { pageTransition, fadeUp, stagger, viewportConfig } from '../utils/animations';
import SectionTitle from '../components/ui/SectionTitle';
import CTABanner from '../components/sections/CTABanner';
import { team } from '../data/team';

/**
 * Full team page with all 10 members.
 */
export default function Team() {
  return (
    <motion.div {...pageTransition}>
      {/* Page Hero */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 gradient-bg-primary overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-[0.05]" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav className="flex items-center justify-center gap-2 text-sm text-white/70 mb-6" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">Team</span>
          </nav>
          <h1 className="font-display font-extrabold text-white text-3xl sm:text-4xl md:text-5xl mb-4">
            Meet Our Team
          </h1>
          <p className="font-body text-white/80 text-base md:text-lg max-w-2xl mx-auto">
            10 specialists who bring together linguistics, strategy, design, and technology to craft the perfect name for every project.
          </p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-20 md:py-28 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            label="The Team"
            title="The Minds Behind the Names"
            subtitle="A diverse team of linguists, strategists, designers, and dreamers united by a passion for perfect naming."
          />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8"
          >
            {team.map((member) => (
              <motion.div
                key={member.id}
                variants={fadeUp}
                className="group bg-white rounded-2xl border border-brand-border shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 overflow-hidden"
              >
                {/* Avatar */}
                <div className={`h-52 bg-gradient-to-br ${member.gradient} relative flex items-center justify-center`}>
                  <span
                    className="font-display font-bold text-white/90 text-6xl"
                    role="img"
                    aria-label={`${member.name} initials`}
                  >
                    {member.initials}
                  </span>

                  {/* Social hover */}
                  <div className="absolute inset-0 bg-black/30 flex items-end justify-center pb-5 gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/40 transition-colors"
                      aria-label={`${member.name} LinkedIn`}
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a
                      href={`mailto:${member.email}`}
                      className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/40 transition-colors"
                      aria-label={`Email ${member.name}`}
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                    <a
                      href={member.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/40 transition-colors"
                      aria-label={`${member.name} Twitter`}
                    >
                      <Twitter className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-display font-semibold text-text-primary text-base">
                    {member.name}
                  </h3>
                  <p className="font-body text-teal-primary text-sm font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="font-body text-text-muted text-xs leading-relaxed mb-4">
                    {member.bio}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {member.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-0.5 rounded-full bg-teal-pale text-teal-dark text-[10px] font-body font-semibold"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Join Us */}
      <section className="py-20 md:py-28 bg-brand-bg-alt">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionTitle
            label="Join Us"
            title="Want to Be Part of the Nest?"
            subtitle="We are always looking for curious, creative minds who believe in the power of a perfect name. Get in touch if you think you belong here."
          />
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            <a
              href="mailto:careers@namenest.in"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full gradient-bg-primary text-white font-body font-semibold hover:shadow-button-glow transition-shadow duration-300"
            >
              <Mail className="w-4 h-4" />
              careers@namenest.in
            </a>
          </motion.div>
        </div>
      </section>

      <CTABanner />
    </motion.div>
  );
}
