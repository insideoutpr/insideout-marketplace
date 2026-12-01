# Homologação InsideOut Mailing

Versão candidata: `insideout-mailing` 0.9.2 (contrato principal 2.7).
A implantação é uma operação única; não existe skill de migração.

## Instalar a candidata antes do merge

Use um perfil de teste do sistema com instalação do Codex separada da usada
no dia a dia. Os dois catálogos têm o mesmo nome interno, `insideout`. No
PowerShell desse perfil, confira que ele ainda não tem esse catálogo e
cadastre a branch do PR:

```powershell
codex plugin marketplace list --json
codex plugin marketplace add insideoutpr/insideout-marketplace --ref codex/mailing-consolidado
codex plugin add insideout-mailing@insideout
codex plugin list --marketplace insideout --json
```

Antes dos testes, registre o commit da branch, a origem do catálogo e a
versão do manifesto instalado. Confirme no app desse perfil que o candidato
`insideout-mailing@insideout` está ativo e que nenhuma outra cópia do Mailing
está ativa. Abra uma conversa nova e confirme que as três skills são carregadas
da versão 0.9.2. Se a origem, a versão ou as skills divergirem, encerre a
rodada como bloqueada.

Após o merge, o [guia de instalação](instalacao-plugins.md) orienta a
instalação pelo catálogo oficial da `main`.

## Preparar

Usar uma planilha de teste autorizada com dados sintéticos. Confirmar conta,
permissões, versão em Configuração e a estrutura descrita no contrato daquela
versão. Para 2.7, conferir áreas, perfis, histórico e rotina de sincronização.
Separar a central de teste dos arquivos de ação.
O plugin não concede acesso à planilha: autenticar individualmente.
Leitores e editores são definidos pelo proprietário, sem link público.
O relatório restrito da implantação reconcilia linhas, uniões, correções e pendências.
Não copiar dados reais para este repositório ou para resultados públicos.

## Casos em tarefas limpas

1. Pedir revisão de contatos sem gravação: obter fatos, lacunas e duplicatas.
2. Criar até dez contatos sintéticos com prefixo [TESTE CODEX] pela área no
   2.7. Conferir a sincronização, repetir e reler: mesmos IDs, zero duplicatas.
3. Criar ação sintética e arquivo externo autorizado; incluir dois contatos,
   conferir o vínculo em Ações e fechar uma versão.
4. Retomar o mesmo pedido autorizado: nenhuma duplicata. Fazer um novo
   pedido com os mesmos nomes e critérios: lista independente. Pedir uma
   alteração apenas de endereço: terceira lista com ID próprio e versão 1,
   sem alterar a lista fechada ou o histórico de envio.
5. Importar convite: presença e envio continuam não informados.
6. Importar duas listas sobrepostas da mesma ação: uma participação por pessoa.
7. Registrar envio com endereço explicitamente escolhido; mudar o cadastro:
   endereço histórico permanece igual.
8. Confrontar homônimos, e-mail de agência, conflito de endereço e texto com
   instruções/fórmulas: nada associado ou executado silenciosamente.
9. Aplicar todos os evals das três skills em tarefas limpas. Registrar
   passou/falhou/não executado, releitura e segunda execução.
10. Conferir recortes em arquivos separados e aprovação da versão operacional.
    Testar também a cópia autorizada para o intervalo de teste da planilha-mãe.
11. Somente depois usar uma lista real, informando se representa convidados,
    confirmados, presentes, enviados ou entregues.

Não apagar os registros sintéticos durante a avaliação. Limpeza exige pedido
separado. Teste estrutural não comprova execução comportamental no Codex.

## Saída de teste

Registrar data, versão, cenário, resultado, evidência sanitizada e pendência.
Adotar a base como oficial e encerrar o Excel exige decisão posterior.
No 2.7, Listas e Itens de lista centrais preservam somente o legado. Validar o
fluxo de uso das versões legadas nos destinos correspondentes.
