import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.NODE_ENV === "development"
    ? "http://localhost:3000"
    : "https://siwarlahmar.dev");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Siwar Lahmar | Développeuse Front-End Senior (Vue, Next)",
  description:
    "Développeuse Front-End Senior (6+ ans) : Vue.js, Nuxt, Next.js et TypeScript. Création de CRM, e-commerce et sites headless optimisés SEO & Core Web Vitals.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Siwar Lahmar",
    "Développeuse Front-End Senior",
    "Vue.js",
    "Nuxt",
    "Next.js",
    "TypeScript",
    "SEO",
    "Core Web Vitals",
    "CRM",
    "E-commerce",
    "Tunisie",
  ],
  authors: [{ name: "Siwar Lahmar" }],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "/",
    title: "Siwar Lahmar | Développeuse Front-End Senior",
    description:
      "6+ ans d'expérience en Vue.js, Nuxt, Next.js et TypeScript. CRM, e-commerce et sites headless optimisés SEO & Core Web Vitals.",
    siteName: "Portfolio Siwar Lahmar",
  },
  twitter: {
    card: "summary_large_image",
    title: "Siwar Lahmar | Développeuse Front-End Senior",
    description:
      "Spécialisée en Vue.js, Nuxt, Next.js, TypeScript, SEO technique et Core Web Vitals.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col selection:bg-teal-500/20 selection:text-teal-600 dark:selection:text-teal-300">
        {children}
      </body>
    </html>
  );
}
