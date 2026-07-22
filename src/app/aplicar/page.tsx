"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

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

interface Question {
  id: keyof FormState;
  label: string;
  type: "text" | "choice" | "textarea";
  required: boolean;
  placeholder?: string;
  description?: string;
  options?: string[];
  autoComplete?: string;
}

const QUESTIONS: Question[] = [
  {
    id: "nome",
    label: "Qual o seu nome?",
    type: "text",
    required: true,
    placeholder: "Nome completo",
    description: "Para sabermos com quem estamos falando.",
    autoComplete: "name",
  },
  {
    id: "empresa",
    label: "Qual a sua empresa ou marca?",
    type: "text",
    required: true,
    placeholder: "Nome da empresa",
    description: "Sua empresa, marca ou projeto comercial.",
    autoComplete: "organization",
  },
  {
    id: "segmento",
    label: "Qual o segmento do seu negócio?",
    type: "text",
    required: false,
    placeholder: "Ex: Clínica, moda, serviços, tecnologia",
    description: "Pressione Enter para pular se preferir não informar.",
    autoComplete: "off",
  },
  {
    id: "whatsapp",
    label: "Qual o seu WhatsApp para contato?",
    type: "text",
    required: true,
    placeholder: "(00) 00000-0000",
    description: "Entraremos em contato diretamente por aqui.",
    autoComplete: "tel",
  },
  {
    id: "instagram",
    label: "Qual o Instagram ou site da sua marca?",
    type: "text",
    required: false,
    placeholder: "@suamarca ou www.site.com.br",
    description: "Para podermos analisar sua presença digital. Pressione Enter para pular.",
    autoComplete: "off",
  },
  {
    id: "momento",
    label: "Qual o momento atual da sua marca?",
    type: "choice",
    required: true,
    options: [
      "Estou começando agora",
      "Tenho marca, mas sem posicionamento claro",
      "Já invisto em marketing sem o retorno esperado",
    ],
  },
  {
    id: "faturamento",
    label: "Qual o faturamento mensal aproximado da sua empresa?",
    type: "choice",
    required: true,
    options: [
      "Abaixo de R$ 20 mil/mês",
      "R$ 20 a 100 mil/mês",
      "R$ 100 a 500 mil/mês",
      "R$ 500 mil a 1 milhão/mês",
      "R$ 1 a 5 milhões/mês",
      "R$ 5 a 10 milhões/mês",
      "Acima de R$ 10 milhões/mês",
    ],
  },
  {
    id: "presenca",
    label: "Como é a presença da sua marca?",
    type: "choice",
    required: true,
    options: [
      "100% Offline",
      "100% Online",
      "Híbrido (Online e Offline)",
    ],
  },
  {
    id: "investimento",
    label: "Quanto investe atualmente em marketing por mês?",
    type: "choice",
    required: true,
    options: [
      "Ainda não invisto",
      "Até R$ 3 mil/mês",
      "R$ 3 a 10 mil/mês",
      "R$ 10 a 30 mil/mês",
      "R$ 30 a 100 mil/mês",
      "Acima de R$ 100 mil/mês",
    ],
  },
  {
    id: "educacional",
    label: "Vocês possuem um método formatado ou conteúdo educacional?",
    type: "choice",
    required: true,
    options: [
      "Sim, já temos curso/treinamento online",
      "Temos um método, mas não formatado em curso",
      "Não temos conteúdo educacional/método ainda",
    ],
  },
  {
    id: "escritorio",
    label: "Sua empresa possui ponto comercial ou escritório físico?",
    type: "choice",
    required: true,
    options: [
      "Sim, temos escritório/ponto físico",
      "Não, operamos 100% remoto",
    ],
  },
  {
    id: "desafio",
    label: "Qual o principal desafio da sua marca hoje?",
    type: "textarea",
    required: true,
    placeholder: "Escreva com suas palavras...",
    description: "Seja específico. Queremos entender sua real necessidade.",
  },
  {
    id: "inicio",
    label: "Quando você gostaria de começar a assessoria?",
    type: "choice",
    required: true,
    options: [
      "Imediato",
      "Nos próximos 30 dias",
      "Ainda explorando",
    ],
  },
];

export default function Aplicacao() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [f, setF] = useState<FormState>({
    nome: "",
    empresa: "",
    segmento: "",
    whatsapp: "",
    instagram: "",
    momento: "",
    faturamento: "",
    investimento: "",
    presenca: "",
    educacional: "",
    escritorio: "",
    desafio: "",
    inicio: "",
  });

  const stateRef = useRef(f);

  const questionRef = useRef<HTMLDivElement>(null);

  // GSAP Transition when changing question step
  useGSAP(() => {
    if (questionRef.current && !submitted) {
      gsap.fromTo(
        questionRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }
      );
    }
  }, [step, submitted]);

  // Pre-formatted links on completion
  const summaryText = `APLICACAO BBM space\n\nNome: ${f.nome}\nEmpresa: ${f.empresa}\nSegmento: ${f.segmento || "Não informado"}\nWhatsApp: ${f.whatsapp}\nInstagram/site: ${f.instagram || "Não informado"}\nMomento: ${f.momento}\nFaturamento: ${f.faturamento}\nInvestimento atual: ${f.investimento || "Não informado"}\nPresença da marca: ${f.presenca}\nConteúdo educacional/método: ${f.educacional}\nEscritório físico: ${f.escritorio}\nDesafio: ${f.desafio}\nInício: ${f.inicio}`;

  const encodedSummary = encodeURIComponent(summaryText);
  const whatsappNumber = ""; // Can be configured later if needed
  const targetEmail = "contato@bbmspace.com";

  const waLink = whatsappNumber
    ? `https://wa.me/${whatsappNumber.replace(/\D/g, "")}?text=${encodedSummary}`
    : `https://wa.me/?text=${encodedSummary}`;

  const mailLink = `mailto:${targetEmail}?subject=${encodeURIComponent("Aplicação BBM space - " + f.empresa)}&body=${encodedSummary}`;

  const waLinkRef = useRef(waLink);

  // Update refs in useEffect (outside render) to comply with react-hooks/refs
  useEffect(() => {
    stateRef.current = f;
    waLinkRef.current = waLink;
  }, [f, waLink]);

  const handleInputChange = useCallback((k: keyof FormState, val: string) => {
    setError("");
    setF((prev) => ({ ...prev, [k]: val }));
  }, []);

  const validateCurrentStep = useCallback(() => {
    const q = QUESTIONS[step];
    const value = stateRef.current[q.id];
    if (q.required && (!value || !value.trim())) {
      if (q.type === "choice") {
        return "Selecione uma das opções para continuar.";
      }
      return "Preencha este campo para continuar.";
    }
    // Specific validation for WhatsApp
    if (q.id === "whatsapp" && q.required) {
      const numbers = value.replace(/\D/g, "");
      if (numbers.length < 10) {
        return "Insira um número de WhatsApp válido com DDD.";
      }
    }
    return "";
  }, [step]);

  const nextStep = useCallback(() => {
    const err = validateCurrentStep();
    if (err) {
      setError(err);
      return;
    }
    setError("");
    if (step < QUESTIONS.length - 1) {
      setStep((s) => s + 1);
    } else {
      setSubmitted(true);
      
      // Save form answers to sessionStorage
      try {
        sessionStorage.setItem("bbm_application", JSON.stringify(stateRef.current));
      } catch (e) {
        console.error("Failed to save to sessionStorage:", e);
      }

      // Determine qualification based on investment
      const isQualified =
        stateRef.current.investimento !== "Ainda não invisto" &&
        stateRef.current.investimento !== "Até R$ 3 mil/mês";

      // Redirect to the corresponding thank you page
      if (isQualified) {
        window.location.href = "/aplicar/obrigado-qualificado";
      } else {
        window.location.href = "/aplicar/obrigado";
      }
    }
  }, [step, validateCurrentStep]);

  const prevStep = useCallback(() => {
    if (step > 0) {
      setStep((s) => s - 1);
      setError("");
    }
  }, [step]);

  const handleSelectOption = useCallback((key: keyof FormState, value: string) => {
    handleInputChange(key, value);
    // Delay next step slightly so user sees selected style
    setTimeout(() => {
      // Safely run next step
      nextStep();
    }, 350);
  }, [handleInputChange, nextStep]);

  // Keyboard navigation & shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (submitted) return;

      const activeEl = document.activeElement;
      const isInput = activeEl?.tagName === "INPUT" || activeEl?.tagName === "TEXTAREA";

      if (e.key === "Enter") {
        if (activeEl?.tagName === "TEXTAREA") {
          // Let textareas use Enter for newlines
          return;
        }
        e.preventDefault();
        nextStep();
      } else if (!isInput) {
        // Option shortcuts: A, B, C, D...
        const currentQuestion = QUESTIONS[step];
        if (currentQuestion.type === "choice" && currentQuestion.options) {
          const charCode = e.key.toLowerCase().charCodeAt(0);
          const index = charCode - 97; // 'a' is 97
          if (index >= 0 && index < currentQuestion.options.length) {
            e.preventDefault();
            handleSelectOption(currentQuestion.id, currentQuestion.options[index]);
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [step, f, nextStep, submitted, handleSelectOption]);

  const currentQuestion = QUESTIONS[step];
  const firstName = f.nome.trim().split(" ")[0] || "piloto";
  const progressPercent = Math.round(((step + 1) / QUESTIONS.length) * 100);

  return (
    <div className="bg-[#0B0B0C] text-[#F5F4F0] min-h-screen h-[100dvh] flex flex-col justify-between selection:bg-[#E8232B] selection:text-white font-sans overflow-hidden">
      {/* Navigation / Header */}
      <nav className="border-b border-[rgba(245,244,240,0.08)] px-6 py-4 flex items-center justify-between box-border">
        <Link href="/" className="flex items-center gap-2">
          {/* Logo Desktop */}
          <div className="hidden sm:block">
            <Image
              src="/uploads/logo-desktop.png"
              alt="BBM space Logo"
              width={140}
              height={35}
              priority
              className="object-contain max-h-[45px] w-auto"
            />
          </div>
          {/* Logo Mobile */}
          <div className="block sm:hidden">
            <Image
              src="/uploads/logo-mobile.png"
              alt="BBM space Icon"
              width={35}
              height={35}
              priority
              className="object-contain rounded-lg"
            />
          </div>
        </Link>
        <Link
          href="/"
          className="text-xs sm:text-sm text-[rgba(245,244,240,0.6)] hover:text-[#E8232B] transition-colors"
        >
          ✕ Fechar
        </Link>
      </nav>

      {/* Main Form Area */}
      <main className="flex-1 flex items-center justify-center px-6 py-8 overflow-y-auto max-h-[calc(100dvh-130px)] md:max-h-none">
        {!submitted ? (
          <div ref={questionRef} className="w-full max-w-[620px] py-4">
            {/* Step Counter */}
            <div className="flex items-center gap-2 text-xs sm:text-sm tracking-[0.2em] text-[#E8232B] font-bold mb-4 uppercase">
              <span>{`PERGUNTA ${(step + 1).toString().padStart(2, "0")} DE ${QUESTIONS.length.toString().padStart(2, "0")}`}</span>
              {currentQuestion.required ? (
                <span className="text-[10px] bg-[rgba(232,35,43,0.12)] px-1.5 py-0.5 rounded font-sans font-normal normal-case">
                  Obrigatório
                </span>
              ) : (
                <span className="text-[10px] bg-[rgba(245,244,240,0.08)] px-1.5 py-0.5 rounded font-sans font-normal normal-case text-[rgba(245,244,240,0.5)]">
                  Opcional
                </span>
              )}
            </div>

            {/* Question Label */}
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white mb-2 leading-tight">
              {currentQuestion.label}
            </h2>

            {/* Description */}
            {currentQuestion.description && (
              <p className="text-xs sm:text-sm text-[rgba(245,244,240,0.5)] mb-6 font-sans">
                {currentQuestion.description}
              </p>
            )}

            {/* Input Types rendering */}
            <div className="mt-4">
              {/* Choice Type */}
              {currentQuestion.type === "choice" && currentQuestion.options && (
                <div className="flex flex-col gap-2.5">
                  {currentQuestion.options.map((opt, idx) => {
                    const isSelected = f[currentQuestion.id] === opt;
                    const letter = String.fromCharCode(65 + idx); // A, B, C, D...
                    return (
                      <button
                        key={opt}
                        onClick={() => handleSelectOption(currentQuestion.id, opt)}
                        className={`text-left w-full border p-4 sm:p-5 flex items-center justify-between gap-4 cursor-pointer transition-all duration-200 outline-none ${
                          isSelected
                            ? "border-[#E8232B] bg-[rgba(232,35,43,0.14)] text-white font-bold"
                            : "border-[rgba(245,244,240,0.15)] bg-transparent text-[rgba(245,244,240,0.85)] hover:border-[#E8232B] hover:bg-[rgba(245,244,240,0.02)]"
                        }`}
                      >
                        <span className="text-sm sm:text-base leading-relaxed">{opt}</span>
                        <div className="flex items-center gap-2">
                          {isSelected && (
                            <span className="text-[#E8232B] text-sm">✔</span>
                          )}
                          <span
                            className={`hidden md:inline-flex items-center justify-center w-6 h-6 border rounded text-xs transition-colors ${
                              isSelected
                                ? "border-[#E8232B] text-white bg-[#E8232B]/20"
                                : "border-[rgba(245,244,240,0.3)] text-[rgba(245,244,240,0.4)]"
                            }`}
                          >
                            {letter}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Text Input */}
              {currentQuestion.type === "text" && (
                <div className="relative">
                  <input
                    key={currentQuestion.id}
                    type={currentQuestion.id === "whatsapp" ? "tel" : "text"}
                    autoFocus
                    value={f[currentQuestion.id]}
                    onChange={(e) => handleInputChange(currentQuestion.id, e.target.value)}
                    placeholder={currentQuestion.placeholder}
                    autoComplete={currentQuestion.autoComplete || "off"}
                    className="w-full bg-transparent border-b border-[rgba(245,244,240,0.25)] text-lg sm:text-xl md:text-2xl text-white py-3 outline-none font-sans focus:border-[#E8232B] transition-all"
                  />
                  <div className="flex items-center gap-4 mt-6">
                    <button
                      onClick={nextStep}
                      className="bg-[#E8232B] hover:bg-[#ff4d54] text-white font-medium px-6 py-3 text-sm tracking-wider flex items-center gap-2 cursor-pointer transition-colors"
                    >
                      Continuar ✔
                    </button>
                    <span className="hidden md:inline text-xs text-[rgba(245,244,240,0.4)]">
                      pressione <span className="font-bold border border-[rgba(245,244,240,0.3)] px-1.5 py-0.5 rounded">Enter ↵</span>
                    </span>
                  </div>
                </div>
              )}

              {/* Textarea Input */}
              {currentQuestion.type === "textarea" && (
                <div>
                  <textarea
                    key={currentQuestion.id}
                    autoFocus
                    rows={4}
                    value={f[currentQuestion.id]}
                    onChange={(e) => handleInputChange(currentQuestion.id, e.target.value)}
                    placeholder={currentQuestion.placeholder}
                    className="w-full bg-transparent border border-[rgba(245,244,240,0.25)] text-base sm:text-lg text-white p-4 outline-none font-sans focus:border-[#E8232B] transition-all resize-y min-h-[120px]"
                  />
                  <div className="flex items-center gap-4 mt-6">
                    <button
                      onClick={nextStep}
                      className="bg-[#E8232B] hover:bg-[#ff4d54] text-white font-medium px-6 py-3 text-sm tracking-wider flex items-center gap-2 cursor-pointer transition-colors"
                    >
                      Continuar ✔
                    </button>
                    <span className="hidden md:inline text-xs text-[rgba(245,244,240,0.4)]">
                      pressione <span className="font-bold border border-[rgba(245,244,240,0.3)] px-1.5 py-0.5 rounded">Enter ↵</span>
                    </span>
                  </div>
                </div>
              )}

              {/* Error Warning */}
              {error && (
                <div className="mt-4 text-sm text-[#ff4d54] font-medium animate-pulse">
                  ⚠️ {error}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="w-full max-w-[500px] text-center py-8">
            <div className="text-xs sm:text-sm tracking-[0.28em] text-[#E8232B] mb-5 font-bold uppercase">
              {"// Redirecionando"}
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-4">
              Quase lá, {firstName}!
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[rgba(245,244,240,0.65)] mb-8">
              Sua aplicação foi registrada com sucesso! Estamos te direcionando para o WhatsApp para enviar o formulário. Caso o redirecionamento não ocorra em instantes, clique no botão abaixo.
            </p>
            <div className="flex flex-col gap-3 justify-center items-center w-full">
              <a
                href={waLink}
                className="w-full sm:w-auto text-center bg-[#E8232B] text-white py-4 px-8 text-sm sm:text-base font-semibold hover:bg-[#ff4d54] transition-colors inline-block"
              >
                Enviar pelo WhatsApp →
              </a>
              <a
                href={mailLink}
                className="w-full sm:w-auto text-center border border-[rgba(245,244,240,0.3)] text-[rgba(245,244,240,0.7)] py-3 px-6 text-sm sm:text-base hover:border-[#F5F4F0] hover:text-[#F5F4F0] transition-colors inline-block"
              >
                Enviar por e-mail
              </a>
            </div>
          </div>
        )}
      </main>

      {/* Footer & Progress Bar */}
      <footer className="border-t border-[rgba(245,244,240,0.08)] bg-[#0D0D0E] py-4 px-6 flex items-center justify-between">
        {/* Progress Bar */}
        <div className="flex-1 max-w-[280px] sm:max-w-[400px] flex items-center gap-3">
          <div className="flex-1 bg-[rgba(245,244,240,0.1)] h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-[#E8232B] h-full transition-all duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span className="text-xs font-mono font-bold text-[#E8232B] whitespace-nowrap min-w-[36px]">
            {progressPercent}%
          </span>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline text-xs text-[rgba(245,244,240,0.4)] mr-2 font-mono">
            BBM space
          </span>
          <div className="flex border border-[rgba(245,244,240,0.15)] rounded overflow-hidden">
            <button
              onClick={prevStep}
              disabled={step === 0 || submitted}
              className="p-2 sm:p-2.5 bg-[#0B0B0C] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[rgba(245,244,240,0.08)] transition-all border-r border-[rgba(245,244,240,0.15)] cursor-pointer text-xs flex items-center justify-center w-9 h-9 text-[#F5F4F0] select-none"
              title="Voltar"
            >
              ▲
            </button>
            <button
              onClick={nextStep}
              disabled={submitted}
              className="p-2 sm:p-2.5 bg-[#0B0B0C] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[rgba(245,244,240,0.08)] transition-all cursor-pointer text-xs flex items-center justify-center w-9 h-9 text-[#F5F4F0] select-none"
              title="Avançar"
            >
              ▼
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
