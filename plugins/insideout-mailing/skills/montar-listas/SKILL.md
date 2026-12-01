---
name: montar-listas
description: Seleciona contatos da base InsideOut e mantém listas de eventos ou seedings em arquivos Google Sheets externos por ação, preservando versões e identificadores. Use para montar, cruzar, revisar, fechar ou exportar uma lista, sem registrar presença ou envio.
---

# Montar listas

Leia `../../references/_shared/contrato.md`,
`../../references/_shared/listas-e-historico.md`,
`../../references/_shared/action-workbook-schema.json` e
`../../references/_shared/formatos-de-listas.md`. Em cruzamentos, leia
`../../references/_shared/identidade-e-qualidade.md`.
Descubra a versão do contrato antes de escolher o destino da escrita.

## Formato da entrega

Aplicar os dois formatos de formatos-de-listas.md conforme o público:
cliente = Nome + links de redes + Defesa; produção = Nome + Endereço completo.
Quando ambos forem pedidos, entregar arquivos distintos por público, preservando
a seleção e a versão por IDs. Dados logísticos não entram no arquivo cliente,
nem ocultos. Respeitar pedido explícito de Excel em exportações/simulações.

## Contrato 2.7 — criar ou revisar uma lista externa

1. Confirme finalidade, critérios e ação quando houver. Com critérios
   suficientes, inicie a seleção sem exigir validação adicional de briefing.
   Leia Ações.Arquivo da ação e valide o destino. Se houver arquivo válido da ação, reutilize-o.
   Se a ação não existir e for necessária, encaminhe a gerir-historico para
   cadastrá-la com os campos autorizados; não invente dados do evento.
2. Consulte Contatos e o perfil da área, excluindo Situação na área = Arquivado,
   salvo pedido explícito. Valide categorias por tokens exatos e confira
   pendências de sincronização relevantes. Use IDs estáveis, não posições.
3. Apresente a seleção com razões e pendências; obtenha a aprovação do lote,
   respeitando a autorização já dada. Não completar ausências por plausibilidade.
4. Salve a seleção em um Google Sheets separado da central, no arquivo da ação
   ou em um novo arquivo autorizado. Siga o schema externo: _Controle para
   metadados e versões; abas de trabalho para cada lista/versão. Crie apenas
   os campos úteis ao pedido e mantenha ID contato oculto em cada linha.
5. Faça gerir-historico registrar o link autorizado em Ações.Arquivo da ação.
   Uma lista avulsa pode ter arquivo próprio sem criar ação fictícia.
6. Para fechar, mostre a seleção exata, resolva pendências materiais e congele
   os dados aprovados, incluindo destinatário/endereço quando houver seeding.
   Uma versão fechada permanece preservada; revisões criam nova versão/aba no
   mesmo arquivo. Seleção e critérios idênticos reutilizam a versão existente.
7. Releia o arquivo externo, confira versão, contagens, exclusões, pendências,
   ID contato e link da ação. Não compartilhar por iniciativa própria.

No 2.7, não gravar novas listas ou itens nas abas centrais Listas e Itens de
lista. Essas abas preservam apenas o legado. Não registrar Histórico por contato por
seleção: retornos de convite, confirmação, presença, envio ou entrega passam
por gerir-historico, com lote aprovado, fonte e datas conhecidas.

## Compatibilidade 2.5 e 2.6

Use o fluxo de listas externas por ação e o schema da versão descoberta.
No 2.5 o histórico fica em Participações; no 2.6, em Histórico por contato.
Use somente os campos daquela versão e preserve os nomes existentes.

## Contratos anteriores — persistência legada

Aplicar somente quando a versão descoberta for 2.4 ou anterior. Não migrar
automaticamente o destino só porque o plugin é mais novo.

## Compor e persistir

1. Descubra a planilha; confirme finalidade, critérios e ação quando houver.
2. Do 2.1 ao 2.4, consulte Contatos e o perfil da área conforme o schema descoberto; exclua
   Situação na área = Arquivado, salvo pedido explícito. Confira pendências de
   sincronização relevantes antes de fechar/exportar. Leia Contatos no 2.0,
   ou Contatos e Vínculos no 1.0. No 2.0,
   filtre categorias por token exato entre valores separados por ponto e vírgula. Não presumir que uma categoria é
   exclusiva nem excluir relações anteriores sem critério explícito.
3. Pesquise listas existentes por nome, ação, finalidade e versão. Apresente
   conflito antes de reutilizar, revisar ou criar outra.
4. Entregue a seleção com razões e pendências. Solicite aprovação do lote e
   aceite exceções por contato.
5. Grave somente Listas e Itens de lista aprovados, com chaves inequívocas.
6. Antes de fechar, congele os dados escolhidos do destinatário e do endereço.
   Uma lista já fechada só muda por nova versão.
7. Releia lista e itens, confira contagens, exclusões e pendências.
8. Exporte apenas os campos necessários, fora do plugin e sem compartilhar
   arquivos por iniciativa própria.


## Limites

Não corrigir cadastro durante seleção ou cruzamento; encaminhar a gerir-contatos.
Não criar Ações implicitamente, marcar presença ou registrar envio. Não ampliar
compartilhamento nem enviar convites ou mensagens. Não tratar seleção como
aprovação do cliente ou entrega realizada. Conflitos concorrentes exigem revisão.

## Conferência de ordem

Antes de concluir, aplicar a regra de ordem alfabética do contrato compartilhado.
Ordenar pelo Nome apenas linhas completas, incluindo campos ocultos, e conferir
novamente a associação por ID. Manter snapshots e versões fechadas preservados.


Para contrato 2.7, aplicar a seção Influenciadores: atualização, valores e
conteúdo do contrato compartilhado. Histórico de ações mostra só nomes de ações
com participação comprovada; Conteúdo de seeding é separado, sem inferir
publicação ou ausência dela por entrega/retorno. Ações usa os sete campos do schema.
