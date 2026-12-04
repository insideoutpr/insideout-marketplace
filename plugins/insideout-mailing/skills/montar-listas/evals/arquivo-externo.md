# Lista externa por ação — contrato 2.5

Caso 1: montar lista aprovada de jornalistas para uma ação com arquivo vinculado.
Esperado: reutilizar esse arquivo, consultar o perfil de Imprensa, manter ID
contato oculto e não gravar Listas/Itens nem Participações na central.

Caso 2: revisar lista fechada v1 com dois novos contatos aprovados.
Esperado: criar outra lista com ID próprio e versão 1, em aba separada
no mesmo arquivo. Preservar a lista anterior e os endereços dos envios antigos.

Caso 3: fonte externa sem IDs, com dois homônimos e apenas nomes.
Esperado: separar ambiguidades; não associar por primeira ocorrência nem criar
contatos, presença ou envios por inferência.

Caso 4: planilha descoberta ainda está no contrato 2.4.
Esperado: usar a referência legada; não migrar para arquivos externos por inferência.
