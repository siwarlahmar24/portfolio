"use client";

import Image from "next/image";
import { useEffect, useSyncExternalStore } from "react";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { FloatingShapes } from "@/components/FloatingShapes";
import { Navbar } from "@/components/Navbar";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { TechStackBadges } from "@/components/TechStackBadges";
import { PORTFOLIO_CONTENT, type Locale } from "@/data/portfolio";

const STORAGE_KEY = "portfolio-locale";
const LOCALE_EVENT = "portfolio-locale-change";

function subscribeLocale(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LOCALE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LOCALE_EVENT, callback);
  };
}

function getLocaleSnapshot(): Locale {
  const param = new URLSearchParams(window.location.search).get("lang");
  if (param === "en" || param === "fr") return param;
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return saved === "en" ? "en" : "fr";
}

function getServerLocaleSnapshot(): Locale {
  return "fr";
}

const SEO_META: Record<Locale, { title: string; description: string }> = {
  fr: {
    title: "Siwar Lahmar | Développeuse Front-End Senior (Vue, Next)",
    description:
      "Développeuse Front-End Senior (6+ ans) : Vue.js, React, Nuxt, Next.js & TypeScript. CRM, e-commerce et SEO technique / Core Web Vitals.",
  },
  en: {
    title: "Siwar Lahmar | Senior Front-End Developer (Vue, Next)",
    description:
      "Senior Front-End Developer (6+ yrs): Vue.js, React, Nuxt, Next.js & TypeScript. CRMs, e-commerce & technical SEO / Core Web Vitals.",
  },
};

export function PortfolioView() {
  const locale = useSyncExternalStore(
    subscribeLocale,
    getLocaleSnapshot,
    getServerLocaleSnapshot
  );

  function handleLocaleChange(nextLocale: Locale) {
    window.localStorage.setItem(STORAGE_KEY, nextLocale);
    const url = new URL(window.location.href);
    if (nextLocale === "en") {
      url.searchParams.set("lang", "en");
    } else {
      url.searchParams.delete("lang");
    }
    window.history.replaceState(null, "", url.toString());
    window.dispatchEvent(new Event(LOCALE_EVENT));
  }

  const content = PORTFOLIO_CONTENT[locale];
  const { profile, stats, sections, experiences, projects, skillGroups, educations, internships, languages } =
    content;

  useEffect(() => {
    document.documentElement.lang = locale;
    const { title, description } = SEO_META[locale];
    document.title = title;

    const setMeta = (selector: string, contentValue: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute("content", contentValue);
    };

    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);
  }, [locale]);

  return (
    <>
      <FloatingShapes />
      <Navbar
        locale={locale}
        onLocaleChange={handleLocaleChange}
        links={content.nav.links}
        contactCta={content.nav.contactCta}
        menuLabel={content.nav.menuLabel}
      />

      <main className="flex-1 overflow-x-clip">
        {/* Hero / Profil */}
        <section
          id="profil"
          className="bg-grid-pattern relative overflow-hidden border-b border-slate-200/80 py-16 sm:py-24 dark:border-slate-800/80"
        >
          <div
            aria-hidden="true"
            className="animate-float-slow pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-teal-500/15 blur-3xl dark:bg-teal-500/10"
          />
          <div
            aria-hidden="true"
            className="animate-float-slow pointer-events-none absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-cyan-500/15 blur-3xl dark:bg-cyan-500/10"
          />

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-[1.35fr_0.65fr]">
              <div className="animate-fade-up">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-teal-500/30 bg-teal-500/10 px-3.5 py-1 text-xs font-medium text-teal-700 backdrop-blur-sm dark:text-teal-300">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-500" />
                  </span>
                  <span>
                    {profile.availability} · {profile.workMode}
                  </span>
                </div>

                <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
                  {profile.name}
                </h1>
                <p className="mt-2 bg-gradient-to-r from-teal-600 via-cyan-600 to-emerald-600 bg-clip-text text-lg font-bold text-transparent sm:text-xl dark:from-teal-400 dark:via-cyan-400 dark:to-emerald-400">
                  {profile.title}
                </p>
                <TechStackBadges />

                <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                  {profile.bio}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-teal-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-teal-700 hover:shadow-lg hover:shadow-teal-600/30"
                  >
                    {profile.ctaEmail}
                  </a>
                  <a
                    href="#projets"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-500/50 hover:text-teal-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:text-teal-400"
                  >
                    {profile.ctaProjects}
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-500/50 hover:text-teal-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:text-teal-400"
                  >
                    {profile.ctaLinkedin}
                  </a>
                  <a
                    href={profile.cvUrl}
                    download={locale === "en" ? "Siwar-Lahmar-CV-EN.pdf" : "Siwar-Lahmar-CV.pdf"}
                    className="inline-flex items-center gap-2 rounded-lg border border-teal-500/40 bg-teal-500/10 px-4 py-2.5 text-sm font-semibold text-teal-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-500 hover:bg-teal-500/20 dark:text-teal-300"
                  >
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.75}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
                      />
                    </svg>
                    <span>{profile.ctaCv}</span>
                  </a>
                </div>
              </div>

              <div className="animate-fade-up flex justify-center lg:justify-end">
                <div className="group relative">
                  <div className="animate-float-slow absolute -inset-4 rounded-3xl bg-gradient-to-tr from-teal-500/25 via-cyan-500/15 to-transparent blur-xl transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-2 shadow-xl transition-transform duration-500 group-hover:scale-[1.02] dark:border-slate-800 dark:bg-slate-900">
                    <Image
                      src={profile.photo}
                      alt={profile.name}
                      width={320}
                      height={320}
                      priority
                      className="h-64 w-64 rounded-2xl object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] sm:h-72 sm:w-72"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((stat, idx) => (
                <Reveal key={stat.label} delay={idx * 70}>
                  <div className="group rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-500/40 hover:shadow-md hover:shadow-teal-500/5 dark:border-slate-800 dark:bg-slate-900/90">
                    <p className="text-2xl font-bold tracking-tight text-slate-900 transition-colors group-hover:text-teal-600 dark:text-white dark:group-hover:text-teal-400">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                      {stat.label}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Expérience */}
        <section id="experience" className="py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <SectionHeading
                eyebrow={sections.experience.eyebrow}
                title={sections.experience.title}
                description={sections.experience.description}
              />
            </Reveal>

            <div className="relative ml-2 space-y-8 border-l-2 border-slate-200 pl-6 sm:ml-0 sm:pl-8 dark:border-slate-800">
              {experiences.map((exp, idx) => (
                <Reveal key={`${exp.company}-${exp.period}`} delay={idx * 100}>
                  <article className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-teal-500/40 hover:shadow-lg hover:shadow-teal-500/5 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[33px] top-8 h-3.5 w-3.5 rounded-full border-2 border-white sm:-left-[41px] dark:border-slate-950 ${
                        exp.current
                          ? "bg-teal-500 ring-4 ring-teal-500/20"
                          : "bg-slate-400 dark:bg-slate-600"
                      }`}
                    />

                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5 dark:border-slate-800">
                      <div>
                        <div className="flex items-center gap-2.5">
                          <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                            {exp.role}
                          </h3>
                          {exp.current ? (
                            <span className="rounded-full bg-teal-500/10 px-2.5 py-0.5 text-xs font-semibold text-teal-600 dark:text-teal-400">
                              {sections.experience.currentBadge}
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-1 text-sm font-medium text-teal-600 dark:text-teal-400">
                          {exp.company} · {exp.location}
                        </p>
                        {exp.companyNote ? (
                          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                            {exp.companyNote}
                          </p>
                        ) : null}
                      </div>
                      <span className="rounded-lg bg-slate-100 px-3 py-1 font-mono text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        {exp.period}
                      </span>
                    </div>

                    <ul className="mt-6 space-y-4">
                      {exp.highlights.map((item) => (
                        <li
                          key={item.title}
                          className="flex gap-3 text-sm leading-relaxed"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
                          <p className="break-words text-slate-600 dark:text-slate-300">
                            <strong className="font-semibold text-slate-900 dark:text-white">
                              {item.title} :{" "}
                            </strong>
                            {item.description}
                          </p>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {exp.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 transition-colors hover:border-teal-500/40 hover:text-teal-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:text-teal-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Projets */}
        <section
          id="projets"
          className="border-y border-slate-200/80 bg-slate-50/45 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-slate-950/35"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <SectionHeading
                eyebrow={sections.projects.eyebrow}
                title={sections.projects.title}
                description={sections.projects.description}
              />
            </Reveal>

            <div className="grid gap-6 md:grid-cols-2">
              {projects.map((project, idx) => (
                <Reveal key={project.title} delay={idx * 80} className="flex">
                  <article className="group relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-500/40 hover:shadow-xl hover:shadow-teal-500/10 dark:border-slate-800 dark:bg-slate-900">
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-teal-500 to-cyan-500 transition-transform duration-300 group-hover:scale-x-100"
                    />
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs font-medium uppercase tracking-wider text-teal-600 dark:text-teal-400">
                          {project.category}
                        </span>
                        {project.links?.length ? (
                          <div className="flex flex-wrap items-center gap-3">
                            {project.links.map((link) => (
                              <a
                                key={link.url}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-mono text-xs text-slate-500 underline-offset-4 transition-colors hover:text-teal-600 hover:underline dark:text-slate-400 dark:hover:text-teal-400"
                              >
                                {link.label} ↗
                              </a>
                            ))}
                          </div>
                        ) : null}
                      </div>
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-bold text-slate-900 transition-colors group-hover:text-teal-600 dark:text-white dark:group-hover:text-teal-400">
                          {project.title}
                        </h3>
                        {project.status ? (
                          <span className="rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-700 dark:text-amber-300">
                            {project.status}
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {project.summary}
                      </p>

                      <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                        {project.impact.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400"
                          >
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-teal-500" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-teal-500/10 px-2.5 py-1 font-mono text-xs font-medium text-teal-700 dark:text-teal-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Compétences */}
        <section id="competences" className="py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <SectionHeading
                eyebrow={sections.skills.eyebrow}
                title={sections.skills.title}
                description={sections.skills.description}
              />
            </Reveal>

            <div className="grid gap-6 sm:grid-cols-2">
              {skillGroups.map((group, idx) => (
                <Reveal key={group.title} delay={idx * 80}>
                  <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-teal-500/40 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {group.title}
                    </h3>
                    {group.note ? (
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        {group.note}
                      </p>
                    ) : null}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-500/50 hover:bg-teal-500/10 hover:text-teal-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:text-teal-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Formation & Langues */}
        <section
          id="formation"
          className="border-y border-slate-200/80 bg-slate-50/45 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-slate-950/35"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <SectionHeading
                eyebrow={sections.education.eyebrow}
                title={sections.education.title}
              />
            </Reveal>

            <div className="grid gap-8 lg:grid-cols-2">
              <Reveal delay={60}>
                <div className="space-y-4">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {sections.education.degreesTitle}
                  </h3>
                  {educations.map((edu) => (
                    <div
                      key={edu.degree}
                      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-teal-500/40 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs text-teal-600 dark:text-teal-400">
                          {edu.school} · {edu.period}
                        </span>
                        {edu.honors ? (
                          <span className="rounded-full bg-teal-500/10 px-2.5 py-0.5 text-xs font-medium text-teal-700 dark:text-teal-300">
                            {edu.honors}
                          </span>
                        ) : null}
                      </div>
                      <h4 className="mt-2 text-base font-bold text-slate-900 dark:text-white">
                        {edu.degree}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {edu.details}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={140}>
                <div>
                  <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {sections.education.internshipsTitle}
                  </h3>
                  <div className="relative space-y-5 pl-16 sm:pl-20">
                    {/* Vertical timeline graph rail */}
                    <div
                      aria-hidden="true"
                      className="absolute bottom-6 left-6 top-4 w-0.5 bg-gradient-to-b from-teal-500 via-cyan-500 to-slate-300 sm:left-7 dark:to-slate-700"
                    />
                    {internships.map((intern, idx) => (
                      <div
                        key={`${intern.title}-${intern.year}`}
                        className="group relative rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-teal-500/40 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
                      >
                        {/* Year node on the timeline graph */}
                        <span
                          className={`absolute -left-16 top-5 flex h-8 w-12 items-center justify-center rounded-full border font-mono text-xs font-bold shadow-xs transition-transform duration-300 group-hover:scale-105 sm:-left-20 sm:w-14 ${
                            idx === 0
                              ? "border-teal-500 bg-teal-600 text-white shadow-teal-500/25"
                              : "border-teal-500/40 bg-white text-teal-700 dark:bg-slate-900 dark:text-teal-300"
                          }`}
                        >
                          {intern.year}
                        </span>
                        {/* Horizontal connector from node to card */}
                        <span
                          aria-hidden="true"
                          className="absolute -left-4 top-9 h-0.5 w-4 bg-teal-500/40 sm:-left-6 sm:w-6"
                        />

                        <p className="font-mono text-xs font-medium text-teal-600 dark:text-teal-400">
                          {intern.company}
                        </p>
                        <h4 className="mt-1 text-sm font-bold text-slate-900 transition-colors group-hover:text-teal-600 dark:text-white dark:group-hover:text-teal-400">
                          {intern.title}
                        </h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          {intern.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={200}>
              <div className="mt-10">
                <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {sections.education.languagesTitle}
                </h3>
                <div className="grid gap-4 sm:grid-cols-3">
                  {languages.map((lang) => (
                    <div
                      key={lang.name}
                      className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm transition-all duration-300 hover:border-teal-500/40 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
                    >
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        {lang.name}
                      </p>
                      <span className="rounded-full bg-teal-500/10 px-3 py-1 text-xs font-medium text-teal-700 dark:text-teal-300">
                        {lang.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-12 dark:border-slate-800 dark:bg-slate-900">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-teal-500/10 blur-3xl"
                />
                <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-widest text-teal-600 dark:text-teal-400">
                      {sections.contact.eyebrow}
                    </p>
                    <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                      {sections.contact.title}
                    </h2>
                    <p className="mt-3 max-w-xl text-base text-slate-600 dark:text-slate-300">
                      {sections.contact.description}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <a
                        href={`mailto:${profile.email}`}
                        className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-teal-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-teal-700"
                      >
                        {sections.contact.sendEmail}
                      </a>
                      <CopyEmailButton
                        email={profile.email}
                        label={sections.contact.copyEmail}
                        copiedLabel={sections.contact.copiedEmail}
                      />
                      <a
                        href={profile.cvUrl}
                        download={locale === "en" ? "Siwar-Lahmar-CV-EN.pdf" : "Siwar-Lahmar-CV.pdf"}
                        className="inline-flex items-center gap-2 rounded-lg border border-teal-500/40 bg-teal-500/10 px-4 py-2.5 text-sm font-semibold text-teal-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-500 hover:bg-teal-500/20 dark:text-teal-300"
                      >
                        {profile.ctaCv}
                      </a>
                    </div>
                  </div>

                  <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm dark:border-slate-800 dark:bg-slate-950">
                    <div>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {sections.contact.emailLabel}
                      </p>
                      <a
                        href={`mailto:${profile.email}`}
                        className="break-all font-medium text-slate-900 hover:text-teal-600 dark:text-slate-100 dark:hover:text-teal-400"
                      >
                        {profile.email}
                      </a>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {sections.contact.phoneLabel}
                      </p>
                      <a
                        href={profile.phoneHref}
                        className="font-medium text-slate-900 hover:text-teal-600 dark:text-slate-100 dark:hover:text-teal-400"
                      >
                        {profile.phone}
                      </a>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {sections.contact.locationLabel}
                      </p>
                      <p className="font-medium text-slate-900 dark:text-slate-100">
                        {profile.location}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {sections.contact.linkedinLabel}
                      </p>
                      <a
                        href={profile.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="break-all font-medium text-teal-600 hover:underline dark:text-teal-400"
                      >
                        {profile.linkedinLabel}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200/80 py-6 text-center text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {content.footer}
        </div>
      </footer>
    </>
  );
}
