import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const canonical=value=>Array.isArray(value)?value.map(canonical):value&&typeof value==='object'?Object.fromEntries(Object.keys(value).sort().map(k=>[k,canonical(value[k])])):value;
export const hash=value=>crypto.createHash('sha256').update(Buffer.isBuffer(value)||typeof value==='string'?value:JSON.stringify(canonical(value))).digest('hex');
export const copy=value=>structuredClone(value);
export const read=file=>JSON.parse(fs.readFileSync(file,'utf8'));
export function writeNew(file,value){fs.mkdirSync(path.dirname(path.resolve(file)),{recursive:true});fs.writeFileSync(file,typeof value==='string'?value:JSON.stringify(value,null,2)+'\n',{encoding:'utf8',flag:'wx'});}
export function args(argv=process.argv.slice(2)){const out={};for(let i=0;i<argv.length;i+=2){if(!argv[i]?.startsWith('--')||argv[i+1]===undefined)throw Error('Use --opcao valor.');out[argv[i].slice(2)]=argv[i+1];}return out;}
export const publicContent=p=>({code:p.code,date:p.date,title:p.title,format:p.format,slides:p.slides,caption:p.caption,product:p.product??null,offer:p.offer??null});
export const contentHash=p=>hash(publicContent(p));
export const publicHash=p=>hash({content:publicContent(p),assets:(p.assets||[]).map(a=>({sha256:a.sha256,mime:a.mime}))});
export const stateHash=g=>hash(g);
const postTextFields = post => [
  post.title,
  ...(post.slides || []).flatMap(slide => [slide.headline, slide.support]),
  post.caption
];
export const textOf = post => [
  post.title,
  ...(post.slides || []).map(slide => [slide.headline, slide.support].filter(Boolean).join(' ')),
  post.caption
].join('\n');
const nonblank=s=>typeof s==='string'&&s.trim().length>0;
const percentage = /\d+(?:[.,]\d+)?\s*%/gu;
const escapePattern = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const hasUpToPrefix = (text, index) => /(?:^|[^\p{L}\p{N}_])até\s+$/iu.test(text.slice(0, index));
const normalizeMention = value => value.normalize('NFKC').replace(/\s+/gu, ' ').trim();

function normalizedPercentage(value) {
  const [whole, fraction = ''] = value.replace(/\s*%$/u, '').split(/[.,]/u);
  const decimal = fraction.replace(/0+$/u, '');
  return `${whole.replace(/^0+(?=\d)/u, '')}${decimal ? `.${decimal}` : ''}%`;
}

function discountClauses(text) {
  const clauses = [];
  for (const sentence of text.split(/[;!?]|(?<!\d)\.|\.(?!\d)/u)) {
    let [clause, ...parts] = sentence.split(/(\s+(?:e|enquanto)\s+|(?<!\d),|,(?!\d))/iu);
    for (let i = 0; i < parts.length; i += 2) {
      const connector = parts[i];
      const next = parts[i + 1];
      // Keep shared scopes together, as in “30% no combo A e no combo B”.
      if (clause.search(percentage) !== -1 && next.search(percentage) !== -1) {
        clauses.push(clause);
        clause = next;
      } else {
        clause += connector + next;
      }
    }
    clauses.push(clause);
  }
  return clauses;
}

function discountPercentages(text, globalQualifier = false) {
  return discountClauses(text).flatMap(clause => [...clause.matchAll(percentage)].map(match => {
    const value = normalizedPercentage(match[0]);
    const qualified = hasUpToPrefix(clause, match.index);
    const prefix = clause.slice(0, match.index);
    const suffix = clause.slice(match.index + match[0].length);
    const condition = `${qualified ? prefix.replace(/até\s+$/iu, '') : prefix}${value}${suffix}`;
    return {value, maximum: globalQualifier || qualified, condition: normalizeMention(condition).toLowerCase()};
  }));
}

function storyPostCodes(story) {
  const dependentPosts = (story.dependencies || []).map(dependency => dependency.postCode);
  return [...new Set([...(story.relatedPosts || []), ...dependentPosts])];
}

export function selectReviewStories(grid, {mode, codes = null}) {
  if (mode !== 'client') return grid.stories;
  return grid.stories.filter(story => story.clientVisible && (!codes || storyPostCodes(story).every(code => codes.includes(code))));
}

function containsPreviousTerm(text, previous, replacement) {
  const normalizedText = normalizeMention(text);
  const previousTerm = normalizeMention(previous);
  const replacementTerm = nonblank(replacement) ? normalizeMention(replacement) : '';
  if (!replacementTerm.toLowerCase().includes(previousTerm.toLowerCase())) {
    return normalizedText.includes(previousTerm);
  }
  // Ignore a whole occurrence of the confirmed replacement, then check for the old term elsewhere.
  const replacementPattern = new RegExp(`(?<![\\p{L}\\p{N}_])${escapePattern(replacementTerm)}(?![\\p{L}\\p{N}_])`, 'giu');
  return normalizedText.replace(replacementPattern, ' ').includes(previousTerm);
}

function missingDiscountQualifier(post, linkedStories) {
  const {discountText, qualifier} = post.offer;
  const offerText = discountText.normalize('NFKC').trim();
  const globalQualifier = nonblank(qualifier) && /^até$/iu.test(qualifier.normalize('NFKC').trim());
  const fields = [
    ...postTextFields(post),
    ...linkedStories.flatMap(story => [story.title, story.text, story.interaction])
  ].filter(nonblank).map(field => field.normalize('NFKC'));

  const amounts = discountPercentages(offerText, globalQualifier);
  if (amounts.length) {
    const maximums = amounts.filter(amount => amount.maximum);
    if (!maximums.length) return false;
    const maximumValues = new Set(maximums.map(amount => amount.value));
    const maximumConditions = new Set(maximums.map(amount => amount.condition));
    const fixedConditions = new Set(amounts.filter(amount => !amount.maximum).map(amount => amount.condition));

    return fields.some(field => discountPercentages(field).some(amount => {
      if (amount.maximum || !maximumValues.has(amount.value)) return false;
      return !fixedConditions.has(amount.condition) || maximumConditions.has(amount.condition);
    }));
  }

  const discount = offerText.replace(/^até\s+/iu, '');
  if (!globalQualifier && discount === offerText) return false;
  const discountOccurrences = new RegExp(escapePattern(discount), 'giu');
  return fields.some(field => [...field.matchAll(discountOccurrences)].some(match => !hasUpToPrefix(field, match.index)));
}

function validDate(s){if(!/^\d{4}-\d{2}-\d{2}$/.test(s||''))return false;const d=new Date(s+'T12:00:00Z');return !Number.isNaN(+d)&&d.toISOString().slice(0,10)===s;}
export function validateGrid(g,{mode='internal',codes=null}={}){
const issues=[];const issue=(level,code,post,message)=>issues.push({level,code,post,message});
if(!g||g.schemaVersion!==1||g.brand!=='Royal Face'||!/^\d{4}-(0[1-9]|1[0-2])$/.test(g.month||'')||!Number.isInteger(g.version)||g.version<1||!Array.isArray(g.posts)||!Array.isArray(g.stories)){issue('error','ESTRUTURA',null,'Snapshot Royal Face inválido.');return issues;}
if(!Number.isInteger(g.targetCount??8)||(g.targetCount??8)<1)issue('error','COTA',null,'Volume alvo deve ser inteiro positivo.');
if(g.posts.length!==(g.targetCount??8))issue('error','COTA',null,'Quantidade difere do volume confirmado; não omitir nem duplicar posts.');
const allCodes=[...g.posts,...g.stories].map(p=>p.code);
if(allCodes.some(c=>!nonblank(c))||new Set(allCodes).size!==allCodes.length)issue('error','CODIGO',null,'Códigos devem ser preenchidos e únicos, inclusive Stories.');
if(codes&&codes.some(c=>!g.posts.some(p=>p.code===c)))issue('error','SELECAO',null,'Seleção contém código ausente.');
const selected=g.posts.filter(p=>!codes||codes.includes(p.code));
const selectedStories = selectReviewStories(g, {mode, codes});
for(const p of selected){
if(!validDate(p.date)||!Number.isInteger(p.revision)||p.revision<1||!nonblank(p.batchMonth))issue('error','DATA_VERSAO',p.code,'Data, competência e revisão são obrigatórias.');
if(!nonblank(p.title)||!['Estático','Carrossel'].includes(p.format)||!Array.isArray(p.slides)||p.slides.length<1)issue('error','POST',p.code,'Título, formato e telas precisam estar definidos.');
if(p.format==='Estático'&&p.slides?.length!==1)issue('error','TELAS',p.code,'Estático requer uma tela.');
for(const s of p.slides||[])if(!nonblank(s.headline)||!nonblank(s.direction))issue('pending','DIRECAO',p.code,'Tela sem texto ou direção visual.');
if(!nonblank(p.caption)||!nonblank(p.rationale))issue('pending','TEXTO',p.code,'Legenda e justificativa precisam estar completas.');
for(const pending of p.pending||[])issue('pending','PENDENCIA',p.code,String(pending));
const ch=contentHash(p);
const linkedStories = selectedStories.filter(story => storyPostCodes(story).includes(p.code));
if(p.campaign?.startsOn&&p.campaign?.releaseOn){
if(!validDate(p.campaign.startsOn)||!validDate(p.campaign.releaseOn))issue('error','DATA_CAMPANHA',p.code,'Datas de campanha inválidas.');
else if(p.campaign.releaseOn>=p.campaign.startsOn&&(p.campaign.intent==='prelaunch'||/começa amanhã|em breve/i.test(textOf(p))))issue('pending','JANELA',p.code,'Revalidar teaser e chamadas relativas após a abertura.');
}
if(p.offer){
if(!p.offer.confirmed||!nonblank(p.offer.source)||!validDate(p.offer.validFrom)||!validDate(p.offer.validTo)||!nonblank(p.offer.scope))issue('pending','OFERTA',p.code,'Condição específica precisa de fonte, confirmação, vigência e abrangência.');
else if(p.offer.validFrom>p.offer.validTo||p.date<p.offer.validFrom||p.date>p.offer.validTo)issue('pending','VIGENCIA',p.code,'Data proposta fora da vigência confirmada.');
if (nonblank(p.offer.discountText) && missingDiscountQualifier(p, linkedStories)) {
  issue('pending', 'QUALIFICADOR', p.code, 'Preservar “até” em cada ocorrência do desconto em título, arte, legenda e Stories vinculados.');
}
}
const last=p.history?.at(-1);
if (last) {
  const old = last.post || {};
  const previousTerms = [old.offer?.priceText, old.offer?.discountText, old.product?.name];
  const currentTerms = [p.offer?.priceText, p.offer?.discountText, p.product?.name];
  const currentTexts = [...postTextFields(p), p.brief, ...linkedStories.map(story => story.text)].filter(nonblank);
  for (const [index, oldTerm] of previousTerms.entries()) {
    if (nonblank(oldTerm) && !currentTerms.includes(oldTerm) && currentTexts.some(text => containsPreviousTerm(text, oldTerm, currentTerms[index]))) {
      issue('pending', 'CONTEUDO_ANTIGO', p.code, 'Há referência anterior ainda presente: ' + oldTerm);
    }
  }
}
if(p.technicalReview?.required&&p.technicalReview?.verifiedContentHash!==ch)issue('pending','TECNICO',p.code,'Conferência técnica específica não corresponde ao conteúdo.');
if(mode==='client'){
if(p.internalReview?.contentHash!==ch||!nonblank(p.internalReview?.by)||!nonblank(p.internalReview?.at))issue('pending','REVISAO_INTERNA',p.code,'Revisão interna não corresponde ao conteúdo selecionado.');
if(!Array.isArray(p.assets)||p.assets.length!==p.slides?.length)issue('pending','ARTE',p.code,'Cada tela requer arquivo real selecionado.');
for(const a of p.assets||[]){
if(!['image/png','image/jpeg','image/webp','image/gif'].includes(a.mime)||!/^[a-f0-9]{64}$/.test(a.sha256||'')||!nonblank(a.file))issue('error','ASSET',p.code,'Imagem deve ser raster local com MIME/hash válidos.');
if(a.reviewedContentHash!==ch||a.reviewedSha256!==a.sha256||!nonblank(a.reviewedBy)||!nonblank(a.reviewedAt))issue('pending','ARTE_ANTIGA',p.code,'Arquivo visual não foi conferido para esta versão de conteúdo.');
if(a.sample&&!g.simulation)issue('pending','SIMULACAO',p.code,'Imagem de teste não é arte real.');
}
}
}
for(const s of g.stories){
const inReview = selectedStories.includes(s);
if(inReview&&(!nonblank(s.code)||!nonblank(s.title)||!nonblank(s.text)))issue('pending','STORY',s.code,'Sugestão de Story incompleta.');
if(inReview)for(const pending of s.pending||[])issue('pending','STORY_PENDENCIA',s.code,String(pending));
for(const c of s.relatedPosts||[])if(!g.posts.some(p=>p.code===c))issue('error','STORY_VINCULO',s.code,'Story aponta para post ausente.');
for(const dep of s.dependencies||[]){const p=g.posts.find(p=>p.code===dep.postCode);if(!p||contentHash(p)!==dep.contentHash)issue(inReview?'pending':'warning','STORY_DESATUALIZADO',s.code,'Rever sugestão relacionada ao post alterado.');}
}
return issues;
}
export function applyRevision(grid,change){
if(!nonblank(change?.id)||!nonblank(change.source)||!Array.isArray(change.posts)||!Array.isArray(change.stories))throw Error('Pedido requer id, fonte e listas posts/stories.');
const digest=hash(change);const prior=(grid.events||[]).find(e=>e.id===change.id);
if(prior){if(prior.digest!==digest)throw Error('Mesmo ID de pedido com conteúdo diferente.');return copy(grid);}
if(change.expectedGridHash!==stateHash(grid))throw Error('Snapshot mudou; reconciliar antes de aplicar.');
if(validateGrid(grid).some(i=>i.level==='error'))throw Error('Estrutura de entrada inválida.');
const next=copy(grid);const postFields=new Set(['date','title','format','brief','focus','rationale','slides','caption','product','offer','campaign','pending','notes','technicalReview','assets','internalReview']);
const storyFields=new Set(['date','title','text','interaction','reference','relatedPosts','dependencies','pending']);
if(new Set(change.posts.map(x=>x.code)).size!==change.posts.length||new Set(change.stories.map(x=>x.code)).size!==change.stories.length)throw Error('Pedido contém código repetido.');
let changed=false;
for(const edit of change.posts){
const p=next.posts.find(x=>x.code===edit.code);if(!p)throw Error('Post ausente: '+edit.code);
if(edit.expectedContentHash!==contentHash(p))throw Error('Post mudou: '+edit.code);
for(const k of Object.keys(edit.set||{}))if(!postFields.has(k))throw Error('Campo não autorizado no patch: '+k);
if(JSON.stringify(Object.fromEntries(Object.keys(edit.set||{}).map(k=>[k,p[k]])))===JSON.stringify(edit.set||{}))continue;
const before=copy(p);delete before.history;
const priorContentHash = contentHash(p);
const priorPublicHash = publicHash(p);
Object.assign(p,copy(edit.set));p.revision++;p.history=[...(p.history||[]),{eventId:change.id,source:change.source,post:before}];
if (publicHash(p) !== priorPublicHash) {
  p.internalReview = null;
  p.clientDecision = {kind: 'pending', source: change.source};
}
if (contentHash(p) !== priorContentHash && p.technicalReview?.required) {
  p.technicalReview.verifiedContentHash = null;
}
changed=true;
}
for(const edit of change.stories){
const s=next.stories.find(x=>x.code===edit.code);if(!s)throw Error('Story ausente.');
const updates = edit.set || {};
for(const k of Object.keys(updates))if(!storyFields.has(k))throw Error('Campo não autorizado: '+k);
Object.assign(s, copy(updates));
const relatedCodes = Object.hasOwn(updates, 'relatedPosts') ? s.relatedPosts || [] : storyPostCodes(s);
s.dependencies = relatedCodes.map(code => {
  const post = next.posts.find(candidate => candidate.code === code);
  if (!post) throw Error('Post relacionado ausente.');
  return {postCode: code, contentHash: contentHash(post)};
});
changed = true;
}
if(changed)next.version++;
next.events=[...(next.events||[]),{id:change.id,digest,source:change.source,version:next.version}];
if(validateGrid(next).some(i=>i.level==='error'))throw Error('Patch gera estrutura inválida.');
return next;
}
export function manifestFor(g,codes=null){
const posts=g.posts.filter(p=>!codes||codes.includes(p.code)).map(p=>({code:p.code,date:p.date,title:p.title,revision:p.revision,fingerprint:publicHash(p)}));
const body={brand:g.brand,month:g.month,version:g.version,posts};
return{...body,fingerprint:hash(body)};
}
export function verifyFeedback(feedback,expected){
if(feedback?.format!=='royal-face-grid-feedback'||feedback.schemaVersion!==1||!Array.isArray(feedback.comments)||!feedback.grid)throw Error('Formato de feedback inválido.');
const {fingerprint,...body}=expected;if(hash(body)!==fingerprint)throw Error('Manifesto esperado inválido.');
if(feedback.grid.fingerprint!==expected.fingerprint||feedback.grid.brand!==expected.brand||feedback.grid.month!==expected.month||feedback.grid.version!==expected.version)throw Error('Feedback de outra marca, mês ou versão.');
const ids=new Set();
for(const c of feedback.comments){
const post=expected.posts.find(p=>p.code===c.postCode);
if(!nonblank(c.id)||ids.has(c.id)||!post||c.postFingerprint!==post.fingerprint||!['comentario','ajuste','aprovacao'].includes(c.kind)||!nonblank(c.message)||c.message.length>20000||typeof c.createdAt!=='string'||!/^\d{4}-\d{2}-\d{2}T/.test(c.createdAt)||Number.isNaN(Date.parse(c.createdAt))||(c.reviewer!==undefined&&(typeof c.reviewer!=='string'||c.reviewer.length>120)))throw Error('Comentário inválido ou post/versão divergente.');
ids.add(c.id);
}
return{brand:expected.brand,month:expected.month,version:expected.version,comments:copy(feedback.comments),automaticChanges:false,identityAuthenticated:false};
}
export function resolveAsset(a,assetRoot){
const base=fs.realpathSync(assetRoot);const file=fs.realpathSync(path.resolve(base,a.file));
const rel=path.relative(base,file);if(rel.startsWith('..'+path.sep)||rel==='..'||path.isAbsolute(rel))throw Error('Imagem fora da pasta de assets autorizada.');
const bytes=fs.readFileSync(file);if(hash(bytes)!==a.sha256)throw Error('Arquivo de imagem mudou: '+a.file);
const magic=a.mime==='image/png'?bytes.subarray(0,8).toString('hex')==='89504e470d0a1a0a':a.mime==='image/jpeg'?bytes[0]===255&&bytes[1]===216:a.mime==='image/webp'?bytes.subarray(0,4).toString()==='RIFF'&&bytes.subarray(8,12).toString()==='WEBP':a.mime==='image/gif'?['GIF87a','GIF89a'].includes(bytes.subarray(0,6).toString()):false;
if(!magic)throw Error('Bytes da imagem não correspondem ao MIME.');
return 'data:'+a.mime+';base64,'+bytes.toString('base64');
}
