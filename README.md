# Plugins InsideOut

Catálogo oficial da InsideOut para social media, planejamento Hyundai e Royal
Face, mailing, análise de mar aberto, memória de marcas e governança dos plugins
no Codex. Inclui também o planejamento institucional da própria agência.

## Instalação do Institucional Social no ChatGPT

[Baixe o ZIP 0.1.2](https://github.com/insideoutpr/insideout-marketplace/releases/download/insideout-institucional-social-v0.1.2/insideout-institucional-social-0.1.2.zip)
e importe em Plugins → Add ZIP file no ChatGPT na web.
Siga o [guia da Heloisa](plugins/insideout-institucional-social/docs/heloisa-pilot-guide.md).
O acesso ao upload e às conexões depende da conta e do espaço de trabalho.

## Instalação dos demais produtos para o time

No PowerShell do próprio computador, fora do chat, cadastre o catálogo da `main`
e instale somente os produtos necessários:

```powershell
codex plugin marketplace add insideoutpr/insideout-marketplace --ref main
codex plugin add insideout-social@insideout
codex plugin add insideout-mar-aberto@insideout
codex plugin add insideout-governance@insideout
codex plugin add insideout-hyundai-social@insideout
codex plugin add insideout-royal-face-social@insideout
codex plugin add insideout-mailing@insideout
codex plugin add insideout-memoria-marcas@insideout
```

Se o catálogo já estiver cadastrado, siga o [guia de instalação e atualização](docs/instalacao-plugins.md)
antes de repetir esses comandos. Ele cobre a troca das branches de piloto para
a `main`.

Para registrar ou priorizar fricções de
qualquer produto, instale também `insideout-governance`. Depois, abra uma nova
tarefa no Codex e peça o trabalho normalmente.

## InsideOut Institucional Social

Versão de piloto: **0.1.2**. Uso no **ChatGPT**, com importação do ZIP.
Atende a comunicação da própria agência; não substitui os plugins dos clientes.
Heloisa opera e faz a primeira revisão; Felipe aprova o calendário depois.

| Skill | Resultado |
|---|---|
| `run-cycle` | Configura o fluxo e conduz a retomada do mês pelo Drive. |
| `collect-pautas` | Prepara/envia a coleta autorizada e consolida retornos e pendências. |
| `research-month` | Pesquisa oportunidades e referências para o mês. |
| `generate-grid` | Planeja Instagram e LinkedIn, com duas revisões distintas. |
| `generate-briefings` | Produz textos e briefings completos dos conteúdos aprovados. |
| `curate-history` | Consulta e atualiza o histórico editorial do perfil oficial. |

Gmail e Google Drive são conexões obrigatórias, autorizadas individualmente.
O estado vive em documentos no Drive: Configuração, Controle do mês, pautas,
calendário e briefings. A instalação não conecta contas nem concede acesso.
Instagram: 2–3 posts por semana; LinkedIn: 1 por semana; vagas sob demanda.
Asana, produção de mídia, publicação e disparos recorrentes ficam fora desta versão.

Veja o [guia de instalação e piloto da Heloisa](plugins/insideout-institucional-social/docs/heloisa-pilot-guide.md).
O ensaio anterior foi local e fictício: não comprova integração real, aprovação
humana ou disponibilidade de ferramentas no ambiente da operadora. Evals usam
apenas cenários sintéticos e não enviam mensagens reais.

Validação: `python scripts/validate_institucional_skills.py` e
`python -m unittest discover -s tests/institucional -v`.

## InsideOut Estée Lauder Social

Versão atual: 0.6.2. Identificador de instalação mantido: `insideout-social@insideout`.

| Skill | Resultado |
|---|---|
| `analyze-briefing` | Analisa briefing, lacunas e escopo; pode materializar marca, produtos e canais com confirmação. |
| `curate-brand-pattern` | Analisa perfis de referência aprovados e versiona um padrão histórico da marca no Airtable. |
| `generate-grid` | Compõe o primeiro take mensal com estrutura, rationale, briefing de design, copy e trends sociais pesquisadas automaticamente; pode gerar revisão privada, planejamento de cliente sem mockups ou revisão de cliente com feedback local exportável. |
| `generate-copy` | Produz legenda, hooks e lettering adaptados à rede e ao formato. |
| `generate-image` | Gera e registra mockups com trilha de auditoria. |
| `generate-video` | Produz e registra vídeos curtos a partir de direção visual aprovada. |
| `review-grid-feedback` | Valida o JSON de feedback exportado pelo cliente, consolida retornos por post e encaminha ajustes aprovados à skill responsável. |

## InsideOut Hyundai Social

Versão inicial: 0.1.1 (piloto). Pacote independente para a equipe Hyundai, sem alterar
a instalação do Social das marcas Estée Lauder. O mês começa por pesquisa;
briefing é uma exceção de lançamento ou campanha. O cliente revisa ideias e
referências em HTML com feedback, antes da produção das artes.

O piloto está disponível no catálogo da `main`, junto ao Mailing.
Siga o [guia de instalação e teste da Carol](docs/hyundai-carol-test-guide.md)
para instalar o produto e conectar a base correta.
O pacote declara o conector oficial Airtable como dependência obrigatória e
solicita sua autenticação na instalação. Cada pessoa precisa autorizar sua
própria conta; a declaração não concede acesso a bases nem comprova conexão.

| Skill | Resultado |
|---|---|
| `research-month` | Pesquisa agenda, esportes, eventos, repertório e trends com fontes e data de corte. |
| `generate-grid` | Compõe ideias e publicações por rede, reservas de influenciadores e revisão HTML de referências. |
| `review-grid-feedback` | Valida a versão do feedback Hyundai, consolida ajustes e os encaminha à revisão do time. |
| `send-to-asana` | Prepara e envia somente ideias confirmadas pelo time, com retomada parcial e deduplicação. |

O estado vive na base exclusiva **InsideOut Hyundai Social**. A base começa
sem migração dos testes antigos. Regras permanentes são versionadas; contagem
entre redes e participação dos influenciadores nos totais aguardam o time.
Comentários não equivalem a aprovação. Mudança material invalida a confirmação
anterior para novo envio e exige uma nova revisão.

O envio começa em `Planejamento/on Hold`. Regras fictícias de alocação só
operam em projeto separado de testes, sem pessoas reais. Produção de copy,
imagem/vídeo, Notion, publicação, métricas e automações ficam fora da v1.
Base separada não comprova restrição de acesso: a liberação operacional exige
teste das permissões com contas representativas de cada equipe.

Veja o [protocolo de piloto Hyundai](docs/hyundai-pilot-test-protocol.md) e o
[registro de implantação e validação](docs/hyundai-implementation-status.md).
Nenhuma referência publicada ou integração externa é considerada validada
apenas por existir na documentação.

## InsideOut Royal Face Social

Versão do piloto: 0.1.1. Identificador de instalação:
`insideout-royal-face-social@insideout`. O fluxo cobre briefing, oito posts
de feed por mês, sugestões de Stories, revisões e HTML privado com artes,
legendas e feedback exportável.

| Skill | Resultado |
|---|---|
| `run-cycle` | Inicia ou retoma o mês a partir do estado das planilhas. |
| `analyze-briefing` | Consolida briefing, decisões e pendências para validação do time. |
| `generate-grid` | Prepara o primeiro take completo e as sugestões de Stories. |
| `revise-grid` | Aplica ajustes autorizados e preserva códigos e histórico de versões. |
| `present-grid` | Monta a revisão interna ou o HTML da cliente e confere o feedback exportado. |

O Google Drive é obrigatório. Gmail é opcional para e-mails indicados no
briefing. O time fornece os links dos arquivos autorizados. Para trabalhar
com snapshots, HTML e importação de feedback, disponibilize a cópia do
repositório na mesma revisão do catálogo e Node.js 24.
Veja o [guia de instalação e homologação Royal Face](docs/royal-face-pilot-test-protocol.md).

## InsideOut Mar Aberto

Versão candidata: 0.6.0.

| Skill | Resultado |
|---|---|
| `run-mar-aberto` | Conduz ou retoma a jornada completa sob demanda. |
| `export-stilingue` | Valida a exportação oficial fornecida pelo operador e orienta sua obtenção. |
| `collect-comments` | Coleta comentários e respostas observáveis e entrega diagnóstico de cobertura legível. |
| `analyze-sentiment` | Analisa menções, comentários e respostas observados, mesmo quando há lacunas registradas. |
| `generate-report` | Revisa conclusões afetadas no Gate 1 e gera HTML e planilha a partir de templates limpos. |

O piloto usa o filtro do Hyundai i20 e arquivos locais por execução. A pessoa
fornece por padrão a exportação oficial baixada da Stilingue e faz login
diretamente no Instagram e YouTube quando solicitado; o plugin não recebe nem
armazena credenciais. Menções de Instagram, YouTube, X/Twitter, Facebook e
portais são analisadas separadamente dos comentários.
O template do relatório mantém sua versão de conteúdo `0.5.0`; seu hash é
validado separadamente da versão do plugin.

## InsideOut Governança

Versão atual: 0.3.1.

| Skill | Resultado |
|---|---|
| `registrar-friccao` | Prepara um relato sanitizado, pesquisa recorrências e, após confirmação, registra bugs ou melhorias na aba `Fricções e fixes` da planilha do **Comitê de IA**. |
| `governanca` | Lê os casos da mesma aba, prioriza por impacto e recorrência e propõe um fix verificável para cada fricção em formato padronizado, sem alterar registros. |

A [aba de fricções](plugins/insideout-governance/references/_shared/friction-destination.md)
recebe novos relatos dos plugins, inclusive da própria governança. Se a conexão
estiver indisponível, a skill entrega um rascunho copiável marcado como não registrado.
Os registros anteriores ficam no Acervo de Governança e nas fontes históricas.
Feedback de cliente sobre posts continua no fluxo
`review-grid-feedback` do Social.

## Pré-requisitos

- Codex instalado.
- Acesso individual à base **InsideOut Social** no Airtable para os fluxos do
  Social. O Hyundai Social usa somente **InsideOut Hyundai Social**, com a conta
  pessoal da equipe autorizada no conector.
- Acesso ao recurso criativo indicado pela skill quando houver geração de
  imagem ou vídeo. Esses fluxos podem envolver custo e seguem as aprovações
  previstas no processo.
- Para fricções dos plugins, acesso à planilha
  **Comitê de IA | Mapa de capacidades e testes**. A triagem requer leitura. O registro
  requer edição da aba `Fricções e fixes`. As skills não usam formulário nem
  exigem GitHub.
- Para o Mar Aberto, acesso à exportação oficial da Stilingue e acesso
  individual a Instagram e YouTube pelo navegador do Codex. Os testes reais
  são feitos pela equipe da InsideOut após a publicação.

As skills trabalham em linguagem de marca, produto, post e mês. Elas não
substituem aprovação humana nem completam informações ausentes por hipótese.
Os campos `Slug` são identificadores internos usados para encontrar registros
sem duplicá-los; a Carol não precisa operá-los no dia a dia e eles permanecem
ocultos nas visualizações principais de marcas e produtos.

## Para quem mantém

O catálogo Codex fica em `.agents/plugins/marketplace.json`. Cada pacote vive em
`plugins/<nome>/`, com skills em `skills/`, referências comuns em
`references/_shared/` e manifesto em `.codex-plugin/`. O inventário do catálogo
fica em `.agent-smith/index.json`.

Antes de compartilhar uma nova versão, valide a estrutura:

```powershell
python plugins/insideout-social/references/_shared/scripts/validate_skills.py
python plugins/insideout-mar-aberto/references/_shared/scripts/validate_skills.py
python scripts/validate_hyundai_skills.py
python scripts/validate_mailing_skills.py
node tests/royal-face/run.mjs --out artifacts/royal-face-tests
python -m unittest discover -s tests/hyundai -v
```

E revise os evals da skill alterada. Evals que escrevem no Airtable ou na
planilha exigem confirmação, releitura e segunda execução para provar
idempotência.

O plano do Mar Aberto está em `DEVELOPMENT_PLAN_MAR_ABERTO.md`. Decisões tomadas
durante a implementação ficam em `IMPLEMENTATION_DECISIONS.md`; resultados
efetivamente comprovados ficam em `ACCEPTANCE_AUDIT.md`. Depois que existir uma
referência publicada, a equipe da InsideOut deve usar o
[`protocolo de homologação do piloto`](docs/mar-aberto-pilot-test-protocol.md),
preenchendo resultados reais sem incluir dados do cliente.

Para novas execuções, a equipe revisa o HTML e exporta o PDF manualmente pelo
navegador. O arquivo HTML funciona sem rede e mantém o conteúdo selecionável.
O diagnóstico de cobertura combina JSON de auditoria e Markdown para a equipe;
uma coleta parcial não paralisa a análise dos itens observados. Lacunas que
podem mudar conclusões principais são decididas no Gate 1. O relatório mostra
o recorte monitorado e as lacunas relevantes sem repetir um alerta geral em
todas as páginas.
O template incorpora a fonte Inter; sua licença está em
`plugins/insideout-mar-aberto/skills/generate-report/assets/INTER-LICENSE.txt`.
Execuções anteriores permanecem no contrato original, sem migração. Os gates
históricos da versão 0.2.2 estão em
`RELEASE_GATES_MAR_ABERTO_0.2.2.md`.

## InsideOut Mailing

Versão consolidada 0.9.2. Identificador de instalação: `insideout-mailing@insideout`.

Três skills: gerir-contatos (cadastros e qualidade), montar-listas (seleções
versionadas) e gerir-historico (ações, cruzamentos e participações).
O Google Sheets central usa o contrato 2.7 para cadastro por área e histórico
por contato. Cada novo pedido de seleção de evento ou seeding gera uma lista própria no
arquivo da ação, com entregas separadas para cliente e Produção. A rotina de sincronização
é da planilha. Contratos legados mantêm o fluxo da versão identificada, sem
migração automática. Cadastros e arquivos de operação ficam fora do repositório.

Instalação pela `main` e critérios de teste no
[protocolo do Mailing](docs/mailing-pilot-test-protocol.md).
Validação local: python scripts/validate_mailing_skills.py.

## Inside Out | Memória de Marcas

Versão inicial: 0.1.0. Consulte decisões, campanhas, reuniões e resultados ou
registre um fato na planilha nativa da conta. Cada pessoa conecta o Google Drive
com a própria conta. A instalação não concede acesso às memórias nem às fontes.

| Skill | Resultado |
|---|---|
| `consultar-memoria` | Recupera o histórico e indica a fonte, o contexto e o que ainda precisa de confirmação. |
| `registrar-memoria` | Acrescenta fatos e correções à memória autorizada de cada conta. |

Para consultar, diga o nome da marca e o tema. Para registrar, use uma frase e a
fonte. Para começar uma conta, indique a pasta autorizada do Drive.
