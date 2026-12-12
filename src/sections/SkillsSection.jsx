import { motion } from 'framer-motion';
import {
  FiCloud,
  FiCode,
  FiDatabase,
  FiLayout,
  FiServer,
  FiShield,
  FiTool,
} from 'react-icons/fi';
import GlassCard from '../components/GlassCard';
import SectionHeading from '../components/SectionHeading';
import { portfolioData } from '../data/portfolio';

const categoryIcons = {
  languages: FiCode,
  frontend: FiLayout,
  backend: FiServer,
  databases: FiDatabase,
  security: FiShield,
  'testing-tools': FiTool,
  deployment: FiCloud,
};

export default function SkillsSection() {
  return (
    <section
      id="skills"
      aria-label="Technical Skills"
      className="bg-slate-100/60 py-20 sm:py-24 dark:bg-slate-900/35"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools & Technologies"
          subtitle="Core languages, frameworks, databases, security practices, and deployment platforms I build with."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioData.skillCategories.map((category, idx) => {
            const Icon = categoryIcons[category.id] || FiCode;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <GlassCard className="h-full p-6" shimmer>
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/15 via-violet-500/15 to-cyan-500/15 text-indigo-600 dark:text-cyan-300">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {category.title}
                    </h3>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-slate-200/90 bg-slate-50/90 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-indigo-400/60 hover:text-indigo-600 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
