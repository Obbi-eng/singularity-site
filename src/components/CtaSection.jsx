import React, { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { AnimatedTetrahedron } from './AnimatedTetrahedron'

export function CtaSection({ onNavigate }) {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 })

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.2 },
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setMousePosition({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    })
  }

  return (
    <section id="instalar" ref={sectionRef} className="relative py-24 lg:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div
          className={`relative border border-accent/45 bg-card/70 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          onMouseMove={handleMouseMove}
        >
          {/* Interactive warm spotlight */}
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-300"
            style={{
              background: `radial-gradient(600px circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(226, 167, 111, 0.14), transparent 45%)`,
            }}
          />

          <div className="relative z-10 px-8 lg:px-16 py-16 lg:py-24">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
              <div className="flex-1">
                <h2 className="text-4xl lg:text-7xl font-display tracking-tight mb-8 leading-[0.95]">
                  Pronto para transformar
                  <br />
                  seu <span className="text-accent">WhatsApp Web</span>?
                </h2>

                <p className="text-xl text-muted-foreground mb-12 leading-relaxed max-w-xl">
                  Instale a extensão Singularity no Google Chrome ou Edge em menos de 1
                  minuto e comece a usar respostas rápidas, áudios e CRM hoje mesmo.
                </p>

                <div className="flex flex-col sm:flex-row items-start gap-4">
                  <a
                    href="https://chromewebstore.google.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center bg-accent hover:bg-accent/90 text-accent-foreground font-medium px-8 h-14 text-base rounded-full group transition-all"
                  >
                    Adicionar ao Chrome
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onNavigate('/privacidade')}
                    className="inline-flex items-center justify-center h-14 px-8 text-base rounded-full border border-foreground/20 hover:border-accent/60 hover:bg-foreground/5 transition-all cursor-pointer"
                  >
                    Ver política de privacidade
                  </button>
                </div>

                <p className="text-sm text-muted-foreground mt-8 font-mono">
                  Instalação rápida · Sem cartão de crédito para começar
                </p>
              </div>

              <div className="hidden lg:flex items-center justify-center w-[440px] h-[440px] -mr-8">
                <AnimatedTetrahedron />
              </div>
            </div>
          </div>

          {/* Architectural corner accents */}
          <div className="absolute top-0 right-0 w-24 h-24 border-b border-l border-accent/25 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-24 h-24 border-t border-r border-accent/25 pointer-events-none" />
        </div>
      </div>
    </section>
  )
}
