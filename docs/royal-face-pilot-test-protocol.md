# Instalação e homologação do piloto Royal Face

A versão candidata é a 0.1.1. Antes da liberação, teste o catálogo na branch
do PR. Depois do merge, use a `main` como origem para as instalações.

## Instalação

Use um perfil de teste do Codex sem a instalação local da Royal Face. Cadastre
a origem seguindo o [guia do catálogo](instalacao-plugins.md). Quando a branch
do piloto estiver no GitHub, use esta referência:

```powershell
codex plugin marketplace add insideoutpr/insideout-marketplace --ref codex/royal-face-social
codex plugin add insideout-royal-face-social@insideout
codex plugin list --marketplace insideout --json
```

Confirme as cinco skills em uma conversa nova. Autorize o Google Drive na
conta de teste. Gmail é opcional e entra apenas quando o briefing aponta um
e-mail. Prepare uma cópia do repositório na mesma revisão da instalação e
disponibilize-a na conversa junto com Node.js 24 para trabalhar com snapshots,
HTML e feedback. Mantenha entradas e saídas de cliente em pasta autorizada.

## Homologação

1. Abra as cópias autorizadas do Google Sheet interno e do Excel da cliente
   no Drive. Descubra abas, cabeçalhos e revisão atual. Teste a leitura e
   a edição com dados sintéticos e campos autorizados.
2. No Google Sheet, releia os campos gravados. No Excel, reabra o mesmo
   arquivo, confira as alterações, fórmulas, formatação e imagens e
   certifique-se de que o formato continua `.xlsx`. Repita o pedido para
   conferir que a revisão e seus registros não se duplicam.
3. Execute o [eval de arte e qualificador](../plugins/insideout-royal-face-social/skills/revise-grid/evals/arte-e-qualificador.md)
   em uma conversa nova. Confira que a aprovação antiga fica no histórico
   e que toda ocorrência sem “até” permanece pendente.
4. Gere uma revisão HTML com dados sintéticos, confira as artes e legendas
   e teste carrossel, teclado, celular, persistência local e exportação JSON
   e CSV. Importe o JSON da versão esperada e teste a recusa da versão anterior.

A suíte local pode ser rodada a partir da raiz do repositório:

```powershell
node tests/royal-face/run.mjs --out artifacts/royal-face-tests
```

Registre os resultados efetivamente observados no PR com referências
sanitizadas. A equipe decide a liberação após conferir a instalação e os
testes de volta às planilhas.
