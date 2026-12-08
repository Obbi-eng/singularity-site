import React, { useEffect, useState, useRef } from 'react'

const modules = [
  { name: 'Barra Rápida & Separadores', area: 'Organização visual no chat', status: 'Incluso' },
  { name: 'Áudios PTT + Supressão de Ruído', area: 'Voz limpa em 1 clique', status: 'Incluso' },
  { name: 'CRM Kanban, Lista & Ficha Lateral', area: 'Acompanhamento de leads', status: 'Incluso' },
  { name: 'Lembretes com Foto do Contato', area: 'Alertas pontuais na tela', status: 'Incluso' },
  { name: 'Tradução Automática no Chat', area: 'Atendimento sem fronteiras', status: 'Incluso' },
  { name: 'Backup Completo em 1 Clique', area: 'Seus modelos sempre seguros', status: 'Incluso' },
]

export function InfrastructureSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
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
      setActiveIndex((prev) => (prev + 1) % modules.length)
    }, 2100)
    return () => clearInterval(interval)
  }, [])

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <span className="inline-flex items-center gap-3 text-sm font-mono text-accent mb-6">
              <span className="w-8 h-px bg-accent/60" />
              Produtividade
            </span>
            <h2 className="text-4xl lg:text-6xl font-display tracking-tight mb-8">
              Feito para o ritmo
              <br />
              do comercial.
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-12">
              Tudo funciona direto dentro do WhatsApp Web, sem trocar de aba ou perder
              o foco da conversa. Seus modelos abrem na hora e toda a equipe trabalha
              alinhada no mesmo ritmo.
            </p>

            <div className="grid grid-cols-3 gap-8">
              <div>
                <div className="text-4xl lg:text-5xl font-display text-accent mb-2">
                  17+
                </div>
                <div className="text-sm text-muted-foreground">Recursos integrados</div>
              </div>
              <div>
                <div className="text-4xl lg:text-5xl font-display mb-2">3</div>
                <div className="text-sm text-muted-foreground">Idiomas (PT · ES · EN)</div>
              </div>
              <div>
                <div className="text-4xl lg:text-5xl font-display mb-2">1 clique</div>
                <div className="text-sm text-muted-foreground">Para responder</div>
              </div>
            </div>
          </div>

          {/* Right: Live module status list */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="border border-foreground/15 bg-card/60">
              <div className="px-6 py-4 border-b border-foreground/10 flex items-center justify-between">
                <span className="text-sm font-mono text-muted-foreground">
                  Recursos prontos para uso
                </span>
                <span className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Operacional
                </span>
              </div>

              <div>
                {modules.map((mod, index) => (
                  <div
                    key={mod.name}
                    className={`px-6 py-5 border-b border-foreground/5 last:border-b-0 flex items-center justify-between transition-all duration-300 ${
                      activeIndex === index ? 'bg-accent/[0.06]' : ''
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                          activeIndex === index ? 'bg-accent' : 'bg-foreground/20'
                        }`}
                      />
                      <div>
                        <div className="font-medium text-foreground">{mod.name}</div>
                        <div className="text-sm text-muted-foreground">{mod.area}</div>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-accent/90">
                      {mod.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
