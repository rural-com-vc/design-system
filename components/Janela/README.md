# Janela

Janela sobre a página para conteúdo de consulta que não cabe na tela principal, como a ficha do fundo (propriedades, contatos, ciclo de vida, editar cadastro).

- Usa o `<dialog>` nativo com `showModal()`: Esc, o clique no fundo escurecido (`veu`) e o botão Fechar fecham, e o foco volta para quem abriu.
- Largura até 920px, altura até a tela menos 48px, com o topo (título e Fechar) fixo enquanto o corpo rola. Raio 14px, `sombra-janela`.
- Abre por um botão perto do título da página e, se fizer sentido, por uma âncora (`#ficha`) para virar link.
- Não use janela para confirmar ação nem para o fluxo principal: o que a pessoa veio fazer fica na página.
- O consumidor fornece `aberta`, `titulo`, `aoFechar` e o conteúdo; `embutida` desenha a janela aberta no lugar (só para prévias e documentação).
