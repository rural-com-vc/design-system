# Botao

Botão de ação das plataformas. A ação principal da tela é `principal` (tinta), nunca verde.

- Variantes: `padrao` (borda, fundo `cartao`), `principal` (uma por área), `perigo` (excluir, desfazer), `fantasma` (ação de baixo peso em barras), `link` (texto verde-escuro, para "Ver detalhes"), `icone` (só ícone: dê `aria-label` e `title`).
- Altura mínima de 36px (menos `icone` e `link`), a mesma dos campos.
- Com `href` vira link com cara de botão.
- O texto diz o que acontece: "Salvar meta", não "OK".
- O consumidor fornece `children` (texto e, opcional, um `<i class="ph ph-…">` à esquerda) e `onClick`.
