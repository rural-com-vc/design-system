# Rural Design System

Padrão visual das plataformas da RURAL. A versão viva, com as prévias dos componentes, fica no artefato
[Rural Design System](https://claude.ai/artifact/Naos6vBCpBgnyK3qWSSV5L) (conta da Rural); este repositório é a cópia em
arquivos para usar nos projetos.

Este é o padrão visual de toda plataforma da RURAL: o Portal Rural Asset (cotistas), o Portal de Controladoria, a Plataforma de Gestão Rural Asset e o que vier depois. Uma tela nova deve parecer parte da mesma casa à primeira vista: fundo neutro, tinta escura, e o verde Rural em poucos lugares.

## Princípios

- **Sóbrio, não seco.** Fundo `fundo`, cartões `cartao` com `borda` de 1px, nada de sombra em cartão. A cor entra para dizer algo: o que está ativo, o que está em risco, o que é de cada BU.
- **Uma cor de marca, usada pouco.** `verde` aparece no sublinhado da aba ativa, na barra de progresso, no dia de hoje, nos passos concluídos e no símbolo do logo. Não pintar botões, títulos ou fundos grandes de verde.
- **A ação principal é tinta.** O botão principal usa `principal` (o `texto`) com `sobre-principal`. Verde não é cor de botão.
- **Dado antes de explicação.** A explicação de um cartão vai num ícone (i) com balão. Na tela ficam dados, avisos que pedem ação e listas vazias com o que fazer.
- **A pergunta antes do dado.** Cada tela abre respondendo o que a pessoa veio perguntar ("quanto foi chamado e onde está o dinheiro", "o que vence esta semana"); o detalhe vem embaixo, na mesma página. Prefira poucas abas que respondem perguntas inteiras a muitas abas que espalham a mesma pergunta.
- **O que pede ação aparece primeiro.** Prazo atrasado, limite fora, provisão sem pagamento: no topo, com cor de estado e uma palavra.
- **O número com a regra.** Todo indicador mostra de onde vem (cláusula, arquivo, data de referência) sem esconder a conta; a regra vai no (i) ou numa nota curta em `texto-3`.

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
- Quando os números dependem de uma data de referência, a tela mostra o seletor "Posição em" (padrão hoje) acima dos números, com uma nota de qual arquivo foi usado.
- Número de destaque com nota: o valor em Poppins 600 e, ao lado ou embaixo, a nota em `texto-3` 12,5px ("41,2% do comprometido").

## Cor

- Página em `fundo`; cartões, menu lateral, barra do topo e campos em `cartao`; hover e rodapés em `fundo-suave`.
- Texto em `texto`; secundário em `texto-2`; mudo em `texto-3` para dicas, placeholder e notas (passa de 4,5:1 nos dois temas desde 12/2026).
- Verde para texto é `verde-escuro` (#43792F no claro, 5,2:1 sobre `cartao`; o #4E8A37 original ficava em 4,2:1 e agora só é o anel de `foco`). Realce de fundo é `verde-claro` com `verde-borda`, que também é a cor da seleção de texto.
- Estados: ok em `verde-claro`/`verde-escuro`, pendente em `aviso-fundo`/`aviso`, risco e erro em `erro-fundo`/`erro`. Sempre com uma palavra no selo ("Em dia", "Pendente", "Em risco"), não só cor.
- **BUs têm cor fixa**: `bu-holding`, `bu-capital`, `bu-asset`, `bu-inovacao`, `bu-midia`, `bu-eventos`. Use nelas o marcador quadrado de 10px (`rl-marcador`) nas legendas, fatias de donut e barras. Não reutilize essas cores para outra coisa.
- Gráficos de carteira do cotista: `grafico-1` a `grafico-3` para os fundos (do maior para o menor), `grafico-4` para Club Deal, `grafico-5` para outros produtos e `grafico-nao-chamado` para o que falta chamar.
- Gráficos do fundo (FIP), na gestão: o caminho do dinheiro usa `grafico-a-chamar` (cinza; tracejado sobre `chip` quando é o resto de uma barra), `grafico-chamado` (azul), `grafico-aplicado` (verde), `grafico-gasto` (âmbar) e `grafico-distribuido` (roxo); `grafico-extra` é só a sexta série de alocação. Azul contra âmbar se distinguem também para quem não vê vermelho e verde. A mesma cor quer dizer a mesma coisa em todas as telas do fundo: o hurdle (IPCA + 6% a.a.) é a linha âmbar, o CDI a linha `texto-3`, a cota a linha verde.
- Barra segmentada: cada segmento é um link para a seção que o detalha, com 2px de `cartao` entre segmentos; o rótulo dentro do segmento some no celular e fica só a legenda embaixo.
- Tema escuro existe no portal de cotistas e deve existir em toda plataforma nova: tudo via tokens, nunca `#fff` direto.

## Tipografia

- Títulos e números de destaque em **Poppins** (`titulo-pagina`, `titulo-cartao`, `numero-destaque`), pesos 500 e 600. É a família que mais se aproxima do desenho do logotipo.
- Todo o resto em **Roboto Flex** (`corpo` 15px, `corpo-menor` 14px, `rotulo` 13px, `legenda` 12px).
- Ambas vêm do Google Fonts: `https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&family=Roboto+Flex:opsz,wght@8..144,400..600&display=swap` (no Next.js, `next/font/google` com `--font-poppins` e `--font-sans`).
- Linhas de seção em tabela longa usam `secao-tabela` (maiúsculas, 12px, espaçamento 0,04em).
- Na página longa dividida em seções, o título da seção é 19px e o subtítulo 15px, ambos 600; o (i) fica colado à última palavra do título, também quando ele quebra.
- O Portal de Controladoria hoje usa Inter: ao mexer nele, trocar para Roboto Flex + Poppins.

## Espaço, forma e layout

- Escala: `esp-4`, `esp-6`, `esp-8`, `esp-12`, `esp-16`, `esp-20`, `esp-24`, `esp-32`, `esp-64`. Cartão tem padding `esp-20` e fica a `esp-20` do próximo; grades de cartões usam gap `esp-16`.
- Raios: `raio-controle` (8px) em botões, campos, abas e avisos; `raio-cartao` (12px) em cartões; `raio-pilula` em selos e barras; `raio-chip` (4px) em chips.
- Moldura: menu lateral fixo de `largura-lateral` à esquerda, com o logo (24px de altura) e o nome do produto em `texto-2` ao lado ("Controladoria", "Cotistas", "Gestão"). Conteúdo alinhado à esquerda, junto do menu, com até `largura-conteudo` e padding de 24px (16px no celular): o título fica no mesmo lugar em todos os módulos. `largura-larga` para tabelas grandes; `largura-simples` (centralizada) para login e onboarding.
- Abaixo de 860px o menu lateral vira barra no topo; faixas que rolam para o lado (menu, abas) esmaecem na borda direita e já abrem roladas até o item ativo. Abaixo de 640px tabelas marcadas viram cartões, uma linha por bloco, com o rótulo da coluna ao lado do valor (e perdem a largura mínima de tabela larga); quadros de resumo deixam só as colunas essenciais, com a cor da linha dizendo o estado.
- Nada pode causar rolagem lateral da página no celular: formulário recolhido não ocupa largura enquanto fechado, e editor aberto ao lado de um título desce para a linha de baixo e usa a largura toda.
- Formulários: campos e botões com 36px de altura mínima; `accent-color` em `foco` para caixas de seleção e rádios nativos; botão de arquivo no estilo de `Botao`.
- Sombra só no que flutua sobre a página: painel lateral que desliza (`sombra-painel`), janela (`sombra-janela`, com `veu` atrás), balão do (i) (`sombra-dica`) e o item ativo das sub-abas (`sombra-aba-ativa`). Cartão nunca.
- Foco do teclado: contorno sólido de 2px em `foco`, afastado 2px. Nunca remover sem trocar por outro visível.

## Logo e imagens

- `assets/Logos/rural-logo.png` em fundo claro; `assets/Logos/rural-logo-escuro.png` (palavra branca) em fundo escuro. Troque pelo tema, como faz o portal de cotistas.
- `assets/Logos/rural-simbolo.png` sozinho é o favicon e o ícone de app; não usar o símbolo como enfeite no meio da tela.
- Na plataforma, sirva o logo e o favicon no tamanho de tela (logo com 48px de altura, 2x dos 24px; favicon 64px) e declare `width` e `height` no `<img>`: os arquivos daqui são os originais, pesados para cada página.
- Não recolorir, esticar, contornar ou colocar o logo sobre foto. Área livre em volta de pelo menos a altura do "r".
- `assets/Ilustracoes/ilustracao-cadeia-agro.svg` é a ilustração de traço da cadeia do agro (campo, cidade, porto). Usar em telas vazias grandes, login e capas de relatório, em tinta única sobre `fundo` ou `cartao`.

## Ícones

- **Phosphor**, estilo regular (`@phosphor-icons/web@2.1.1` em HTML; `@phosphor-icons/react` em React), 18px no menu e 16px em botões, decorativos ao lado do texto.
- Editar é o lápis (`ph-pencil-simple`) num botão com `aria-label` e `title`. Explicação de cartão é `ph-info` em `texto-3`.
- Nada de emoji, outra biblioteca ou SVG desenhado à mão. O portal de cotistas ainda usa Lucide; ao mexer nele, migrar para Phosphor.
- Em produção, sirva a fonte de ícones pela própria plataforma, só com os ícones usados (um `woff2` de poucos KB em vez dos 225 KB do CDN), com `preload`. Assim a política de segurança (CSP) da página não precisa liberar CDN de script nem de estilo. Ícone novo exige gerar a fonte de novo; até lá aparece em branco.

## Componentes

Os componentes deste sistema (`Rural.*`) seguem o que já existe nas plataformas: `Botao`, `Selo`, `Cartao`, `Campo`, `Abas` (com o estilo `sub`), `Aviso`, `Barra`, `Indicador`, `Tabela`, `Valor`, `MenuLateral` e `Janela`. Em projetos React com shadcn, mapeie as mesmas variáveis (`--primary` = `principal`, `--border` = `borda`, `--muted` = `fundo-suave`, `--ring` = `foco`) em vez de copiar o HTML.

## Como usar

- `tokens.css`: todas as variáveis (cores nos temas claro e escuro, espaços, raios, larguras, tipografia). Tema
  escuro com `data-theme="dark"` no elemento que envolve a página.
- `tokens.json`: os mesmos tokens com a nota de uso de cada um, para ferramentas.
- `components/bundle.js` e `components/bundle.css`: os componentes `Rural.*` (React 18, carregado antes do bundle).
  Tipos em `components/index.d.ts`; guia de cada um em `components/<Nome>/README.md` e exemplo em `preview.html`.
- `api/`: referência de cada componente e a tabela completa de tokens, geradas pelo artefato (podem ficar uma versão atrás
  de `tokens.json` até o artefato ser aberto e salvo de novo).
- `assets/Logos/`: logo claro, logo escuro e símbolo.

Fontes Poppins e Roboto Flex vêm do Google Fonts (`bundle.css` já importa); ícones da Phosphor
(`@phosphor-icons/web@2.1.1`).

Mudanças entram primeiro no artefato e depois são copiadas para cá.
