import { motion } from 'framer-motion';
import { ArrowRight, Linkedin, Mail, Twitter } from 'lucide-react';
import { stagger, fadeUp, viewportConfig } from '../../utils/animations';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';
import { team } from '../../data/team';

/**
 * Team preview showing first 4 team members with hover social reveal.
 */
export default function TeamPreview() {
  const previewTeam = team.slice(0, 4);

  return (
    <section className="py-20 md:py-28 bg-brand-bg" aria-label="Our Team">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          label="Meet the Team"
          title="The Minds Behind the Names"
          subtitle="A team of linguists, strategists, designers, and dreamers who believe every name tells a story."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
        >
          {previewTeam.map((member) => (
            <motion.div
              key={member.id}
              variants={fadeUp}
              className="group bg-white rounded-2xl border border-brand-border shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 overflow-hidden"
            >
              {/* Avatar area */}
              <div className={`h-48 bg-gradient-to-br ${member.gradient} relative flex items-center justify-center`}>
                <span
                  className="font-display font-bold text-white/90 text-5xl"
                  role="img"
                  aria-label={`${member.name} initials`}
                >
                  {member.initials}
                </span>

                {/* Social icons overlay */}
                <div className="absolute inset-0 bg-black/30 flex items-end justify-center pb-4 gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/40 transition-colors"
                    aria-label={`${member.name} LinkedIn`}
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href={`mailto:${member.email}`}
                    className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/40 transition-colors"
                    aria-label={`Email ${member.name}`}
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                  <a
                    href={member.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/40 transition-colors"
                    aria-label={`${member.name} Twitter`}
                  >
                    <Twitter className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-display font-semibold text-text-primary text-base">
                  {member.name}
                </h3>
                <p className="font-body text-teal-primary text-sm font-medium mb-2">
                  {member.role}
                </p>
                <p className="font-body text-text-muted text-xs leading-relaxed line-clamp-2">
                  {member.bio}
                </p>

                {/* Skill chips */}
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {member.skills.slice(0, 3).map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 rounded-full bg-teal-pale text-teal-dark text-[10px] font-body font-semibold"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="text-center mt-12">
          <Button href="/team" variant="outline" size="md">
            Meet the Full Team
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
