# Abas

Navegação entre vistas da mesma tela, em cinco estilos tirados das plataformas.

- `abas`: troca de vista dentro da página (a ativa ganha fundo `cartao` e borda).
- `barra`: faixa no topo da área, como as BUs na Visão geral; a ativa é sublinhada em `verde`.
- `segmentado`: escolha exclusiva curta (Mensal / Trimestral / Anual); a ativa é `principal`.
- `atalhos`: filtros rápidos em pílula (Mês atual, Mês anterior, Ano).
- `sub`: sub-abas dentro de uma aba (Prazos, Enquadramento, Tópicos), num trilho `chip` em que a ativa sobe em `cartao` com `sombra-aba-ativa`. Use quando a aba de cima já está escolhida e a página tem duas ou três vistas.
- No celular (abaixo de 860px) `barra` e `sub` rolam para o lado com a borda direita esmaecida; deixe o item ativo à vista rolando a faixa até ele ao carregar.
- O consumidor fornece `itens` `[{rotulo, href?, ativo?, onClick?}]` e um `rotulo` acessível.
