# Planilhas atuais

## Descobrir/mapear
Use `sources.md`. Confirme MIME, aba, cabeçalhos, mesclas, dados/validações
antes de escrever. Não deduzir aba a partir de gid ou mês. Ranges limitados.
Preserve apresentação/campos atuais; não refazer layout automaticamente.

Mapeie na execução código, competência, data sugerida/efetiva, título, formato,
direção por tela, copy/legenda, imagens/versões, status e rodadas. Se faltar
coluna adequada, proponha melhoria mínima; use autorização já dada ao escopo,
sem inserir estrutura ampla. Até lá, snapshot local mantém correspondência
explícita de arquivo/aba/célula.

## Google Sheet
Use conector Drive/Sheets e ranges precisos dos campos autorizados.
Releia alvo antes da escrita e reconcilie divergências. Não alterar fórmulas,
validações, desenhos, comentários, histórico ou outro mês fora do pedido.
Releia os campos escritos. Resultado incerto exige conferir antes de repetir.

## Excel no Drive
Não chamar Sheets batchUpdate em .xlsx nem converter silenciosamente.
O conector permite substituir bytes no mesmo ID com `update_file` e
`file_uri`; sem esse parâmetro, só altera metadados.

1. Baixar original completo: `fetch`, `download_raw_file=true`,
   `include_base64=false`. Preservar original. Falha de download não autoriza
   reconstruir arquivo a partir de extração textual.
2. Editar cópia com capacidade de planilhas disponível, preservando abas,
   fórmulas, formatos, imagens e relações fora do pedido. Se não preservar,
   usar sessão de documento conectada compatível ou entregar cópia/alterações
   locais e informar limitação; não sobrescrever o original com perdas.
3. Renderizar/conferir áreas afetadas. Antes de substituir, reler revisão/
   metadados e verificar concorrência desde download. Sem condição transacional
   no conector, existe janela residual: indício de concorrência exige
   parar a gravação e reconciliar.
4. Enviar cópia validada com `update_file`, mesmo fileId, MIME .xlsx, sem novo
   nome/parents. Não criar outro arquivo/converter por padrão.
5. Reabrir/reler salvo e confirmar campos antes de relatar conclusão.

## Código e rodadas
Código único de feed como RF-AAAA-MM-01 não muda com data/título.
Stories sugeridos têm códigos próprios e ligação ao feed quando aplicável.
Competência é lote de origem; mover data de mês não duplica entrega.
Em legado sem código, resolver correspondência por versão, arquivo e título/data;
ambiguidade exige confirmação.

Pedido cliente e resposta agência são separados. Não inventar data de rodada.
Oferta nova não retroage para briefing inicial.
“Conferido” exige arte selecionada e legenda, não só resposta “Ajustado”.
Snapshot/HTML não leem nem escrevem a planilha sozinhos.
