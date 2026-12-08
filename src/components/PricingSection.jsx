import React, { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'

const plans = [
  {
    name: 'Gratuito',
    description: 'Para organizar seu atendimento local no WhatsApp Web',
    price: { monthly: 0, annual: 0 },
    features: [
      'Mensagens rápidas com variáveis dinâmicas',
      'Separadores com drag-and-drop e clonagem',
      'CRM local (Kanban + Lista) com tags personalizadas',
      'Lembretes com foto e notificações desktop',
      'Backup completo em 1 clique',
    ],
    cta: 'Instalar grátis',
    popular: false,
  },
  {
    name: 'Pro Individual',
    description: 'Automação completa + CRM na nuvem para vendedores',
    price: { monthly: 39, annual: 31 },
    features: [
      'Tudo do plano Gratuito',
      'Áudios PTT com supressão de ruído + Funis',
      'Respostas automáticas com horário comercial',
      'Disparos em massa com Spintax e histórico CSV',
      'CRM sincronizado na nuvem',
      'Tradução automática de mensagens',
    ],
    cta: 'Começar no Pro',
    popular: true,
  },
  {
    name: 'Equipe',
    description: 'Para times comerciais com pipeline compartilhado',
    price: { monthly: 99, annual: 79 },
    features: [
      'Tudo do plano Pro para até 5 atendentes',
      'Workspace compartilhado por código de convite',
      'Sync em tempo real entre gestor e equipe',
      'Múltiplas tags, valores e moedas no pipeline',
      'Seleção em lote e exportação completa',
      'Suporte prioritário',
    ],
    cta: 'Criar workspace',
    popular: false,
  },
]

export function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(true)

  return (
    <section id="planos" className="relative py-28 lg:py-36 border-t border-foreground/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <span className="font-mono text-xs tracking-widest text-accent uppercase block mb-6">
            Planos
          </span>
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl tracking-tight text-foreground mb-6">
            Simples, direto e
            <br />
            <span className="text-stroke">transparente</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl">
            Comece gratuitamente no seu navegador e evolua para automação e CRM em equipe
            quando sua operação precisar.
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="flex items-center gap-4 mb-16">
          <span
            className={`text-sm transition-colors ${
              !isAnnual ? 'text-foreground' : 'text-muted-foreground'
            }`}
          >
            Mensal
          </span>
          <button
            type="button"
            onClick={() => setIsAnnual(!isAnnual)}
            aria-label="Alternar cobrança mensal ou anual"
            className="relative w-14 h-7 bg-foreground/10 rounded-full p-1 transition-colors hover:bg-foreground/20 cursor-pointer"
          >
            <div
              className={`w-5 h-5 bg-accent rounded-full transition-transform duration-300 ${
                isAnnual ? 'translate-x-7' : 'translate-x-0'
              }`}
            />
          </button>
          <span
            className={`text-sm transition-colors ${
              isAnnual ? 'text-foreground' : 'text-muted-foreground'
            }`}
          >
            Anual
          </span>
          {isAnnual && (
            <span className="ml-2 px-2.5 py-1 bg-accent text-accent-foreground text-xs font-mono font-medium">
              Economize 20%
            </span>
          )}
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-px bg-foreground/15 border border-foreground/15">
          {plans.map((plan, idx) => (
            <div
              key={plan.name}
              className={`relative p-8 lg:p-11 bg-background flex flex-col ${
                plan.popular
                  ? 'md:-my-4 md:py-12 lg:py-14 border-2 border-accent bg-card z-10'
                  : ''
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3.5 left-8 px-3 py-1 bg-accent text-accent-foreground text-xs font-mono uppercase tracking-widest font-medium">
                  Mais popular
                </span>
              )}

              <div className="mb-8">
                <span className="font-mono text-xs text-accent">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-3xl text-foreground mt-2">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mt-2">{plan.description}</p>
              </div>

              <div className="mb-8 pb-8 border-b border-foreground/10">
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-5xl lg:text-6xl text-foreground">
                    R${isAnnual ? plan.price.annual : plan.price.monthly}
                  </span>
                  <span className="text-muted-foreground">/mês</span>
                </div>
              </div>

              <ul className="space-y-4 mb-10 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#instalar"
                className={`w-full py-4 flex items-center justify-center gap-2 text-sm font-medium transition-all group ${
                  plan.popular
                    ? 'bg-accent text-accent-foreground hover:bg-accent/90'
                    : 'border border-foreground/20 text-foreground hover:border-accent hover:bg-accent/10'
                }`}
              >
                {plan.cta}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          ))}
        </div>

        <p className="mt-12 text-center text-sm text-muted-foreground">
          Todos os planos incluem atualizações automáticas via Chrome Web Store e backup
          local ilimitado.
        </p>
      </div>
    </section>
  )
}
