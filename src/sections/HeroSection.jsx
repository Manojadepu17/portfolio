import { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import {
  FiArrowDown,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMapPin,
} from 'react-icons/fi';
import { portfolioData } from '../data/portfolio';

const ParticleBackground = lazy(() => import('../components/ParticleBackground'));

export default function HeroSection({ theme }) {
  const { personal, social } = portfolioData;

  const scrollToProjects = (e) => {
    e.preventDefault();
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      aria-label="Hero section"
      className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden py-16 sm:py-24"
    >
      {/* Animated gradient backdrop */}
      <div
        aria-hidden="true"
        className="animate-gradient-bg pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-violet-500/10 to-cyan-500/10 dark:from-indigo-950/60 dark:via-slate-950 dark:to-cyan-950/50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl dark:bg-indigo-500/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl dark:bg-cyan-500/15"
      />

      {/* Lazy-loaded tsParticles */}
      <Suspense fallback={null}>
        <ParticleBackground theme={theme} />
      </Suspense>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 24 }}
            className="text-center lg:col-span-8 lg:text-left"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-500/25 bg-white/75 px-4 py-1.5 text-xs font-semibold text-indigo-700 shadow-sm backdrop-blur-md dark:border-cyan-400/25 dark:bg-slate-900/75 dark:text-cyan-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {personal.availability}
            </div>

            <p className="text-sm font-semibold tracking-widest text-indigo-600 uppercase dark:text-cyan-400">
              {personal.role}
            </p>

            <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 bg-clip-text text-transparent dark:from-indigo-400 dark:via-violet-400 dark:to-cyan-300">
                {personal.name}
              </span>
            </h1>

            <div className="mt-4 flex min-h-[2.25rem] items-center justify-center text-xl font-semibold text-slate-700 sm:text-2xl lg:justify-start dark:text-slate-200">
              <TypeAnimation
                sequence={personal.typingTitles}
                wrapper="span"
                speed={52}
                repeat={Infinity}
                aria-label="Full-Stack Developer, MERN Stack Developer, AI Application Builder"
              />
            </div>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg lg:mx-0 dark:text-slate-300">
              {personal.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <a
                href="#projects"
                onClick={scrollToProjects}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-500/30"
              >
                View Projects
                <FiArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>

              {personal.resumeUrl && (
                <a
                  href={personal.resumeUrl}
                  download
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-sm backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
                >
                  <FiDownload className="h-4 w-4" aria-hidden="true" />
                  Download Resume
                </a>
              )}

              <div className="flex items-center gap-2.5">
                <a
                  href={social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-300/90 bg-white/80 text-slate-700 shadow-sm backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
                >
                  <FiGithub className="h-5 w-5" />
                </a>
                <a
                  href={social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-300/90 bg-white/80 text-slate-700 shadow-sm backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
                >
                  <FiLinkedin className="h-5 w-5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Avatar / Profile Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 22, delay: 0.1 }}
            className="flex justify-center lg:col-span-4"
          >
            <div className="group relative w-full max-w-xs">
              <div
                aria-hidden="true"
                className="animate-gradient-bg absolute -inset-1 rounded-3xl bg-gradient-to-tr from-indigo-500 via-violet-500 to-cyan-500 opacity-55 blur-lg transition-opacity duration-500 group-hover:opacity-80"
              />
              <div className="relative flex flex-col items-center rounded-3xl border border-slate-200/90 bg-white/90 p-6 shadow-2xl backdrop-blur-xl transition-transform duration-300 group-hover:-translate-y-1 dark:border-slate-700/80 dark:bg-slate-900/90">
                <div className="relative rounded-2xl bg-gradient-to-tr from-indigo-500 via-violet-500 to-cyan-500 p-1 shadow-lg">
                  {personal.profileImage ? (
                    <img
                      src={personal.profileImage}
                      alt={personal.name}
                      className="h-52 w-52 rounded-[14px] bg-slate-100 object-cover object-top sm:h-56 sm:w-56 dark:bg-slate-800"
                    />
                  ) : (
                    <div
                      aria-label={`${personal.name} monogram avatar`}
                      className="flex h-52 w-52 items-center justify-center rounded-[14px] bg-gradient-to-br from-indigo-600 via-violet-600 to-cyan-500 text-5xl font-extrabold tracking-tight text-white sm:h-56 sm:w-56"
                    >
                      {personal.initials}
                    </div>
                  )}
                  <span
                    title="Available for opportunities"
                    className="absolute right-3 bottom-3 flex h-4 w-4 items-center justify-center rounded-full bg-white shadow dark:bg-slate-900"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  </span>
                </div>

                <div className="mt-5 w-full text-center">
                  <p className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                    {personal.name}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-indigo-600 dark:text-cyan-300">
                    Full-Stack &amp; AI Developer
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <FiMapPin className="h-3.5 w-3.5 text-indigo-500 dark:text-cyan-400" aria-hidden="true" />
                    {personal.location}
                  </p>

                  <div className="mt-4 flex flex-wrap justify-center gap-1.5 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                    {['MERN Stack', 'Python & AI', 'B.Tech IT'].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-indigo-500/20 bg-indigo-500/10 px-2.5 py-1 text-[11px] font-semibold text-indigo-700 dark:border-cyan-400/20 dark:bg-cyan-400/10 dark:text-cyan-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
