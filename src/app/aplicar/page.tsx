import type { Metadata } from "next";
import Aplicacao from "./AplicarClient";

export const metadata: Metadata = {
  title: "Aplicação · BBM space",
  description:
    "Preencha a nossa aplicação de 2 minutos para avaliarmos sua marca e darmos início ao diagnóstico do seu posicionamento estratégico e tráfego pago.",
  alternates: {
    canonical: "https://bbmspace.com/aplicar",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Aplicação · BBM space",
    description:
      "Preencha a nossa aplicação de 2 minutos para avaliarmos sua marca e darmos início ao diagnóstico do seu posicionamento estratégico e tráfego pago.",
    url: "https://bbmspace.com/aplicar",
    siteName: "BBM space",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "https://bbmspace.com/uploads/logo-desktop.png",
        width: 1200,
        height: 630,
        alt: "Aplicação BBM space",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aplicação · BBM space",
    description:
      "Preencha a nossa aplicação de 2 minutos para avaliarmos sua marca e darmos início ao diagnóstico do seu posicionamento estratégico e tráfego pago.",
    images: ["https://bbmspace.com/uploads/logo-desktop.png"],
  },
};

export default function Page() {
  return <Aplicacao />;
}
