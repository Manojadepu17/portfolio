import { motion } from 'framer-motion';
import {
  FiArrowUpRight,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
} from 'react-icons/fi';
import GlassCard from '../components/GlassCard';
import SectionHeading from '../components/SectionHeading';
import { portfolioData } from '../data/portfolio';

export default function ContactSection() {
  const { personal, social } = portfolioData;

  const contactItems = [
    {
      id: 'email',
      label: 'Email',
      value: social.email,
      hint: 'Open mail client',
      href: `mailto:${social.email}`,
      icon: FiMail,
      external: false,
      accent:
        'group-hover:bg-indigo-600 group-hover:text-white dark:group-hover:bg-indigo-500',
    },
    {
      id: 'phone',
      label: 'Phone',
      value: social.phone,
      hint: 'Click to call',
      href: social.phoneHref,
      icon: FiPhone,
      external: false,
      accent:
        'group-hover:bg-violet-600 group-hover:text-white dark:group-hover:bg-violet-500',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'in/manoj-adepu-4a32a2206',
      hint: 'Connect professionally',
      href: social.linkedin,
      icon: FiLinkedin,
      external: true,
      accent:
        'group-hover:bg-sky-600 group-hover:text-white dark:group-hover:bg-cyan-500',
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'github.com/Manojadepu17',
      hint: 'Explore repositories',
      href: social.github,
      icon: FiGithub,
      external: true,
      accent:
        'group-hover:bg-slate-900 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-slate-900',
    },
  ];

  return (
    <section id="contact" aria-label="Contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Get In Touch"
          subtitle="Open to software engineering, full-stack, and AI development roles. Reach out directly through any channel below."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Direct Availability & Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <GlassCard className="flex h-full flex-col justify-between p-7 sm:p-8" shimmer>
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  Available for Opportunities
                </div>

                <h3 className="mt-5 text-2xl font-bold text-slate-900 dark:text-white">
                  Let&apos;s Connect
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                  Looking for a developer who ships clean MERN stack apps and applied AI systems? Send a message or schedule a quick call.
                </p>

                <div className="mt-6 space-y-3 border-t border-slate-200/80 pt-5 text-sm dark:border-slate-800">
                  <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                    <FiMapPin className="h-4 w-4 shrink-0 text-indigo-600 dark:text-cyan-400" aria-hidden="true" />
                    <span>{personal.location}</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                    <FiMail className="h-4 w-4 shrink-0 text-indigo-600 dark:text-cyan-400" aria-hidden="true" />
                    <span className="break-all">{social.email}</span>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={`mailto:${social.email}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition-transform hover:-translate-y-0.5"
                >
                  <FiMail className="h-4 w-4" aria-hidden="true" />
                  Email Me
                </a>
                <a
                  href={social.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
                >
                  <FiPhone className="h-4 w-4" aria-hidden="true" />
                  Call
                </a>
              </div>
            </GlassCard>
          </motion.div>

          {/* Right: Interactive Contact Channels */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {contactItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.a
                  key={item.id}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white/85 p-6 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/10 dark:border-slate-800/90 dark:bg-slate-900/75 dark:hover:border-cyan-400/50 dark:hover:shadow-cyan-500/10"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 transition-colors duration-300 dark:bg-cyan-400/10 dark:text-cyan-300 ${item.accent}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <FiArrowUpRight
                      className="h-5 w-5 text-slate-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-600 dark:group-hover:text-cyan-300"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="mt-5">
                    <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                      {item.label}
                    </p>
                    <p className="mt-1 break-all text-sm font-bold text-slate-900 dark:text-white">
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {item.hint}
                    </p>
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
