import { motion } from 'framer-motion';
import { FiTarget, FiUser } from 'react-icons/fi';
import GlassCard from '../components/GlassCard';
import SectionHeading from '../components/SectionHeading';
import { portfolioData } from '../data/portfolio';

export default function AboutSection() {
  const { about } = portfolioData;

  return (
    <section id="about" aria-label="About Me" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering Reliable Software & Applied AI"
          subtitle="Focused on clean architecture, secure backend APIs, and intuitive user interfaces."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="grid gap-6 lg:grid-cols-12"
        >
          <GlassCard className="p-6 sm:p-8 lg:col-span-8" shimmer>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:bg-cyan-400/10 dark:text-cyan-300">
                <FiTarget className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Career Objective
              </h3>
            </div>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {about.careerObjective}
            </p>
          </GlassCard>

          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1">
            {about.highlights.map((item) => (
              <GlassCard key={item.label} className="flex items-center gap-4 p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/15 via-violet-500/15 to-cyan-500/15 text-indigo-600 dark:text-cyan-300">
                  <FiUser className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-slate-900 dark:text-white">
                    {item.value}
                  </p>
                </div>
              </GlassCard>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
