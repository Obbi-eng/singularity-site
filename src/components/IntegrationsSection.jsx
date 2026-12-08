import React, { useEffect, useState, useRef } from 'react'

const integrations = [
  { name: 'WhatsApp Web', category: 'Atendimento Rápido' },
  { name: 'WhatsApp Business', category: 'Operação Comercial' },
  { name: 'Funis Sequenciais', category: 'Cadência Automática' },
  { name: 'CRM Kanban & Lista', category: 'Gestão de Vendas' },
  { name: 'Equipes Conectadas', category: 'Pipeline Compartilhado' },
  { name: 'Tradução Instantânea', category: 'Clientes Globais' },
  { name: 'Áudios com Voz Limpa', category: 'Supressão de Ruído' },
  { name: 'Lembretes com Foto', category: 'Follow-up Pontual' },
  { name: 'Disparos Inteligentes', category: 'Mensagens Naturais' },
  { name: 'Relatórios em Planilha', category: 'Exportação CSV' },
  { name: 'Separadores Drag & Drop', category: 'Biblioteca Organizada' },
  { name: 'Modo Privacidade', category: 'Tela Protegida' },
]

export function IntegrationsSection() {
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
      id="integracoes"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div
          className={`text-center max-w-3xl mx-auto mb-16 lg:mb-24 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-flex items-center gap-3 text-sm font-mono text-accent mb-6">
            <span className="w-8 h-px bg-accent/60" />
            Ecossistema
            <span className="w-8 h-px bg-accent/60" />
          </span>
          <h2 className="text-4xl lg:text-6xl font-display tracking-tight mb-6">
            Conectado com tudo
            <br />
            que sua operação usa.
          </h2>
          <p className="text-xl text-muted-foreground">
            Funciona no WhatsApp pessoal e Business, com tradução integrada, backup
            portável e sincronização em nuvem sob demanda.
          </p>
        </div>
      </div>

      {/* Forward marquee */}
      <div className="w-full mb-6">
        <div className="flex gap-6 marquee">
          {[...Array(2)].map((_, setIndex) => (
            <div key={setIndex} className="flex gap-6 shrink-0">
              {integrations.map((item) => (
                <div
                  key={`${item.name}-${setIndex}`}
                  className="shrink-0 px-8 py-6 border border-foreground/10 bg-card/40 hover:border-accent/45 hover:bg-accent/[0.04] transition-all duration-300 group"
                >
                  <div className="text-lg font-medium group-hover:translate-x-1 transition-transform">
                    {item.name}
                  </div>
                  <div className="text-sm text-muted-foreground">{item.category}</div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Reverse marquee */}
      <div className="w-full">
        <div className="flex gap-6 marquee-reverse">
          {[...Array(2)].map((_, setIndex) => (
            <div key={setIndex} className="flex gap-6 shrink-0">
              {[...integrations].reverse().map((item) => (
                <div
                  key={`${item.name}-rev-${setIndex}`}
                  className="shrink-0 px-8 py-6 border border-foreground/10 bg-card/40 hover:border-accent/45 hover:bg-accent/[0.04] transition-all duration-300 group"
                >
                  <div className="text-lg font-medium group-hover:translate-x-1 transition-transform">
                    {item.name}
                  </div>
                  <div className="text-sm text-muted-foreground">{item.category}</div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
