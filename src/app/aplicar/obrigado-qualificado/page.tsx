import type { Metadata } from "next";
import ObrigadoQualificado from "./ObrigadoQualificadoClient";

export const metadata: Metadata = {
  title: "Aplicação Qualificada · BBM space",
  description: "Parabéns, sua empresa se qualifica para a nossa assessoria. Você está sendo redirecionado.",
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: "https://bbmspace.com/aplicar/obrigado-qualificado",
  },
};

export default function Page() {
  return <ObrigadoQualificado />;
}
