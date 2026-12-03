# Snapshots locais e recursos do pacote

Os snapshots versionam a revisão das planilhas. Para validar, renderizar e ler
feedback, use Node.js 24 e os auxiliares em `scripts/royal-face/` na cópia
autorizada do repositório oficial, na mesma revisão do catálogo instalado.
As skills são instaladas pelo catálogo. Para as operações com snapshots e HTML,
confirme o acesso à cópia do repositório na conversa.
Os comandos abaixo partem da raiz dessa cópia. Use caminhos de trabalho fora
do repositório e do cache do plugin. Preserve as saídas já versionadas.

## Snapshot schemaVersion 1
Objeto: `brand: "Royal Face"`, `month: "AAAA-MM"`, `version` inteiro positivo,
`targetCount` (padrão 8, alterado só por decisão do time), `posts` e `stories`.
`simulation: true` identifica ensaio e é exibido na apresentação.
Cada post:
- `code` único estável; `batchMonth`; `revision` inteiro; `date` ISO;
  `title`; `format`: Estático ou Carrossel; `focus`; `rationale`; `brief`.
- `slides`: lista com `headline`, `support` opcional e `direction`.
  `caption` completa; `references` opcionais com label/url.
- `product` opcional: nome/variante e fonte, sem presumir claims.
- `offer` nula ou objeto com `confirmed`, `source`, `priceText` e/ou
  `discountText`, `qualifier`, `validFrom`, `validTo`, `scope`.
  Oferta específica incompleta permanece pendente, não é preenchida pelo script.
- `campaign` opcional: `startsOn`, `releaseOn`, `intent` (prelaunch ou ongoing).
- `pending`: lacunas que impedem submeter este post à cliente; `notes`:
  contexto interno não impeditivo.
- `technicalReview`: `required` quando há benefício técnico a conferir;
  `verifiedContentHash` da versão realmente validada.
- `internalReview`: `contentHash`, `by`, `at` da revisão realmente feita.
- `assets`: um por tela, com `file` relativo à pasta autorizada de imagens,
  `mime` raster, `sha256` dos bytes, `reviewedSha256`,
  `reviewedContentHash`, `reviewedBy`, `reviewedAt`.
  `sample: true` é teste e só pode aparecer com snapshot de simulação.
- `clientDecision`: decisão e versão/fonte quando observada. Alteração de
  conteúdo a torna pendente e preserva a decisão anterior em `history`.

Cada sugestão Story: `code`, `date` sugerida, `title`, `text`,
`interaction`, `reference` direta, `relatedPosts`, `dependencies` com
postCode/contentHash. `clientVisible: true` só quando selecionada para a cliente
e sem pendências. Não é uma entrega de arte contratada.

`contentHash(post)` está em `scripts/lib.mjs`. Calcular hash de arquivo não
substitui olhar sua imagem. Depois de realmente conferir, registrar os hashes
do conteúdo e dos bytes. O hash detecta arquivo/versão trocados; não verifica
clinicamente a mensagem ou reconhece a embalagem.

## Validar
```
node scripts/royal-face/validate-grid.mjs --input /caminho/grid-v1.json --mode internal
node scripts/royal-face/validate-grid.mjs --input /caminho/grid-v2.json --mode client
```
Modo interno aceita pendências e as lista. Modo cliente exige resolver as
pendências da seleção. Lote parcial usa `--codes codigo1,codigo2`, sem excluir
silenciosamente itens do mês. Volume é o lote completo; seleção é apresentação.

## Registrar revisão autorizada
Prepare pedido com `id` único, `source`, `expectedGridHash`,
`posts: [{code, expectedContentHash, set: {...campos}}]` e
`stories: [{code, set: {...campos}}]`. Campos não listados ficam iguais.
O ID não pode ser reutilizado com conteúdo diferente.
```
node scripts/royal-face/apply-revision.mjs --input /caminho/grid-v1.json --change /caminho/pedido.json --output /caminho/grid-v2.json
```
O script recusa snapshot divergente, preserva códigos/competência e decisões
antigas, incrementa a revisão e reconhece reaplicação idêntica.
Não infere novos textos; o agente prepara o patch com base no pedido autorizado.
Sugestões ligadas sem patch continuam assinaladas como desatualizadas.
Ele não aprova a nova arte nem escreve na planilha.

## Gerar e ler retorno
```
node scripts/royal-face/render-review.mjs --input /caminho/grid-v2.json --output /caminho/revisao-v2.html --mode internal
node scripts/royal-face/render-review.mjs --input /caminho/grid-v2.json --output /caminho/cliente-v2.html --mode client --asset-root /caminho/imagens
node scripts/royal-face/read-feedback.mjs --input /caminho/feedback.json --expected /caminho/cliente-v2.manifest.json --output /caminho/retorno-validado.json
```
O render cliente inclui PNG/JPEG/WebP/GIF como dados locais e recusa arquivo
fora da pasta autorizada ou cujo conteúdo diverge do hash. Não baixa mídia
nem lê imagens remotas. O retorno validado é proposta de ação, não escrita.
