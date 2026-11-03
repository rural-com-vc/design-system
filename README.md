# Rural Design System

Padrão visual das plataformas da RURAL. A versão viva, com as prévias dos componentes, fica no artefato
[Rural Design System](https://claude.ai/artifact/HQJ19iigQSxzCdKaMxtyUd); este repositório é a cópia em arquivos para
usar nos projetos.

Este é o padrão visual de toda plataforma da RURAL: o Portal Rural Asset (cotistas), o Portal de Controladoria e o que vier depois. Uma tela nova deve parecer parte da mesma casa à primeira vista: fundo neutro, tinta escura, e o verde Rural em poucos lugares.

## Princípios

- **Sóbrio, não seco.** Fundo `fundo`, cartões `cartao` com `borda` de 1px, nada de sombra em cartão. A cor entra para dizer algo: o que está ativo, o que está em risco, o que é de cada BU.
- **Uma cor de marca, usada pouco.** `verde` aparece no sublinhado da aba ativa, na barra de progresso, no dia de hoje, nos passos concluídos e no símbolo do logo. Não pintar botões, títulos ou fundos grandes de verde.
- **A ação principal é tinta.** O botão principal usa `principal` (o `texto`) com `sobre-principal`. Verde não é cor de botão.
- **Dado antes de explicação.** A explicação de um cartão vai num ícone (i) com tooltip. Na tela ficam dados, avisos que pedem ação e listas vazias com o que fazer.

## Como escrever

- Português do Brasil, simples e direto. Frases curtas. "Você" quando falar com a pessoa.
- Títulos curtos, sem " · " nem dois-pontos: "Capital comprometido", "Tarefas da semana", "Sua carteira".
- O botão diz o que acontece: "Salvar meta", "Sincronizar agora", "Convidar cotista". A confirmação repete o verbo no passado: "Meta salva".
- Erro diz o que houve e o que fazer: "Não achamos esse e-mail na lista de cotistas. Confira o endereço ou fale com a Rural." Sem desculpas, sem "Ops".
- Nomes das BUs por extenso na primeira vez: Rural Holding, Rural Capital, Rural Asset, Rural Inovação, Rural Mídia, Rural Eventos.
- Nada de emoji.

## Números

Plataforma de fundo vive de número; trate-os com o mesmo cuidado que o texto.

- Moeda sempre em `pt-BR`/BRL: `R$ 2.450.000,00` (`Rural.formatarMoeda`). Percentual com uma casa: `18,4%`. Múltiplos com duas casas e "x": `1,35x` (TVPI, DPI, MOIC).
- Colunas de valor alinhadas à direita, com `font-variant-numeric: tabular-nums` (classe `rl-num`).
- Negativo em `erro`, positivo em `positivo`, sempre com sinal (− / +): a cor nunca é o único sinal.
- No portal de cotistas, valores em R$ respeitam o botão de ocultar valores (`Valor` com `oculto`), que troca por `••••••`. Percentuais e múltiplos continuam à mostra.
- Datas: `30 out 2026` em listas, `30/10/2026` em tabelas densas.

## Cor

- Página em `fundo`; cartões, menu lateral, barra do topo e campos em `cartao`; hover e rodapés em `fundo-suave`.
- Texto em `texto`; secundário em `texto-2`; mudo em `texto-3` só para informação que se repete em outro lugar (no claro ele fica abaixo de 4,5:1).
- Verde para texto é `verde-escuro`, em 14px+ e peso 500 (no claro fica em 4,2:1, valor original da marca). Realce de fundo é `verde-claro` com `verde-borda`.
- Estados: ok em `verde-claro`/`verde-escuro`, pendente em `aviso-fundo`/`aviso`, risco e erro em `erro-fundo`/`erro`. Sempre com uma palavra no selo ("Em dia", "Pendente", "Em risco"), não só cor.
- **BUs têm cor fixa**: `bu-holding`, `bu-capital`, `bu-asset`, `bu-inovacao`, `bu-midia`, `bu-eventos`. Use nelas o marcador quadrado de 10px (`rl-marcador`) nas legendas, fatias de donut e barras. Não reutilize essas cores para outra coisa.
- Gráficos de carteira: `grafico-1` a `grafico-3` para os fundos (do maior para o menor), `grafico-4` para Club Deal, `grafico-5` para outros produtos e `grafico-nao-chamado` para o que falta chamar.
- Tema escuro existe no portal de cotistas e deve existir em toda plataforma nova: tudo via tokens, nunca `#fff` direto.

## Tipografia

- Títulos e números de destaque em **Poppins** (`titulo-pagina`, `titulo-cartao`, `numero-destaque`), pesos 500 e 600. É a família que mais se aproxima do desenho do logotipo.
- Todo o resto em **Roboto Flex** (`corpo` 15px, `corpo-menor` 14px, `rotulo` 13px, `legenda` 12px).
- Ambas vêm do Google Fonts: `https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&family=Roboto+Flex:opsz,wght@8..144,400..600&display=swap` (no Next.js, `next/font/google` com `--font-poppins` e `--font-sans`).
- Linhas de seção em tabela longa usam `secao-tabela` (maiúsculas, 12px, espaçamento 0,04em).
- O Portal de Controladoria hoje usa Inter: ao mexer nele, trocar para Roboto Flex + Poppins.

## Espaço, forma e layout

- Escala: `esp-4`, `esp-6`, `esp-8`, `esp-12`, `esp-16`, `esp-20`, `esp-24`, `esp-32`, `esp-64`. Cartão tem padding `esp-20` e fica a `esp-20` do próximo; grades de cartões usam gap `esp-16`.
- Raios: `raio-controle` (8px) em botões, campos, abas e avisos; `raio-cartao` (12px) em cartões; `raio-pilula` em selos e barras; `raio-chip` (4px) em chips.
- Moldura: menu lateral fixo de `largura-lateral` à esquerda, com o logo (24px de altura) e o nome do produto em `texto-2` ao lado ("Controladoria", "Cotistas"). Conteúdo centralizado em `largura-conteudo`; `largura-larga` para tabelas grandes; `largura-simples` para login e onboarding.
- Abaixo de 860px o menu lateral vira barra no topo; abaixo de 640px tabelas marcadas viram cartões, uma linha por bloco, com o rótulo da coluna ao lado do valor.
- Sombra só no painel lateral que desliza (`sombra-painel`).
- Foco do teclado: contorno sólido de 2px em `foco`, afastado 2px. Nunca remover sem trocar por outro visível.

## Logo e imagens

- `assets/Logos/rural-logo.png` em fundo claro; `assets/Logos/rural-logo-escuro.png` (palavra branca) em fundo escuro. Troque pelo tema, como faz o portal de cotistas.
- `assets/Logos/rural-simbolo.png` sozinho é o favicon e o ícone de app; não usar o símbolo como enfeite no meio da tela.
- Não recolorir, esticar, contornar ou colocar o logo sobre foto. Área livre em volta de pelo menos a altura do "r".
- `assets/Ilustracoes/ilustracao-cadeia-agro.svg` é a ilustração de traço da cadeia do agro (campo, cidade, porto). Usar em telas vazias grandes, login e capas de relatório, em tinta única sobre `fundo` ou `cartao`.

## Ícones

- **Phosphor**, estilo regular (`@phosphor-icons/web@2.1.1` em HTML; `@phosphor-icons/react` em React), 18px no menu e 16px em botões, decorativos ao lado do texto.
- Editar é o lápis (`ph-pencil-simple`) num botão com `aria-label` e `title`. Explicação de cartão é `ph-info` em `texto-3`.
- Nada de emoji, outra biblioteca ou SVG desenhado à mão. O portal de cotistas ainda usa Lucide; ao mexer nele, migrar para Phosphor.

## Componentes

Os componentes deste sistema (`Rural.*`) seguem o que já existe nos dois portais: `Botao`, `Selo`, `Cartao`, `Campo`, `Abas`, `Aviso`, `Barra`, `Indicador`, `Tabela`, `Valor` e `MenuLateral`. Em projetos React com shadcn, mapeie as mesmas variáveis (`--primary` = `principal`, `--border` = `borda`, `--muted` = `fundo-suave`, `--ring` = `foco`) em vez de copiar o HTML.

## Como usar

- `tokens.css`: todas as variáveis (cores nos temas claro e escuro, espaços, raios, larguras, tipografia). Tema
  escuro com `data-theme="dark"` no elemento que envolve a página.
- `tokens.json`: os mesmos tokens com a nota de uso de cada um, para ferramentas.
- `components/bundle.js` e `components/bundle.css`: os componentes `Rural.*` (React 18, carregado antes do bundle).
  Tipos em `components/index.d.ts`; guia de cada um em `components/<Nome>/README.md` e exemplo em `preview.html`.
- `api/`: referência de cada componente e a tabela completa de tokens.
- `assets/Logos/`: logo claro, logo escuro e símbolo.

Fontes Poppins e Roboto Flex vêm do Google Fonts (`bundle.css` já importa); ícones da Phosphor
(`@phosphor-icons/web@2.1.1`).

Mudanças entram primeiro no artefato e depois são copiadas para cá.
