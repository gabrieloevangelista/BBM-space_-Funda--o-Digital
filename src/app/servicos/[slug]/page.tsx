import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

interface ServiceDetail {
  name: string;
  tagline: string;
  sintomas: string;
  solucao: string;
  impacto: string;
  entregaveis: string[];
  etapa: string;
  meta: string;
}

const servicesData: Record<string, ServiceDetail> = {
  "posicionamento-estategia": {
    name: "Posicionamento & Estratégia",
    tagline: "Defina a sua mensagem antes de investir em anúncios. Pare de competir por preço.",
    sintomas: "Você sente que seu produto ou serviço é muito superior ao que o mercado percebe. Seus concorrentes cobram mais barato e você se vê forçado a negociar descontos para não perder vendas. Os leads que entram no seu comercial estão desqualificados e focados apenas em barganhar o preço final.",
    solucao: "Mapeamos o verdadeiro diferencial competitivo do seu negócio. Traduzimos as suas qualidades técnicas para uma comunicação persuasiva focada no cliente ideal (aquele que reconhece e tem condições de pagar pelo seu valor). Formatamos sua proposta única de valor (USP) e a mensagem comercial principal da sua empresa.",
    impacto: "Aumento imediato da percepção de valor da sua marca. Você sai do leilão de preços do mercado e ganha margem de lucro, atraindo empresários qualificados e afastando de vez os curiosos e barganhadores.",
    entregaveis: [
      "Diagnóstico de Posicionamento & Concorrência",
      "Definição da Proposta Única de Valor (USP)",
      "Manual de Mensagem da Marca (Copywriting Guidelines)",
      "Plano Estratégico de Comunicação para equipe comercial",
    ],
    etapa: "Etapa 01 - A Base",
    meta: "Criar um posicionamento comercial forte para tornar a sua marca única e inalcançável.",
  },
  "identidade-visual": {
    name: "Identidade Visual",
    tagline: "Vista a sua marca para o sucesso. Design premium para atrair clientes premium.",
    sintomas: "Sua identidade visual atual parece amadora, desatualizada ou foi feita às pressas. Ela não transmite a grandiosidade, a qualidade real e a seriedade da sua empresa. Os clientes entram no seu perfil ou site e desconfiam da sua autoridade antes mesmo de conversar.",
    solucao: "Criamos um ecossistema visual sofisticado, corporativo e intimamente alinhado à estratégia de posicionamento da sua marca. Desenvolvemos logotipos estruturados, paleta de cores institucional, tipografia e diretrizes de imagem profissional que posicionam você como líder do setor.",
    impacto: "Gera credibilidade instantânea. Uma identidade visual premium diminui a objeção de preço e a barreira de entrada da venda, gerando uma percepção de autoridade no primeiro olhar.",
    entregaveis: [
      "Manual de Identidade Visual Corporativa",
      "Logotipo Principal, Secundário e Submarcas",
      "Tipografia Exclusiva e Paleta de Cores Estratégicas",
      "Diretrizes Visuais para Redes Sociais e Apresentações",
    ],
    etapa: "Etapa 02 - A Marca",
    meta: "Materializar a autoridade da sua empresa em um design sofisticado de alto padrão visual.",
  },
  "sites-landing-pages": {
    name: "Sites & Landing Pages",
    tagline: "Sua vitrine digital de alto impacto. Páginas focadas em converter visitantes em clientes.",
    sintomas: "Seu site atual é confuso, lento para carregar ou parece um panfleto digital estático. Os visitantes entram nas suas páginas e saem logo em seguida sem realizar nenhuma ação. Você está investindo dinheiro em tráfego que é desperdiçado em uma página que não converte.",
    solucao: "Desenvolvemos landing pages e sites de alta performance, 100% responsivos e focados em conversão comercial. Escrevemos copy persuasiva direcionada para o cliente ideal, destacando os diferenciais do seu método de forma intuitiva e profissional.",
    impacto: "Aumento drástico no retorno do seu investimento publicitário (ROAS). Visitantes qualificados entendem o seu serviço rapidamente e são direcionados a preencher o formulário ou chamar o comercial.",
    entregaveis: [
      "Landing Page de Alta Conversão com Copywriting Persuasivo",
      "Desenvolvimento Otimizado (Mobile-first e Carregamento Rápido)",
      "Integrações de Tracking (Pixel Meta, Google Analytics e Formulários)",
      "Design de Interface (UI/UX) Exclusivo e Sofisticado",
    ],
    etapa: "Etapa 02 - A Marca",
    meta: "Transformar o tráfego dos anúncios em leads altamente qualificados diariamente.",
  },
  "trafego-pago": {
    name: "Tráfego Pago",
    tagline: "Investimento direcionado e sem desperdícios. Atraia quem está pronto para comprar.",
    sintomas: "Você já investiu em tráfego e sentiu que jogou dinheiro fora. Chegam dezenas de mensagens no seu comercial, mas são leads frios, curiosos que não sabem o que querem ou pessoas sem orçamento. Sua equipe comercial perde horas conversando com quem nunca vai comprar.",
    solucao: "Criamos e gerenciamos campanhas direcionadas especificamente para o público com alta intenção de compra e faturamento compatível com sua entrega. Filtramos curiosos e focamos na qualidade dos leads, trabalhando de forma coordenada com a Base estruturada da sua marca.",
    impacto: "Gera previsibilidade de caixa. Seu orçamento de marketing passa a atrair empresários e clientes ideais que já chegam ao comercial cientes do que querem comprar, otimizando o custo por aquisição (CAC).",
    entregaveis: [
      "Configuração Estratégica de Públicos & Exclusão de Curiosos",
      "Criação de Criativos (Anúncios) Persuasivos com Foco em Valor",
      "Gestão de Campanhas em Escala (Google Ads, Meta Ads e LinkedIn Ads)",
      "Relatórios Semanais de Desempenho Comercial & Retorno de Investimento (ROI)",
    ],
    etapa: "Etapa 03 - O Mundo",
    meta: "Direcionar a mensagem da sua marca estruturada diretamente para as pessoas certas.",
  },
  "social-media-conteudo": {
    name: "Social Media & Conteúdo",
    tagline: "Conteúdo que educa o mercado e vende. Seja lembrado como a única opção viável.",
    sintomas: "Seu perfil corporativo está sem atualizações ou publica apenas posts institucionais genéricos que não geram engajamento nem autoridade. Você gasta tempo ou dinheiro contratando posts sem estratégia que não atraem leads reais.",
    solucao: "Criamos uma linha editorial estratégica voltada para o nível de consciência do seu público-alvo. Produzimos roteiros de vídeos educativos sérios (focados no seu método e no dia a dia da entrega) e designs de carrossel de alta percepção de valor.",
    impacto: "Reduz o ciclo de fechamento comercial. O lead chega ao seu WhatsApp comercial já nutrido e educado sobre como funciona o seu serviço, pronto para a contratação.",
    entregaveis: [
      "Planejamento de Linha Editorial Estratégica baseada no Nível de Consciência",
      "Roteirização de Vídeos de Autoridade (Sem dancinhas, focado em entrega real)",
      "Design Gráfico Exclusivo de Alto Padrão para Instagram e LinkedIn",
      "Assessoria de Posicionamento e Storytelling Pessoal",
    ],
    etapa: "Etapa 03 - O Mundo",
    meta: "Nutrir o mercado de forma séria e se consolidar como referência absoluta no seu nicho.",
  },
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = servicesData[slug];
  if (!service) return { title: "Serviço Não Encontrado" };
  return {
    title: `${service.name} · Detalhamento Técnico · BBM space`,
    description: service.tagline,
    alternates: {
      canonical: `https://bbmspace.com/servicos/${slug}`,
    },
    openGraph: {
      title: `${service.name} · Detalhamento Técnico · BBM space`,
      description: service.tagline,
      url: `https://bbmspace.com/servicos/${slug}`,
      siteName: "BBM space",
      locale: "pt_BR",
      type: "website",
      images: [
        {
          url: "https://bbmspace.com/uploads/logo-desktop.png",
          width: 1200,
          height: 630,
          alt: `${service.name} - BBM space`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.name} · Detalhamento Técnico · BBM space`,
      description: service.tagline,
      images: ["https://bbmspace.com/uploads/logo-desktop.png"],
    },
  };
}

export default async function ServicoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = servicesData[slug];

  if (!service) {
    notFound();
  }

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.name,
    "description": service.tagline,
    "provider": {
      "@type": "LocalBusiness",
      "name": "BBM space",
      "image": "https://bbmspace.com/uploads/logo-desktop.png"
    },
    "areaServed": {
      "@type": "Country",
      "name": "BR"
    },
    "category": "Marketing Strategy & Branding Advisory",
    "offers": {
      "@type": "Offer",
      "description": service.meta
    }
  };

  return (
    <div className="bg-[#0B0B0C] text-[#F5F4F0] min-h-screen selection:bg-[#E8232B] selection:text-white flex flex-col justify-between">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <div>
        {/* Navigation */}
        <nav className="border-b border-[rgba(245,244,240,0.12)] max-w-[1280px] mx-auto px-6 md:px-12 py-[22px] flex items-center justify-between box-border">
          <Link href="/" className="flex items-center gap-2">
            {/* Desktop Logo */}
            <div className="hidden sm:block">
              <Image
                src="/uploads/logo-desktop.png"
                alt="BBM space Logo"
                width={160}
                height={40}
                priority
                className="object-contain max-h-[50px] w-auto"
              />
            </div>
            {/* Mobile Logo */}
            <div className="block sm:hidden">
              <Image
                src="/uploads/logo-mobile.png"
                alt="BBM space Icon"
                width={40}
                height={40}
                priority
                className="object-contain rounded-lg"
              />
            </div>
          </Link>
          <div className="hidden sm:flex items-center gap-9 text-sm tracking-[0.04em]">
            <Link href="/#metodo" className="text-[#F5F4F0] hover:text-[#E8232B] transition-colors">
              Método
            </Link>
            <Link href="/#servicos" className="text-[#F5F4F0] hover:text-[#E8232B] transition-colors">
              Serviços
            </Link>
            <Link href="/#sobre" className="text-[#F5F4F0] hover:text-[#E8232B] transition-colors">
              Sobre
            </Link>
            <Link href="/#contato" className="text-[#F5F4F0] hover:text-[#E8232B] transition-colors">
              Contato
            </Link>
            <Link
              href="/aplicar"
              className="border border-[#E8232B] text-[#E8232B] px-[22px] py-[9px] font-medium hover:bg-[#E8232B] hover:text-white transition-all"
            >
              Aplicar
            </Link>
          </div>
          <div className="sm:hidden flex items-center">
            <Link
              href="/aplicar"
              className="border border-[#E8232B] text-[#E8232B] px-4 py-2 font-medium text-xs hover:bg-[#E8232B] hover:text-white transition-all"
            >
              Aplicar
            </Link>
          </div>
        </nav>

        {/* Content Container */}
        <main className="max-w-[1000px] mx-auto px-6 py-12 md:py-20 box-border">
          {/* Breadcrumb / Step Tag */}
          <div className="flex items-center gap-3 mb-6">
            <span className="text-xs font-bold tracking-[0.2em] text-[#E8232B] uppercase bg-[rgba(232,35,43,0.1)] px-3 py-1.5 border border-[rgba(232,35,43,0.2)]">
              {service.etapa}
            </span>
            <span className="text-xs text-[rgba(245,244,240,0.5)] tracking-wider">
              {service.meta}
            </span>
          </div>

          {/* Title & Tagline */}
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-[-0.02em] leading-tight">
            {service.name}
          </h1>
          <p className="text-lg md:text-2xl text-[rgba(245,244,240,0.85)] font-medium leading-relaxed max-w-[800px] mb-12 md:mb-16 border-l-2 border-[#E8232B] pl-6">
            {service.tagline}
          </p>

          {/* Grid: Sintomas vs. Solução */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-stretch mb-16">
            {/* O Que Você Sente (Problem) */}
            <div className="relative border border-[rgba(245,244,240,0.16)] bg-[rgba(245,244,240,0.02)] p-8 md:p-10 flex flex-col justify-between">
              <div>
                <div className="text-[11px] md:text-xs tracking-[0.22em] text-[rgba(245,244,240,0.5)] mb-[14px] uppercase font-bold">
                  SINTOMAS COMUNS NO MERCADO
                </div>
                <h2 className="text-xl md:text-2xl font-bold mb-4">
                  O que a sua empresa sente na pele hoje?
                </h2>
                <p className="text-sm md:text-base leading-relaxed text-[rgba(245,244,240,0.65)] font-sans">
                  {service.sintomas}
                </p>
              </div>
            </div>

            {/* A Solução BBM (Transformation) */}
            <div className="relative border-t-[3px] border-[#E8232B] border border-x-[rgba(245,244,240,0.16)] border-b-[rgba(245,244,240,0.16)] bg-[#141416] p-8 md:p-10 flex flex-col justify-between">
              <div>
                <div className="text-[11px] md:text-xs tracking-[0.22em] text-[#E8232B] mb-[14px] uppercase font-bold">
                  A SOLUÇÃO BBM SPACE
                </div>
                <h2 className="text-xl md:text-2xl font-bold mb-4 text-[#F5F4F0]">
                  Como estruturamos essa entrega
                </h2>
                <p className="text-sm md:text-base leading-relaxed text-[rgba(245,244,240,0.8)] font-sans">
                  {service.solucao}
                </p>
              </div>
            </div>
          </div>

          {/* Impact Block */}
          <div className="relative border border-[rgba(245,244,240,0.14)] p-8 bg-[rgba(232,35,43,0.02)] mb-16">
            <div className="absolute top-[-1px] left-[-1px] w-3 h-3 border-t border-l border-[#E8232B]"></div>
            <div className="text-[11px] md:text-xs tracking-[0.22em] text-[#E8232B] mb-2 uppercase font-bold">
              O IMPACTO NO SEU CAIXA
            </div>
            <h2 className="text-xl md:text-2xl font-bold mb-3 text-white">
              Por que isso gera mais faturamento e margem?
            </h2>
            <p className="text-sm md:text-base leading-relaxed text-[rgba(245,244,240,0.7)] font-sans">
              {service.impacto}
            </p>
          </div>

          {/* Deliverables */}
          <div className="mb-20">
            <h2 className="text-2xl md:text-3xl font-bold mb-8">
              O que está incluído na entrega do serviço
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {service.entregaveis.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-4 p-5 border border-[rgba(245,244,240,0.1)] bg-[rgba(245,244,240,0.01)]"
                >
                  <span className="text-sm md:text-base text-[#E8232B] font-bold">
                    ✓
                  </span>
                  <span className="text-sm md:text-base text-[rgba(245,244,240,0.8)] font-sans">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Program Integration CTA */}
          <div className="border border-[rgba(245,244,240,0.16)] bg-[rgba(245,244,240,0.02)] p-8 md:p-12 text-center relative">
            <div className="absolute top-[-1px] left-[-1px] w-4 h-4 border-t-2 border-l-2 border-[#E8232B]"></div>
            <div className="absolute bottom-[-1px] right-[-1px] w-4 h-4 border-b-2 border-r-2 border-[#E8232B]"></div>
            
            <div className="text-[11px] md:text-xs tracking-[0.28em] text-[rgba(245,244,240,0.5)] mb-4 font-bold uppercase">
              PROGRAMA DE CONSULTORIA ESTRATÉGICA
            </div>
            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-[#F5F4F0] max-w-[620px] mx-auto leading-tight">
              Esta solução é parte da nossa assessoria de 6 meses
            </h2>
            <p className="text-sm md:text-base text-[rgba(245,244,240,0.65)] max-w-[500px] mx-auto leading-relaxed mb-8">
              Não vendemos entregáveis isolados porque acreditamos que o marketing sem a base estruturada queima dinheiro. Inscreva sua marca para o nosso processo de seleção.
            </p>
            <Link
              href="/aplicar"
              className="block sm:inline-block w-full sm:w-auto text-center bg-[#E8232B] text-white px-8 py-4 md:px-12 md:py-5 text-sm md:text-base font-medium tracking-[0.02em] hover:bg-[#ff4d54] transition-colors"
            >
              Preencher aplicação →
            </Link>
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer id="contato" className="border-t border-[rgba(245,244,240,0.12)]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-14 box-border flex flex-col md:flex-row justify-between items-center gap-6 flex-wrap">
          <div className="flex items-center">
            <Image
              src="/uploads/logo-desktop.png"
              alt="BBM space Logo"
              width={140}
              height={35}
              className="object-contain max-h-[40px] w-auto"
            />
          </div>
          <div className="flex gap-8 text-[14.5px] tracking-[0.03em] flex-wrap justify-center">
            <a
              href="https://wa.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[rgba(245,244,240,0.7)] hover:text-[#E8232B] transition-colors"
            >
              WhatsApp
            </a>
            <a
              href="https://instagram.com/gabrieloevangelista"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[rgba(245,244,240,0.7)] hover:text-[#E8232B] transition-colors"
            >
              Instagram
            </a>
            <a
              href="mailto:contato@bbmspace.com"
              className="text-[rgba(245,244,240,0.7)] hover:text-[#E8232B] transition-colors"
            >
              contato@bbmspace.com
            </a>
          </div>
          <div className="text-xs text-[rgba(245,244,240,0.4)] text-center md:text-right">
            © 2026 BBM space · Soluções digitais para sua empresa
          </div>
        </div>
      </footer>
    </div>
  );
}
