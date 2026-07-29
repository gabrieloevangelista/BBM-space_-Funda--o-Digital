"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

interface FormState {
  nome: string;
  empresa: string;
  segmento: string;
  whatsapp: string;
  instagram: string;
  momento: string;
  faturamento: string;
  investimento: string;
  presenca: string;
  educacional: string;
  escritorio: string;
  desafio: string;
  inicio: string;
}

export default function ObrigadoQualificado() {
  const [f, setF] = useState<FormState | null>(null);
  const [countdown, setCountdown] = useState(3);
  const [waLink, setWaLink] = useState("https://wa.me/");
  const redirectTriggered = useRef(false);

  useEffect(() => {
    // Read from sessionStorage
    try {
      const saved = sessionStorage.getItem("bbm_application");
      if (saved) {
        const parsed = JSON.parse(saved) as FormState;
        
        // Defer state updates to avoid synchronous cascading render warnings
        setTimeout(() => {
          setF(parsed);

          // Pre-formatted link
          const summaryText = `APLICACAO BBM space\n\nNome: ${parsed.nome}\nEmpresa: ${parsed.empresa}\nSegmento: ${parsed.segmento || "Não informado"}\nWhatsApp: ${parsed.whatsapp}\nInstagram/site: ${parsed.instagram || "Não informado"}\nMomento: ${parsed.momento}\nFaturamento: ${parsed.faturamento}\nInvestimento atual: ${parsed.investimento || "Não informado"}\nPresença da marca: ${parsed.presenca}\nConteúdo educacional/método: ${parsed.educacional}\nEscritório físico: ${parsed.escritorio}\nDesafio: ${parsed.desafio}\nInício: ${parsed.inicio}`;

          const encodedSummary = encodeURIComponent(summaryText);
          const whatsappNumber = ""; // Can be configured later if needed
          const link = whatsappNumber
            ? `https://wa.me/${whatsappNumber.replace(/\D/g, "")}?text=${encodedSummary}`
            : `https://wa.me/?text=${encodedSummary}`;

          setWaLink(link);
        }, 0);
      }
    } catch (e) {
      console.error("Failed to read form data from sessionStorage:", e);
    }
  }, []);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (!redirectTriggered.current) {
      redirectTriggered.current = true;
      window.location.href = waLink;
    }
  }, [countdown, waLink]);

  const firstName = f ? f.nome.trim().split(" ")[0] : "piloto";

  return (
    <div className="bg-[#0B0B0C] text-[#F5F4F0] min-h-screen flex flex-col justify-between selection:bg-[#E8232B] selection:text-white font-sans">
      {/* 
        ========================================================================
        META PIXEL - EVENTO DE CONVERSÃO (LEAD QUALIFICADO)
        ========================================================================
        Você pode colar o script do Pixel do Meta diretamente aqui ou usar um
        gerenciador de tags (como o GTM). 
        Caso queira disparar um evento personalizado via código:
        
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (typeof fbq !== 'undefined') {
                fbq('track', 'Lead', {
                  value: 150.00,
                  currency: 'BRL',
                  content_name: 'Lead Qualificado BBM Space'
                });
              }
            `
          }}
        />
        ========================================================================
      */}

      {/* Navigation */}
      <nav className="border-b border-[rgba(245,244,240,0.08)] max-w-[1280px] w-full mx-auto px-6 py-5 flex items-center justify-between box-border">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/uploads/logo-desktop.png"
            alt="BBM space Logo"
            width={140}
            height={35}
            priority
            className="object-contain max-h-[45px] w-auto"
          />
        </Link>
        <Link
          href="/"
          className="font-sans text-sm text-[rgba(245,244,240,0.7)] hover:text-[#E8232B] transition-colors"
        >
          ← Voltar ao site
        </Link>
      </nav>

      {/* Thank you box */}
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="relative border border-[rgba(245,244,240,0.12)] bg-[rgba(245,244,240,0.02)] p-10 md:p-[64px] text-center max-w-[540px] w-full">
          <div className="absolute top-[-1px] left-[-1px] w-4 h-4 border-t-2 border-l-2 border-[#E8232B]"></div>
          <div className="absolute bottom-[-1px] right-[-1px] w-4 h-4 border-b-2 border-r-2 border-[#E8232B]"></div>

          <div className="text-xs md:text-sm tracking-[0.28em] text-[#E8232B] uppercase mb-[18px] font-bold">
            {"// Aplicação Pré-Qualificada"}
          </div>
          <h1 className="margin-0 mb-4 text-3xl md:text-[40px] font-bold tracking-tight text-white leading-tight">
            Excelente, {firstName}!
          </h1>
          <p className="margin-0 mx-auto mb-[32px] text-sm md:text-base leading-relaxed text-[rgba(245,244,240,0.65)]">
            Seu perfil atende aos critérios da assessoria premium da BBM space. Estamos te redirecionando ao WhatsApp para agendarmos sua reunião de diagnóstico individual.
          </p>

          <div className="flex flex-col items-center gap-4">
            <a
              href={waLink}
              className="w-full text-center bg-[#E8232B] text-white py-4 px-8 text-sm md:text-base font-semibold hover:bg-[#ff4d54] transition-colors inline-block"
            >
              Falar com Gabriel no WhatsApp →
            </a>
            <div className="text-xs text-[rgba(245,244,240,0.45)] mt-1 flex items-center gap-2">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#E8232B] animate-ping" />
              <span>
                Redirecionando em <span className="font-bold font-mono text-white">{countdown}</span> segundos...
              </span>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[rgba(245,244,240,0.08)] py-6 px-6 text-center text-xs text-[rgba(245,244,240,0.4)]">
        © BBM space · Todos os direitos reservados.
      </footer>
    </div>
  );
}
