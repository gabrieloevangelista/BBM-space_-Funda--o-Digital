"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

interface StatusRow {
  label: string;
  pct: string;
  filled: number;
}

const statusRows: StatusRow[] = [
  { label: "POSICIONAMENTO", pct: "35%", filled: 7 },
  { label: "IDENTIDADE", pct: "50%", filled: 10 },
  { label: "TRÁFEGO CERTO", pct: "20%", filled: 4 },
];

const steps = [
  {
    num: "01",
    title: "BASE",
    desc: "Diagnóstico completo e posicionamento. Definimos promessa, diferencial e a mensagem que fala só com o seu cliente ideal.",
  },
  {
    num: "02",
    title: "MARCA",
    desc: "Identidade visual e presença digital coerentes com o posicionamento. Sua marca ganha corpo e autoridade.",
  },
  {
    num: "03",
    title: "MUNDO",
    desc: "Tráfego, conteúdo e marketing para o público certo, elevando o nível de consciência de quem ainda não está pronto.",
  },
];

const services = [
  {
    num: "01",
    name: "Posicionamento & estratégia",
    desc: "A base de tudo: diagnóstico, promessa, diferencial e plano de comunicação.",
    slug: "posicionamento-estategia",
  },
  {
    num: "02",
    name: "Identidade visual",
    desc: "Branding completo pra sua marca ser reconhecida e respeitada.",
    slug: "identidade-visual",
  },
  {
    num: "03",
    name: "Sites & landing pages",
    desc: "Páginas que convertem porque falam com o cliente certo.",
    slug: "sites-landing-pages",
  },
  {
    num: "04",
    name: "Tráfego pago",
    desc: "Investimento direcionado, sem queimar verba com curiosos.",
    slug: "trafego-pago",
  },
  {
    num: "05",
    name: "Social media & conteúdo",
    desc: "Conteúdo que eleva a consciência do público até ele virar o cliente certo.",
    slug: "social-media-conteudo",
  },
];

function StatusProgressBar({ filled, total = 20 }: { filled: number; total?: number }) {
  return (
    <div className="flex gap-[3px] flex-1 h-full">
      {Array.from({ length: total }, (_, i) => {
        const isFilled = i < filled;
        const isLastFilled = i === filled - 1;
        return (
          <span
            key={i}
            className={`h-full flex-1 transition-all duration-300 ${
              isLastFilled
                ? "bg-[#E8232B] blink-seg"
                : isFilled
                ? "bg-[#E8232B]"
                : "bg-[rgba(245,244,240,0.12)]"
            }`}
          />
        );
      })}
    </div>
  );
}

export default function HomeClient() {
  const mainRef = useRef<HTMLDivElement>(null);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  useGSAP(() => {
    // 1. Hero entry animations
    gsap.from(".hero-animate-title", {
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: "power3.out",
    });
    gsap.from(".hero-animate-desc", {
      opacity: 0,
      y: 30,
      duration: 0.8,
      delay: 0.2,
      ease: "power3.out",
    });
    gsap.from(".hero-animate-actions", {
      opacity: 0,
      y: 20,
      duration: 0.6,
      delay: 0.4,
      ease: "power2.out",
    });
    gsap.from(".hero-animate-status", {
      opacity: 0,
      x: 30,
      duration: 0.8,
      delay: 0.3,
      ease: "power3.out",
    });

    // 2. ScrollTrigger Animations
    const problemCards = gsap.utils.toArray(".scroll-animate-card") as HTMLElement[];
    problemCards.forEach((card) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          toggleActions: "play none none none",
        },
        opacity: 0,
        y: 40,
        duration: 0.6,
        ease: "power2.out",
      });
    });

    const metodoCols = gsap.utils.toArray(".scroll-animate-metodo") as HTMLElement[];
    metodoCols.forEach((col) => {
      gsap.from(col, {
        scrollTrigger: {
          trigger: col,
          start: "top 85%",
          toggleActions: "play none none none",
        },
        opacity: 0,
        y: 45,
        duration: 0.7,
        ease: "power2.out",
      });
    });

    const serviceRows = gsap.utils.toArray(".scroll-animate-service") as HTMLElement[];
    serviceRows.forEach((el) => {
      gsap.from(el, {
        scrollTrigger: {
          trigger: el,
          start: "top 90%",
          toggleActions: "play none none none",
        },
        opacity: 0,
        x: -20,
        duration: 0.5,
        ease: "power2.out",
      });
    });

    const caseElements = gsap.utils.toArray(".scroll-animate-case") as HTMLElement[];
    caseElements.forEach((el) => {
      gsap.from(el, {
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none none",
        },
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power2.out",
      });
    });

    const stepElements = gsap.utils.toArray(".scroll-animate-step") as HTMLElement[];
    stepElements.forEach((el) => {
      gsap.from(el, {
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none none",
        },
        opacity: 0,
        y: 40,
        duration: 0.6,
        ease: "power2.out",
      });
    });

    const faqElements = gsap.utils.toArray(".scroll-animate-faq") as HTMLElement[];
    faqElements.forEach((el) => {
      gsap.from(el, {
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none none",
        },
        opacity: 0,
        y: 35,
        duration: 0.6,
        ease: "power2.out",
      });
    });

  }, { scope: mainRef });

  return (
    <div ref={mainRef} className="bg-[#0B0B0C] text-[#F5F4F0] min-h-screen selection:bg-[#E8232B] selection:text-white font-sans">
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
          <a href="#metodo" className="text-[#F5F4F0] hover:text-[#E8232B] transition-colors">
            Método
          </a>
          <a href="#servicos" className="text-[#F5F4F0] hover:text-[#E8232B] transition-colors">
            Serviços
          </a>
          <a href="#sobre" className="text-[#F5F4F0] hover:text-[#E8232B] transition-colors">
            Sobre
          </a>
          <a href="#contato" className="text-[#F5F4F0] hover:text-[#E8232B] transition-colors">
            Contato
          </a>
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

      {/* Hero Header */}
      <header className="max-w-[1280px] mx-auto px-6 md:px-12 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-12 lg:gap-16 items-center box-border">
        <div className="relative py-2 pl-7">
          <div className="absolute top-0 left-0 w-[18px] h-[18px] border-t-2 border-l-2 border-[#E8232B]"></div>
          <div className="absolute bottom-0 left-0 w-[18px] h-[18px] border-b-2 border-l-2 border-[#E8232B]"></div>
          <div className="text-xs md:text-sm tracking-[0.28em] text-[rgba(245,244,240,0.55)] uppercase mb-[22px]">
            {"// Soluções digitais para sua empresa"}
          </div>
          <h1 className="margin-0 mb-6 text-5xl md:text-7xl lg:text-[76px] leading-[0.98] font-bold tracking-[-0.02em] text-wrap-balance hero-animate-title">
            Antes do marketing, vem a <span className="text-[#E8232B]">base</span>.
          </h1>
          <p className="margin-0 mb-9 text-base md:text-[19px] leading-[1.55] text-[rgba(245,244,240,0.72)] max-w-[560px] text-wrap-pretty hero-animate-desc">
            Estruturamos o posicionamento da sua marca antes de investir em tráfego. Na prática: você economiza, ganha autoridade e conquista o cliente certo, não o curioso.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 items-center hero-animate-actions w-full">
            <Link
              href="/aplicar"
              className="w-full sm:w-auto text-center block sm:inline-block bg-[#E8232B] text-white px-6 py-4 md:px-[34px] text-base font-medium tracking-[0.02em] hover:bg-[#ff4d54] transition-colors"
            >
              Iniciar aplicação →
            </Link>
            <a
              href="#metodo"
              className="w-full sm:w-auto text-center block sm:inline-block border border-[rgba(245,244,240,0.3)] text-[#F5F4F0] px-6 py-[15px] md:px-[30px] text-base hover:border-[#F5F4F0] transition-colors"
            >
              Conhecer o método
            </a>
          </div>
        </div>

        {/* Brand Status Box */}
        <div className="relative border border-[rgba(245,244,240,0.16)] p-6 md:p-[30px] md:pb-[26px] bg-[rgba(245,244,240,0.03)] hero-animate-status">
          <div className="absolute top-[-1px] right-[-1px] w-4 h-4 border-t-2 border-r-2 border-[#E8232B]"></div>
          <div className="absolute bottom-[-1px] left-[-1px] w-4 h-4 border-b-2 border-l-2 border-[#E8232B]"></div>
          <div className="text-[11px] md:text-xs tracking-[0.24em] text-[rgba(245,244,240,0.5)] mb-5">
            STATUS DA MARCA / DIAGNÓSTICO
          </div>
          <div className="flex flex-col gap-[18px]">
            {statusRows.map((row, index) => (
              <div key={index}>
                <div className="flex justify-between text-xs md:text-[13px] tracking-[0.08em] mb-[7px]">
                  <span>{row.label}</span>
                  <span className="text-[#E8232B] font-medium">{row.pct}</span>
                </div>
                <div
                  className="border border-[rgba(245,244,240,0.35)] h-4 flex gap-[3px] p-[3px]"
                  aria-hidden="true"
                >
                  <StatusProgressBar filled={row.filled} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-[22px] pt-4 border-t border-dashed border-[rgba(245,244,240,0.18)] text-[12.5px] leading-relaxed text-[rgba(245,244,240,0.55)]">
            A maioria das empresas investe em tráfego com a base incompleta. É aqui que o dinheiro vaza.
          </div>
        </div>
      </header>

      {/* Main content wrapped in semantic <main> tag for SEO/AEO/GEO */}
      <main>
        {/* The Problem Section */}
        <section className="bg-[#F5F4F0] text-[#141416]">
          <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-20 md:py-[100px] box-border">
            <div className="text-xs md:text-sm tracking-[0.28em] text-[#E8232B] uppercase mb-[18px] font-bold">
              {"// O problema"}
            </div>
            <h2 className="margin-0 mb-14 text-3xl md:text-[44px] leading-[1.08] font-bold tracking-[-0.01em] max-w-[720px] text-wrap-balance">
              Mais clientes não é a meta. O cliente certo é.
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-[28px]">
              <div className="border border-[rgba(20,20,22,0.18)] p-8 md:p-[38px] md:pb-[36px] bg-white scroll-animate-card">
                <div className="text-[11px] md:text-xs tracking-[0.22em] text-[rgba(20,20,22,0.45)] mb-[14px] uppercase font-bold">
                  O QUE TODA AGÊNCIA PROMETE
                </div>
                <div className="text-2xl md:text-[30px] font-bold line-through text-[rgba(20,20,22,0.4)] mb-[14px]">
                  Muitos clientes
                </div>
                <p className="margin-0 text-sm md:text-base leading-relaxed text-[rgba(20,20,22,0.65)]">
                  Volume de leads curiosos que negociam preço, tomam seu tempo e não fecham. Sua energia gasta com a pessoa errada.
                </p>
              </div>
              <div className="border-t-[3px] border-t-[#E8232B] p-8 md:p-[38px] md:pb-[36px] bg-[#141416] text-[#F5F4F0] scroll-animate-card">
                <div className="text-[11px] md:text-xs tracking-[0.22em] text-[#E8232B] mb-[14px] uppercase font-bold">
                  O QUE A BBM space ENTREGA
                </div>
                <div className="text-2xl md:text-[30px] font-bold mb-[14px]">
                  O cliente certo
                </div>
                <p className="margin-0 text-sm md:text-base leading-relaxed text-[rgba(245,244,240,0.72)]">
                  Com a base e o posicionamento estruturados, sua comunicação eleva o nível de consciência do público — e atrai quem está pronto pra comprar.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* The Mechanism Section */}
        <section id="metodo" className="bg-[#F5F4F0] text-[#141416] scroll-mt-6">
          <div className="max-w-[1280px] mx-auto px-6 md:px-12 pb-24 md:pb-[110px] box-border">
            <div className="text-xs md:text-sm tracking-[0.28em] text-[#E8232B] uppercase mb-[18px] font-bold">
              {"// O mecanismo"}
            </div>
            <h2 className="margin-0 mb-3 text-3xl md:text-[44px] font-bold tracking-[-0.01em]">
              Método BBM
            </h2>
            <p className="margin-0 mb-[52px] text-base md:text-lg text-[rgba(20,20,22,0.6)]">
              Coloque sua marca no mundo, nesta ordem.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-[28px]">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className="relative border border-[rgba(20,20,22,0.18)] bg-white p-8 md:p-[34px] md:pb-[30px] scroll-animate-metodo"
                >
                  <div className="absolute top-[-1px] left-[-1px] w-[14px] h-[14px] border-t-2 border-l-2 border-[#E8232B]"></div>
                  <div className="text-[44px] md:text-[52px] font-bold text-[#E8232B] leading-none mb-[18px]">
                    {step.num}
                  </div>
                  <div className="text-lg md:text-[22px] font-bold tracking-[0.04em] mb-[10px]">
                    {step.title}
                  </div>
                  <p className="margin-0 text-sm md:text-[15.5px] leading-relaxed text-[rgba(20,20,22,0.65)]">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="servicos" className="border-t border-[rgba(245,244,240,0.12)] scroll-mt-6">
          <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-20 md:py-[100px] box-border">
            <div className="text-xs md:text-sm tracking-[0.28em] text-[#E8232B] uppercase mb-[18px] font-bold">
              {"// Serviços"}
            </div>
            <h2 className="margin-0 mb-[52px] text-3xl md:text-[44px] font-bold text-[#F5F4F0] tracking-[-0.01em]">
              O que construímos com você
            </h2>
            <div className="flex flex-col">
              {services.map((sv, index) => (
                <Link
                  key={index}
                  href={`/servicos/${sv.slug}`}
                  className="grid grid-cols-1 sm:grid-cols-[80px_1.5fr_2fr_40px] items-center gap-4 sm:gap-6 py-6 px-2 border-t border-[rgba(245,244,240,0.14)] text-[#F5F4F0] hover:bg-[rgba(245,244,240,0.05)] transition-all group scroll-animate-service"
                >
                  <span className="text-sm md:text-[15px] text-[#E8232B] tracking-[0.1em]">
                    {sv.num}
                  </span>
                  <span className="text-xl md:text-2xl font-bold group-hover:text-[#E8232B] transition-colors">
                    {sv.name}
                  </span>
                  <span className="text-sm md:text-[15px] text-[rgba(245,244,240,0.55)] leading-relaxed">
                    {sv.desc}
                  </span>
                  <span className="text-lg md:text-[22px] text-[#E8232B] text-right sm:text-left transition-transform duration-300 group-hover:translate-x-2">
                    →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Success Cases Section */}
        <section id="cases" className="bg-[#F5F4F0] text-[#141416] border-t border-[rgba(20,20,22,0.08)] scroll-mt-6">
          <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-20 md:py-[100px] box-border">
            <div className="text-xs md:text-sm tracking-[0.28em] text-[#E8232B] uppercase mb-[18px] font-bold">
              {"// Casos de sucesso"}
            </div>
            <h2 className="margin-0 mb-16 text-3xl md:text-[44px] leading-tight font-bold text-[#141416] tracking-[-0.01em]">
              Resultados na prática
            </h2>

            <div className="flex flex-col gap-20">
              {/* CASE 01: RONILDO EPS */}
              <div className="scroll-animate-case">
                <div className="text-xs tracking-[0.2em] text-[#E8232B] font-bold mb-6 uppercase">
                  CASE 01 / CONSTRUÇÃO CIVIL (RONILDO EPS)
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
                  {/* Case Background & Challenge */}
                  <div className="flex flex-col justify-between border border-[rgba(20,20,22,0.18)] p-8 md:p-10 bg-white">
                    <div>
                      <div className="text-[11px] md:text-xs tracking-[0.22em] text-[rgba(20,20,22,0.45)] mb-[14px] uppercase font-bold">
                        O CENÁRIO ANTES DA BASE
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold mb-4">
                        Ronildo EPS (Construtor / Empreiteiro)
                      </h3>
                      <p className="text-sm md:text-base leading-relaxed text-[rgba(20,20,22,0.65)] mb-6">
                        Mesmo tendo alguns seguidores, a comunicação era amadora. Os vídeos eram gravados sem direção de imagem e posicionamento comercial. O resultado era a atração constante de leads frios e barganha pelo valor do m² construído.
                      </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[rgba(20,20,22,0.12)] pt-6">
                      <div>
                        <div className="text-xl md:text-2xl font-bold text-[#E8232B] leading-none mb-1">Amador</div>
                        <div className="text-[10px] text-[rgba(20,20,22,0.5)] uppercase tracking-wider font-sans">Perfil anterior</div>
                      </div>
                      <div>
                        <div className="text-xl md:text-2xl font-bold text-[#E8232B] leading-none mb-1">Leads frios</div>
                        <div className="text-[10px] text-[rgba(20,20,22,0.5)] uppercase tracking-wider font-sans">Atração</div>
                      </div>
                      <div>
                        <div className="text-xl md:text-2xl font-bold text-[#E8232B] leading-none mb-1">Barganha</div>
                        <div className="text-[10px] text-[rgba(20,20,22,0.5)] uppercase tracking-wider font-sans">Negociação</div>
                      </div>
                    </div>
                  </div>

                  {/* Strategy & Results */}
                  <div className="flex flex-col justify-between border-t-[3px] border-[#E8232B] p-8 md:p-10 bg-[#141416] text-[#F5F4F0]">
                    <div>
                      <div className="text-[11px] md:text-xs tracking-[0.22em] text-[#E8232B] mb-[14px] uppercase font-bold">
                        A BASE BBM & TRANSFORMAÇÃO
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold mb-4 text-[#F5F4F0]">
                        Ajuste de Imagem e Educação dos Leads
                      </h3>
                      <p className="text-sm md:text-base leading-relaxed text-[rgba(245,244,240,0.72)] mb-6">
                        Modelamos a imagem de presença em obra, focamos em conteúdo educativo sério e fomos diretos ao ponto, sem brincadeiras amadoras. O público passou a entender o valor técnico da entrega. Com anúncios estruturados sob essa nova base, os leads qualificados corporativos começaram a fechar.
                      </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[rgba(245,244,240,0.12)] pt-6">
                      <div>
                        <div className="text-xl md:text-2xl font-bold text-[#E8232B] leading-none mb-1">m² Premium</div>
                        <div className="text-[10px] text-[rgba(245,244,240,0.5)] uppercase tracking-wider font-sans font-bold">Valorização</div>
                      </div>
                      <div>
                        <div className="text-xl md:text-2xl font-bold text-[#E8232B] leading-none mb-1">Qualificados</div>
                        <div className="text-[10px] text-[rgba(245,244,240,0.5)] uppercase tracking-wider font-sans font-bold">Leads corretos</div>
                      </div>
                      <div>
                        <div className="text-xl md:text-2xl font-bold text-[#E8232B] leading-none mb-1">Percepção</div>
                        <div className="text-[10px] text-[rgba(245,244,240,0.5)] uppercase tracking-wider font-sans font-bold">Valor agregado</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* CASE 02: TERRINHA ALIMENTOS */}
              <div className="scroll-animate-case">
                <div className="text-xs tracking-[0.2em] text-[#E8232B] font-bold mb-6 uppercase">
                  CASE 02 / INDÚSTRIA ALIMENTÍCIA (TERRINHA ALIMENTOS)
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
                  {/* Case Background & Challenge */}
                  <div className="flex flex-col justify-between border border-[rgba(20,20,22,0.18)] p-8 md:p-10 bg-white">
                    <div>
                      <div className="text-[11px] md:text-xs tracking-[0.22em] text-[rgba(20,20,22,0.45)] mb-[14px] uppercase font-bold">
                        O CENÁRIO ANTES DA BASE
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold mb-4">
                        Terrinha Alimentos (Indústria de Tapioca)
                      </h3>
                      <p className="text-sm md:text-base leading-relaxed text-[rgba(20,20,22,0.65)] mb-6">
                        A comunicação focava em vídeos institucionais frios baseados em artes gráficas estáticas, sem conexão humana. Havia baixo envolvimento do público com a marca e ausência de narrativas de uso no dia a dia.
                      </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[rgba(20,20,22,0.12)] pt-6">
                      <div>
                        <div className="text-xl md:text-2xl font-bold text-[#E8232B] leading-none mb-1">Artificial</div>
                        <div className="text-[10px] text-[rgba(20,20,22,0.5)] uppercase tracking-wider font-sans">Estilo do vídeo</div>
                      </div>
                      <div>
                        <div className="text-xl md:text-2xl font-bold text-[#E8232B] leading-none mb-1">Foco em Arte</div>
                        <div className="text-[10px] text-[rgba(20,20,22,0.5)] uppercase tracking-wider font-sans">Direção</div>
                      </div>
                      <div>
                        <div className="text-xl md:text-2xl font-bold text-[#E8232B] leading-none mb-1">Baixo</div>
                        <div className="text-[10px] text-[rgba(20,20,22,0.5)] uppercase tracking-wider font-sans">Engajamento</div>
                      </div>
                    </div>
                  </div>

                  {/* Strategy & Results */}
                  <div className="flex flex-col justify-between border-t-[3px] border-[#E8232B] p-8 md:p-10 bg-[#141416] text-[#F5F4F0]">
                    <div>
                      <div className="text-[11px] md:text-xs tracking-[0.22em] text-[#E8232B] mb-[14px] uppercase font-bold">
                        A BASE BBM & TRANSFORMAÇÃO
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold mb-4 text-[#F5F4F0]">
                        Humanização da Marca & Collab com Influencers
                      </h3>
                      <p className="text-sm md:text-base leading-relaxed text-[rgba(245,244,240,0.72)] mb-6">
                        Ajustamos a estratégia para falar diretamente com influenciadores que já preparavam receitas com a tapioca. Desenvolvemos collabs de vídeos humanizados e orgânicos demonstrando o produto em uso real. A marca explodiu em seguidores, engajamento orgânico e se consolidou como a tapioca mais vendida do mundo.
                      </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[rgba(245,244,240,0.12)] pt-6">
                      <div>
                        <div className="text-xl md:text-2xl font-bold text-[#E8232B] leading-none mb-1">Humanizado</div>
                        <div className="text-[10px] text-[rgba(245,244,240,0.5)] uppercase tracking-wider font-sans font-bold">Conteúdo real</div>
                      </div>
                      <div>
                        <div className="text-xl md:text-2xl font-bold text-[#E8232B] leading-none mb-1">Collab</div>
                        <div className="text-[10px] text-[rgba(245,244,240,0.5)] uppercase tracking-wider font-sans font-bold">Parcerias</div>
                      </div>
                      <div>
                        <div className="text-xl md:text-2xl font-bold text-[#E8232B] leading-none mb-1">Top 1 Vendas</div>
                        <div className="text-[10px] text-[rgba(245,244,240,0.5)] uppercase tracking-wider font-sans font-bold">Líder mundial</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Founder Section */}
        <section
          id="sobre"
          className="relative bg-[url('/uploads/nao_quero_esse_oculos_quero_202607051258.jpeg')] bg-center bg-cover bg-no-repeat bg-fixed scroll-mt-6"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0C]/92 via-[#0B0B0C]/72 to-[#0B0B0C]/25"></div>
          <div className="relative max-w-[1280px] mx-auto px-6 md:px-12 py-28 md:py-[150px] box-border">
            <div className="max-w-[560px]">
              <div className="text-xs md:text-sm tracking-[0.28em] text-[#E8232B] uppercase mb-[18px] font-bold">
                {"// Quem guia a missão"}
              </div>
              <h2 className="margin-0 mb-[18px] text-3xl md:text-[42px] font-bold tracking-[-0.01em] text-[#F5F4F0]">
                Gabriel Evangelista
              </h2>
              <p className="margin-0 mb-[18px] text-base md:text-[17px] leading-relaxed text-[rgba(245,244,240,0.8)] text-wrap-pretty">
                Fundador da BBM space. Big Business Mindset: a mentalidade de grandes negócios aplicada a empresas que querem crescer com direção, atingindo as pessoas certas em vez do maior número de pessoas.
              </p>
              <a
                href="https://instagram.com/gabrieloevangelista"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E8232B] hover:text-[#ff4d54] font-medium tracking-[0.04em] hover:underline"
              >
                @gabrieloevangelista →
              </a>
            </div>
          </div>
        </section>

        {/* The Program Section */}
        <section id="programa" className="border-t border-[rgba(245,244,240,0.12)] bg-[#0B0B0C] scroll-mt-6">
          <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-20 md:py-[100px] box-border">
            <div className="text-xs md:text-sm tracking-[0.28em] text-[#E8232B] uppercase mb-[18px] font-bold">
              {"// A estrutura comercial"}
            </div>
            <h2 className="margin-0 mb-4 text-3xl md:text-[44px] font-bold text-[#F5F4F0] tracking-[-0.01em]">
              Como funciona a nossa assessoria
            </h2>
            <p className="margin-0 mb-14 text-base md:text-lg text-[rgba(245,244,240,0.6)] max-w-[680px]">
              Um programa de **6 meses** desenhado para empresários que buscam alinhar posicionamento de marca, presença de autoridade e tráfego pago escalável.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="relative border border-[rgba(245,244,240,0.14)] p-8 bg-[rgba(245,244,240,0.02)] scroll-animate-step">
                <div className="absolute top-[-1px] left-[-1px] w-3 h-3 border-t border-l border-[#E8232B]"></div>
                <div className="text-sm text-[#E8232B] font-bold mb-2 uppercase tracking-widest">Etapa 01</div>
                <h3 className="text-xl font-bold mb-4 text-white">Alinhamento & Base</h3>
                <p className="text-sm md:text-[14.5px] leading-relaxed text-[rgba(245,244,240,0.6)]">
                  Estruturamos as bases do seu diferencial. Definimos a mensagem principal que fala apenas com o lead que tem condições e interesse de pagar o seu valor.
                </p>
              </div>

              <div className="relative border border-[rgba(245,244,240,0.14)] p-8 bg-[rgba(245,244,240,0.02)] scroll-animate-step">
                <div className="absolute top-[-1px] left-[-1px] w-3 h-3 border-t border-l border-[#E8232B]"></div>
                <div className="text-sm text-[#E8232B] font-bold mb-2 uppercase tracking-widest">Etapa 02</div>
                <h3 className="text-xl font-bold mb-4 text-white">Modelagem de Imagem</h3>
                <p className="text-sm md:text-[14.5px] leading-relaxed text-[rgba(245,244,240,0.6)]">
                  Ajustamos sua comunicação de marca: desde o alinhamento visual nos vídeos até a criação de um método educativo que posiciona sua empresa como a maior autoridade do setor.
                </p>
              </div>

              <div className="relative border border-[rgba(245,244,240,0.14)] p-8 bg-[rgba(245,244,240,0.02)] scroll-animate-step">
                <div className="absolute top-[-1px] left-[-1px] w-3 h-3 border-t border-l border-[#E8232B]"></div>
                <div className="text-sm text-[#E8232B] font-bold mb-2 uppercase tracking-widest">Etapa 03</div>
                <h3 className="text-xl font-bold mb-4 text-white">Mundo & Escala</h3>
                <p className="text-sm md:text-[14.5px] leading-relaxed text-[rgba(245,244,240,0.6)]">
                  Distribuímos campanhas de tráfego pago sob essa nova marca estruturada. Atraímos leads qualificados prontos para comprar, ignorando os curiosos.
                </p>
              </div>
            </div>

            <div className="mt-12 p-6 border-l-2 border-[#E8232B] bg-[rgba(245,244,240,0.02)] max-w-[800px] text-xs md:text-sm text-[rgba(245,244,240,0.55)] leading-relaxed">
              * Por ser uma assessoria personalizada com envolvimento direto nas marcas de nossos clientes, os planos de investimento são apresentados em reuniões individuais de diagnóstico, após avaliação prévia e aprovação da aplicação.
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="border-t border-[rgba(245,244,240,0.12)] bg-[#0B0B0C] scroll-mt-6">
          <div className="max-w-[900px] mx-auto px-6 py-20 md:py-[100px] box-border">
            <div className="text-xs md:text-sm tracking-[0.28em] text-[#E8232B] uppercase mb-[18px] font-bold text-center">
              {"// Dúvidas comuns"}
            </div>
            <h2 className="margin-0 mb-12 text-3xl md:text-[44px] font-bold text-[#F5F4F0] tracking-[-0.01em] text-center">
              Perguntas Frequentes
            </h2>

            <div className="flex flex-col gap-6">
              {[
                {
                  q: "O que é a \"Base\" de uma marca?",
                  a: "A Base é o alinhamento estratégico do seu posicionamento, diferencial e mensagem comercial. Antes de investir dinheiro em tráfego pago (anúncios), a sua marca precisa ter clareza sobre qual promessa ela oferece e com quem ela quer falar. Isso evita atrair curiosos e queimar caixa de forma desordenada."
                },
                {
                  q: "Para quem é a assessoria da BBM space?",
                  a: "Nossa assessoria é voltada exclusivamente para empresários de médio e grande porte que buscam elevar a percepção de valor dos seus serviços ou produtos no mercado digital, saindo de vez da guerra por preços baixos."
                },
                {
                  q: "Qual a duração da assessoria e o que é entregue?",
                  a: "O programa completo tem duração mínima de 6 meses. Ele envolve a modelagem completa do posicionamento, design de identidade visual premium, desenvolvimento de landing pages persuasivas de alta performance e a gestão direta das campanhas de tráfego pago."
                },
                {
                  q: "A BBM space executa os serviços ou apenas assessora?",
                  a: "Nós fazemos a execução estratégica ponta a ponta. Isso significa que estruturamos o posicionamento, desenhamos a marca, desenvolvemos as páginas e criamos/gerenciamos as campanhas de tráfego pago direcionadas."
                },
                {
                  q: "Como funcionam os valores e contratação?",
                  a: "Por se tratar de uma assessoria de alta fidelidade e envolvimento direto com as marcas de nossos clientes, os valores são personalizados. O primeiro passo é preencher o formulário de aplicação. Caso a sua empresa se qualifique, agendaremos uma reunião de diagnóstico individual com Gabriel Evangelista."
                }
              ].map((faq, idx) => {
                const isOpen = activeFaq === idx;
                return (
                  <div 
                    key={idx} 
                    className="border border-[rgba(245,244,240,0.12)] bg-[rgba(245,244,240,0.01)] scroll-animate-faq transition-colors duration-300 hover:bg-[rgba(245,244,240,0.02)]"
                  >
                    <button
                      onClick={() => setActiveFaq(isOpen ? null : idx)}
                      className="w-full text-left p-6 md:p-8 flex items-center justify-between gap-4 bg-transparent border-0 cursor-pointer outline-none group"
                    >
                      <h3 className="text-base md:text-lg font-bold text-white group-hover:text-[#E8232B] transition-colors pr-4">
                        {faq.q}
                      </h3>
                      <span 
                        className={`text-xl md:text-2xl font-light text-[rgba(245,244,240,0.4)] transition-transform duration-300 ${
                          isOpen ? "rotate-45 text-[#E8232B]" : ""
                        }`}
                        aria-hidden="true"
                      >
                        +
                      </span>
                    </button>
                    <div 
                      className={`overflow-hidden transition-all duration-300 ease-in-out ${
                        isOpen ? "max-h-[300px] border-t border-[rgba(245,244,240,0.08)] opacity-100" : "max-h-0 opacity-0"
                      }`}
                    >
                      <div className="p-6 md:p-8 pt-4 md:pt-4">
                        <p className="margin-0 text-sm md:text-[14.5px] leading-relaxed text-[rgba(245,244,240,0.65)] font-sans">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section id="aplicar" className="border-t border-[rgba(245,244,240,0.12)] scroll-mt-6">
          <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-24 md:py-[110px] box-border text-center">
            <div className="text-xs md:text-sm tracking-[0.28em] text-[rgba(245,244,240,0.5)] uppercase mb-5 font-bold">
              PRÓXIMA ETAPA: APLICAÇÃO
            </div>
            <h2 className="mx-auto mb-5 text-4xl md:text-[54px] font-bold text-[#F5F4F0] tracking-[-0.02em] max-w-[760px] leading-[1.05] text-wrap-balance">
              Pronto pra conquistar o cliente certo?
            </h2>
            <p className="mx-auto mb-10 text-base md:text-lg text-[rgba(245,244,240,0.65)] max-w-[560px] leading-relaxed">
              A aplicação leva 2 minutos. Ela existe pra garantir que a gente trabalhe apenas com quem está pronto pra construir a base.
            </p>
            <Link
              href="/aplicar"
              className="block sm:inline-block w-full sm:w-auto text-center bg-[#E8232B] text-white px-8 py-5 md:px-[46px] md:py-[18px] text-base md:text-[17px] font-medium tracking-[0.02em] hover:bg-[#ff4d54] transition-colors"
            >
              Preencher aplicação →
            </Link>
          </div>
        </section>
      </main>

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
