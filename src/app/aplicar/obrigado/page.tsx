import type { Metadata } from "next";
import ObrigadoNormal from "./ObrigadoClient";

export const metadata: Metadata = {
  title: "Aplicação Recebida · BBM space",
  description: "Obrigado por enviar sua aplicação. Você está sendo redirecionado.",
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: "https://bbmspace.com/aplicar/obrigado",
  },
};

export default function Page() {
  return <ObrigadoNormal />;
}
