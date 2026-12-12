import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { portfolioData } from '../data/portfolio';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const { personal, social } = portfolioData;

  return (
    <footer className="border-t border-slate-200/80 bg-white/60 py-8 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">
            {personal.name}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            © {CURRENT_YEAR} {personal.name}. Built with React, Tailwind CSS &amp; Framer Motion.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${social.email}`}
            aria-label="Send email"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-indigo-500/50 hover:text-indigo-600 dark:border-slate-800 dark:text-slate-400 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
          >
            <FiMail className="h-4 w-4" />
          </a>
          <a
            href={social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-indigo-500/50 hover:text-indigo-600 dark:border-slate-800 dark:text-slate-400 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
          >
            <FiGithub className="h-4 w-4" />
          </a>
          <a
            href={social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-indigo-500/50 hover:text-indigo-600 dark:border-slate-800 dark:text-slate-400 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
          >
            <FiLinkedin className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
