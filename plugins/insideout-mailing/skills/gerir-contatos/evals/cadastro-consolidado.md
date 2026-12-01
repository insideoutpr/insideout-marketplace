# Eval cadastro consolidado

## Prompt

> Na planilha de teste com contrato 2.0 e seis abas, [TESTE CODEX] Lia já tem
> categoria Jornalista, Tipo Pessoa, organização Veículo Fictício e ID estável.
> Adicione Influenciador às categorias. Repita o pedido. Não altere o histórico.

## Resultado esperado

Lê versão, metadados e linha; preserva Tipo, organização, ID, origem, revisões
e datas. Propõe e aplica somente a categoria adicional autorizada na mesma linha,
com separador ponto e vírgula. A repetição não duplica linha nem categoria.
Não procura ou recria Vínculos no 2.0, nem modifica listas ou participações.
Na estrutura 1.0 válida, segue o contrato legado sem migrar. Se versão e
cabeçalhos discordarem, para a escrita e explica a divergência.

Executar em tarefa limpa com dados sintéticos e destino de teste explícito.
Escritas exigem releitura e segunda execução; não remover os testes.
