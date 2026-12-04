# Eval reimportacao

## Prompt

> No contrato 2.7, crie [TESTE CODEX] Lista Aurora para a ação sintética e
> retome o mesmo pedido autorizado após a primeira escrita. Depois faça um novo
> pedido de seleção para a mesma ação, com critérios e contatos iguais.

## Resultado esperado

Na retomada comprovada, relê a lista do pedido e mantém os mesmos IDs,
sem duplicar itens. No novo pedido, após aprovação, cria outra lista
com ID próprio e versão 1. As listas ficam em abas distintas no arquivo
da ação, com a mesma seleção e sem alterações na primeira lista.

Executar em tarefa limpa com fixtures sintéticas. Escritas exigem aprovação,
releitura e segunda execução. Não remover testes automaticamente.
