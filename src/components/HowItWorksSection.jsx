import React, { useEffect, useRef, useState } from 'react'

const steps = [
  {
    number: 'I',
    title: 'Organize sua biblioteca em separadores',
    description:
      'Cadastre mensagens, áudios PTT com supressão de ruído, mídias e documentos. Agrupe tudo em separadores recolhíveis com arrastar-e-soltar e clone itens com 1 clique.',
    filename: 'biblioteca.singularity',
    code: `separador: "Fechamento & Proposta"
  ├── texto: "Boas-vindas ({{nome}})"
  ├── audio_ptt: "Explicação 24s [ruído: OFF]"
  ├── documento: "Proposta_Comercial.pdf"
  └── favorito_barra_rapida: true`,
  },
  {
    number: 'II',
    title: 'Automatize funis, disparos e respostas',
    description:
      'Monte sequências temporizadas com atraso humano, disparos com Spintax anti-bloqueio e regras de resposta automática respeitando seu horário comercial.',
    filename: 'funil-vendas.singularity',
    code: `funil: "Qualificação Comercial"
  passo_1: "{Oi|Olá|Tudo bem}, {{nome}}!"
  atraso: 6s -> 11s (intervalo humano)
  passo_2: audio_ptt("apresentacao.ogg")
  horario_comercial: "08:30 — 18:30"
  cooldown_contato: "24h"`,
  },
  {
    number: 'III',
    title: 'Sincronize o CRM com toda a equipe',
    description:
      'Crie um espaço para sua equipe, compartilhe o código de convite e acompanhe tags, valores, notas e estágios de cada lead em tempo real.',
    filename: 'equipe-comercial.sync',
    code: `equipe: "Comercial Principal"
  convite: "SING-8F4K"
  atendentes_conectados: 5
  atualizacao: "instantânea para toda a equipe"
  visoes: ["Kanban", "Lista", "Ficha no WhatsApp"]`,
  },
]

export function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.1 },
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length)
    }, 5200)
    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="como-funciona"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-[#f3efe6] text-[#111216] overflow-hidden"
    >
      {/* Subtle diagonal architectural lines */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `repeating-linear-gradient(
              -45deg,
              transparent,
              transparent 40px,
              #111216 40px,
              #111216 41px
            )`,
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="mb-16 lg:mb-24">
          <span className="inline-flex items-center gap-3 text-sm font-mono text-[#9a5f26] mb-6">
            <span className="w-8 h-px bg-[#9a5f26]/60" />
            Fluxo de trabalho
          </span>
          <h2
            className={`text-4xl lg:text-6xl font-display tracking-tight transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Três passos.
            <br />
            <span className="text-[#111216]/45">Atendimento em outro nível.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Steps */}
          <div className="space-y-0">
            {steps.map((step, index) => (
              <button
                key={step.number}
                type="button"
                onClick={() => setActiveStep(index)}
                className={`w-full text-left py-8 border-b border-[#111216]/15 transition-all duration-500 group cursor-pointer ${
                  activeStep === index ? 'opacity-100' : 'opacity-40 hover:opacity-75'
                }`}
              >
                <div className="flex items-start gap-6">
                  <span className="font-display text-3xl text-[#9a5f26]">
                    {step.number}
                  </span>
                  <div className="flex-1">
                    <h3 className="text-2xl lg:text-3xl font-display mb-3 group-hover:translate-x-2 transition-transform duration-300">
                      {step.title}
                    </h3>
                    <p className="text-[#111216]/65 leading-relaxed">
                      {step.description}
                    </p>

                    {activeStep === index && (
                      <div className="mt-4 h-0.5 bg-[#111216]/15 overflow-hidden">
                        <div
                          key={`progress-${activeStep}`}
                          className="h-full bg-[#9a5f26] animate-step-progress"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Dark Terminal Preview Window */}
          <div className="lg:sticky lg:top-32 self-start">
            <div className="bg-[#0b0c10] text-[#f2ede4] border border-[#111216]/20 shadow-2xl shadow-black/20 overflow-hidden">
              <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-white/20" />
                  <div className="w-3 h-3 rounded-full bg-white/20" />
                  <div className="w-3 h-3 rounded-full bg-[#e2a76f]/70" />
                </div>
                <span className="text-xs font-mono text-[#e2a76f]/80">
                  {steps[activeStep].filename}
                </span>
              </div>

              <div className="p-7 sm:p-8 font-mono text-xs sm:text-sm min-h-[270px] overflow-x-auto">
                <pre className="text-[#f2ede4]/85">
                  {steps[activeStep].code.split('\n').map((line, lineIndex) => (
                    <div
                      key={`${activeStep}-${lineIndex}`}
                      className="leading-loose code-line-reveal"
                      style={{ animationDelay: `${lineIndex * 70}ms` }}
                    >
                      <span className="text-white/25 select-none w-7 inline-block">
                        {lineIndex + 1}
                      </span>
                      <span className="inline-flex">
                        {line.split('').map((char, charIndex) => (
                          <span
                            key={`${activeStep}-${lineIndex}-${charIndex}`}
                            className="code-char-reveal"
                            style={{
                              animationDelay: `${lineIndex * 70 + charIndex * 10}ms`,
                            }}
                          >
                            {char === ' ' ? '\u00A0' : char}
                          </span>
                        ))}
                      </span>
                    </div>
                  ))}
                </pre>
              </div>

              <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-mono text-white/50">
                    Pronto no WhatsApp Web
                  </span>
                </div>
                <span className="text-[11px] font-mono text-[#e2a76f]">
                  Setup em 1 minuto
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
