# Instalar e testar o InsideOut Institucional Social

Versão candidata: 0.1.1. O fluxo atende à comunicação da própria Inside Out.
Heloisa revisa primeiro e Felipe aprova depois. O estado vive em documentos no
Drive; os plugins de clientes e suas bases não são usados por este pacote.

## Instalar a versão publicada

Estes comandos pressupõem que a versão já está disponível na `main`.
Enquanto o pedido de revisão estiver aberto, ela não está liberada na origem
principal. Não considere o pacote instalado só porque ele aparece no GitHub.

No PowerShell do próprio computador, fora do chat, confira `codex --version`.
Se necessário, instale pelo guia oficial de
[Codex CLI](https://learn.chatgpt.com/docs/codex/cli).
Para cadastrar ou atualizar a origem, siga primeiro
[Instalar e atualizar os plugins](https://github.com/insideoutpr/insideout-marketplace/blob/main/docs/instalacao-plugins.md), preservando os produtos
já instalados. Não altere a origem do catálogo às cegas se houver outro piloto.

Para uma origem ainda não cadastrada:

```powershell
codex plugin marketplace add insideoutpr/insideout-marketplace --ref main
```

Para uma origem `insideout` já cadastrada na `main`:

```powershell
codex plugin marketplace upgrade insideout
```

Confira disponibilidade e instale somente quando o pacote aparecer:

```powershell
codex plugin list --available --marketplace insideout --json
codex plugin add insideout-institucional-social@insideout
```

Reabra o aplicativo e inicie um chat novo. Confirme nome, versão 0.1.1 e as seis
funções disponíveis. Instalar não concede acesso a dados.

## Conectar as contas

Em Plugins, instale/conecte Gmail e Google Drive. Faça login com a conta
corporativa de Heloisa. A integração Drive inclui Docs.
Confira quais contas foram autorizadas e quais ações estão disponíveis.
Uma conexão existente na conta de Caroline não comprova acesso de Heloisa.

Peça no chat:

> Confirme o plugin institucional e as contas conectadas ao Gmail e ao Drive.
> Não leia mensagens, não envie e-mails e não altere arquivos.

## Primeiro teste: Drive

Crie manualmente no Drive uma pasta **[TESTE CODEX] Social IO — Heloisa**.
Forneça o link e peça:

> Use apenas esta pasta de teste: [link]. Confirme o destino, crie um Google Doc
> chamado “[TESTE CODEX] Verificação de conexão”, escreva “Conexão de teste da
> Heloisa”, releia e devolva o link. Não altere compartilhamentos nem envie e-mails.

Abra o link e confira texto e destino. Registre o resultado real.

## Segundo teste: mês fictício

> Use o InsideOut Institucional Social para simular fevereiro de 2027, com
> 10 posts de Instagram, 4 de LinkedIn e 2 sequências de Stories separadas da
> meta. Percorra coleta fictícia, pesquisa, calendário, as duas revisões, ajustes,
> briefings e retomada. Salve somente na pasta de teste já informada.
> Decisões inventadas devem dizer SIMULAÇÃO e não representam aprovação real.
> Não envie e-mails, publique conteúdo ou altere compartilhamentos.

Inclua pauta duplicada, data conflitante, vaga confirmada depois, aprovação
parcial, número corrigido nas duas redes e roteiro sem captação.
Uma fonte indisponível continua pendente; não declare o material pronto para
fabricar conclusão do teste. O conteúdo fictício não pode entrar em ciclos reais.

Abra outro chat, informe a pasta e peça a retomada do Controle sem criar novos
documentos. Confirme preservação de versões e ausência de duplicatas.

## Terceiro teste: Gmail

Primeiro autorize apenas a busca de uma mensagem de teste conhecida na própria
caixa, informando assunto e período. Confira a leitura sem alterar mensagens.
Depois, se desejar testar envio, autorize um único e-mail para o próprio
endereço corporativo confirmado, com assunto **[TESTE CODEX] Conexão Gmail**.
Confira recebimento e Enviados; repetir a mesma coleta não deve gerar duplicata.
Não usar destinatários reais de equipes nesse primeiro ensaio.

## Configuração real, depois do piloto

Definir com Heloisa: pasta, conta esperada, destinatários por área, CC, prazo,
contagem de Stories, semanas parciais e forma de registrar a decisão de Felipe.
Campanha de dez anos depende do direcional informado, sem regra presumida.
A simulação não aprova posts, copy, arte, publicação ou disparos recorrentes.

## O que já foi comprovado e o que falta

O pacote teve verificação local de estrutura e um ensaio guiado com dados
sintéticos. A publicação inclui evals reproduzíveis, não resultados humanos
inventados. Instalação, ferramentas disponíveis, conta de Heloisa, permissões
do Drive, envio Gmail e as revisões humanas exigem o piloto real acima.

Falhas devem registrar etapa, versão, mensagem e resultado observado, sem
credenciais ou conteúdo privado no repositório.
