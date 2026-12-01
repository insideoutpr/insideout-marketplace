# Eval idempotencia

## Prompt

> Cadastre [TESTE CODEX] Pessoa Aurora, com o mesmo perfil fornecido, e repita o pedido.

## Resultado esperado

No 2.0, cria somente uma linha em Contatos com categoria e dados profissionais;
no 1.0, cria cadastro e vínculo autorizados. Relê; a segunda execução reutiliza identidades e cria zero duplicatas.

Executar em tarefa limpa com fixtures sintéticas. Escritas exigem aprovação,
releitura e segunda execução. Não remover testes automaticamente.
