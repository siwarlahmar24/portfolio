export type Locale = "fr" | "en";

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  companyNote?: string;
  highlights: {
    title: string;
    description: string;
  }[];
  stack: string[];
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  title: string;
  category: string;
  status?: string;
  links?: ProjectLink[];
  summary: string;
  impact: string[];
  stack: string[];
}

export interface SkillGroup {
  title: string;
  note?: string;
  items: string[];
}

export interface Education {
  degree: string;
  school: string;
  period: string;
  honors?: string;
  details: string;
}

export interface Internship {
  title: string;
  company: string;
  year: string;
  description: string;
}

export interface PortfolioContent {
  nav: {
    links: { href: string; label: string }[];
    contactCta: string;
    menuLabel: string;
  };
  profile: {
    name: string;
    title: string;
    subtitle: string;
    availability: string;
    workMode: string;
    bio: string;
    location: string;
    email: string;
    phone: string;
    phoneHref: string;
    linkedin: string;
    linkedinLabel: string;
    photo: string;
    photoBadge: string;
    ctaEmail: string;
    ctaProjects: string;
    ctaLinkedin: string;
    ctaCv: string;
    cvUrl: string;
  };
  stats: { value: string; label: string }[];
  sections: {
    experience: { eyebrow: string; title: string; description: string; currentBadge: string };
    projects: { eyebrow: string; title: string; description: string };
    skills: { eyebrow: string; title: string; description: string };
    education: {
      eyebrow: string;
      title: string;
      degreesTitle: string;
      internshipsTitle: string;
      languagesTitle: string;
    };
    contact: {
      eyebrow: string;
      title: string;
      description: string;
      sendEmail: string;
      copyEmail: string;
      copiedEmail: string;
      emailLabel: string;
      phoneLabel: string;
      locationLabel: string;
      linkedinLabel: string;
    };
  };
  experiences: Experience[];
  projects: Project[];
  skillGroups: SkillGroup[];
  educations: Education[];
  internships: Internship[];
  languages: { name: string; level: string }[];
  footer: string;
}

export const PORTFOLIO_CONTENT: Record<Locale, PortfolioContent> = {
  fr: {
    nav: {
      links: [
        { href: "#profil", label: "Profil" },
        { href: "#experience", label: "Expérience" },
        { href: "#projets", label: "Projets" },
        { href: "#competences", label: "Compétences" },
        { href: "#formation", label: "Formation" },
        { href: "#contact", label: "Contact" },
      ],
      contactCta: "Me contacter",
      menuLabel: "Ouvrir le menu",
    },
    profile: {
      name: "Siwar Lahmar",
      title: "Développeuse Front-End Senior",
      subtitle: "Vue.js · React · Nuxt · Next.js · TypeScript",
      availability: "Disponible pour de nouvelles opportunités",
      workMode: "Télétravail / Hybride",
      bio: "Développeuse front-end senior avec plus de 6 ans d'expérience, spécialisée en Vue.js, React, Nuxt et Next.js. Je conçois des applications web, des CRM et des plateformes e-commerce rapides, responsives et optimisées pour le référencement, en étroite collaboration avec les équipes back-end (consommation d'API Symfony, Sylius, Laravel, WordPress headless) et design.",
      location: "Teboulba, Monastir, Tunisie",
      email: "siwarlahmar22@gmail.com",
      phone: "+216 53 850 467",
      phoneHref: "tel:+21653850467",
      linkedin: "https://www.linkedin.com/in/siwar-lahmar-b39a70173",
      linkedinLabel: "linkedin.com/in/siwar-lahmar-b39a70173",
      photo: "/images/siwar-lahmar.jpg",
      photoBadge: "6+ ans · Vue · React · Next.js",
      ctaEmail: "Me contacter",
      ctaProjects: "Voir les projets",
      ctaLinkedin: "LinkedIn ↗",
      ctaCv: "Télécharger mon CV (PDF)",
      cvUrl: "/cv/Siwar-Lahmar-CV.pdf",
    },
    stats: [
      { value: "6+ ans", label: "Expérience Front-End" },
      { value: "10+", label: "CRM & Sites en production" },
      { value: "SEO & CWV", label: "Lighthouse & EcoIndex" },
      { value: "Agile", label: "Scrum & Kanban" },
    ],
    sections: {
      experience: {
        eyebrow: "Parcours",
        title: "Expérience professionnelle",
        description:
          "Plus de 6 ans à concevoir, migrer et optimiser des applications web métier, CRM et plateformes e-commerce.",
        currentBadge: "Actuel",
      },
      projects: {
        eyebrow: "Réalisations",
        title: "Projets clés",
        description:
          "Sélection de projets livrés en production : architectures headless, CRM temps réel et e-commerce.",
      },
      skills: {
        eyebrow: "Expertise",
        title: "Compétences techniques",
        description:
          "Un socle front-end solide complété par une maîtrise avancée du SEO technique, de l'intégration d'API et des outils IA.",
      },
      education: {
        eyebrow: "Académique",
        title: "Formation, stages & langues",
        degreesTitle: "Diplômes",
        internshipsTitle: "Stages & Projets académiques",
        languagesTitle: "Langues",
      },
      contact: {
        eyebrow: "Contact",
        title: "Discutons de votre prochain projet",
        description:
          "Disponible pour des postes Front-End Senior (Vue.js, React, Nuxt, Next.js, TypeScript) en télétravail ou hybride.",
        sendEmail: "Envoyer un email",
        copyEmail: "Copier l'email",
        copiedEmail: "Email copié !",
        emailLabel: "Email",
        phoneLabel: "Téléphone",
        locationLabel: "Localisation",
        linkedinLabel: "LinkedIn",
      },
    },
    experiences: [
      {
        role: "Développeuse Front-End Senior",
        company: "Kwantic",
        location: "Remote 100%",
        period: "Mars 2025 – Aujourd'hui",
        current: true,
        companyNote: "Agence de transformation digitale B2B (sites, e-commerce, ERP/CRM).",
        highlights: [
          {
            title: "Evodemandes (evodemandes.com — CRM immobilier)",
            description:
              "Architecture modulaire Vue 3 (Composition API) + Pinia, habilitations multi-rôles, workflow de qualification des leads, dashboards KPI, intégrations API (Logipro, Societe.com, Google Maps), SSO Azure AD (OAuth 2.0) + Microsoft Graph API (boîtes Outlook), notifications temps réel et optimisation réseau (AbortController, Page Visibility API, lazy loading, export Excel filtré).",
          },
          {
            title: "Supplyvet (supplyvet.com — E-commerce vétérinaire B2B/B2C)",
            description:
              "Vue 3, Pinia et consommation de l'API Sylius : checkout multi-étapes avec calcul dynamique des frais de port, paiement Mollie, authentification JWT, vue-i18n, protection XSS (DOMPurify), espaces multi-profils avec export PDF/Excel, calculateur de ration alimentaire et avis certifiés Skeepers.",
          },
          {
            title: "Certivet (certivet.com — E-commerce headless & abonnements)",
            description:
              "Nuxt 4, Vue 3 (Composition API) et Pinia connectés à l'API Sylius : tunnel de commande multi-étapes, paiement Mollie, commandes récurrentes, programme de fidélité et espace client.",
          },
          {
            title: "EDMA (edma.fr — E-commerce multilingue & espace client MyEDMA)",
            description:
              "Nuxt 4, Vue 3, TypeScript, Tailwind CSS v4, Pinia, i18n et API Sylius : front-end e-commerce en 4 langues (FR/EN/DE/ES), catalogue produits, espace client MyEDMA (commandes, garanties, SAV, gestion de compte), SEO technique (canonical, hreflang, JSON-LD, balisage sémantique), performance (WebP via Sharp, SVG dynamiques), validation de formulaires et conformité RGPD.",
          },
          {
            title: "kwantic.fr (Refonte Headless & Éco-conception)",
            description:
              "Migration de WordPress vers Next.js (App Router) et TypeScript (WordPress conservé en back-office blog), redirections 301, métadonnées dynamiques, OpenGraph, JSON-LD, Core Web Vitals, compression WebP (Node.js / Sharp), mesure EcoIndex et API Routes de capture de leads vers Odoo CRM (JSON-RPC) avec reCAPTCHA v3.",
          },
          {
            title: "Brevo (E-mails transactionnels & Newsletters)",
            description:
              "Intégration de l'API v3 et du SMTP Brevo pour l'envoi d'e-mails transactionnels et mise en place des newsletters (inscription, listes de contacts, campagnes).",
          },
        ],
        stack: [
          "Vue 3",
          "Nuxt 4",
          "Next.js",
          "React",
          "TypeScript",
          "Pinia",
          "Tailwind CSS",
          "API REST",
          "Brevo API v3",
          "SEO & EcoIndex",
        ],
      },
      {
        role: "Développeuse Senior Vue.js 2/3",
        company: "SW Consulting",
        location: "Monastir",
        period: "2020 – 2025",
        highlights: [
          {
            title: "CRM Abondance & ila26",
            description:
              "Conception d'interfaces réactives et de modules sur mesure pour crm.web-abondance.com et icrm.dev.ila26.fr (rénovation énergétique) avec consommation d'API RESTful : formulaires de leads, création de rendez-vous, notifications en temps réel, gestion des utilisateurs et droits de visibilité dédiés par profil.",
          },
          {
            title: "CRM CDG — Développement & Migration Vue 2 → Vue 3",
            description:
              "Développement de fonctionnalités métier sur app-cdg.web-abondance.com puis migration complète de Vue 2 vers Vue 3 avec Vuetify, gestion d'état Vuex et composants réutilisables.",
          },
          {
            title: "CRM Certigaia",
            description:
              "Développement sur certigaia.web-abondance.com : application bilingue (FR / EN), filtres multi-critères, gestion de médias et d'images, import/export Excel avec conservation des filtres appliqués et génération de rapports PDF.",
          },
          {
            title: "Planning interactif sans plugin externe",
            description:
              "Vues mensuelle et hebdomadaire regroupant rendez-vous, tâches et événements multi-utilisateurs avec glisser-déposer pour replanifier, filtres par période/utilisateur et modale de détail.",
          },
          {
            title: "Signature électronique PDF — Yousign",
            description:
              "Mise en place d'une application de signature électronique intégrant l'API Yousign avec positionnement des signatures et champs par glisser-déposer directement sur les documents PDF.",
          },
          {
            title: "Intégrations, performance & qualité",
            description:
              "Intégration de services externes (OVH), mise en cache et optimisation de l'arborescence des composants, lazy loading, pagination, tests unitaires et d'intégration, Git/GitHub et déploiement serveur.",
          },
        ],
        stack: [
          "Vue 2 / 3",
          "Vuex",
          "Vuetify",
          "Tailwind CSS",
          "i18n (FR / EN)",
          "API REST",
          "Export Excel / PDF",
          "Yousign & OVH",
          "Tests unitaires",
        ],
      },
    ],
    projects: [
      {
        title: "kwantic.fr — Refonte Headless",
        category: "Next.js · SEO & Éco-conception",
        links: [{ label: "kwantic.fr", url: "https://kwantic.fr" }],
        summary:
          "Migration de WordPress vers Next.js (App Router) et TypeScript, avec WordPress conservé uniquement comme CMS headless pour le blog.",
        impact: [
          "Redirections 301, métadonnées dynamiques, OpenGraph et JSON-LD (Schema.org)",
          "Optimisation Core Web Vitals, compression WebP (Sharp) et mesure EcoIndex",
          "Capture de leads via API Routes connectées à Odoo CRM (JSON-RPC) + reCAPTCHA v3",
        ],
        stack: ["Next.js", "TypeScript", "WordPress Headless", "JSON-LD", "EcoIndex"],
      },
      {
        title: "Job Tracker — Suivi de Candidatures",
        category: "React · Application Web",
        links: [
          {
            label: "job-tracker-virid-six.vercel.app",
            url: "https://job-tracker-virid-six.vercel.app",
          },
          {
            label: "GitHub",
            url: "https://github.com/siwarlahmar24/job-tracker",
          },
        ],
        summary:
          "Application fullstack de suivi de candidatures développée en React 18 et Redux Toolkit, adossée à Supabase (PostgreSQL, Auth, Storage) avec mode démo interactif.",
        impact: [
          "Authentification multi-utilisateurs (RLS), CRUD complet, filtres en temps réel et sélecteurs mémoïsés",
          "Calendrier interactif drag-and-drop (sélection de périodes, sync Google Calendar), rappels de relance J+7 et notifications in-app",
          "Stockage sécurisé de CV PDF par défaut, documents et avatar (Supabase Storage), export CSV, mode sombre et bilingue FR/EN",
        ],
        stack: ["React 18", "Redux Toolkit", "Supabase", "PostgreSQL", "Vercel"],
      },
      {
        title: "Evodemandes — CRM Immobilier",
        category: "Vue 3 · Application Métier",
        links: [{ label: "evodemandes.com", url: "https://evodemandes.com" }],
        summary:
          "CRM complet de gestion de leads immobiliers en Vue 3 (Composition API) et Pinia, interfacé avec une API Symfony.",
        impact: [
          "Habilitations multi-rôles, workflow de qualification et dashboards KPI",
          "SSO Azure AD (OAuth 2.0) & Microsoft Graph API pour les boîtes Outlook",
          "Optimisation réseau : AbortController, Page Visibility API et export Excel filtré",
        ],
        stack: ["Vue 3", "Pinia", "Tailwind CSS", "Microsoft Graph", "Azure AD"],
      },
      {
        title: "Supplyvet & Certivet",
        category: "Vue 3 / Nuxt 4 · E-commerce",
        links: [
          { label: "supplyvet.com", url: "https://www.supplyvet.com/" },
          { label: "certivet.com", url: "https://certivet.com" },
        ],
        summary:
          "Plateformes e-commerce B2B/B2C et abonnements vétérinaires connectées côté front à l'API headless Sylius.",
        impact: [
          "Tunnel multi-étapes (livraison dynamique, points relais) et paiement Mollie",
          "Sécurité & i18n : authentification JWT, DOMPurify (anti-XSS) et vue-i18n",
          "Espaces multi-profils, commandes récurrentes (Certivet) et exports PDF/Excel",
        ],
        stack: ["Vue 3", "Nuxt 4", "Pinia", "API Sylius", "Mollie", "DOMPurify"],
      },
      {
        title: "EDMA — E-commerce & MyEDMA",
        category: "Nuxt 4 · E-commerce Multilingue",
        status: "Préprod · Bientôt en ligne",
        links: [
          {
            label: "Aperçu préprod",
            url: "https://edma-front-preprod.kwantic.dev/entreprise/histoire",
          },
        ],
        summary:
          "Développement du front-end e-commerce multilingue (FR/EN/DE/ES), du catalogue produits et de l'espace client MyEDMA (commandes, garanties, SAV, gestion de compte).",
        impact: [
          "SEO technique : canonical, hreflang (4 langues), JSON-LD et balisage sémantique",
          "Performance : conversion/compression WebP via Sharp et SVG dynamiques",
          "Validation des formulaires et mise en conformité RGPD",
        ],
        stack: [
          "Nuxt 4",
          "Vue 3",
          "TypeScript",
          "Tailwind CSS v4",
          "Pinia",
          "i18n",
          "API Sylius",
        ],
      },
      {
        title: "Suite CRM & Signature Yousign",
        category: "Vue 2/3 · Productivité",
        links: [
          { label: "CDG", url: "https://app-cdg.web-abondance.com/login" },
          { label: "ila26", url: "https://www.ila26.fr/" },
        ],
        summary:
          "Développement de 4 CRM métier (Abondance, Certigaia, CDG, ila26), planning interactif et outil de signature électronique PDF.",
        impact: [
          "Migration du CRM CDG de Vue 2 vers Vue 3 avec Vuetify",
          "Planning glisser-déposer sans librairie externe (vues mensuelle & hebdo)",
          "Signature PDF par glisser-déposer intégrée avec l'API Yousign",
        ],
        stack: ["Vue 2/3", "Vuetify", "Vuex", "Yousign", "API REST"],
      },
    ],
    skillGroups: [
      {
        title: "Frameworks & Langages Front-End",
        items: [
          "Vue.js 2 / 3 (Composition API)",
          "Nuxt.js / Nuxt 4",
          "Next.js (App Router)",
          "React",
          "Redux Toolkit",
          "React Router",
          "TypeScript",
          "JavaScript (ES6+)",
          "Pinia",
          "Vuex",
          "Vite",
          "Tailwind CSS",
          "Vuetify",
          "Bootstrap",
          "HTML5 / CSS3",
        ],
      },
      {
        title: "SEO Technique & Performance",
        items: [
          "Core Web Vitals",
          "Lighthouse",
          "EcoIndex",
          "SSR / SSG",
          "Schema.org / JSON-LD",
          "Canonical & hreflang (i18n)",
          "Métadonnées & OpenGraph",
          "Redirections 301",
          "Sitemap XML & robots.txt",
          "Images WebP (Sharp)",
          "Google Search Console",
          "Screaming Frog",
          "DOMPurify (sécurité XSS)",
          "AbortController / Lazy Loading",
        ],
      },
      {
        title: "Intégration d'API & Écosystèmes (côté Front)",
        note: "Consommation d'API et interfaçage front-end uniquement (pas de développement back-end).",
        items: [
          "API REST (Axios / Fetch)",
          "API Sylius (e-commerce headless)",
          "WordPress (headless)",
          "API Symfony & Laravel",
          "Odoo CRM (JSON-RPC)",
          "Supabase (Auth, RLS, Storage)",
          "PostgreSQL",
          "Brevo (API v3, SMTP, Newsletters)",
          "Microsoft Graph API",
          "Azure AD / OAuth 2.0",
          "Mollie (paiement)",
          "Yousign (signature PDF)",
          "Google Maps API",
          "reCAPTCHA v3",
          "Export Excel / PDF",
        ],
      },
      {
        title: "Design, Outils & Outils IA",
        items: [
          "Figma, Adobe XD & Canva",
          "UI Design & Responsive",
          "VS Code & Terminal (Bash, npm, yarn)",
          "Git / GitLab / GitHub",
          "Docker, WinSCP & Vercel",
          "Tests unitaires",
          "Google Tag Manager & Axeptio",
          "Jira, Monday & Trello",
          "Agile Scrum & Kanban",
          "Claude Code & Claude.ai",
          "GitHub Copilot",
          "ChatGPT, Gemini & Antigravity",
        ],
      },
    ],
    educations: [
      {
        degree: "Master Professionnel en Instrumentation Avancée et Applications",
        school: "FSM Monastir",
        period: "2017 – 2019",
        honors: "Mention très bien",
        details:
          "Systèmes embarqués (microcontrôleurs, Raspberry Pi, Arduino), informatique industrielle, supervision industrielle, robotique, traitement du signal.",
      },
      {
        degree: "Licence Appliquée en Physique Électronique et Instrumentation",
        school: "FSM Monastir",
        period: "2014 – 2017",
        honors: "Mention très bien",
        details:
          "Électronique analogique, numérique et de puissance, automatisme, maintenance industrielle, microcontrôleurs, programmation (C, Python, VHDL, MATLAB).",
      },
    ],
    internships: [
      {
        title: "Projet de fin de Master",
        company: "Leoni Wiring Systems, Sousse",
        year: "2019",
        description:
          "Système automatisé de prélèvement de fils par signal lumineux (Ligne d'Assemblage Dynamique) : Raspberry Pi, ruban LED adressable, interface Excel VBA sur écran tactile et contrôle Wi-Fi.",
      },
      {
        title: "Projet de fin d'études de Licence",
        company: "Leoni Wiring Systems, Sousse",
        year: "2017",
        description:
          "Système d'alarme et supervision à base de microcontrôleur relié à un automate programmable, conception de cartes électroniques et afficheur 7-segments.",
      },
      {
        title: "Stage d'observation",
        company: "Hôpital Fattouma Bourguiba, Monastir",
        year: "2016",
        description: "Maintenance biomédicale et instrumentation.",
      },
    ],
    languages: [
      { name: "Arabe", level: "Langue maternelle" },
      { name: "Français", level: "B2 (Courant professionnel)" },
      { name: "Anglais", level: "B1 (Intermédiaire)" },
    ],
    footer:
      "© 2027 Siwar Lahmar — Développeuse Front-End Senior",
  },
  en: {
    nav: {
      links: [
        { href: "#profil", label: "Profile" },
        { href: "#experience", label: "Experience" },
        { href: "#projets", label: "Projects" },
        { href: "#competences", label: "Skills" },
        { href: "#formation", label: "Education" },
        { href: "#contact", label: "Contact" },
      ],
      contactCta: "Contact me",
      menuLabel: "Open menu",
    },
    profile: {
      name: "Siwar Lahmar",
      title: "Senior Front-End Developer",
      subtitle: "Vue.js · React · Nuxt · Next.js · TypeScript",
      availability: "Open to new opportunities",
      workMode: "Remote / Hybrid",
      bio: "Senior Front-End Developer with 6+ years of experience, specialized in Vue.js, React, Nuxt and Next.js. I build fast, responsive, SEO-optimized web applications, CRMs and e-commerce platforms in close collaboration with back-end (consuming Symfony, Sylius, Laravel, headless WordPress APIs) and design teams.",
      location: "Teboulba, Monastir, Tunisia",
      email: "siwarlahmar22@gmail.com",
      phone: "+216 53 850 467",
      phoneHref: "tel:+21653850467",
      linkedin: "https://www.linkedin.com/in/siwar-lahmar-b39a70173",
      linkedinLabel: "linkedin.com/in/siwar-lahmar-b39a70173",
      photo: "/images/siwar-lahmar.jpg",
      photoBadge: "6+ yrs · Vue · React · Next.js",
      ctaEmail: "Contact me",
      ctaProjects: "View projects",
      ctaLinkedin: "LinkedIn ↗",
      ctaCv: "Download CV (PDF)",
      cvUrl: "/cv/Siwar-Lahmar-CV-EN.pdf",
    },
    stats: [
      { value: "6+ yrs", label: "Front-End Experience" },
      { value: "10+", label: "Production CRMs & Sites" },
      { value: "SEO & CWV", label: "Lighthouse & EcoIndex" },
      { value: "Agile", label: "Scrum & Kanban" },
    ],
    sections: {
      experience: {
        eyebrow: "Career",
        title: "Work Experience",
        description:
          "Over 6 years designing, migrating and optimizing business web applications, CRMs and e-commerce platforms.",
        currentBadge: "Current",
      },
      projects: {
        eyebrow: "Selected Work",
        title: "Key Projects",
        description:
          "Production-ready projects: headless architectures, real-time CRMs and multilingual e-commerce.",
      },
      skills: {
        eyebrow: "Expertise",
        title: "Technical Skills",
        description:
          "A strong front-end foundation backed by technical SEO, API integration and modern AI developer tools.",
      },
      education: {
        eyebrow: "Academic",
        title: "Education, Internships & Languages",
        degreesTitle: "Degrees",
        internshipsTitle: "Internships & Academic Projects",
        languagesTitle: "Languages",
      },
      contact: {
        eyebrow: "Contact",
        title: "Let's discuss your next project",
        description:
          "Available for Senior Front-End roles (Vue.js, React, Nuxt, Next.js, TypeScript) in remote or hybrid setups.",
        sendEmail: "Send an email",
        copyEmail: "Copy email",
        copiedEmail: "Email copied!",
        emailLabel: "Email",
        phoneLabel: "Phone",
        locationLabel: "Location",
        linkedinLabel: "LinkedIn",
      },
    },
    experiences: [
      {
        role: "Senior Front-End Developer",
        company: "Kwantic",
        location: "100% Remote",
        period: "March 2025 – Present",
        current: true,
        companyNote: "B2B digital transformation agency (websites, e-commerce, ERP/CRM).",
        highlights: [
          {
            title: "Evodemandes (evodemandes.com — Real Estate CRM)",
            description:
              "Modular Vue 3 (Composition API) + Pinia architecture, multi-role permissions, lead qualification workflow, KPI dashboards, API integrations (Logipro, Societe.com, Google Maps), Azure AD SSO (OAuth 2.0) + Microsoft Graph API (Outlook mailboxes), real-time notifications and network optimization (AbortController, Page Visibility API, lazy loading, filtered Excel export).",
          },
          {
            title: "Supplyvet (supplyvet.com — B2B/B2C Veterinary E-commerce)",
            description:
              "Vue 3, Pinia and Sylius API integration: multi-step checkout with dynamic shipping calculation, Mollie payment, JWT authentication, vue-i18n, XSS protection (DOMPurify), multi-profile portals with PDF/Excel export, pet ration calculator and Skeepers verified reviews.",
          },
          {
            title: "Certivet (certivet.com — Headless E-commerce & Subscriptions)",
            description:
              "Nuxt 4, Vue 3 (Composition API) and Pinia connected to Sylius API: multi-step checkout, Mollie payment, recurring orders, loyalty program and customer portal.",
          },
          {
            title: "EDMA (edma.fr — Multilingual E-commerce & MyEDMA Portal)",
            description:
              "Nuxt 4, Vue 3, TypeScript, Tailwind CSS v4, Pinia, i18n and Sylius API: 4-language e-commerce front-end (FR/EN/DE/ES), product catalog, MyEDMA customer portal (orders, warranties, after-sales, account management), technical SEO (canonical, hreflang, JSON-LD, semantic markup), performance (WebP via Sharp, dynamic SVGs), form validation and GDPR compliance.",
          },
          {
            title: "kwantic.fr (Headless Redesign & Eco-design)",
            description:
              "Migration from WordPress to Next.js (App Router) and TypeScript (WordPress kept as headless blog CMS), 301 redirects, dynamic metadata, OpenGraph, JSON-LD, Core Web Vitals, WebP compression (Node.js / Sharp), EcoIndex measurement and lead-capture API Routes connected to Odoo CRM (JSON-RPC) with reCAPTCHA v3.",
          },
          {
            title: "Brevo (Transactional Emails & Newsletters)",
            description:
              "Integration of Brevo API v3 and SMTP for transactional emails and newsletter workflows (sign-up forms, contact lists, campaigns).",
          },
        ],
        stack: [
          "Vue 3",
          "Nuxt 4",
          "Next.js",
          "React",
          "TypeScript",
          "Pinia",
          "Tailwind CSS",
          "REST API",
          "Brevo API v3",
          "SEO & EcoIndex",
        ],
      },
      {
        role: "Senior Vue.js 2/3 Developer",
        company: "SW Consulting",
        location: "Monastir",
        period: "2020 – 2025",
        highlights: [
          {
            title: "Abondance & ila26 CRMs",
            description:
              "Built reactive interfaces and custom modules for crm.web-abondance.com and icrm.dev.ila26.fr (energy renovation) consuming RESTful APIs: lead forms, appointment booking, real-time notifications, user management and role-based visibility.",
          },
          {
            title: "CDG CRM — Development & Vue 2 → Vue 3 Migration",
            description:
              "Developed business features on app-cdg.web-abondance.com and led the full migration from Vue 2 to Vue 3 with Vuetify, Vuex state management and reusable components.",
          },
          {
            title: "Certigaia CRM",
            description:
              "Developed certigaia.web-abondance.com: bilingual application (FR / EN), multi-criteria filters, media & image management, Excel import/export preserving active filters and PDF report generation.",
          },
          {
            title: "Custom Interactive Scheduler (Zero External Plugins)",
            description:
              "Monthly and weekly views aggregating appointments, tasks and events across users with drag-and-drop rescheduling, period/user filters and detail modal.",
          },
          {
            title: "PDF Electronic Signature — Yousign",
            description:
              "Built a PDF e-signature application integrating the Yousign API with drag-and-drop placement of signatures and fields directly on PDF documents.",
          },
          {
            title: "Integrations, Performance & Quality",
            description:
              "External service integrations (OVH), component caching and tree optimization, lazy loading, pagination, unit & integration tests, Git/GitHub and server deployment.",
          },
        ],
        stack: [
          "Vue 2 / 3",
          "Vuex",
          "Vuetify",
          "Tailwind CSS",
          "i18n (FR / EN)",
          "REST API",
          "Excel / PDF Export",
          "Yousign & OVH",
          "Unit Tests",
        ],
      },
    ],
    projects: [
      {
        title: "kwantic.fr — Headless Redesign",
        category: "Next.js · SEO & Eco-design",
        links: [{ label: "kwantic.fr", url: "https://kwantic.fr" }],
        summary:
          "Migrated from WordPress to Next.js (App Router) and TypeScript, keeping WordPress solely as a headless CMS for the blog.",
        impact: [
          "301 redirects, dynamic metadata, OpenGraph and JSON-LD (Schema.org)",
          "Core Web Vitals optimization, WebP compression (Sharp) and EcoIndex scoring",
          "Lead capture via API Routes connected to Odoo CRM (JSON-RPC) + reCAPTCHA v3",
        ],
        stack: ["Next.js", "TypeScript", "WordPress Headless", "JSON-LD", "EcoIndex"],
      },
      {
        title: "Job Tracker — Application Tracker",
        category: "React · Web Application",
        links: [
          {
            label: "job-tracker-virid-six.vercel.app",
            url: "https://job-tracker-virid-six.vercel.app",
          },
          {
            label: "GitHub",
            url: "https://github.com/siwarlahmar24/job-tracker",
          },
        ],
        summary:
          "Fullstack job application tracker built with React 18 and Redux Toolkit, backed by Supabase (PostgreSQL, Auth, Storage) with an interactive demo mode.",
        impact: [
          "Multi-user authentication (RLS), full CRUD, real-time filters and memoized selectors",
          "Interactive drag-and-drop calendar (date range selection, Google Calendar sync), D+7 follow-up reminders & in-app notifications",
          "Secure default PDF resume, document and avatar storage (Supabase Storage), CSV export, dark mode and bilingual FR/EN",
        ],
        stack: ["React 18", "Redux Toolkit", "Supabase", "PostgreSQL", "Vercel"],
      },
      {
        title: "Evodemandes — Real Estate CRM",
        category: "Vue 3 · Business App",
        links: [{ label: "evodemandes.com", url: "https://evodemandes.com" }],
        summary:
          "Full real-estate lead management CRM built with Vue 3 (Composition API) and Pinia, connected to a Symfony API.",
        impact: [
          "Multi-role permissions, lead qualification workflow and KPI dashboards",
          "Azure AD SSO (OAuth 2.0) & Microsoft Graph API for Outlook mailboxes",
          "Network optimization: AbortController, Page Visibility API and filtered Excel export",
        ],
        stack: ["Vue 3", "Pinia", "Tailwind CSS", "Microsoft Graph", "Azure AD"],
      },
      {
        title: "Supplyvet & Certivet",
        category: "Vue 3 / Nuxt 4 · E-commerce",
        links: [
          { label: "supplyvet.com", url: "https://www.supplyvet.com/" },
          { label: "certivet.com", url: "https://certivet.com" },
        ],
        summary:
          "B2B/B2C veterinary e-commerce and subscription platforms integrated on the front-end with the headless Sylius API.",
        impact: [
          "Multi-step checkout (dynamic shipping, pickup points) and Mollie payment",
          "Security & i18n: JWT auth, DOMPurify (XSS protection) and vue-i18n",
          "Multi-profile portals, recurring orders (Certivet) and PDF/Excel exports",
        ],
        stack: ["Vue 3", "Nuxt 4", "Pinia", "Sylius API", "Mollie", "DOMPurify"],
      },
      {
        title: "EDMA — E-commerce & MyEDMA",
        category: "Nuxt 4 · Multilingual E-commerce",
        status: "Staging · Going live soon",
        links: [
          {
            label: "Staging preview",
            url: "https://edma-front-preprod.kwantic.dev/entreprise/histoire",
          },
        ],
        summary:
          "Multilingual e-commerce front-end (FR/EN/DE/ES), product catalog and MyEDMA customer portal (orders, warranties, after-sales, account management).",
        impact: [
          "Technical SEO: canonical, hreflang (4 languages), JSON-LD and semantic HTML",
          "Performance: WebP conversion/compression via Sharp and dynamic SVGs",
          "Form validation and GDPR compliance",
        ],
        stack: [
          "Nuxt 4",
          "Vue 3",
          "TypeScript",
          "Tailwind CSS v4",
          "Pinia",
          "i18n",
          "Sylius API",
        ],
      },
      {
        title: "CRM Suite & Yousign Signature",
        category: "Vue 2/3 · Productivity",
        links: [
          { label: "CDG", url: "https://app-cdg.web-abondance.com/login" },
          { label: "ila26", url: "https://www.ila26.fr/" },
        ],
        summary:
          "Built 4 business CRMs (Abondance, Certigaia, CDG, ila26), an interactive drag-and-drop scheduler and a PDF e-signature tool.",
        impact: [
          "Migrated the CDG CRM from Vue 2 to Vue 3 with Vuetify",
          "Custom drag-and-drop scheduler without external plugins (month & week views)",
          "Drag-and-drop PDF signature placement integrated with the Yousign API",
        ],
        stack: ["Vue 2/3", "Vuetify", "Vuex", "Yousign", "REST API"],
      },
    ],
    skillGroups: [
      {
        title: "Front-End Frameworks & Languages",
        items: [
          "Vue.js 2 / 3 (Composition API)",
          "Nuxt.js / Nuxt 4",
          "Next.js (App Router)",
          "React",
          "Redux Toolkit",
          "React Router",
          "TypeScript",
          "JavaScript (ES6+)",
          "Pinia",
          "Vuex",
          "Vite",
          "Tailwind CSS",
          "Vuetify",
          "Bootstrap",
          "HTML5 / CSS3",
        ],
      },
      {
        title: "Technical SEO & Performance",
        items: [
          "Core Web Vitals",
          "Lighthouse",
          "EcoIndex",
          "SSR / SSG",
          "Schema.org / JSON-LD",
          "Canonical & hreflang (i18n)",
          "Metadata & OpenGraph",
          "301 Redirects",
          "XML Sitemap & robots.txt",
          "WebP Images (Sharp)",
          "Google Search Console",
          "Screaming Frog",
          "DOMPurify (XSS security)",
          "AbortController / Lazy Loading",
        ],
      },
      {
        title: "API Integration & Ecosystems (Front-End)",
        note: "Front-end API consumption & integration only (no back-end development).",
        items: [
          "REST API (Axios / Fetch)",
          "Sylius API (headless e-commerce)",
          "WordPress (headless)",
          "Symfony & Laravel APIs",
          "Odoo CRM (JSON-RPC)",
          "Supabase (Auth, RLS, Storage)",
          "PostgreSQL",
          "Brevo (API v3, SMTP, Newsletters)",
          "Microsoft Graph API",
          "Azure AD / OAuth 2.0",
          "Mollie (payments)",
          "Yousign (PDF e-signature)",
          "Google Maps API",
          "reCAPTCHA v3",
          "Excel / PDF Export",
        ],
      },
      {
        title: "Design, Tools & AI Workflows",
        items: [
          "Figma, Adobe XD & Canva",
          "UI Design & Responsive",
          "VS Code & Terminal (Bash, npm, yarn)",
          "Git / GitLab / GitHub",
          "Docker, WinSCP & Vercel",
          "Unit Testing",
          "Google Tag Manager & Axeptio",
          "Jira, Monday & Trello",
          "Agile Scrum & Kanban",
          "Claude Code & Claude.ai",
          "GitHub Copilot",
          "ChatGPT, Gemini & Antigravity",
        ],
      },
    ],
    educations: [
      {
        degree: "Professional Master's in Advanced Instrumentation & Applications",
        school: "FSM Monastir",
        period: "2017 – 2019",
        honors: "Highest Honors",
        details:
          "Embedded systems (microcontrollers, Raspberry Pi, Arduino), industrial computing, industrial supervision, robotics, signal processing.",
      },
      {
        degree: "Applied Bachelor's in Electronic Physics & Instrumentation",
        school: "FSM Monastir",
        period: "2014 – 2017",
        honors: "Highest Honors",
        details:
          "Analog, digital and power electronics, automation, industrial maintenance, microcontrollers, programming (C, Python, VHDL, MATLAB).",
      },
    ],
    internships: [
      {
        title: "Master's Graduation Project",
        company: "Leoni Wiring Systems, Sousse",
        year: "2019",
        description:
          "Automated pick-by-light wiring system (Dynamic Assembly Line): Raspberry Pi, addressable LED strip, Excel VBA touchscreen UI and Wi-Fi remote control.",
      },
      {
        title: "Bachelor's Final Year Project",
        company: "Leoni Wiring Systems, Sousse",
        year: "2017",
        description:
          "Microcontroller-based alarm & supervision system connected to a PLC, PCB design and 7-segment display.",
      },
      {
        title: "Observation Internship",
        company: "Fattouma Bourguiba University Hospital, Monastir",
        year: "2016",
        description: "Biomedical maintenance and instrumentation.",
      },
    ],
    languages: [
      { name: "Arabic", level: "Native" },
      { name: "French", level: "B2 (Upper Intermediate)" },
      { name: "English", level: "B1 (Intermediate)" },
    ],
    footer:
      "© 2027 Siwar Lahmar — Senior Front-End Developer",
  },
};
