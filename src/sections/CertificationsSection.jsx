import { motion } from 'framer-motion';
import { FiAward, FiCalendar } from 'react-icons/fi';
import GlassCard from '../components/GlassCard';
import SectionHeading from '../components/SectionHeading';
import { portfolioData } from '../data/portfolio';

export default function CertificationsSection() {
  return (
    <section
      id="certifications"
      aria-label="Certifications"
      className="bg-slate-100/60 py-20 sm:py-24 dark:bg-slate-900/35"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Certifications"
          title="Verified Credentials"
          subtitle="Industry-recognized certifications in enterprise data foundations, agentic AI, and generative AI."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {portfolioData.certifications.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
            >
              <GlassCard className="flex h-full flex-col justify-between p-6" shimmer>
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/15 via-violet-500/15 to-cyan-500/15 text-indigo-600 dark:text-cyan-300">
                      <FiAward className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-600 dark:bg-cyan-400/10 dark:text-cyan-300">
                      <FiCalendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {cert.date}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold leading-snug text-slate-900 dark:text-white">
                    {cert.title}
                  </h3>
                </div>

                <p className="mt-4 border-t border-slate-200/70 pt-3 text-xs font-semibold tracking-wider text-slate-500 uppercase dark:border-slate-800 dark:text-slate-400">
                  Issued by {cert.issuer}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
