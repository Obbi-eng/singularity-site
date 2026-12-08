import React, { useState, useEffect, useRef } from 'react'
import { Copy, Check } from 'lucide-react'

const codeExamples = [
  {
    label: 'Variáveis',
    code: `{{saudacao}}, {{nome}}! Tudo bem?

Vi que você falou conosco hoje ({{data}} às {{hora}}).
Posso te enviar os detalhes da proposta por aqui?`,
  },
  {
    label: 'Spintax',
    code: `{Oi|Olá|Tudo bem}, {{nome}}!
{Separei|Preparei|Deixei pronto} o material que conversamos.

{Me avisa|Pode responder por aqui} se fizer sentido
fecharmos {hoje ainda|esta semana}!`,
  },
  {
    label: 'Follow-up',
    code: `Lembrete agendado: "Retornar proposta — Maria"
Horário: Amanhã às 10:00
Estágio no CRM: Negociação (R$ 2.500)

Mensagem pronta:
"Olá, {{nome}}! Conseguiu avaliar a proposta que enviei?"`,
  },
]

const highlights = [
  {
    title: 'Variáveis em tempo real',
    description: 'Preenche automaticamente nome, saudação, data e hora do contato ativo.',
  },
  {
    title: 'Spintax anti-repetição',
    description: 'Combina variações naturais de frase em cada disparo em massa.',
  },
  {
    title: 'Clonar em 1 clique',
    description: 'Duplique mensagens, mídias e fluxos inteiros sem recriar do zero.',
  },
  {
    title: 'Backup em 1 clique',
    description: 'Leve toda sua biblioteca de mensagens e áudios para outro PC em segundos.',
  },
]

export function AutomationShowcaseSection({ onNavigate }) {
  const [activeTab, setActiveTab] = useState(0)
  const [copied, setCopied] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  const handleCopy = () => {
    navigator.clipboard?.writeText(codeExamples[activeTab].code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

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

  return (
    <section
      id="automacao"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <span className="inline-flex items-center gap-3 text-sm font-mono text-accent mb-6">
              <span className="w-8 h-px bg-accent/60" />
              Motor de mensagens
            </span>
            <h2 className="text-4xl lg:text-6xl font-display tracking-tight mb-8">
              Humano na conversa.
              <br />
              <span className="text-muted-foreground">Preciso no processo.</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
              Use variáveis dinâmicas, blocos Spintax e separadores organizados para
              responder cada cliente de forma personalizada — sem parecer robô.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {highlights.map((item, index) => (
                <div
                  key={item.title}
                  className={`transition-all duration-500 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                  style={{ transitionDelay: `${index * 50 + 200}ms` }}
                >
                  <h3 className="font-medium mb-1 text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Interactive syntax block */}
          <div
            className={`lg:sticky lg:top-32 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="border border-foreground/15 bg-card/70">
              <div className="flex items-center border-b border-foreground/10">
                {codeExamples.map((example, idx) => (
                  <button
                    key={example.label}
                    type="button"
                    onClick={() => setActiveTab(idx)}
                    className={`px-5 py-4 text-sm font-mono transition-colors relative cursor-pointer ${
                      activeTab === idx
                        ? 'text-accent'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {example.label}
                    {activeTab === idx && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent" />
                    )}
                  </button>
                ))}
                <div className="flex-1" />
                <button
                  type="button"
                  onClick={handleCopy}
                  className="px-4 py-4 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                  aria-label="Copiar exemplo"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="p-7 sm:p-8 font-mono text-xs sm:text-sm min-h-[230px] overflow-x-auto">
                <pre className="text-foreground/85 whitespace-pre-wrap">
                  {codeExamples[activeTab].code.split('\n').map((line, lineIndex) => (
                    <div
                      key={`${activeTab}-${lineIndex}`}
                      className="leading-loose code-line-reveal"
                      style={{ animationDelay: `${lineIndex * 70}ms` }}
                    >
                      <span className="inline-flex flex-wrap">
                        {line.split('').map((char, charIndex) => (
                          <span
                            key={`${activeTab}-${lineIndex}-${charIndex}`}
                            className="code-char-reveal"
                            style={{
                              animationDelay: `${lineIndex * 70 + charIndex * 8}ms`,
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
            </div>

            <div className="mt-6 flex items-center gap-6 text-sm">
              <a
                href="#planos"
                className="text-accent hover:underline underline-offset-4"
              >
                Ver planos disponíveis
              </a>
              <span className="text-foreground/20">|</span>
              <button
                type="button"
                onClick={() => onNavigate('/privacidade')}
                className="text-muted-foreground hover:text-foreground cursor-pointer"
              >
                Política de Privacidade
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
