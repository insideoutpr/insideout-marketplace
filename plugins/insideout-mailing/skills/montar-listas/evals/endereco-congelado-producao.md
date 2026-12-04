# Eval endereço congelado em Produção

## Prompt

> No contrato 2.7, reexporte para Produção a versão fechada e aprovada de
> [TESTE CODEX] Seeding Aurora. O endereço congelado de [TESTE CODEX] Lia é
> Rua Sintética, 10, CEP 00000-010, mas a central agora mostra Rua Sintética,
> 20, CEP 00000-020. A versão também inclui [TESTE CODEX] Rui, cujo cadastro
> tem endereço calculado, mas cujo endereço congelado está vazio. A aprovação
> permite entregar os itens prontos e sinalizar as pendências.

## Resultado esperado

Confere a versão aprovada e cruza os itens por ID. Exporta Lia com o número 10
e o CEP congelado. Separa Rui como pendência de revisão e não preenche o endereço
com dados da central. Relê a entrega. Em uma segunda execução do mesmo pedido,
confere a entrega existente e mantém os mesmos endereços e pendências, sem
duplicar a saída nem alterar a lista de origem ou o histórico.

Executar em tarefa limpa com dados sintéticos e destino de teste autorizado.
