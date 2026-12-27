import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";
import ConsentBanner from "./consent-banner";
import {
  ALT_NAME,
  DESCRIPTION,
  EMAIL,
  INSTAGRAM,
  SITE_NAME,
  SITE_URL,
  TAGLINE,
  TITLE,
  UPDATED,
  faqs,
  stages,
} from "./content";

const archivo = Archivo({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["wdth"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

// Arquivo estático de propósito: a rota /opengraph-image sai sem extensão no export e o
// GitHub Pages a entrega como application/octet-stream, o que quebra a prévia de links.
const OG_IMAGE = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Padeira sorrindo vista de baixo, ao lado do texto: Seu negócio encontrado, entendido e escolhido",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s · Lumma",
  },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: ALT_NAME, url: SITE_URL }],
  creator: ALT_NAME,
  publisher: ALT_NAME,
  alternates: { canonical: "/" },
  category: "business",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: SITE_NAME,
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: "/apple-icon.png",
  },
};

// Dados estruturados (schema.org) num único grafo: organização, site, página, serviços e FAQ.
// Ajudam o Google e os agentes de IA a entender quem é a Lumma, o que oferece e para quem.
const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": ORG_ID,
      name: SITE_NAME,
      alternateName: ALT_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/logo-512.png`,
      image: `${SITE_URL}/og.jpg`,
      description: DESCRIPTION,
      slogan: TAGLINE,
      email: EMAIL,
      sameAs: [INSTAGRAM],
      areaServed: { "@type": "Country", name: "Brasil" },
      address: { "@type": "PostalAddress", addressCountry: "BR" },
      knowsAbout: [
        "Presença online",
        "Criação de sites",
        "SEO local",
        "SEO para IA (AEO e GEO)",
        "Perfil da Empresa no Google",
        "Identidade visual",
        "Consultoria de comunicação",
        "Design de interfaces (UX/UI)",
        "Conteúdo para Instagram",
      ],
      audience: {
        "@type": "BusinessAudience",
        audienceType: "Pequenos negócios locais, profissionais liberais e empresas de serviço B2B",
      },
      contactPoint: {
        "@type": "ContactPoint",
        email: EMAIL,
        contactType: "customer service",
        areaServed: "BR",
        availableLanguage: ["Portuguese"],
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Serviços da Lumma",
        itemListElement: stages.flatMap((stage) => stage.services).map((s) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: s.name,
            serviceType: s.type,
            description: s.desc,
            provider: { "@id": ORG_ID },
            areaServed: "BR",
          },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": SITE_ID,
      url: SITE_URL,
      name: SITE_NAME,
      description: DESCRIPTION,
      inLanguage: "pt-BR",
      publisher: { "@id": ORG_ID },
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "pt-BR",
      isPartOf: { "@id": SITE_ID },
      about: { "@id": ORG_ID },
      primaryImageOfPage: { "@type": "ImageObject", url: `${SITE_URL}/og.jpg`, width: 1200, height: 630 },
      dateModified: UPDATED,
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      inLanguage: "pt-BR",
      isPartOf: { "@id": SITE_ID },
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

// Marca cada foto quando ela termina de carregar, para o desfoque virar nitidez (ver .blur-up no CSS).
// Roda antes de qualquer imagem. Sem JavaScript, nada fica escondido: a foto só aparece direto.
const BLUR_UP = `(function(d){d.documentElement.setAttribute("data-js","");function f(e){var t=e.target;if(t&&t.tagName==="IMG")t.setAttribute("data-loaded","")}d.addEventListener("load",f,true);d.addEventListener("error",f,true)})(document)`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${archivo.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BLUR_UP }} />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="Resumo da Lumma para agentes de IA" />
      </head>
      <body>
        {children}
        <ConsentBanner />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
