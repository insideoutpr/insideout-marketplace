# Homologação InsideOut Mailing

Distribuição: catálogo da `main`. Plugin: `insideout-mailing` 0.9.2 (contrato principal 2.7).
A implantação é uma operação única; não existe skill de migração.

## Instalar o piloto

Siga o [guia de instalação](instalacao-plugins.md), inclusive a troca da origem
se o catálogo já apontar para uma antiga branch de piloto. No PowerShell do
próprio computador, fora do chat:

```powershell
codex plugin marketplace add insideoutpr/insideout-marketplace --ref main
codex plugin add insideout-mailing@insideout
```

O catálogo `insideout` agora oferece Mailing e Hyundai Social na mesma `main`.
Confirme o Mailing instalado/ativado e abra tarefa nova para carregar as três
skills. A instalação não autoriza uso de dados reais nem substituição do Excel.

Homologação é esta rodada guiada de testes. Comece pelo preparo e pelos cenários
abaixo; registre também falhas e itens bloqueados, sem esperar testar tudo antes
de abrir o roteiro.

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
4. Repetir a lista: mesma versão e mesmos itens. Mudar a seleção:
   nova versão, sem alteração da fechada.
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
