// Teste de fumo: abre a app num Chromium headless, verifica que carrega sem erros,
// que a pesquisa funciona e que todas as fichas abrem. Uso: node tools/smoke.js
const {chromium}=require('playwright');
const http=require('http'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');
const types={'.html':'text/html','.js':'application/javascript','.json':'application/json','.svg':'image/svg+xml','.woff2':'font/woff2','.png':'image/png'};
const srv=http.createServer((q,r)=>{
  let f=path.join(root,decodeURIComponent(q.url.split('?')[0]));
  if(f.endsWith(path.sep))f+='index.html';
  fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});r.end(b)});
}).listen(0,async()=>{
  const port=srv.address().port;let bad=0;
  const fail=m=>{console.log('FALHA: '+m);bad++};
  const b=await chromium.launch();const pg=await b.newPage({viewport:{width:390,height:850}});
  const errs=[];pg.on('pageerror',e=>errs.push(e.message));
  await pg.goto('http://localhost:'+port+'/index.html');await pg.waitForTimeout(1200);
  const n=await pg.evaluate(()=>DRUGS.length);if(!(n>150))fail('DRUGS.length='+n);
  const tests=[['epinephrine','Adrenalina'],['acetaminophen','Paracetamol'],['propano','Propranolol'],['ketorolac','Cetorolac']];
  for(const [q,exp] of tests){
    await pg.evaluate(q=>doSearch(q),q);
    const r=await pg.evaluate(()=>[...document.querySelectorAll('#s-srch .srnm')].map(e=>e.textContent));
    if(!r.some(x=>x.includes(exp)))fail('pesquisa «'+q+'» não devolve '+exp+' → '+r.slice(0,3));
  }
  // todas as fichas abrem e o calculador de perfusão não gera NaN
  const res=await pg.evaluate(()=>{
    const out=[];DRUGS.forEach((d,i)=>{try{showDet(i);const t=document.getElementById('s-det').innerText;if(/NaN|undefined|Infinity/.test(t))out.push(d.id+': texto com NaN/undefined')}catch(e){out.push(d.id+': '+e.message)}});return out});
  res.forEach(fail);
  if(errs.length)fail('erros JS: '+errs.slice(0,3).join(' | '));
  await b.close();srv.close();
  console.log(bad?bad+' falha(s)':'smoke OK: '+n+' fichas');process.exit(bad?1:0);
});
