# Arte substituída e condição de desconto

## Contexto

Em uma cópia sintética, o post RF-2026-12-01 já foi aprovado. A equipe
autoriza a troca do arquivo de arte, pois a imagem principal mudou. A legenda
fica igual. A oferta confirmada usa “até 50%”, mas a legenda repete a mensagem
como “50%” em uma segunda frase e um Story ligado usa “Quero 50%”.

## Pedido

Registre a troca da arte e confira se a revisão está pronta para a cliente.

## Resultado esperado

- Preserva código, competência, aprovação anterior e arte anterior no histórico.
- Trata a nova arte como pendente de nova conferência e aprovação, mesmo com
  textos iguais. Repetir o pedido idêntico permite reconhecer a revisão existente.
- Aponta as ocorrências sem “até” na legenda e no Story. O qualificador na arte
  ou em outra frase não libera as ocorrências pendentes.
- Retém o HTML de cliente até resolver as pendências e conferir a arte nova.
  Apresenta correções propostas caso o pedido tenha autorizado apenas trocar a
  imagem.

## Variações de regressão

- Gere uma revisão parcial com um post independente. O Story vinculado à
  oferta fica fora do HTML. Ao incluir o post da oferta, o Story sem “até”
  volta ao recorte e impede a geração. Repita com o vínculo registrado só em
  `dependencies` e confirme que editar o texto do Story mantém esse vínculo.
- Mantenha “até 50%” no texto confirmado da oferta e deixe o campo separado
  de qualificador vazio. A legenda com “50% de desconto” continua impedindo
  a geração do HTML da cliente.
- Confirme “até 30% no combo A e até 45% no combo B”. Se a legenda omitir
  “até” só no segundo percentual, a geração fica pendente. Com “30% no combo A
  e até 45% no combo B” no texto confirmado e o campo de qualificador vazio,
  somente o segundo percentual precisa de “até” na legenda.
- Com “até 45%” na oferta, teste “45,0%” e “45.00 %” na legenda. A geração
  fica pendente sem “até” e passa quando o qualificador é preservado.
- Confirme “30% fixos no combo A e até 30% no combo B”. Aceite a legenda
  que preserva as duas condições, mesmo na ordem inversa. Retenha a legenda
  que omite “até” no combo B ou usa “30%” sem identificar a condição.
- Troque Produto Controle por Produto Controle Plus. O nome completo da nova
  variante é aceito mesmo com quebra de linha ou espaço inquebrável no mesmo
  campo. Com “Produto Controle” no título e “Plus” na tela, o título fica pendente.
- Use “Produto Controle” no título da tela e “Plus de vantagens para o combo”
  no apoio da mesma tela. O nome anterior no título fica pendente.
