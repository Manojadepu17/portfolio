import { motion } from 'framer-motion';
import { FiBookOpen, FiCalendar } from 'react-icons/fi';
import GlassCard from '../components/GlassCard';
import SectionHeading from '../components/SectionHeading';
import { portfolioData } from '../data/portfolio';

export default function EducationSection() {
  return (
    <section id="education" aria-label="Education" className="py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic Background"
          subtitle="Structured academic foundation in Information Technology, Mathematics, Physics, and Computer Science."
        />

        <div className="relative pl-8 sm:pl-10">
          {/* Connecting line */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-0.5 rounded-full bg-gradient-to-b from-indigo-500 via-violet-500 to-cyan-500 sm:left-4"
          />

          <div className="space-y-6">
            {portfolioData.education.map((edu, idx) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative"
              >
                {/* Animated pulse dot */}
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-8 flex h-6 w-6 items-center justify-center sm:-left-9"
                >
                  {edu.current && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-60 dark:bg-cyan-400" />
                  )}
                  <span className="relative flex h-4 w-4 items-center justify-center rounded-full border-2 border-indigo-500 bg-white dark:border-cyan-400 dark:bg-slate-950">
                    <span className="h-2 w-2 rounded-full bg-indigo-500 dark:bg-cyan-400" />
                  </span>
                </span>

                <GlassCard className="p-6" shimmer>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                        <FiBookOpen
                          className="h-4 w-4 text-indigo-500 dark:text-cyan-400"
                          aria-hidden="true"
                        />
                        {edu.institution}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-600 dark:bg-cyan-400/10 dark:text-cyan-300">
                      <FiCalendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {edu.period}
                    </span>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
