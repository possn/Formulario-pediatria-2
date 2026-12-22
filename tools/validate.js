// Validador de integridade dos dados. Uso: node tools/validate.js
// Falha (exit 1) se houver ids duplicados, campos em falta, ou referências inválidas.
const fs=require('fs'),vm=require('vm'),path=require('path');
const root=path.join(__dirname,'..');
const ctx={console:{log(){}}};vm.createContext(ctx);
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
// Carrega os scripts pela MESMA ordem do index.html (o master tem de correr depois dos módulos)
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const order=[...html.matchAll(/<script src="(drugs\/[^"]+)"><\/script>/g)].map(m=>m[1]);
order.forEach(f=>load(f));
const onDisk=fs.readdirSync(path.join(root,'drugs')).filter(f=>/^drugs_.*\.js$/.test(f)).map(f=>'drugs/'+f);
onDisk.filter(f=>!order.includes(f)).forEach(f=>console.log('AVISO ficheiro não carregado pelo index.html: '+f));
load('compat_data.js');
const errs=[],warns=[];
const D=ctx.DRUGS||[];
const seen={};
for(const d of D){
  if(seen[d.id])errs.push('id duplicado: '+d.id);seen[d.id]=1;
  for(const k of ['id','name','category','class','indication','dose','prep','ci','alert','source'])
    if(!d[k]||(Array.isArray(d[k])&&!d[k].length))errs.push(d.id+': campo em falta/vazio: '+k);
  (d.dose||[]).forEach((x,i)=>{for(const k of ['ind','val'])if(!x[k])errs.push(d.id+': dose['+i+'] sem '+k);});
  if(/Formul[áa]rio/i.test(d.source||'')===false&&d.src==='original')warns.push(d.id+': src=original mas source não cita o Formulário');
}
const names={};D.forEach(d=>{const n=d.name.toLowerCase();(names[n]=names[n]||[]).push(d.id)});
Object.entries(names).filter(([,v])=>v.length>1).forEach(([n,v])=>warns.push('nome repetido "'+n+'": '+v.join(', ')));
const CD=ctx.COMPAT_DRUGS||[];
CD.forEach(id=>{if(!seen[id])warns.push('COMPAT_DRUGS referencia id inexistente em DRUGS: '+id)});
Object.keys(ctx.COMPAT||{}).forEach(k=>k.split('|').forEach(id=>{if(!seen[id])warns.push('par compat com id inexistente: '+k)}));
// ── verificações adicionais ──
const ids=new Set(D.map(d=>d.id));
try{load('renal_data.js')}catch(e){errs.push('renal_data.js: '+e.message)}
Object.entries(ctx.RENAL_DATA||{}).forEach(([id,r])=>{if(!ids.has(id))errs.push('renal_data.js: id inexistente '+id);if(!r.a||!r.t||!r.u)errs.push('renal_data.js: campos em falta em '+id)});
try{load('interactions.js')}catch(e){errs.push('interactions.js: '+e.message)}
(ctx.INTERACTIONS||[]).forEach(it=>{const d=D.find(x=>x.id===it.a);if(!d){errs.push('interactions.js: id inexistente '+it.a);return}
  if(!ctx.interLine(d,it.m))errs.push('interactions.js: excerto não encontrado na ficha '+it.a+': «'+it.m+'»');
  it.b.forEach(b=>{if(!ids.has(b))errs.push('interactions.js: id inexistente '+b+' (em '+it.a+')')})});
D.forEach(d=>{if(d.validated&&(!d.validated.by||!/^\d{4}-\d{2}-\d{2}$/.test(d.validated.date||'')))errs.push(d.id+': validated precisa de by e date AAAA-MM-DD')});
(ctx.INTER_CLASSES||[]).forEach(c=>{let re;try{re=new RegExp(c.re,'i')}catch(e){errs.push('INTER_CLASSES '+c.id+': regex inválida');return}const m=D.filter(d=>!(c.skip||[]).includes(d.id)&&[].concat(d.alert||[],d.ci||[]).some(l=>re.test(String(l).normalize('NFC'))));if(m.length<2)errs.push('INTER_CLASSES '+c.id+': menos de 2 fármacos com o risco nas fichas');console.log('classe '+c.id+': '+m.length+' fármacos ('+m.map(d=>d.id).join(', ')+')')});
try{load('perfusion_data.js')}catch(e){errs.push('perfusion_data.js: '+e.message)}
(ctx.PERFS||[]).forEach(p=>{const d=D.find(x=>x.id===p.ref);if(!d){errs.push('perfusion_data.js: id inexistente '+p.ref);return}
  if(String(d.prep||'').indexOf(p.mp)<0)errs.push('perfusion_data.js: excerto de diluição «'+p.mp+'» não encontrado no prep de '+p.ref);
  if(!(d.dose||[]).some(x=>String(x.val||'').indexOf(p.md)>=0||String(x.ind||'').indexOf(p.md)>=0))errs.push('perfusion_data.js: excerto de dose «'+p.md+'» não encontrado em '+p.ref);
  if(!(p.mgkg||p.conc))errs.push('perfusion_data.js: '+p.ref+' sem mgkg nem conc')});
try{load('emergency_data.js')}catch(e){errs.push('emergency_data.js: '+e.message)}
(ctx.EMERG||[]).forEach(e=>{if(e.link&&!ids.has(e.link))errs.push('emergency_data.js: link inexistente '+e.link);if(!e.ref){if(!e.src)errs.push('emergency_data.js: linha sem ref e sem src: '+e.t);return}
  const d=D.find(x=>x.id===e.ref);if(!d){errs.push('emergency_data.js: id inexistente '+e.ref);return}
  if(!(d.dose||[]).some(x=>String(x.val||'').indexOf(e.m)>=0||String(x.ind||'').indexOf(e.m)>=0))errs.push('emergency_data.js: excerto «'+e.m+'» não encontrado nas doses da ficha '+e.ref)});
try{load('search_syn.js')}catch(e){errs.push('search_syn.js: '+e.message)}
Object.keys(ctx.SEARCH_SYN||{}).forEach(id=>{if(!ids.has(id))errs.push('search_syn.js: id inexistente '+id)});

// ── fluxogramas interactivos (algorithms.js) ──
try{load('algorithms.js')}catch(e){errs.push('algorithms.js: '+e.message)}
const EK=new Set((ctx.EMERG||[]).map(e=>e.k).filter(Boolean));
(ctx.ALGS||[]).filter(a=>a.flow).forEach(a=>{
  const N=a.flow.nodes;if(!N[a.flow.start])errs.push('fluxo '+a.id+': nó inicial inexistente');
  const reach=new Set();(function walk(id){if(reach.has(id)||!N[id])return;reach.add(id);const n=N[id];
    (n.opts||[]).forEach(o=>{if(o.go){if(!(ctx.ALGS||[]).some(x=>x.id===o.to))errs.push('fluxo '+a.id+': go para algoritmo inexistente '+o.to)}else{if(!N[o.to])errs.push('fluxo '+a.id+': '+id+' aponta para nó inexistente '+o.to);else walk(o.to)}});
    if(n.next){if(!N[n.next])errs.push('fluxo '+a.id+': '+id+' next inexistente '+n.next);else walk(n.next)}})(a.flow.start);
  Object.keys(N).forEach(id=>{if(!reach.has(id))errs.push('fluxo '+a.id+': nó inalcançável '+id);const n=N[id];
    if(!n.opts&&!n.next&&n.k!=='end'&&!n.end)errs.push('fluxo '+a.id+': nó sem saída '+id);
    (n.dose||[]).forEach(d=>{if(!EK.has(d.k))errs.push('fluxo '+a.id+': dose com chave inexistente '+d.k+' em '+id)});
    JSON.stringify(n.items||[]).replace(/\{\{([a-z0-9_]+)\|/g,(m,i)=>{if(!ids.has(i))errs.push('fluxo '+a.id+': ligação a ficha inexistente '+i+' em '+id);return ''})});
});
// scripts referenciados pelo index.html existem; sw.js lista todos os ficheiros de dados
const scripts=[...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m=>m[1]);
scripts.forEach(f=>{if(!fs.existsSync(path.join(root,f)))errs.push('index.html referencia ficheiro em falta: '+f)});
const sw=fs.readFileSync(path.join(root,'sw.js'),'utf8');
{const m=/var APP_VER='(v\d+)'/.exec(fs.readFileSync(path.join(root,'index.html'),'utf8'));const c=/const CACHE = 'ucip-(v\d+)'/.exec(sw);if(!m||!c||m[1]!==c[1])errs.push('APP_VER ('+(m&&m[1])+') != CACHE em sw.js ('+(c&&c[1])+')')}
scripts.forEach(f=>{if(!sw.includes("'./"+f+"'"))errs.push('sw.js ASSETS não inclui ./'+f+' (a app não funcionaria offline)')});
// o JavaScript inline do index.html compila
[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].forEach((m,i)=>{try{new Function(m[1])}catch(e){errs.push('index.html script inline #'+i+': '+e.message)}});
// limites de concentração referem fichas existentes
const lim=html.match(/var PERF_CONC_LIMITS = \{([\s\S]*?)\n\};/);
if(lim)[...lim[1].matchAll(/^\s*'([a-z0-9_]+)':/gm)].forEach(m=>{if(!ids.has(m[1]))errs.push('PERF_CONC_LIMITS: id inexistente '+m[1])});
// regras de fontes (regras do projecto)
D.forEach(d=>{
  const blob=JSON.stringify(d);
  if(/Livro de Bolso/i.test(blob))errs.push(d.id+': cita o «Livro de Bolso de Reanimação» (proibido)');
  if(/BNFC 2023|2023-24|2023–24/i.test((d.source||'')+' '+(d.dose||[]).map(x=>x.note||'').join(' ')))warns.push(d.id+': cita BNFC 2023-24 (só existe a edição 2020-21)');
  (d.dose||[]).forEach((x,i)=>{
    const m=/(\d+(?:[.,]\d+)?)\s*[–-]\s*(\d+(?:[.,]\d+)?)\s*(mg|mcg|g|UI|mUI)\/kg/.exec(x.val||'');
    if(m&&parseFloat(m[1].replace(',','.'))>parseFloat(m[2].replace(',','.')))errs.push(d.id+': dose['+i+'] intervalo invertido «'+m[0]+'»');
    if(!x.freq)warns.push(d.id+': dose['+i+'] sem freq');
  });
  if(!/(BNF|Shann|Nelson|Formul|López|Lopez|Livrinho|Notas de Bolso|Harriet|AHA|AAP|UCIEP|HFF|Tabela|Manual|PALS|Cochrane|SmPC|RCP|Guideline|et al|\b(19|20)\d\d\b)/i.test(d.source||''))warns.push(d.id+': campo source sem fonte reconhecível');
});
console.log(D.length+' fármacos | '+errs.length+' erros | '+warns.length+' avisos');
errs.forEach(e=>console.log('ERRO  '+e));warns.forEach(w=>console.log('AVISO '+w));
process.exit(errs.length?1:0);
