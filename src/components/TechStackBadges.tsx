export function TechStackBadges() {
  return (
    <div className="mt-3 flex flex-wrap items-center gap-2">
      {/* Vue.js */}
      <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200/90 bg-white/85 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 shadow-xs transition hover:border-emerald-500/50 dark:border-slate-800 dark:bg-slate-900/85 dark:text-slate-200">
        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#41B883" d="M2 3h4l6 10.4L18 3h4L12 21 2 3z" />
          <path fill="#34495E" d="M6 3h3.6L12 7.2 14.4 3H18l-6 10.4L6 3z" />
        </svg>
        <span>Vue.js</span>
      </span>

      {/* React */}
      <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200/90 bg-white/85 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 shadow-xs transition hover:border-cyan-500/50 dark:border-slate-800 dark:bg-slate-900/85 dark:text-slate-200">
        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#06B6D4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#06B6D4" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="#06B6D4"
            strokeWidth="1.4"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="#06B6D4"
            strokeWidth="1.4"
            transform="rotate(120 12 12)"
          />
        </svg>
        <span>React</span>
      </span>

      {/* Nuxt */}
      <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200/90 bg-white/85 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 shadow-xs transition hover:border-emerald-500/50 dark:border-slate-800 dark:bg-slate-900/85 dark:text-slate-200">
        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#00DC82"
            d="M13.3 4.5a1.5 1.5 0 0 0-2.6 0L2.3 18.7A1.5 1.5 0 0 0 3.6 21h5.6a1.5 1.5 0 0 0 1.3-.75l3.8-6.6 3.8 6.6a1.5 1.5 0 0 0 1.3.75h1.1a1.5 1.5 0 0 0 1.3-2.25L13.3 4.5z"
          />
        </svg>
        <span>Nuxt</span>
      </span>

      {/* Next.js */}
      <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200/90 bg-white/85 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 shadow-xs transition hover:border-slate-500/50 dark:border-slate-800 dark:bg-slate-900/85 dark:text-slate-200">
        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" className="fill-slate-900 dark:fill-white" />
          <path
            d="M9 16V8l7.5 9.8M15 8v5"
            className="stroke-white dark:stroke-slate-900"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
        <span>Next.js</span>
      </span>

      {/* TypeScript */}
      <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200/90 bg-white/85 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 shadow-xs transition hover:border-blue-500/50 dark:border-slate-800 dark:bg-slate-900/85 dark:text-slate-200">
        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="3" fill="#3178C6" />
          <path
            fill="#FFFFFF"
            d="M11.6 11.4H9.4V18H7.8v-6.6H5.6V10h6v1.4zm2.9 6.7c-.9 0-1.6-.2-2.2-.6v-1.5c.6.5 1.3.7 2 .7.8 0 1.2-.3 1.2-.8 0-.4-.3-.7-1.2-1-1.3-.5-2-1.1-2-2.2 0-1.3 1-2.2 2.6-2.2.8 0 1.5.2 2 .4v1.4c-.5-.3-1.1-.5-1.8-.5-.7 0-1.1.3-1.1.7 0 .5.4.7 1.3 1.1 1.3.5 1.9 1.1 1.9 2.2 0 1.4-1 2.3-2.7 2.3z"
          />
        </svg>
        <span>TypeScript</span>
      </span>

      {/* JavaScript */}
      <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200/90 bg-white/85 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 shadow-xs transition hover:border-amber-500/50 dark:border-slate-800 dark:bg-slate-900/85 dark:text-slate-200">
        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="3" fill="#F7DF1E" />
          <path
            fill="#0F172A"
            d="M13.4 17.8c.5.8 1.1 1.4 2.2 1.4.9 0 1.5-.4 1.5-1.1 0-.8-.6-1-1.6-1.5l-.6-.2c-1.6-.7-2.7-1.5-2.7-3.3 0-1.6 1.3-2.9 3.2-2.9 1.4 0 2.4.5 3.1 1.7l-1.7 1.1c-.4-.7-.8-.9-1.4-.9-.7 0-1.1.4-1.1.9 0 .7.4.9 1.4 1.3l.6.2c1.9.8 3 1.6 3 3.5 0 2-1.6 3.1-3.7 3.1-2.1 0-3.4-1-4.1-2.3l2-1zm-6.5.2c.3.6.7 1.1 1.4 1.1.7 0 1.2-.3 1.2-1.4v-7.3h2.1v7.4c0 2.2-1.3 3.2-3.2 3.2-1.7 0-2.7-.9-3.2-2l1.7-1z"
          />
        </svg>
        <span>JavaScript</span>
      </span>
    </div>
  );
}
