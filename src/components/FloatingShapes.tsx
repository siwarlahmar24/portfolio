export function FloatingShapes() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Large soft circles */}
      <div className="animate-drift-a absolute -top-36 -left-24 h-64 w-64 rounded-full bg-teal-500/12 dark:bg-teal-400/10" />
      <div className="animate-drift-b absolute top-[38%] -right-20 h-80 w-80 rounded-full bg-cyan-500/10 dark:bg-cyan-400/8" />
      <div className="animate-drift-a absolute -bottom-24 left-[42%] h-72 w-72 rounded-full bg-slate-400/12 dark:bg-slate-600/12" />
      <div className="animate-drift-b absolute bottom-[18%] left-[6%] h-44 w-44 rounded-full bg-teal-500/12 dark:bg-teal-400/10" />

      {/* Floating rounded squares */}
      <div className="animate-drift-b absolute left-[5%] top-[22%] h-10 w-10 rounded-xl border border-teal-500/25 bg-gradient-to-br from-teal-500/15 to-cyan-500/5 shadow-xs dark:border-teal-400/20" />
      <div className="animate-drift-a absolute right-[8%] top-[16%] h-14 w-14 rounded-2xl border border-slate-300/60 bg-gradient-to-br from-slate-200/70 to-white/40 shadow-xs dark:border-slate-700/60 dark:from-slate-800/60 dark:to-slate-900/30" />
      <div className="animate-drift-a absolute left-[3%] bottom-[34%] h-16 w-16 rounded-2xl border border-teal-500/20 bg-gradient-to-br from-teal-500/10 to-transparent dark:border-teal-400/15" />
      <div className="animate-drift-b absolute right-[10%] bottom-[26%] h-11 w-11 rounded-xl border border-cyan-500/25 bg-gradient-to-br from-cyan-500/15 to-transparent dark:border-cyan-400/20" />

      {/* Subtle outline rings */}
      <div className="animate-drift-b absolute right-[5%] top-[24%] h-16 w-16 rounded-full border border-slate-300/50 dark:border-slate-700/50" />
      <div className="animate-drift-a absolute right-[16%] bottom-[12%] h-12 w-12 rounded-full border border-teal-500/25 dark:border-teal-400/20" />
    </div>
  );
}
