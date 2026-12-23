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
  // impressão da folha de emergência: 1 página A4 para vários pesos
  for(const [wt,ag] of [['3.5','0'],['10','1'],['15','4'],['85','15']]){
    await pg.evaluate(()=>openEmg());await pg.fill('#emgw',wt);await pg.fill('#emgag',ag);await pg.fill('#emgpn','Nome Longo De Teste Para Impressao');await pg.fill('#emgpb','12');
    await pg.evaluate(()=>emgUpdate());
    const html=await pg.evaluate(()=>emgPrintDoc());
    const q=await b.newPage({viewport:{width:718,height:1060}});await q.setContent(html);await q.emulateMedia({media:'print'});await q.waitForTimeout(200);
    const pdf=await q.pdf({format:'A4',printBackground:true});const pages=(pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g)||[]).length;
    if(pages!==1)fail('folha de emergência a '+wt+' kg imprime '+pages+' páginas (esperado 1)');
    await q.close();
  }
  // folha de perfusões por peso: 1 página A4 e sem NaN
  await pg.evaluate(()=>openPrf());
  for(const wt of ['3.5','10','25','85']){
    await pg.fill('#prfw',wt);
    const txt=await pg.evaluate(()=>document.getElementById('prfout').innerText);if(/NaN|undefined|Infinity/.test(txt))fail('perfusões a '+wt+' kg com NaN/undefined');
    const html=await pg.evaluate(()=>emgPrintDoc(PRF_PRINT));
    const q=await b.newPage({viewport:{width:718,height:1060}});await q.setContent(html);await q.emulateMedia({media:'print'});await q.waitForTimeout(200);
    const pdf=await q.pdf({format:'A4',printBackground:true});const pages=(pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g)||[]).length;
    if(pages!==1)fail('folha de perfusões a '+wt+' kg imprime '+pages+' páginas (esperado 1)');
    await q.close();
  }
  // calculadora de dose: máximos e cláusulas
  const calc=async(id,w)=>pg.evaluate(([id,w])=>{showDet(DRUGS.findIndex(d=>d.id===id));var e=document.getElementById('calcwt');e.value=w;calcUpdate();return document.getElementById('calcout').innerText},[id,w]);
  let t=await calc('adrenalina','20');if(!/excede o máximo/.test(t)||!/5000 μg/.test(t))fail('adrenalina 20 kg: máximo de 5 mg (unidade diferente) não aplicado');
  t=await calc('naloxona','30');if(!/excede o máximo/.test(t)||!/2000 μg/.test(t))fail('naloxona 30 kg: máximo de 2 mg não aplicado');
  t=await calc('midazolam','20');if(/20 μg – 40 μg/.test(t))fail('midazolam: idade "1–2 meses" lida como dose');
  if(!/Bólus[\s\S]*3000 μg – 4000 μg/.test(t)||!/1\.2 mg\/h/.test(t))fail('midazolam EV: bólus/perfusão mal separados');
  // idade em meses na folha de emergência
  t=await pg.evaluate(()=>{openEmg();document.getElementById('emgw').value='11';document.getElementById('emgag').value='18';document.getElementById('emgagu').value='m';emgUpdate();return {fm:document.getElementById('emgout').innerText,pr:emgPrintDoc()}});
  if(!/1,5 anos/.test(t.fm))fail('idade 18 meses não convertida em 1,5 anos nas fórmulas do TET');
  if(!/IDADE <b>18 meses/.test(t.pr))fail('impressão não mostra a idade em meses');
  if(errs.length)fail('erros JS: '+errs.slice(0,3).join(' | '));
  await b.close();srv.close();
  console.log(bad?bad+' falha(s)':'smoke OK: '+n+' fichas');process.exit(bad?1:0);
});
