import { motion } from 'framer-motion';
import { FiMoon, FiSun } from 'react-icons/fi';

export default function ThemeToggle({ theme, toggleTheme }) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-700 shadow-sm backdrop-blur-sm transition-colors hover:border-indigo-500/50 hover:text-indigo-600 dark:border-slate-700/80 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
    >
      <motion.span
        key={theme}
        initial={{ scale: 0.7, rotate: -30, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 320, damping: 20 }}
        className="flex items-center justify-center"
      >
        {isDark ? <FiSun className="h-5 w-5" /> : <FiMoon className="h-5 w-5" />}
      </motion.span>
    </button>
  );
}
