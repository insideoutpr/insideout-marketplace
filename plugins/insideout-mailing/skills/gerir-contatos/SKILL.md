---
name: gerir-contatos
description: Consulta, cadastra, atualiza e revisa contatos e vínculos da InsideOut no Google Sheets. Use para corrigir cadastros, sinalizar lacunas e duplicatas ou consolidar registros com aprovação.
---

# Gerir contatos

Leia `../../references/_shared/contrato.md` e
`../../references/_shared/identidade-e-qualidade.md` antes de operar.
Consulte o contrato JSON quando descobrir ou validar a planilha.

## Resolver e revisar

1. Confirme a planilha e descubra a estrutura vigente.
2. Localize o contato e seus dados profissionais por evidência, sem escolher
   homônimos. Em contratos por área, localize a linha da área, Contatos e seu perfil em
   _Perfis por área. Use Contatos no 2.0; Contatos e Vínculos no 1.0.
3. Para criar, pesquise duplicatas em todas as categorias. Um novo vínculo não
   implica uma nova pessoa.
4. Apresente fatos, lacunas, conflitos e correções propostas. Uma auditoria pode
   terminar em diagnóstico, sem escrita.
5. Aplique somente o cadastro ou a revisão autorizada. Preserve atributos,
   vínculos anteriores e datas não abrangidos pelo pedido.
6. Releia o cadastro e os dados profissionais afetados e informe resultado e pendências.

## Escrita própria

Nos contratos por área, escreva os campos autorizados na aba da área conforme
o schema da versão, preservando seu ID,
e confira a propagação pela rotina conforme o contrato. Dados profissionais
são específicos da área. Uma categoria adicional não é um novo contato.
Escreva somente Contatos no 2.0; no 1.0, Contatos e Vínculos.
No 2.0, preserve Tipo e valide cada categoria separada por ponto e vírgula;
uma categoria adicional atualiza a mesma linha e o mesmo ID.
Conserve origem; registre Revisado em e
Nota de revisão quando houver revisão efetiva. Sem confirmação da atualidade,
não marcar o cadastro como Confirmado.
A união com referências externas requer o procedimento integral da referência
de identidade e as skills donas das listas/histórico. Se houver colisão, pare
a união sem gravar alterações parciais.

## Consulta de endereço

Nas abas de área, consulte também Endereço completo (consulta), identificada pelo título atual.
Endereço original vazio não comprova ausência: os dados podem estar separados
em logradouro, número, complemento e bairro na base. Preserve a consulta
calculada e siga o contrato para atualizar o endereço completo.

## Limites

Não migrar a base nem criar sua estrutura como rotina. Não alterar listas,
ações ou fatos históricos por conta de uma correção de cadastro. Não apagar
cadastro, inferir atributo pessoal ou completar dados ausentes por plausibilidade.

## Conferência de ordem

Antes de concluir, aplicar a regra de ordem alfabética do contrato compartilhado.
Ordenar pelo Nome apenas linhas completas, incluindo campos ocultos, e conferir
novamente a associação por ID. Manter snapshots e versões fechadas preservados.


Para contrato 2.7, aplicar a seção Influenciadores: atualização, valores e
conteúdo do contrato compartilhado. Histórico de ações mostra só nomes de ações
com participação comprovada; Conteúdo de seeding é separado, sem inferir
publicação ou ausência dela por entrega/retorno. Ações usa os sete campos do schema.
