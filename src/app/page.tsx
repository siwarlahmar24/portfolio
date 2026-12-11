import { PortfolioView } from "@/components/PortfolioView";
import { PORTFOLIO_CONTENT } from "@/data/portfolio";

const { profile } = PORTFOLIO_CONTENT.fr;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  description: profile.bio,
  email: `mailto:${profile.email}`,
  telephone: profile.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Teboulba, Monastir",
    addressCountry: "TN",
  },
  sameAs: [profile.linkedin],
  knowsAbout: [
    "Vue.js",
    "React",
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
      <PortfolioView />
    </>
  );
}
