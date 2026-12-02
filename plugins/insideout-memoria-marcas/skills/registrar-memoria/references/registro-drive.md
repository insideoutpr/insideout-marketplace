# Armazenamento no Drive

Cada conta tem uma planilha nativa no Drive. Resolva `Inside Out | Memória de Marca | <Marca>` pelo título exato no Drive e confira a pasta ou unidade da conta.

## Abrir uma nova conta

Quando o usuário pedir para iniciar uma memória ou registrar o primeiro fato, identifique o Drive ou a pasta autorizada da conta. Use uma pasta já informada ou uma correspondência única e inequívoca. Se houver múltiplas ou audiência incerta, peça a pasta. Nunca crie uma base em Meu Drive por conveniência. Liste o destino e confira novamente se já existe uma planilha canônica. Crie uma planilha nativa no destino autorizado, leia os metadados e configure a aba padrão como **Registros**. Congele a primeira linha e escreva o cabeçalho em A1:N1. Confira a localização e leia o cabeçalho após criar. Se uma tentativa anterior já criou o arquivo, complete a inicialização nele. Se houver duas criações concorrentes, pare antes de gravar fatos e confirme a planilha canônica.

Cabeçalho literal, na ordem:

1. ID
2. Marca
3. Data ou período
4. Frente
5. Assunto
6. Registro
7. Como usar
8. Natureza
9. Validação
10. Fonte ou origem
11. URL da fonte
12. Substitui
13. Registrado em
14. Registrado por

## Acrescentar um registro

Obtenha o ID real da aba e confira o cabeçalho antes de gravar. Use o campo `appendCells` do lote de alterações de Google Sheets, com o `sheetId` verificado, uma entrada em `rows` e `fields: "userEnteredValue"`. Use `userEnteredValue.stringValue` em cada campo escrito, inclusive URL, período e ID. Isso evita interpretação de texto como fórmula. Campos opcionais podem ficar vazios. Preserve a ordem das 14 colunas. Use data ISO para `Registrado em` e a pessoa identificada na sessão ou no relato para `Registrado por`, sem supor identidade.

Gere uma chave única `MB-<UUID>` com uma fonte aleatória local quando disponível. Mantenha a mesma chave durante tentativas da mesma gravação. Antes de escrever, busque possíveis duplicatas na aba, em intervalos limitados. Depois de gravar, procure o ID em A:N e confira o registro. Se a gravação falhar ou a resposta for ambígua, procure o mesmo ID antes de reenviar. Em conflito simultâneo, preserve os registros, informe a duplicidade e deixe uma correção explícita quando autorizada.

Frentes típicas incluem planejamento, campanhas e projetos, conteúdo, atendimento, produção e eventos, influenciadores, operação, Community Management, desempenho e reuniões com cliente. Use a categoria existente mais próxima. Natureza descreve a etapa observada, como proposta, aprovação, decisão, execução, resultado, aprendizado, ocorrência ou cancelamento. Validação aceita **A confirmar** ou **Validado**. Use **Substitui** com IDs separados por vírgula e aponte para entradas da mesma marca.

## Acesso

A memória segue as permissões do arquivo e do Drive da conta. As instruções do plugin orientam o fluxo, enquanto o Drive controla quem pode ler e editar. Se a fonte ou a audiência estiverem em dúvida, mantenha o registro em rascunho nesta conversa até resolver a compatibilidade. Não mude compartilhamento ou mova a fonte ao salvar um registro.
