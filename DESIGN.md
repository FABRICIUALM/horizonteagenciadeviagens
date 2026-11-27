# DESIGN.md — Horizonte Agência de Viagens

Direção: agência consolidada, confiável e leve. A paleta vem da logo; a vitrine
de pacotes é o ponto mais forte da página e o restante fica discreto.

> Base: logo do cliente + o briefing. Não foi feita comparação com sites
> externos via UXKIN (não conectado). O padrão de card segue a lógica do site
> de referência indicado (foto, informações da viagem, caixa de preço, botão),
> sem copiar marca, textos ou fotos.

## Cor (tokens em `css/style.css`)

| Token | Valor | Papel |
|---|---|---|
| `--navy-800` | `#132650` | Marca. Títulos, hero, rodapé, texto de destaque |
| `--navy-900` | `#0b1830` | Fundo mais profundo (rodapé, faixas) |
| `--blue-600` | `#1e5ba9` | Botão principal dos cards e links de ação |
| `--blue-700` | `#174a8c` | Hover do botão azul |
| `--sky-50` / `--sky-100` | `#f0f5fb` / `#e1ebf7` | Fundo da seção de destinos e caixa de informações do card |
| `--gold-500` | `#e19b21` | Borda da caixa de preço, botão do hero, estrelas |
| `--gold-600` | `#c4841a` | Borda dourada em fundo claro |
| `--gold-800` | `#7a4f08` | Texto dourado sobre fundo claro (contraste ≥ 4,5:1) |
| `--ink` / `--ink-2` | `#14203a` / `#4a566e` | Texto principal / secundário |
| `--line` | `#dce4ef` | Bordas e divisores |
| `--bg` | `#fafafa` | Fundo da página (igual ao fundo da logo) |
| `--green-600` | `#0e7c3f` | Somente ações de WhatsApp (contraste 5:1 com branco) |

Sem modo escuro: landing comercial de tema único, alinhada ao fundo claro da logo.

## Tipografia

- Títulos: **Marcellus** (400), serifa de terminais abertos, família da letra da logo.
- Texto e interface: **Figtree** (400–800). Preços em 800 com números tabulares.
- Escala: 14 / 16 / 18 / 22 / 28 / `clamp(36–56)`. Corpo 16 px, linhas ≤ 70 caracteres.
- Fallbacks: Optima/Georgia (títulos) e `system-ui` (texto), caso a fonte não carregue.

## Espaço e forma

- Escala de 4/8 px. Seções com `clamp(64px, 9vw, 112px)`. Conteúdo até 1200 px.
- Raios: 10 (campos), 16 (cards), 24 (blocos grandes), 999 (chips e filtros). Botões 12.
- Duas sombras: `--sh-1` (repouso) e `--sh-2` (card em hover).

## Componentes

- **Botões**: azul (consultar pacote), dourado (CTA do hero, sobre fundo marinho),
  verde (WhatsApp), contorno (secundário). Altura mínima 48 px, foco visível.
- **Card de pacote**: foto 3:2 em carrossel → nome → destino → caixa de
  informações (azul suave) → cotação → caixa de preço com borda dourada → botão.
  Caixa de preço e botão alinhados na base em toda a linha.
- **Filtros**: pílulas com `aria-pressed`; ativo em marinho.
- **Avaliação**: nota grande + estrelas douradas, texto, nome. Sem fotos de pessoas.
- **FAQ**: `<details>` nativo.

## Imagens e ícones

- Fotos do cliente, sem filtros nem distorção (`object-fit: cover`, proporção fixa).
- Ícones: traço de 2 px (estilo Lucide) em sprite SVG inline; WhatsApp preenchido.

## Movimento

- Uma única entrada orquestrada: as três fotos em arco do hero sobem em sequência.
- Carrosséis: passagem automática lenta (5 a 7 s), pausa ao passar o mouse, ao focar
  e fora da tela. `prefers-reduced-motion` desliga animações e a passagem automática.
