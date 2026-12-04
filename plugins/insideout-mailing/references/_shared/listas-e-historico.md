# Listas e histórico

## Listas

No contrato 2.7, as listas e suas versões ficam no arquivo externo da ação,
conforme action-workbook-schema.json. Listas e Itens de lista na central são
legado oculto, sem novas seleções. Uma seleção avulsa autorizada pode ter
arquivo próprio sem inventar uma ação.

Uma lista tem ID, versão inteira crescente, nome, finalidade e critérios.
Pode estar ligada a uma ação existente. Itens referenciam a versão exata.
Antes de montar, resolva tipo de contato, região, vínculo, finalidade e campos
necessários com fontes em escopo; pergunte somente o que muda a seleção.

Mostre incluídos, excluídos e pendentes, com razões. Cadastro ambíguo não entra
em exportação pronta para envio. Endereço completo não prova que foi validado;
explique o que foi conferido. Não expor CPF ou perfil sensível em exportações
logísticas se não forem necessários.

### Listas externas — contratos 2.5 a 2.7

Cada pedido novo de seleção ou alteração gera uma lista independente,
com novo ID, versão inicial 1 e aprovação própria, mesmo com nomes e
critérios idênticos. Para uma alteração solicitada a partir de uma lista
anterior, registre a origem e preserve integralmente a lista original.
Para fechar a lista do próprio pedido, mostre a seleção exata e as
pendências; obtenha decisão sobre as pendências materiais e congele os
dados aprovados, incluindo destinatário, endereço e CEP quando necessários.

Retomar a mesma operação autorizada apenas completa ou relê a lista que
ela já criou. Registre em Origem a referência disponível do pedido e
preserve seu ID ao retomar. Sem prova de que é a mesma operação,
semelhança de nome, critérios, contatos ou campos não basta para retomar.
Se o resultado anterior for incerto, confira o destino antes de gravar
novamente; apresente conflitos em vez de sobrescrever.

### Listas centrais — contratos 1.0 a 2.4

Localize a lista por ação quando houver, nome e finalidade. Confira IDs,
versões e conteúdo antes de decidir se é a mesma lista. Se houver mais de uma
candidata ou versões conflitantes, resolva a ambiguidade antes de escrever.
Uma lista inédita recebe ID próprio e versão 1. Um rascunho existente pode
receber alterações aprovadas na mesma versão. Em uma lista fechada, qualquer
alteração aprovada gera a próxima versão sob o mesmo ID, preservando os itens
congelados das versões anteriores. A mesma lista com critérios, seleção e
conteúdo idênticos reutiliza a versão existente. Releia por ID e versão antes
de repetir uma escrita de resultado incerto.

## Histórico por contato

Convite, presença e envio são dimensões independentes. Todos começam como
`Não informado`/`Não informada` quando a fonte não declara o evento.
Lista de convidados não comprova presença. Confirmação não comprova entrega.
Uma seleção para seeding não é prova de envio.

Importação exige ação, significado da lista, origem e data do fato quando
disponível. Reutilize a participação Contato + Ação, atualizando somente os
fatos aprovados. Mesmo contato em várias listas da ação não aumenta a contagem.
Contradição entre fontes e regressão de estado precisam de revisão.
Data ausente permanece vazia; nunca usar data da importação como data do fato.

Ao registrar envio, preserve destinatário, endereço e CEP efetivamente usados,
fornecidos pela fonte ou escolhidos explicitamente antes do registro.
Atualização do cadastro não modifica esses valores. Mais de um envio com
destinos distintos na mesma ação excede a linha única: preservar fatos existentes
e pedir desdobramento explícito da ação antes de sobrescrever.

## Cruzamentos e consultas

Separe correspondências confirmadas, ambíguas e não encontradas usando
`identidade-e-qualidade.md`. Sem prova forte, não associe.
Uma linha importada guarda origem suficiente para ser reconhecida na reexecução.
Listas externas nunca autorizam sobrescrever dados do contato.
Apresente os cruzamentos e fatos a registrar antes da escrita.
Consultas distinguem selecionados, convidados, confirmados, presentes, enviados
e entregues. Declare escopo e não conte itens de listas como pessoas únicas.


## Arquivo da ação e retorno do time

Antes de criar, ler Ações.Arquivo da ação e validar o arquivo existente.
Uma nova lista para a mesma ação usa o mesmo arquivo quando ele é adequado,
em aba própria e com registro próprio em _Controle. Ações com listas
históricas mantêm os IDs e versões existentes para consulta.
Não usar IMPORTRANGE ou fórmulas entre arquivos para reescrever versões fechadas.

No retorno, confirmar o significado de cada coluna e o lote de fatos antes de
registrar Histórico por contato. Usar ID contato quando válido e conferir identidade;
ausência de ID exige cruzamento com evidência forte. Não associar homônimos por
ordem de linha. ID desconhecido, contradição ou destino de envio divergente
fica para revisão. Origem registra URL, aba/versão e recorte da fonte conhecido.
Não criar Participação só porque um contato está selecionado na lista externa.

## Formatos por público

Para apresentações ao cliente e planilhas de produção, aplicar
formatos-de-listas.md. São entregas distintas da mesma seleção/versionamento;
não compartilhar o arquivo de operação com o cliente para ocultar endereços.


Para contrato 2.7, aplicar a seção Influenciadores: atualização, valores e
conteúdo do contrato compartilhado. Histórico de ações mostra só nomes de ações
com participação comprovada; Conteúdo de seeding é separado, sem inferir
publicação ou ausência dela por entrega/retorno. Ações usa os sete campos do schema.
