import React, { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Globe } from './Globe'
import TechText from './TechText'

const words = ['vender', 'atender', 'escalar', 'organizar']

const marqueeStats = [
  { value: '3x', label: 'mais rápido no atendimento', tag: 'RESPOSTAS RÁPIDAS' },
  { value: '1 clique', label: 'para áudios, mídias e funis', tag: 'PRODUTIVIDADE' },
  { value: 'Zero', label: 'orçamentos esquecidos no chat', tag: 'CRM + LEMBRETES' },
  { value: 'Tempo real', label: 'equipe inteira sincronizada', tag: 'GESTÃO DE TIME' },
]

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [wordIndex, setWordIndex] = useState(0)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length)
    }, 2600)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Subtle warm radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 55% 45% at 75% 45%, rgba(226, 167, 111, 0.09), transparent 70%)',
        }}
      />

      {/* Magic UI 3D Globe background */}
      <div className="absolute -right-24 sm:-right-16 lg:right-[-6%] top-1/2 -translate-y-1/2 w-[520px] h-[520px] sm:w-[640px] sm:h-[640px] lg:w-[760px] lg:h-[760px] opacity-75">
        <Globe />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, transparent 45%, #0b0c10 78%)',
          }}
        />
      </div>

      {/* Subtle architectural grid lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-25">
        {[...Array(8)].map((_, i) => (
          <div
            key={`h-${i}`}
            className="absolute h-px bg-foreground/10"
            style={{ top: `${12.5 * (i + 1)}%`, left: 0, right: 0 }}
          />
        ))}
        {[...Array(12)].map((_, i) => (
          <div
            key={`v-${i}`}
            className="absolute w-px bg-foreground/10"
            style={{ left: `${8.33 * (i + 1)}%`, top: 0, bottom: 0 }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-[1400px] w-full mx-auto px-6 lg:px-12 pt-28 pb-44 lg:pt-36 lg:pb-48">
        {/* Eyebrow */}
        <div
          className={`mb-4 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span className="inline-flex items-center gap-3 text-sm font-mono text-accent">
            <span className="w-8 h-px bg-accent/60" />
            Extensão Chrome para WhatsApp Web
          </span>
        </div>

        {/* Interactive TechText centerpiece */}
        <div
          className={`w-full h-[170px] sm:h-[220px] lg:h-[270px] -ml-1 sm:-ml-2 mb-4 transition-opacity duration-700 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <TechText
            text="Singularity"
            fontFamily="'Instrument Sans', system-ui, sans-serif"
            fontWeight={600}
            fontSize={190}
            letterSpacing={-0.04}
            color="#f2ede4"
            accentColor="#e2a76f"
            align="left"
            reveal="letter"
            lineStyle="dashed"
            dashLength={5}
            dashGap={3}
            strokeWidth={1.5}
            specks={16}
            selection={true}
            labels={true}
            draggable={true}
            bounce={0.45}
            sweep={true}
            speed={0.9}
            clickKick={true}
            intro="metrics"
            introDuration={2.1}
            guides={true}
          />
        </div>

        {/* Editorial subtitle with rotating word */}
        <div className="mb-10">
          <h1
            className={`text-[clamp(1.85rem,4.4vw,3.8rem)] font-display leading-[1.08] tracking-tight text-foreground/90 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            A central para{' '}
            <span className="relative inline-block text-accent">
              <span key={wordIndex} className="inline-flex">
                {words[wordIndex].split('').map((char, i) => (
                  <span
                    key={`${wordIndex}-${i}`}
                    className="inline-block animate-char-in"
                    style={{ animationDelay: `${i * 45}ms` }}
                  >
                    {char}
                  </span>
                ))}
              </span>
              <span className="absolute -bottom-1 left-0 right-0 h-1.5 bg-accent/25" />
            </span>{' '}
            no WhatsApp Web.
          </h1>
        </div>

        {/* Description + CTAs */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-24 items-end">
          <p
            className={`text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-xl transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Pare de copiar e colar mensagens. Reúna respostas rápidas, áudios PTT com
            supressão de ruído, funis, tradução e CRM em equipe direto na tela do
            WhatsApp Web.
          </p>

          <div
            className={`flex flex-col sm:flex-row items-start gap-4 transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <a
              href="#instalar"
              className="inline-flex items-center justify-center bg-accent hover:bg-accent/90 text-accent-foreground font-medium px-8 h-14 text-base rounded-full group transition-all"
            >
              Adicionar ao Chrome
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#recursos"
              className="inline-flex items-center justify-center h-14 px-8 text-base rounded-full border border-foreground/20 hover:border-accent/60 hover:bg-foreground/5 transition-all"
            >
              Explorar recursos
            </a>
          </div>
        </div>
      </div>

      {/* Stats marquee - full width */}
      <div
        className={`absolute bottom-14 left-0 right-0 border-y border-foreground/10 py-5 bg-background/70 backdrop-blur-sm transition-all duration-700 delay-500 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="flex gap-16 marquee whitespace-nowrap">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex gap-16 shrink-0">
              {marqueeStats.map((stat) => (
                <div key={`${stat.tag}-${i}`} className="flex items-baseline gap-4">
                  <span className="text-3xl lg:text-4xl font-display text-accent">
                    {stat.value}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {stat.label}
                    <span className="block font-mono text-[11px] text-foreground/50 mt-0.5">
                      {stat.tag}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
