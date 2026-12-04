import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import zlib from 'node:zlib';
import {args,copy,hash,contentHash,stateHash,applyRevision,validateGrid,manifestFor,verifyFeedback,resolveAsset} from '../../scripts/royal-face/lib.mjs';
import {renderReview} from '../../scripts/royal-face/render-review.mjs';
const a=args(),runRoot=path.resolve(a.out||'artifacts/royal-face-tests');
fs.mkdirSync(runRoot,{recursive:true});const out=fs.mkdtempSync(path.join(runRoot,'run-'));
let passed=0;const checks=[];function check(name,fn){fn();passed++;checks.push({name,result:'passou'});}
function crc32(bytes){let c=0xffffffff;for(const b of bytes){c^=b;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;}return(c^0xffffffff)>>>0;}
function chunk(type,data){const t=Buffer.from(type),len=Buffer.alloc(4),crc=Buffer.alloc(4);len.writeUInt32BE(data.length);crc.writeUInt32BE(crc32(Buffer.concat([t,data])));return Buffer.concat([len,t,data,crc]);}
function png(color){const w=48,h=48,header=Buffer.alloc(13);header.writeUInt32BE(w);header.writeUInt32BE(h,4);header[8]=8;header[9]=2;const rows=Buffer.alloc((w*3+1)*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++)for(let c=0;c<3;c++)rows[y*(w*3+1)+1+x*3+c]=color[c];return Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',header),chunk('IDAT',zlib.deflateSync(rows)),chunk('IEND',Buffer.alloc(0))]);}
const oldPNG=png([233,196,156]),newPNG=png([70,94,104]);fs.writeFileSync(path.join(out,'antes.png'),oldPNG);fs.writeFileSync(path.join(out,'depois.png'),newPNG);
const stamp=p=>{const h=contentHash(p);p.internalReview={contentHash:h,by:'ensaio controlado',at:'2026-11-17T12:00:00Z'};for(const asset of p.assets){asset.reviewedContentHash=h;asset.reviewedSha256=asset.sha256;asset.reviewedBy='ensaio controlado';asset.reviewedAt='2026-11-17T12:00:00Z';}return p;};
const asset=file=>({file,mime:'image/png',sha256:hash(fs.readFileSync(path.join(out,file))),sample:true});
function grid(){
const g={schemaVersion:1,brand:'Royal Face',month:'2026-10',version:1,targetCount:8,simulation:true,posts:Array.from({length:8},(_,i)=>({code:'RF-2026-10-'+String(i+1).padStart(2,'0'),batchMonth:'2026-10',revision:1,date:'2026-10-'+String(i+20).padStart(2,'0'),title:'Post de controle '+(i+1),format:'Estático',focus:'Ensaio de controle de revisão',rationale:'Verificar consistência das cópias.',brief:'Outro valor R$ 1.080 e desconto de 20% pertencem somente a este item.',slides:[{headline:'Mensagem de controle preservada',support:'Conteúdo sintético para ensaio.',direction:'Cartão de ensaio, não arte real.'}],caption:'Legenda de controle que permanece preservada.',assets:[asset('antes.png')],pending:[],clientDecision:{kind:'aprovacao',contentHash:'histórico'}})),stories:[]};g.posts.forEach(stamp);return g;
}
function request(g,post,set,storySet=null){return{id:'pedido-teste',source:'Cenário sintético de revisão.',expectedGridHash:stateHash(g),posts:[{code:post.code,expectedContentHash:contentHash(post),set}],stories:storySet?[{code:g.stories[0].code,set:storySet}]:[]};}
const results=[];
for(const id of ['T1','T2','T3']){
let g=grid(),p=g.posts[0];let set,story;
if(id==='T1'){Object.assign(p,{date:'2026-10-14',title:'Esquenta Campanha de Exemplo',campaign:{startsOn:'2026-10-15',releaseOn:'2026-10-16',intent:'prelaunch'},slides:[{headline:'A Campanha de Exemplo começa amanhã',support:'Em breve, condições especiais.',direction:'Teaser de teste.'}],caption:'A Campanha de Exemplo começa amanhã.'});set={date:'2026-10-16',title:'Campanha de Exemplo em andamento',campaign:{startsOn:'2026-10-15',releaseOn:'2026-10-16',intent:'ongoing'},slides:[{headline:'A Campanha de Exemplo já começou',support:'Converse com a sua unidade.',direction:'Campanha em andamento, no cartão de teste.'}],caption:'A Campanha de Exemplo já começou. Consulte sua unidade.',assets:[asset('depois.png')]};story={text:'A Campanha de Exemplo já começou. Converse com sua unidade.'};}
if(id==='T2'){Object.assign(p,{offer:{confirmed:true,source:'Fonte de teste',priceText:'R$ 1.080',validFrom:'2026-10-15',validTo:'2026-10-31',scope:'Somente unidade e condição do cenário de teste'},slides:[{headline:'Bioestimulador de colágeno',support:'Por R$ 1.080',direction:'Cartão de preço de teste.'}],brief:'Bioestimulador por R$ 1.080'});set={offer:{...p.offer,priceText:'R$ 960'},slides:[{...p.slides[0],support:'Por R$ 960'}],brief:'Bioestimulador por R$ 960',assets:[asset('depois.png')]};story={text:'Bioestimulador por R$ 960'};}
if(id==='T3'){Object.assign(p,{product:{name:'Produto A',source:'Rótulo de teste'},offer:{confirmed:true,source:'Fonte de teste',discountText:'20% de desconto',qualifier:'',validFrom:'2026-10-15',validTo:'2026-10-31',scope:'Somente condição de teste'},slides:[{headline:'Preenchimento labial',support:'Produto A • 20% de desconto',direction:'Cartão de produto de teste.'}],brief:'Produto A; procedimento com 20% de desconto'});set={product:{name:'Produto B Variante 2',source:'Pedido de teste'},offer:{...p.offer,discountText:'até 50% de desconto',qualifier:'até'},slides:[{...p.slides[0],support:'Produto B Variante 2 • até 50% de desconto'}],brief:'Produto B Variante 2; preenchimento labial com até 50% de desconto',assets:[asset('depois.png')],technicalReview:{required:true,verifiedContentHash:null}};story={text:'Produto B Variante 2 • até 50% de desconto'};}
stamp(p);
g.stories=[{code:'RF-STORY-01',date:p.date,title:'Sugestão complementar de teste',text:id==='T1'?'A Campanha de Exemplo começa amanhã. Em breve.':id==='T2'?'Bioestimulador por R$ 1.080':'Produto A • 20% de desconto',relatedPosts:[p.code],dependencies:[{postCode:p.code,contentHash:contentHash(p)}]}];
const old=copy(g),oldHash=stateHash(g),change=request(g,p,set,story),next=applyRevision(g,change),updated=next.posts[0];
check(id+': preserva origem',()=>assert.equal(stateHash(g),oldHash));
check(id+': preserva outros sete posts',()=>assert.deepEqual(next.posts.slice(1),g.posts.slice(1)));
check(id+': mantém cota e código/competência',()=>{assert.equal(next.posts.length,8);assert.equal(updated.code,p.code);assert.equal(updated.batchMonth,'2026-10');});
check(id+': invalida aprovação/conferência antiga',()=>{assert.equal(updated.clientDecision.kind,'pending');assert.equal(updated.internalReview,null);assert(validateGrid(next,{mode:'client',codes:[p.code]}).some(i=>i.code==='ARTE_ANTIGA'));});
check(id+': reaplicação idêntica não duplica',()=>assert.deepEqual(applyRevision(next,change),next));
check(id+': pedido reaproveitado com conteúdo diferente é recusado',()=>assert.throws(()=>applyRevision(next,{...change,source:'fonte alterada'})));
check(id+': snapshot concorrente é recusado',()=>assert.throws(()=>applyRevision({...g,version:9},change)));
check(id+': código não pode ser trocado',()=>assert.throws(()=>applyRevision(g,request(g,p,{code:'OUTRO'}))));
check(id+': texto de Story ligado foi atualizado',()=>{assert.equal(next.stories[0].text,story.text);assert.equal(next.stories[0].dependencies[0].contentHash,contentHash(updated));});
check(id+': Story não atualizado fica pendente',()=>{const partial=applyRevision(g,{...change,id:'sem-story',stories:[]});assert(validateGrid(partial).some(i=>i.code==='STORY_DESATUALIZADO'));});
if(id==='T1')check('T1: data de início não muda e futuro desaparece',()=>{assert.equal(updated.campaign.startsOn,'2026-10-15');assert.equal(updated.date,'2026-10-16');assert(!validateGrid(next).some(i=>i.code==='JANELA'));assert(validateGrid(old).some(i=>i.code==='JANELA'));});
if(id==='T2')check('T2: preço correto e legenda genérica preservada',()=>{assert.equal(updated.offer.priceText,'R$ 960');assert(updated.slides[0].support.includes('960'));assert.equal(updated.caption,p.caption);const bad=copy(next);bad.posts[0].slides[0].support='R$ 1.080';assert(validateGrid(bad).some(i=>i.code==='CONTEUDO_ANTIGO'));});
if(id==='T3'){check('T3: preserva variante e qualificador',()=>{assert.equal(updated.product.name,'Produto B Variante 2');assert.equal(updated.offer.discountText,'até 50% de desconto');const bad=copy(next);bad.posts[0].slides[0].support='Produto B Variante 2 • 50% de desconto';assert(validateGrid(bad).some(i=>i.code==='QUALIFICADOR'));});check('T3: troca comercial não aprova benefício técnico',()=>assert(validateGrid(next).some(i=>i.code==='TECNICO')));}
const current=copy(next);
if(id==='T3'){current.posts[0].technicalReview.verifiedContentHash=contentHash(current.posts[0]);}
stamp(current.posts[0]);
check(id+': arquivo antigo com metadados novos é detectado por bytes',()=>{const bad=copy(current);bad.posts[0].assets[0].file='antes.png';assert.throws(()=>renderReview(bad,{mode:'client',codes:[p.code],assetRoot:out}));});
const rendered=renderReview(current,{mode:'client',codes:[p.code],assetRoot:out});
check(id+': revisão cliente inclui legenda e imagens, sem briefing',()=>{assert(rendered.html.includes(current.posts[0].caption));assert(rendered.html.includes('data:image/png;base64,'));assert(!rendered.html.includes('Outro valor R$ 1.080'));});
const feedback={format:'royal-face-grid-feedback',schemaVersion:1,grid:{brand:rendered.manifest.brand,month:rendered.manifest.month,version:rendered.manifest.version,fingerprint:rendered.manifest.fingerprint},comments:[{id:'comentario-1',postCode:p.code,postFingerprint:rendered.manifest.posts[0].fingerprint,kind:'aprovacao',message:'Aprovo a versão deste ensaio.',reviewer:'Teste',createdAt:'2026-11-17T12:00:00Z'}]};
check(id+': retorno validado não aplica decisões nem autentica',()=>{const f=verifyFeedback(feedback,rendered.manifest);assert.equal(f.automaticChanges,false);assert.equal(f.identityAuthenticated,false);});
check(id+': retorno antigo é recusado na nova versão',()=>{const stale=copy(feedback);stale.grid.version=1;assert.throws(()=>verifyFeedback(stale,rendered.manifest));});
check(id+': mudança de legenda invalida fingerprint',()=>{const altered=copy(current);altered.posts[0].caption+=' Alterada';assert.throws(()=>verifyFeedback(feedback,manifestFor(altered,[p.code])));});
check(id+': recusa comentário duplicado',()=>assert.throws(()=>verifyFeedback({...feedback,comments:[feedback.comments[0],feedback.comments[0]]},rendered.manifest)));
fs.writeFileSync(path.join(out,id+'-snapshot.json'),JSON.stringify(current,null,2));
fs.writeFileSync(path.join(out,id+'-cliente.html'),rendered.html);
fs.writeFileSync(path.join(out,id+'-manifest.json'),JSON.stringify(rendered.manifest,null,2));
results.push({id,version:next.version,revision:updated.revision,code:updated.code});
}
check('Troca só da arte invalida a aprovação e preserva o histórico', () => {
  const original = grid();
  const post = original.posts[0];
  const change = request(original, post, {assets: [asset('depois.png')]});
  const next = applyRevision(original, change);
  const updated = next.posts[0];

  assert.equal(contentHash(updated), contentHash(post));
  assert.equal(updated.clientDecision.kind, 'pending');
  assert.equal(updated.internalReview, null);
  assert.deepEqual(updated.history.at(-1).post.clientDecision, post.clientDecision);
  assert.equal(updated.history.at(-1).post.assets[0].sha256, post.assets[0].sha256);
  assert.notEqual(manifestFor(next).posts[0].fingerprint, manifestFor(original).posts[0].fingerprint);
  assert.throws(() => renderReview(next, {mode: 'client', codes: [post.code], assetRoot: out}));
  assert.deepEqual(applyRevision(next, change), next);
});

check('Recadastrar os mesmos bytes preserva a decisão sobre a arte', () => {
  const original = grid();
  const post = original.posts[0];
  const change = request(original, post, {assets: [{...post.assets[0], reviewedBy: 'Outra conferência'}]});
  assert.deepEqual(applyRevision(original, change).posts[0].clientDecision, post.clientDecision);
});

const offerGrid = grid();
const offerPost = offerGrid.posts[0];
offerPost.offer = {
  confirmed: true, source: 'Teste', discountText: 'até 50% de desconto',
  qualifier: 'até', validFrom: '2026-10-01', validTo: '2026-10-31', scope: 'Teste'
};
offerPost.title = 'Até 50% de desconto';
offerPost.slides[0].headline = 'ATÉ 50 %';
offerPost.slides[0].support = 'Converse com a unidade.';
offerPost.caption = 'Condições de teste com até 50% de desconto. Outro serviço a 15%.';
offerGrid.stories = [{
  code: 'RF-STORY-01', title: 'Teste', text: 'Até 50%', interaction: 'Saiba mais',
  relatedPosts: [offerPost.code], clientVisible: true
}];
stamp(offerPost);
const missingQualifier = grid => validateGrid(grid).some(issue => issue.code === 'QUALIFICADOR');

check('Aceita variações de espaço e caixa com o qualificador presente', () => {
  assert.equal(missingQualifier(offerGrid), false);
  assert.doesNotThrow(() => renderReview(offerGrid, {mode: 'client', assetRoot: out}));
});

for (const [surface, removeQualifier] of [
  ['legenda', g => { g.posts[0].caption += ' Aproveite 50% de desconto.'; }],
  ['tela', g => { g.posts[0].slides[0].support = 'Garanta 50%'; }],
  ['Story vinculado', g => { g.stories[0].interaction = 'Quero 50%'; }]
]) {
  check(`Recusa ocorrência sem “até” em ${surface}`, () => {
    const invalid = copy(offerGrid);
    removeQualifier(invalid);
    stamp(invalid.posts[0]);
    assert.equal(missingQualifier(invalid), true);
    assert.throws(() => renderReview(invalid, {mode: 'client', assetRoot: out}), /QUALIFICADOR/);
  });
}

check('Recusa repetir o desconto sem “até” quando a oferta já traz o qualificador no texto', () => {
  const invalid = copy(offerGrid);
  const post = invalid.posts[0];
  delete post.offer.qualifier;
  post.caption = 'Aproveite 50% de desconto.';
  stamp(post);

  assert.equal(missingQualifier(invalid), true);
  assert.throws(() => renderReview(invalid, {mode: 'client', assetRoot: out}), /QUALIFICADOR/);
});

check('“Até” usado só para indicar o prazo não qualifica o desconto', () => {
  const fixedDiscount = copy(offerGrid);
  const post = fixedDiscount.posts[0];
  delete post.offer.qualifier;
  post.offer.discountText = '50% de desconto até 31/10';
  post.caption = 'Aproveite 50% de desconto.';
  stamp(post);

  assert.equal(missingQualifier(fixedDiscount), false);
  assert.doesNotThrow(() => renderReview(fixedDiscount, {mode: 'client', assetRoot: out}));
});

check('Confere todos os percentuais qualificados em uma oferta', () => {
  const multiple = copy(offerGrid);
  multiple.stories = [];
  const post = multiple.posts[0];
  post.title = 'Condições dos combos';
  post.slides[0].headline = 'Consulte a unidade';
  post.offer.discountText = 'Até 30% no combo A e até 45% no combo B';
  post.caption = 'Até 30% no combo A e 45% no combo B.';
  stamp(post);

  assert.throws(() => renderReview(multiple, {mode: 'client', assetRoot: out}), /QUALIFICADOR/);
  delete post.offer.qualifier;
  post.offer.discountText = '30% no combo A e até 45% no combo B';
  post.caption = '30% no combo A e 45% no combo B.';
  stamp(post);
  assert.throws(() => renderReview(multiple, {mode: 'client', assetRoot: out}), /QUALIFICADOR/);

  post.caption = '30% no combo A e até 45% no combo B.';
  stamp(post);
  assert.doesNotThrow(() => renderReview(multiple, {mode: 'client', assetRoot: out}));

  post.offer.qualifier = 'até';
  post.offer.discountText = '30% no combo A e 45% no combo B';
  stamp(post);
  assert.throws(() => renderReview(multiple, {mode: 'client', assetRoot: out}), /QUALIFICADOR/);
});

check('Mantém o qualificador quando o mesmo percentual muda de notação', () => {
  const grid = copy(offerGrid);
  const post = grid.posts[0];
  grid.stories = [];
  delete post.offer.qualifier;
  post.offer.discountText = 'Até 30% no combo A e até 45% no combo B';
  const review = () => renderReview(grid, {mode: 'client', assetRoot: out});

  for (const rate of ['45,0%', '45.00 %', '045,000%']) {
    post.caption = `Até 30% no combo A e ${rate} no combo B.`;
    stamp(post);
    assert.throws(review, /QUALIFICADOR/, rate);

    post.caption = `Até 30% no combo A e até ${rate} no combo B.`;
    stamp(post);
    assert.doesNotThrow(review, rate);
  }
});

check('Distingue desconto fixo e máximo com o mesmo percentual por condição', () => {
  const grid = copy(offerGrid);
  const post = grid.posts[0];
  grid.stories = [];
  delete post.offer.qualifier;
  post.offer.discountText = '30% fixos no combo A e até 30% no combo B';
  const review = () => renderReview(grid, {mode: 'client', assetRoot: out});

  for (const caption of [
    '30% fixos no combo A e até 30% no combo B.',
    '30% fixos no combo A, até 30% no combo B.',
    'Até 30% no combo B; 30,0% fixos no combo A.',
    '30% fixos no combo A.'
  ]) {
    post.caption = caption;
    stamp(post);
    assert.doesNotThrow(review, caption);
  }

  for (const caption of [
    '30% fixos no combo A e 30,0% no combo B.',
    '30% fixos no combo B.',
    '30% fixos no combo A e no combo B.',
    '30% fixos no combo A, no combo B.',
    'Aproveite 30% de desconto.'
  ]) {
    post.caption = caption;
    stamp(post);
    assert.throws(review, /QUALIFICADOR/, caption);
  }
});

check('A revisão parcial só traz Stories visíveis da seleção ou independentes', () => {
  const partial = copy(offerGrid);
  const [offer, other] = partial.posts;
  const linkedStory = partial.stories[0];
  linkedStory.text = 'Aproveite 50% de desconto.';
  partial.stories.push(
    {code: 'RF-STORY-02', title: 'Story de dois posts', text: 'Sugestão vinculada a duas peças.', relatedPosts: [offer.code, other.code], clientVisible: true},
    {code: 'RF-STORY-03', title: 'Story independente', text: 'Sugestão independente.', clientVisible: true},
    {code: 'RF-STORY-04', title: 'Story interno', text: 'Sugestão interna.', clientVisible: false},
  );

  const html = renderReview(partial, {mode: 'client', codes: [other.code], assetRoot: out}).html;
  assert(!html.includes(linkedStory.text));
  assert(!html.includes('Story de dois posts'));
  assert(html.includes('Story independente'));
  assert(!html.includes('Story interno'));
  assert.throws(() => renderReview(partial, {mode: 'client', codes: [offer.code], assetRoot: out}), /QUALIFICADOR/);

  linkedStory.text = 'Aproveite até 50% de desconto.';
  const mixedStory = partial.stories[1];
  mixedStory.text = 'Peça 50% de desconto.';
  const offerOnly = renderReview(partial, {mode: 'client', codes: [offer.code], assetRoot: out}).html;
  assert(offerOnly.includes(linkedStory.text));
  assert(!offerOnly.includes(mixedStory.text));
  assert.throws(() => renderReview(partial, {mode: 'client', codes: [offer.code, other.code], assetRoot: out}), /QUALIFICADOR/);

  mixedStory.text = 'Peça até 50% de desconto.';
  const validHtml = renderReview(partial, {mode: 'client', codes: [offer.code, other.code], assetRoot: out}).html;
  assert(validHtml.includes(linkedStory.text));
  assert(validHtml.includes('Story de dois posts'));
});

check('Um vínculo só em dependencies delimita o recorte e a validação do Story', () => {
  const partial = copy(offerGrid);
  const [offer, other] = partial.posts;
  const story = partial.stories[0];
  story.relatedPosts = [];
  story.dependencies = [{postCode: offer.code, contentHash: contentHash(offer)}];
  story.text = 'Aproveite 50% de desconto.';

  const html = renderReview(partial, {mode: 'client', codes: [other.code], assetRoot: out}).html;
  assert(!html.includes(story.text));
  assert.throws(() => renderReview(partial, {mode: 'client', codes: [offer.code], assetRoot: out}), /QUALIFICADOR/);

  const corrected = applyRevision(partial, request(partial, offer, {}, {text: 'Aproveite até 50% de desconto.'}));
  assert.deepEqual(corrected.stories[0].dependencies, story.dependencies);
  const correctedHtml = renderReview(corrected, {mode: 'client', codes: [offer.code], assetRoot: out}).html;
  assert(correctedHtml.includes(corrected.stories[0].text));

  const detached = applyRevision(partial, request(partial, offer, {}, {relatedPosts: [], text: 'Sugestão independente.'}));
  assert.deepEqual(detached.stories[0].dependencies, []);

  const splitLinks = copy(corrected);
  splitLinks.stories[0].relatedPosts = [other.code];
  const review = codes => renderReview(splitLinks, {mode: 'client', codes, assetRoot: out}).html;
  assert(!review([offer.code]).includes(story.title));
  assert(!review([other.code]).includes(story.title));
  assert(review([offer.code, other.code]).includes(story.title));
});

check('Troca de variante aceita o novo nome completo e ainda sinaliza o anterior isolado', () => {
  const original = grid();
  const post = original.posts[0];
  post.product = {name: 'Produto Controle', source: 'Fonte sintética'};
  post.caption = 'Produto Controle.';
  const revised = applyRevision(original, request(original, post, {
    product: {name: 'Produto Controle Plus', source: 'Fonte sintética'},
    caption: 'Conheça o Produto Controle Plus.',
  }));
  const hasOldContent = grid => validateGrid(grid).some(issue => issue.post === post.code && issue.code === 'CONTEUDO_ANTIGO');

  assert.equal(hasOldContent(revised), false);
  revised.posts[0].caption += ' Oferta anterior para Produto Controle.';
  assert.equal(hasOldContent(revised), true);
});

check('A variante pode quebrar linha no mesmo texto sem mascarar menções em outro campo', () => {
  const original = grid();
  const post = original.posts[0];
  post.product = {name: 'Produto Controle', source: 'Fonte sintética'};
  const revised = applyRevision(original, request(original, post, {
    product: {name: 'Produto Controle Plus', source: 'Fonte sintética'},
    caption: 'Conheça o Produto Controle\nPlus.',
  }));
  const hasOldContent = grid => validateGrid(grid).some(issue => issue.post === post.code && issue.code === 'CONTEUDO_ANTIGO');

  assert.equal(hasOldContent(revised), false);
  revised.posts[0].caption = 'Conheça o Produto Controle\u00a0Plus.';
  assert.equal(hasOldContent(revised), false);

  revised.posts[0].title = 'Produto Controle';
  revised.posts[0].slides[0].headline = 'Plus';
  assert.equal(hasOldContent(revised), true);
});

check('Valida título e apoio da mesma tela como campos independentes', () => {
  const original = grid();
  const post = original.posts[0];
  post.product = {name: 'Produto Controle', source: 'Fonte sintética'};
  const revised = applyRevision(original, request(original, post, {
    product: {name: 'Produto Controle Plus', source: 'Fonte sintética'},
    caption: 'Conheça o Produto Controle Plus.',
  }));
  const slide = revised.posts[0].slides[0];
  const hasOldContent = () => validateGrid(revised).some(issue => issue.post === post.code && issue.code === 'CONTEUDO_ANTIGO');

  slide.headline = 'Produto Controle';
  slide.support = 'Plus de vantagens para o combo';
  assert.equal(hasOldContent(), true);

  slide.headline = 'Conheça o Produto Controle\nPlus';
  slide.support = 'Confira as condições';
  assert.equal(hasOldContent(), false);

  slide.support = 'O Produto Controle faz parte do combo';
  assert.equal(hasOldContent(), true);
});

check('Não permite nova oferta fora da vigência',()=>{const g=grid();g.posts[0].offer={confirmed:true,source:'Teste',priceText:'R$ 960',validFrom:'2026-11-01',validTo:'2026-11-30',scope:'Teste'};assert(validateGrid(g).some(i=>i.code==='VIGENCIA'));});
check('Seleção parcial explícita não bloqueia por pendência de outro post',()=>{const g=grid();g.posts[7].pending=['Oferta a confirmar'];assert.doesNotThrow(()=>renderReview(g,{mode:'client',codes:[g.posts[0].code],assetRoot:out}));assert.throws(()=>renderReview(g,{mode:'client',assetRoot:out}));});
check('Não usa amostra como peça real',()=>{const g=grid();g.simulation=false;assert.throws(()=>renderReview(g,{mode:'client',assetRoot:out}));});
check('Rejeita arquivo fora da pasta autorizada',()=>assert.throws(()=>resolveAsset({file:'../fora.png'},out)));
check('Recusa MIME ativo ou inconsistente',()=>{const g=grid();g.posts[0].assets[0].mime='image/svg+xml';assert.throws(()=>renderReview(g,{mode:'client',assetRoot:out}));});
const injection=grid();injection.posts[0].title='<img src=x onerror="alert(1)">';injection.posts[0].caption='</script><script>alert(1)</script>';stamp(injection.posts[0]);
check('Escapa texto malicioso no HTML',()=>{const h=renderReview(injection,{mode:'client',codes:[injection.posts[0].code],assetRoot:out}).html;assert(!h.includes('<img src=x'));assert(h.includes('&lt;/script&gt;'));});
check('Cada skill encontra suas referências compartilhadas no próprio pacote', () => {
  const plugin = fileURLToPath(new URL('../../plugins/insideout-royal-face-social/', import.meta.url));
  const skills = path.join(plugin, 'skills');
  for (const name of fs.readdirSync(skills)) {
    const skillFolder = path.join(skills, name);
    const skill = fs.readFileSync(path.join(skillFolder, 'SKILL.md'), 'utf8');
    const references = [...skill.matchAll(/`(\.\.\/\.\.\/references\/[^\s`]+)\`/g)];
    assert.ok(references.length, name);
    for (const [, reference] of references) {
      const target = path.resolve(skillFolder, reference);
      assert.equal(path.dirname(target), path.join(plugin, 'references', '_shared'));
      assert.ok(fs.statSync(target).isFile(), reference);
    }
  }
});
const result={passed,failed:0,cases:results,checks,limits:'Ensaios reais dos helpers do pacote com dados/imagens sintéticos. Não validam escrita no Drive ou conteúdo clínico/visual real.'};
fs.writeFileSync(path.join(out,'results.json'),JSON.stringify(result,null,2));console.log(JSON.stringify({passed,failed:0,output:out}));
