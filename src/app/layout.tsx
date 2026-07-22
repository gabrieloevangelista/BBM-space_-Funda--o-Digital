import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "BBM space · Soluções digitais para sua empresa",
  description: "Antes do marketing, vem a base. Estruturamos o posicionamento da sua marca antes de investir em tráfego.",
  keywords: [
    "BBM space",
    "Posicionamento de marca",
    "Tráfego pago",
    "Identidade visual",
    "Gabriel Evangelista",
    "Consultoria de marketing",
    "Consultoria empresarial",
    "High-ticket BR",
  ],
  alternates: {
    canonical: "https://bbmspace.com",
  },
  openGraph: {
    title: "BBM space · Soluções digitais para sua empresa",
    description: "Antes do marketing, vem a base. Estruturamos o posicionamento da sua marca antes de investir em tráfego.",
    url: "https://bbmspace.com",
    siteName: "BBM space",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BBM space · Soluções digitais para sua empresa",
    description: "Antes do marketing, vem a base. Estruturamos o posicionamento da sua marca antes de investir em tráfego.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "BBM space",
  "image": "https://bbmspace.com/uploads/logo-desktop.png",
  "@id": "https://bbmspace.com/#organization",
  "url": "https://bbmspace.com",
  "telephone": "",
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "BR"
  },
  "description": "Assessoria e consultoria de posicionamento estratégico de marca e tráfego pago para empresários que buscam alta percepção de valor.",
  "founder": {
    "@type": "Person",
    "name": "Gabriel Evangelista"
  },
  "offers": [
    {
      "@type": "Offer",
      "name": "Posicionamento & estratégia"
    },
    {
      "@type": "Offer",
      "name": "Identidade visual"
    },
    {
      "@type": "Offer",
      "name": "Sites & landing pages"
    },
    {
      "@type": "Offer",
      "name": "Tráfego pago"
    },
    {
      "@type": "Offer",
      "name": "Social media & conteúdo"
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${spaceGrotesk.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}

