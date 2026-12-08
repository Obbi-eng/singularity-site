import React, { useEffect, useState } from 'react'

const testimonials = [
  {
    quote:
      'Reduzimos o tempo de primeira resposta pela metade. Os áudios com supressão de ruído e os funis prontos mudaram nossa rotina comercial.',
    author: 'Camila Andrade',
    role: 'Head Comercial',
    company: 'Studio Vértice',
    metric: '2,4x mais leads atendidos',
  },
  {
    quote:
      'Finalmente toda a equipe enxerga o mesmo Kanban dentro do WhatsApp Web. Quando um vendedor atualiza a tag ou o valor, aparece na hora para mim.',
    author: 'Rafael Nogueira',
    role: 'Diretor de Operações',
    company: 'Norte Imóveis',
    metric: '5 atendentes sincronizados',
  },
  {
    quote:
      'Atendemos clientes no Brasil e no exterior. A tradução automática direto no chat e os lembretes com foto evitaram perder vários fechamentos.',
    author: 'Mariana Costa',
    role: 'Fundadora',
    company: 'Atelier Lumina',
    metric: 'Zero orçamentos esquecidos',
  },
  {
    quote:
      'O fato de toda a biblioteca rodar local com backup em JSON deu total tranquilidade para nossa clínica adotar a ferramenta no mesmo dia.',
    author: 'Dr. Lucas Mendes',
    role: 'Sócio-Diretor',
    company: 'Clínica Prime Care',
    metric: 'Setup em 5 minutos',
  },
]

const segments = [
  'E-commerce',
  'Clínicas & Saúde',
  'Imobiliárias',
  'Infoprodutos',
  'Agências Digitais',
  'Vendas B2B',
  'Consultorias',
  'Suporte SaaS',
]

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true)
      setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % testimonials.length)
        setIsAnimating(false)
      }, 280)
    }, 5500)
    return () => clearInterval(interval)
  }, [])

  const active = testimonials[activeIndex]

  return (
    <section className="relative py-28 lg:py-36 border-t border-foreground/10 lg:pb-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-xs tracking-widest text-accent uppercase">
            Quem usa no dia a dia
          </span>
          <div className="flex-1 h-px bg-foreground/10" />
          <span className="font-mono text-xs text-muted-foreground">
            {String(activeIndex + 1).padStart(2, '0')} /{' '}
            {String(testimonials.length).padStart(2, '0')}
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-8">
            <blockquote
              className={`transition-all duration-300 ${
                isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
              }`}
            >
              <p className="font-display text-3xl md:text-5xl lg:text-[3.4rem] leading-[1.12] tracking-tight text-foreground">
                “{active.quote}”
              </p>
            </blockquote>

            <div
              className={`mt-12 flex items-center gap-5 transition-all duration-300 delay-100 ${
                isAnimating ? 'opacity-0' : 'opacity-100'
              }`}
            >
              <div className="w-14 h-14 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center">
                <span className="font-display text-2xl text-accent">
                  {active.author.charAt(0)}
                </span>
              </div>
              <div>
                <p className="text-lg font-medium text-foreground">{active.author}</p>
                <p className="text-muted-foreground">
                  {active.role}, {active.company}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-center">
            <div
              className={`p-8 border border-foreground/15 bg-card/60 transition-all duration-300 ${
                isAnimating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
              }`}
            >
              <span className="font-mono text-xs tracking-widest text-accent uppercase block mb-4">
                Resultado principal
              </span>
              <p className="font-display text-3xl md:text-4xl text-foreground">
                {active.metric}
              </p>
            </div>

            <div className="flex gap-2 mt-8">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Ver depoimento ${idx + 1}`}
                  onClick={() => {
                    setIsAnimating(true)
                    setTimeout(() => {
                      setActiveIndex(idx)
                      setIsAnimating(false)
                    }, 250)
                  }}
                  className={`h-2 transition-all duration-300 cursor-pointer ${
                    idx === activeIndex
                      ? 'w-8 bg-accent'
                      : 'w-2 bg-foreground/20 hover:bg-foreground/40'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-24 pt-12 border-t border-foreground/10">
          <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase mb-8 text-center">
            Ideal para operações comerciais em diversos segmentos
          </p>
        </div>
      </div>

      <div className="w-full overflow-hidden">
        <div className="flex gap-16 items-center marquee">
          {[...Array(2)].map((_, setIdx) => (
            <div key={setIdx} className="flex gap-16 items-center shrink-0">
              {segments.map((seg) => (
                <span
                  key={`${setIdx}-${seg}`}
                  className="font-display text-xl md:text-2xl text-foreground/30 whitespace-nowrap hover:text-accent transition-colors duration-300"
                >
                  {seg}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
