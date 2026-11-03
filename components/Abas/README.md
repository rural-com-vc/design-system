# Abas

Navegação entre vistas da mesma tela, em quatro estilos tirados dos portais.

- `abas`: troca de vista dentro da página (a ativa ganha fundo `cartao` e borda).
- `barra`: faixa no topo da área, como as BUs na Visão geral; a ativa é sublinhada em `verde`.
- `segmentado`: escolha exclusiva curta (Mensal / Trimestral / Anual); a ativa é `principal`.
- `atalhos`: filtros rápidos em pílula (Mês atual, Mês anterior, Ano).
- O consumidor fornece `itens` `[{rotulo, href?, ativo?, onClick?}]` e um `rotulo` acessível.
