import React, { useEffect, useState, useRef } from 'react'
import { Shield, Lock, Eye, FileCheck } from 'lucide-react'

const securityFeatures = [
  {
    icon: Shield,
    title: 'Seus modelos sempre com você',
    description:
      'Mensagens, áudios, mídias, funis e separadores ficam protegidos no seu navegador, com resposta instantânea e backup em 1 clique.',
  },
  {
    icon: Lock,
    title: 'Espaço exclusivo para sua equipe',
    description:
      'Apenas os atendentes convidados pelo gestor visualizam e atualizam os leads do seu pipeline compartilhado.',
  },
  {
    icon: Eye,
    title: 'Modo Privacidade (Blur)',
    description:
      'Borre nomes, fotos e prévias das conversas com 1 clique ao apresentar a tela em reuniões ou ambientes compartilhados.',
  },
  {
    icon: FileCheck,
    title: 'Zero venda ou rastreamento',
    description:
      'Sem anúncios e sem compartilhamento dos seus dados comerciais com terceiros. Foco total no seu atendimento.',
  },
]

const badges = ['PRIVACIDADE TOTAL', 'MODO BLUR', 'BACKUP EM 1 CLIQUE', 'ACESSO POR EQUIPE', 'SEM ANÚNCIOS']

export function SecuritySection({ onNavigate }) {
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

  return (
    <section
      id="seguranca"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-card/50 border-y border-foreground/10 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          <div
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <span className="inline-flex items-center gap-3 text-sm font-mono text-accent mb-6">
              <span className="w-8 h-px bg-accent/60" />
              Privacidade &amp; Segurança
            </span>
            <h2 className="text-4xl lg:text-6xl font-display tracking-tight mb-8">
              Seus dados são
              <br />
              só seus.
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-10">
              Feito para dar tranquilidade à sua operação comercial. Você controla o que
              fica no seu computador, quem entra na sua equipe e quando fazer backup dos
              seus dados.
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              {badges.map((cert, index) => (
                <span
                  key={cert}
                  className={`px-4 py-2 border border-foreground/15 text-xs font-mono text-foreground/80 transition-all duration-500 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                  style={{ transitionDelay: `${index * 50 + 200}ms` }}
                >
                  {cert}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/privacidade')}
              className="text-sm font-mono text-accent hover:underline underline-offset-4 cursor-pointer"
            >
              Ler Política de Privacidade completa →
            </button>
          </div>

          <div className="grid gap-5">
            {securityFeatures.map((feature, index) => (
              <div
                key={feature.title}
                className={`p-6 border border-foreground/10 bg-background/60 hover:border-accent/40 transition-all duration-500 group ${
                  isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="shrink-0 w-10 h-10 flex items-center justify-center border border-foreground/15 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors duration-300">
                    <feature.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium mb-1 group-hover:translate-x-1 transition-transform duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
