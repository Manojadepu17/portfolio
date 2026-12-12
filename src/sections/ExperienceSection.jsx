import { motion } from 'framer-motion';
import { FiBriefcase, FiCalendar, FiCheckCircle } from 'react-icons/fi';
import GlassCard from '../components/GlassCard';
import SectionHeading from '../components/SectionHeading';
import { portfolioData } from '../data/portfolio';

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-label="Experience"
      className="bg-slate-100/60 py-20 sm:py-24 dark:bg-slate-900/35"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Internship Experience"
          subtitle="Hands-on engineering roles building AI safety platforms and full-stack web applications."
        />

        <div className="relative pl-8 sm:pl-10">
          {/* Gradient connecting vertical line */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-0.5 rounded-full bg-gradient-to-b from-indigo-500 via-violet-500 to-cyan-500 sm:left-4"
          />

          <div className="space-y-8">
            {portfolioData.experience.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="relative"
              >
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-8 flex h-6 w-6 items-center justify-center rounded-full border-2 border-indigo-500 bg-white shadow-sm sm:-left-9 dark:border-cyan-400 dark:bg-slate-950"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500" />
                </span>

                <GlassCard className="p-6 sm:p-7" shimmer>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        {item.role}
                      </h3>
                      <p className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 dark:text-cyan-300">
                        <FiBriefcase className="h-4 w-4" aria-hidden="true" />
                        {item.organization}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-600 dark:bg-cyan-400/10 dark:text-cyan-300">
                      <FiCalendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {item.date}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {item.responsibilities.map((resp) => (
                      <li
                        key={resp}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                      >
                        <FiCheckCircle
                          className="mt-1 h-4 w-4 shrink-0 text-indigo-500 dark:text-cyan-400"
                          aria-hidden="true"
                        />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
