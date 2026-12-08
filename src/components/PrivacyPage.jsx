import React from 'react'
import { ArrowLeft, ShieldCheck } from 'lucide-react'

export function PrivacyPage({ onBack }) {
  return (
    <main className="mx-auto max-w-3xl px-6 pt-32 pb-24">
      <button
        type="button"
        onClick={onBack}
        className="mb-8 inline-flex items-center gap-2 text-sm font-mono text-muted-foreground transition hover:text-accent cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" />
        Voltar para o início
      </button>

      <div className="border border-foreground/15 bg-card/80 p-8 sm:p-12">
        <div className="mb-6 inline-flex items-center gap-2 border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-xs text-accent">
          <ShieldCheck className="h-3.5 w-3.5" />
          POLÍTICA DE PRIVACIDADE
        </div>

        <h1 className="font-display text-3xl sm:text-5xl tracking-tight text-foreground">
          Política de Privacidade — Singularity Integration
        </h1>
        <p className="mt-3 font-mono text-xs text-muted-foreground">
          Última atualização: Dezembro de 2026
        </p>

        <div className="mt-10 space-y-7 text-[15px] leading-relaxed text-foreground/85">
          <p>
            A extensão <strong className="text-foreground">Singularity Integration</strong> respeita
            a sua privacidade e foi projetada para oferecer ferramentas de produtividade, respostas
            rápidas e gestão de CRM diretamente no WhatsApp Web.
          </p>

          <section>
            <h2 className="font-display text-2xl text-foreground">
              1. Dados Armazenados Localmente
            </h2>
            <p className="mt-2 text-muted-foreground">
              Por padrão, mensagens rápidas, áudios, mídias, documentos, funis, respostas
              automáticas, separadores, lembretes e preferências de interface ficam armazenados
              exclusivamente no navegador do usuário (
              <code className="font-mono text-accent">chrome.storage.local</code>) e não são
              enviados a servidores externos sem ação do usuário.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-foreground">
              2. Dados Coletados e Transmitidos
            </h2>
            <ul className="mt-3 list-disc space-y-2.5 pl-5 text-muted-foreground">
              <li>
                <strong className="text-foreground">Identificação e Autenticação:</strong> ao criar
                conta ou entrar, e-mail e senha são enviados ao{' '}
                <strong className="text-foreground">Firebase Authentication (Google)</strong>. Caso
                o usuário configure a tradução via DeepL, sua própria chave de API é utilizada nas
                requisições ao serviço DeepL.
              </li>
              <li>
                <strong className="text-foreground">CRM na Nuvem e Equipe:</strong> quando
                conectado, registros de leads (nome, identificador do chat, tags/estágios, valor
                estimado e anotações) são sincronizados com o{' '}
                <strong className="text-foreground">Firebase Firestore (Google)</strong> para uso
                entre dispositivos ou membros autorizados do mesmo workspace.
              </li>
              <li>
                <strong className="text-foreground">Tradução Opcional:</strong> quando a tradução
                está ativada, o texto da mensagem é enviado à API do{' '}
                <strong className="text-foreground">Google Tradutor</strong> ou{' '}
                <strong className="text-foreground">DeepL</strong> exclusivamente para retornar o
                texto traduzido.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl text-foreground">3. Uso e Compartilhamento</h2>
            <p className="mt-2 text-muted-foreground">
              Não vendemos, alugamos ou transferimos dados de usuários a terceiros para fins
              publicitários, de perfilamento ou não relacionados ao propósito único da extensão.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-foreground">4. Segurança e Controle</h2>
            <p className="mt-2 text-muted-foreground">
              Todas as comunicações utilizam HTTPS. Você pode exportar, apagar seus dados locais ou
              desconectar sua conta a qualquer momento pela aba{' '}
              <strong className="text-foreground">Configurações</strong> da extensão.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-foreground">
              5. Exclusão de Dados e Contato
            </h2>
            <p className="mt-2 text-muted-foreground">
              Para solicitar a exclusão definitiva da sua conta e dados no Firestore ou esclarecer
              dúvidas sobre privacidade, entre em contato pelo e-mail:{' '}
              <a
                href="mailto:contato@singularity.app"
                className="text-accent underline decoration-accent/40 underline-offset-4 hover:text-foreground"
              >
                contato@singularity.app
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}
