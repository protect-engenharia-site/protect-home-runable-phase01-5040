# Protect Engenharia — Design (Fase 01: Header + Hero)

Protótipo **visual e de interação** do primeiro viewport do site institucional da Protect Engenharia
(engenharia civil técnica: diagnóstico de infiltrações, patologias, impermeabilização, documentação
técnica, intervenções e gestão de obra). Plataforma: web.

Direção: **consultoria de engenharia + operação técnica de campo + empresa moderna de infraestrutura.**
Editorial, arquitetônico, disciplinado. Off-white e navy dominantes, azul Protect como acento controlado.

Escopo desta fase: **Header + Hero (primeiro viewport) + micro-transição para a próxima seção.**
Nenhuma outra seção da home é construída.

## Brand & Colors

Tokens em `packages/web/src/web/styles.css` (`@theme` do Tailwind 4, prefixo `pe-`).

| Token | Hex | Uso |
|---|---|---|
| `--pe-bg` | #F8FAFC | Superfície dominante (off-white) |
| `--pe-fg` | #111827 | Texto principal sobre claro |
| `--pe-navy` | #061827 | Painel de imagem, CTA primário, superfície escura |
| `--pe-blue` | #0B72B9 | Acento controlado: linha rotativa, underlines, hairline do painel |
| `--pe-surface` | #EAF0F6 | Superfície secundária |
| `--pe-muted` | #EEF2F6 | Fundo de hover/utilitários |
| `--pe-muted-fg` | #64748B | Texto secundário, micro-labels |
| `--pe-border` | #D8E0EA | Hairlines de 1px |
| `--pe-gold` | #C9A86A | **Um único uso**: divisor do trilho de credenciais |

Regras: sem gradiente azul, sem neon, sem glow, sem sombras difusas, sem blobs.
Raio máximo: `2px` em botões/inputs, `0` em painéis. Bordas sempre 1px hairline.

## Typography

- **Display — Archivo** (600/700), tracking `-0.03em`, line-height 0.98–1.02. Títulos.
- **Corpo/UI — Geist Sans** (400/500). Parágrafos, navegação, botões.
- **Micro-labels — IBM Plex Mono** (500), uppercase, 11–12px, tracking `+0.14em`.
  Só em eyebrow, índice de seção e legenda de imagem.
- H1: `clamp(2.5rem, 5.2vw, 4.75rem)`.
- Fontes carregadas via Google Fonts em `packages/web/index.html`.

## Layout

- Container: `max-w-[1560px]`, padding lateral `24px → 56px`.
- Hero: split editorial assimétrico **57% / 43%** em `lg+`; empilhado no mobile.
- Grid arquitetônico: duas linhas verticais hairline de baixo contraste atravessando a coluna de texto.
- Crop marks de 1px nos vértices do painel de imagem.
- Painel navy sangra até as bordas direita e inferior; ao rolar, passa por baixo do header.

## Components

- **`components/site-header.tsx`** — header sticky. Topo: off-white sólido sem borda, altura 76px.
  Após ~24px de scroll: `rgba(248,250,252,.92)` + backdrop-blur + hairline inferior + 60px.
  Zonas: logo | navegação central | utilitários (idioma, Painel, telefone-ícone, CTA primário).
  Mobile: painel full-screen com todos os destinos + CTA primário fixo no rodapé do painel.
- **`components/hero.tsx`** — eyebrow mono → H1 (linha fixa + linha rotativa) → subtítulo →
  ações → trilho de credenciais → painel navy com fotografia.
- **`components/rotating-line.tsx`** — rotação de 4.5s, transição 500ms (fade + 6px), altura
  reservada para não haver salto de layout; estática sob `prefers-reduced-motion`.
- **`components/section-transition.tsx`** — hairline de borda a borda + índice `01 — DIAGNÓSTICO`.
- **`components/route-stub.tsx`** — placeholder leve para os destinos de menu.

## Conteúdo verificado (não inventar dados)

- Responsável técnico: **Eng. Civil André Souza Amorim — CREA-BA 3000191857**
- Atuação: **Salvador · Região Metropolitana · Litoral Norte da Bahia**
- Telefone: **+55 71 98235-7402** (`tel:+5571982357402`)
- CTA primário: **Solicitar avaliação técnica → `/solicitar-avaliacao`**
- CTA secundário: **Conhecer serviços técnicos → `/servicos`**
- Proibido na página: número de obras, clientes, laudos, percentuais, métricas, certificações ou
  citação normativa decorativa.
- Imagem do hero: **gerada por IA, editorial/institucional** — não representa obra, cliente ou
  projeto real. Legenda declara isso explicitamente.

## Motion

Uma única orquestração no load: eyebrow → H1 → subtítulo → ações → trilho, stagger de 60ms,
`translateY(12px)` + fade. Painel de imagem entra com clip-path da direita.
Tudo desativado sob `prefers-reduced-motion: reduce`. CSS puro — sem biblioteca de animação.

## Pages & Routes

- **Home** (`packages/web/src/web/pages/index.tsx`) — header + hero + micro-transição.
- **Stubs leves** (só para a navegação ser demonstrável, sem conteúdo, sem locale routing):
  `/servicos`, `/solicitar-avaliacao`, `/pacotes-tecnicos`, `/cases`, `/sobre`, `/contato`,
  `/parcerias`, `/painel`.

O roteamento por locale, a lógica de negócio e o comportamento de produção permanecem no codebase
Next.js existente — este projeto é referência visual, não implementação final.
