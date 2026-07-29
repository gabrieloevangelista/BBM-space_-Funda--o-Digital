import type { Metadata } from "next";
import HomeClient from "./HomeClient";

export const metadata: Metadata = {
  title: "BBM space · Soluções digitais para sua empresa",
  description:
    "Antes do marketing, vem a base. Estruturamos o posicionamento da sua marca antes de investir em tráfego. Conquiste o cliente ideal e ganhe autoridade.",
  alternates: {
    canonical: "https://bbmspace.com",
  },
  openGraph: {
    title: "BBM space · Soluções digitais para sua empresa",
    description:
      "Antes do marketing, vem a base. Estruturamos o posicionamento da sua marca antes de investir em tráfego. Conquiste o cliente ideal e ganhe autoridade.",
    url: "https://bbmspace.com",
    siteName: "BBM space",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "https://bbmspace.com/uploads/logo-desktop.png",
        width: 1200,
        height: 630,
        alt: "BBM space - Soluções digitais para sua empresa",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BBM space · Soluções digitais para sua empresa",
    description:
      "Antes do marketing, vem a base. Estruturamos o posicionamento da sua marca antes de investir em tráfego. Conquiste o cliente ideal e ganhe autoridade.",
    images: ["https://bbmspace.com/uploads/logo-desktop.png"],
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "O que é a \"Base\" de uma marca?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A Base é o alinhamento estratégico do seu posicionamento, diferencial e mensagem comercial. Antes de investir dinheiro em tráfego pago (anúncios), a sua marca precisa ter clareza sobre qual promessa ela oferece e com quem ela quer falar. Isso evita atrair curiosos e queimar caixa de forma desordenada."
      }
    },
    {
      "@type": "Question",
      "name": "Para quem é a assessoria da BBM space?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nossa assessoria é voltada exclusivamente para empresários de médio e grande porte que buscam elevar a percepção de valor dos seus serviços ou produtos no mercado digital, saindo de vez da guerra por preços baixos."
      }
    },
    {
      "@type": "Question",
      "name": "Qual a duração da assessoria e o que é entregue?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "O programa completo tem duração mínima de 6 meses. Ele envolve a modelagem completa do posicionamento, design de identidade visual premium, desenvolvimento de landing pages persuasivas de alta performance e a gestão direta das campanhas de tráfego pago."
      }
    },
    {
      "@type": "Question",
      "name": "A BBM space executa os serviços ou apenas assessora?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nós fazemos a execução estratégica ponta a ponta. Isso significa que estruturamos o posicionamento, desenhamos a marca, desenvolvemos as páginas e criamos/gerenciamos as campanhas de tráfego pago direcionadas."
      }
    },
    {
      "@type": "Question",
      "name": "Como funcionam os valores e contratação?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Por se tratar de uma assessoria de alta fidelidade e envolvimento direto com as marcas de nossos clientes, os valores são personalizados. O primeiro passo é preencher o formulário de aplicação. Caso a sua empresa se qualifique, agendaremos uma reunião de diagnóstico individual com Gabriel Evangelista."
      }
    }
  ]
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <HomeClient />
    </>
  );
}
