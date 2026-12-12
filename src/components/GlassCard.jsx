export default function GlassCard({
  children,
  className = '',
  hover = true,
  shimmer = false,
  ...props
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white/75 shadow-sm backdrop-blur-md transition-all duration-300 dark:border-slate-800/80 dark:bg-slate-900/65 dark:shadow-slate-950/50 ${
        hover
          ? 'hover:-translate-y-1 hover:border-indigo-500/40 hover:shadow-lg hover:shadow-indigo-500/10 dark:hover:border-cyan-400/40 dark:hover:shadow-cyan-500/10'
          : ''
      } ${shimmer ? 'shimmer-overlay' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
