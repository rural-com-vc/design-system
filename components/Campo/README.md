# Campo

Campo de formulário com rótulo acima (13px, `texto-2`) e controle de 14px.

- Passe `opcoes` para virar `select`; sem elas é `input` (repasse `type`, `value`, `onChange`, `placeholder`).
- `ajuda` aparece abaixo em `texto-3`; `erro` troca a ajuda e pinta a borda de `erro`. A mensagem diz como corrigir.
- Campo e botão têm a mesma altura (36px), para uma linha de formulário alinhar. Placeholder em `texto-3`, só como exemplo, nunca no lugar do rótulo.
- `type="file"` ganha o botão de arquivo no estilo de `Botao`; deixe o campo na linha toda, senão o navegador corta o nome do arquivo.
- Datas usam `type="date"` nativo, em par (de / até) com atalhos (`Abas` estilo `atalhos`).
