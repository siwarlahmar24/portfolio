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

export const PROFILE = {
  name: "Siwar Lahmar",
  title: "Développeuse Front-End Senior",
  subtitle: "Vue.js 2/3 · Nuxt.js · Next.js · TypeScript",
  availability: "Disponible pour de nouvelles opportunités",
  bio: "Développeuse front-end senior avec plus de 6 ans d'expérience, spécialisée en Vue.js 2/3, Nuxt.js et Next.js. Je conçois des applications web, des CRM et des plateformes e-commerce rapides, responsives et optimisées pour le SEO, en collaborant étroitement avec les équipes back-end (consommation d'API Symfony, Sylius, Laravel, WordPress headless) et design.",
  location: "Teboulba, Monastir, Tunisie",
  email: "siwarlahmar22@gmail.com",
  phone: "+216 53 850 467",
  phoneHref: "tel:+21653850467",
  linkedin: "https://www.linkedin.com/in/siwar-lahmar-b39a70173",
  linkedinLabel: "linkedin.com/in/siwar-lahmar-b39a70173",
  photo: "/images/siwar-lahmar.jpg",
};

export const STATS = [
  { value: "6+ ans", label: "Expérience Front-End" },
  { value: "9+", label: "CRM & Sites en production" },
  { value: "SEO & CWV", label: "Lighthouse & EcoIndex" },
  { value: "Agile", label: "Scrum & Kanban" },
];

export const EXPERIENCES: Experience[] = [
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
    ],
    stack: [
      "Vue 3",
      "Nuxt 4",
      "Next.js",
      "TypeScript",
      "Pinia",
      "Tailwind CSS",
      "API REST",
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
];

export const PROJECTS: Project[] = [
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
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Frameworks & Langages Front-End",
    items: [
      "Vue.js 2 / 3 (Composition API)",
      "Nuxt.js / Nuxt 4",
      "Next.js (App Router)",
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
    title: "Design, Qualité & Outils",
    items: [
      "Figma",
      "Adobe XD",
      "UI Design & Responsive",
      "Tests unitaires & d'intégration",
      "Git / GitLab / GitHub",
      "Déploiement serveur",
      "Google Tag Manager & Axeptio",
      "Monday / Trello / Jira",
      "Agile Scrum & Kanban",
    ],
  },
];

export const EDUCATIONS: Education[] = [
  {
    degree: "Master Professionnel en Instrumentation Avancée et Applications",
    school: "FSM Monastir",
    period: "2017 – 2019",
    honors: "Mention très bien",
    details:
      "Systèmes embarqués, informatique industrielle, supervision industrielle, robotique, traitement du signal.",
  },
  {
    degree: "Licence Appliquée en Physique Électronique et Instrumentation",
    school: "FSM Monastir",
    period: "2014 – 2017",
    honors: "Mention très bien",
    details:
      "Électronique analogique, numérique et de puissance, automatisme, maintenance industrielle, programmation (C, Python, VHDL, MATLAB).",
  },
];

export const INTERNSHIPS: Internship[] = [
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
];

export const LANGUAGES = [
  { name: "Arabe", level: "Langue maternelle" },
  { name: "Français", level: "B2 (Courant professionnel)" },
  { name: "Anglais", level: "B1 (Intermédiaire)" },
];
