import type { Metadata, Viewport } from "next"

// Set this once the domain is chosen (e.g. "https://vkevin.dev").
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"

export const viewport: Viewport = { themeColor: "#f3eee5", width: "device-width", initialScale: 1 }

export function meta(lang: "en" | "pt"): Metadata {
  const en = lang === "en"
  const title = en
    ? "V. Kevin Ferreira — Tech Lead & Senior Software Engineer"
    : "V. Kevin Ferreira — Tech Lead e Engenheiro de Software Sênior"
  const description = en
    ? "Tech Lead and Senior Software Engineer with 9+ years in Node.js and TypeScript: architecture, microservices, AI/LLM and technical leadership. Co-founder of Mundo XU. Open to Tech Lead, Senior Engineer and engineering leadership roles."
    : "Tech Lead e Engenheiro de Software Sênior com mais de 9 anos em Node.js e TypeScript: arquitetura, microsserviços, IA/LLM e liderança técnica. Co-founder do Mundo XU. Aberto a posições de Tech Lead, Engenheiro Sênior e liderança em engenharia."
  const path = en ? "/en/" : "/"
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    authors: [{ name: "V. Kevin Ferreira" }],
    alternates: { canonical: path, languages: { "pt-BR": "/", en: "/en/", "x-default": "/" } },
    openGraph: {
      type: "profile",
      title,
      description,
      url: path,
      locale: en ? "en_US" : "pt_BR",
      images: [{ url: "/img/og.jpg", width: 1200, height: 630, alt: "V. Kevin Ferreira" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/img/og.jpg"] },
    icons: { icon: "/favicon.svg" },
  }
}

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "V. Kevin Ferreira",
  alternateName: "Vitor Kevin",
  jobTitle: "Tech Lead · Senior Software Engineer",
  address: { "@type": "PostalAddress", addressLocality: "São Paulo", addressCountry: "BR" },
  sameAs: ["https://www.linkedin.com/in/vkevin-dev/", "https://github.com/kevingamaa"],
  knowsLanguage: ["pt-BR", "en"],
}
