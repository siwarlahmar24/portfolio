import Image from "next/image";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { Navbar } from "@/components/Navbar";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import {
  EDUCATIONS,
  EXPERIENCES,
  INTERNSHIPS,
  LANGUAGES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  STATS,
} from "@/data/portfolio";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  jobTitle: PROFILE.title,
  description: PROFILE.bio,
  email: `mailto:${PROFILE.email}`,
  telephone: PROFILE.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Teboulba, Monastir",
    addressCountry: "TN",
  },
  sameAs: [PROFILE.linkedin],
  knowsAbout: [
    "Vue.js",
    "Nuxt",
    "Next.js",
    "TypeScript",
    "SEO",
    "Core Web Vitals",
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      <Navbar />

      <main className="flex-1 overflow-x-clip">
        {/* Hero / Profil */}
        <section
          id="profil"
          className="bg-grid-pattern relative overflow-hidden border-b border-slate-200/80 py-16 sm:py-24 dark:border-slate-800/80"
        >
          {/* Ambient decorative glows */}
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
                  <span>{PROFILE.availability} · Remote / Hybride</span>
                </div>

                <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
                  {PROFILE.name}
                </h1>
                <p className="mt-2 bg-gradient-to-r from-teal-600 via-cyan-600 to-emerald-600 bg-clip-text text-lg font-bold text-transparent sm:text-xl dark:from-teal-400 dark:via-cyan-400 dark:to-emerald-400">
                  {PROFILE.title}
                </p>
                <p className="mt-1 font-mono text-sm text-slate-500 dark:text-slate-400">
                  {PROFILE.subtitle}
                </p>

                <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                  {PROFILE.bio}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-teal-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-teal-700 hover:shadow-lg hover:shadow-teal-600/30"
                  >
                    Me contacter
                  </a>
                  <a
                    href="#projets"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-500/50 hover:text-teal-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:text-teal-400"
                  >
                    Voir les projets
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-500/50 hover:text-teal-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:text-teal-400"
                  >
                    LinkedIn ↗
                  </a>
                </div>
              </div>

              <div className="animate-fade-up flex justify-center lg:justify-end">
                <div className="group relative">
                  <div className="animate-float-slow absolute -inset-4 rounded-3xl bg-gradient-to-tr from-teal-500/25 via-cyan-500/15 to-transparent blur-xl transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-2 shadow-xl transition-transform duration-500 group-hover:scale-[1.02] dark:border-slate-800 dark:bg-slate-900">
                    <Image
                      src={PROFILE.photo}
                      alt={PROFILE.name}
                      width={320}
                      height={320}
                      priority
                      className="h-64 w-64 rounded-2xl object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] sm:h-72 sm:w-72"
                    />
                  </div>
                  <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-slate-200 bg-white/95 px-3.5 py-1 font-mono text-xs font-medium text-slate-700 shadow-md backdrop-blur-sm dark:border-slate-700 dark:bg-slate-900/95 dark:text-teal-300">
                    6+ ans · Vue · Nuxt · Next.js
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {STATS.map((stat, idx) => (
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
                eyebrow="Parcours"
                title="Expérience professionnelle"
                description="Plus de 6 ans à concevoir, migrer et optimiser des applications web métier, CRM et plateformes e-commerce."
              />
            </Reveal>

            <div className="relative ml-2 space-y-8 border-l-2 border-slate-200 pl-6 sm:ml-0 sm:pl-8 dark:border-slate-800">
              {EXPERIENCES.map((exp, idx) => (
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
                              Actuel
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
          className="border-y border-slate-200/80 bg-slate-50/70 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-slate-950/50"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <SectionHeading
                eyebrow="Réalisations"
                title="Projets clés"
                description="Sélection de projets livrés en production : architectures headless, CRM temps réel et e-commerce."
              />
            </Reveal>

            <div className="grid gap-6 md:grid-cols-2">
              {PROJECTS.map((project, idx) => (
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
                eyebrow="Expertise"
                title="Compétences techniques"
                description="Un socle front-end solide complété par une maîtrise avancée du SEO technique, de la performance web et de l'intégration d'API."
              />
            </Reveal>

            <div className="grid gap-6 sm:grid-cols-2">
              {SKILL_GROUPS.map((group, idx) => (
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
          className="border-y border-slate-200/80 bg-slate-50/70 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-slate-950/50"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <SectionHeading
                eyebrow="Académique"
                title="Formation, stages & langues"
              />
            </Reveal>

            <div className="grid gap-8 lg:grid-cols-2">
              <Reveal delay={60}>
                <div className="space-y-5">
                  <h3 className="text-sm font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Diplômes
                  </h3>
                  {EDUCATIONS.map((edu) => (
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
                      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                        {edu.details}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={140}>
                <div className="space-y-5">
                  <h3 className="text-sm font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Stages & Langues
                  </h3>
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-teal-500/40 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
                    <ul className="space-y-4">
                      {INTERNSHIPS.map((intern) => (
                        <li
                          key={`${intern.title}-${intern.year}`}
                          className="border-b border-slate-100 pb-4 last:border-none last:pb-0 dark:border-slate-800"
                        >
                          <p className="text-sm font-semibold text-slate-900 dark:text-white">
                            {intern.title}{" "}
                            <span className="font-normal text-teal-600 dark:text-teal-400">
                              · {intern.company} ({intern.year})
                            </span>
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                            {intern.description}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-teal-500/40 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      Langues
                    </h4>
                    <div className="mt-3 grid gap-3 sm:grid-cols-3">
                      {LANGUAGES.map((lang) => (
                        <div
                          key={lang.name}
                          className="rounded-xl bg-slate-50 p-3 transition-colors hover:bg-teal-500/10 dark:bg-slate-950"
                        >
                          <p className="text-sm font-semibold text-slate-900 dark:text-white">
                            {lang.name}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                            {lang.level}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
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
                      Contact
                    </p>
                    <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                      Discutons de votre prochain projet
                    </h2>
                    <p className="mt-3 max-w-xl text-base text-slate-600 dark:text-slate-300">
                      Disponible pour des postes Front-End Senior (Vue.js, Nuxt,
                      Next.js, TypeScript) en remote ou hybride.
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-teal-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-teal-700"
                      >
                        Envoyer un email
                      </a>
                      <CopyEmailButton email={PROFILE.email} />
                    </div>
                  </div>

                  <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm dark:border-slate-800 dark:bg-slate-950">
                    <div>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Email
                      </p>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="break-all font-medium text-slate-900 hover:text-teal-600 dark:text-slate-100 dark:hover:text-teal-400"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Téléphone
                      </p>
                      <a
                        href={PROFILE.phoneHref}
                        className="font-medium text-slate-900 hover:text-teal-600 dark:text-slate-100 dark:hover:text-teal-400"
                      >
                        {PROFILE.phone}
                      </a>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Localisation
                      </p>
                      <p className="font-medium text-slate-900 dark:text-slate-100">
                        {PROFILE.location}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        LinkedIn
                      </p>
                      <a
                        href={PROFILE.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="break-all font-medium text-teal-600 hover:underline dark:text-teal-400"
                      >
                        {PROFILE.linkedinLabel}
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
          © 2026 {PROFILE.name} — Développeuse Front-End Senior · Conçu avec
          Next.js & Tailwind CSS
        </div>
      </footer>
    </>
  );
}
