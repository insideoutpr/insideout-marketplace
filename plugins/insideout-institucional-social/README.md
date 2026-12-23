# InsideOut Institucional Social — 0.1.1

Plugin para Heloisa conduzir o social da própria agência, da coleta por e-mail aos
briefings completos no Drive. Calendário: Heloisa revisa primeiro, Felipe aprova
depois. Peças e publicação são etapas posteriores, fora desta versão.

## Começar

Instale este pacote pelo fluxo de plugins compatível com seu ambiente. Ele declara
Gmail e Google Drive como conexões necessárias. Instalar não conecta uma conta,
concede acesso a pastas ou envia mensagens. A conta da Heloisa e a pasta operacional
serão verificadas no primeiro uso. Disponibilidade no catálogo depende da publicação desta revisão na origem
selecionada. Consulte o [guia do piloto](docs/heloisa-pilot-guide.md).

Peça: “Configure o fluxo da Heloisa para o social institucional da Inside Out.”
Definam a pasta do Drive, conta esperada, destinatários por área e prazo. Esses
dados foram deixados pendentes de propósito. Não use a conta de Caroline para
simular o envio em nome da Heloisa. Configuração sem destinatários permite
planejamento preliminar, mas impede envio de coleta.

## Pedidos de uso

- “Vamos preparar o grid da própria IO de dezembro de 2026.”
- “Envie o pedido de pautas deste mês à lista configurada, com o prazo definido.”
- “Leia os retornos da coleta e mostre o que falta por área.”
- “Ajuste o calendário conforme esta revisão da Heloisa.”
- “Heloisa liberou esta versão para revisão do Felipe.”
- “Registre esta decisão do Felipe para os posts indicados.”
- “Prepare os briefings dos posts aprovados.”
- “Retome o mês e mostre pendências e próximos responsáveis.”

## Drive

Configuração permanente, Controle do mês, Pautas e referências, Calendário e
briefings individuais mantêm o trabalho acessível e permitem retomada em outro
chat. Não há banco Airtable nem alteração automática de compartilhamentos.

## Primeira validação com Heloisa

Faça um piloto antes do uso operacional amplo. Pode começar com materiais
históricos ou sintéticos sem enviar e-mails. Confiram o primeiro take, as duas
revisões, os briefings e a retomada. Um piloto de envio exige conta, destinatários,
prazo e autorização explícitos. Nenhum e-mail real é disparado pelos testes do
pacote. Stories, semanas parciais e direcional de dez anos ainda precisam de decisão.

Para um ensaio completo, peça “Simule um mês fictício da IO, sem enviar e-mails
nem escrever no Drive”. O modo de simulação registra fontes, decisões e recibos
como sintéticos e os exclui de ciclos reais. Alterações de uma fonte compartilhada
devem ser conferidas também nos demais posts e Stories ligados à pauta.

## Estrutura

Seis skills: run-cycle, collect-pautas, research-month, generate-grid,
generate-briefings e curate-history. Referências compartilham contratos de
operação, editorial, Drive, configuração e histórico. Assets contêm modelos de
documentos e os logotipos oficiais. O pacote distribui instruções e modelos;
as ações são executadas pelo agente com as ferramentas oficiais conectadas.

As seis skills usam caminhos literais relativos ao seu `SKILL.md` para referências
e modelos compartilhados, como nos demais plugins do catálogo. Esses arquivos
continuam dentro deste pacote; não distribua somente uma pasta de skill.
