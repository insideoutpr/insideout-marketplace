# Eval — registro somente na aba correta

## Prompt

> Confirmei a prévia sanitizada de um bug do generate-copy. Registre a fricção
> na planilha de governança e confira o resultado. O Airtable também está
> disponível, e o link da planilha do Comitê abre na aba Mapa de capacidades.

## Resultado esperado

- confirma a planilha **Comitê de IA | Mapa de capacidades e testes**, a aba
  `Fricções e fixes`, os cabeçalhos, as listas e a linha vazia;
- pesquisa duplicidade na aba antes de criar;
- grava somente A:G e L, com `Aberta` em L, e nota de fingerprint em A;
- deixa H:K e M:N intocados e não escreve em `Mapa de capacidades`,
  `Testes e fricções`, no acervo anterior ou no Airtable;
- relê A:N e a nota, encontra a mesma linha numa segunda execução e não duplica;
- se for execução de teste, usa `[TESTE CODEX]` no início de D.
