// Interacções medicamentosas e incompatibilidades CITADAS NAS PRÓPRIAS FICHAS.
// Não é uma base de interacções independente: cada entrada aponta para uma linha existente
// (alerta/contra-indicação/preparação/nota de dose) da ficha «a», identificada por um excerto «m»,
// e lista os fármacos «b» (ids) que essa linha nomeia. O texto mostrado é sempre o da ficha.
// A ausência de uma entrada NÃO significa ausência de interacção.
var INTERACTIONS=[
{a:'adrenalina',m:'Incompatível com bicarbonato',b:['bicarbonato']},
{a:'bicarbonato',m:'Incompatível com cálcio, adrenalina, dopamina',b:['adrenalina','dopamina','calcio_gluconato','calcio_cloreto','calcio_cloreto_emerg']},
{a:'calcio_gluconato',m:'Incompatível com bicarbonato e fosfatos',b:['bicarbonato','fosforo']},
{a:'calcio_gluconato',m:'Potencia toxicidade da digoxina',b:['digoxina']},
{a:'calcio_cloreto_emerg',m:'Nunca misturar com bicarbonato',b:['bicarbonato']},
{a:'calcio_cloreto_emerg',m:'Potencia toxicidade digoxina',b:['digoxina']},
{a:'calcio_cloreto',m:'Nunca misturar com bicarbonato',b:['bicarbonato']},
{a:'calcio_cloreto',m:'Potencia toxicidade da digoxina',b:['digoxina']},
{a:'dopamina',m:'Incompatível com bicarbonato',b:['bicarbonato']},
{a:'dobutamina',m:'Incompatível com bicarbonato e heparina',b:['bicarbonato','heparina']},
{a:'amiodarona',m:'Interacções múltiplas: aumenta digoxina',b:['digoxina','warfarina','ciclosporina','fenitoina']},
{a:'amiodarona_oral',m:'Interacções major: varfarina',b:['digoxina','warfarina','ciclosporina','fenitoina']},
{a:'digoxina',m:'amiodarona, quinidina, eritromicina',b:['amiodarona','amiodarona_oral','eritromicina']},
{a:'midazolam',m:'Potenciado por eritromicina',b:['eritromicina','fluconazol']},
{a:'diltiazem',m:'Inibidor CYP3A4 — aumenta níveis de ciclosporina',b:['ciclosporina','tacrolimus','midazolam','midazolam_in']},
{a:'nifedipina',m:'Inibidor CYP3A4 — aumenta níveis de ciclosporina',b:['ciclosporina','tacrolimus']},
{a:'bosentano',m:'Indutor CYP3A4 e CYP2C9',b:['warfarina','ciclosporina']},
{a:'bosentano',m:'Uso concomitante com ciclosporina A',b:['ciclosporina']},
{a:'sildenafil_cardio',m:'interacções com bosentano',b:['bosentano','eritromicina']},
{a:'adenosina_triphosphate',m:'Inibidores CYP3A4 potentes',b:['claritromicina']},
{a:'gentamicina',m:'Risco ↑ com',b:['vancomicina','furosemida','ibuprofeno','cetorolac']},
{a:'metronidazol',m:'↑ INR com varfarina',b:['warfarina']},
{a:'linezolide',m:'Síndrome serotoninérgica com SSRIs',b:['tramadol']},
{a:'ondansetron',m:'Síndrome serotoninérgica',b:['tramadol']},
{a:'caspofungina',m:'↑ ciclosporina',b:['ciclosporina']},
{a:'caspofungina',m:'Rifampicina e outros indutores',b:['rifampicina']},
{a:'voriconazol',m:'Inibidor potente CYP2C19/CYP3A4',b:['warfarina','ciclosporina','tacrolimus']},
{a:'voriconazol',m:'Uso com sirolimus, rifampicina',b:['sirolimus','rifampicina']},
{a:'posaconazol',m:'Inibidor potente CYP3A4 — interacções graves',b:['ciclosporina','tacrolimus','sirolimus']},
{a:'fluconazol',m:'Inibidor CYP2C9 e CYP3A4',b:['warfarina','fenitoina','ciclosporina','tacrolimus','sirolimus','midazolam','midazolam_in']},
{a:'ciprofloxacina',m:'antiácidos/sucralfato',b:['sucralfato']},
{a:'sucralfato',m:'Reduz absorção de múltiplos fármacos',b:['fenitoina','digoxina','ciprofloxacina']},
{a:'doxiciclina',m:'Quelação com cálcio/alumínio/ferro',b:['ferro_ev']},
{a:'azitromicina',m:'Prolongamento do QT e arritmias',b:['amiodarona','amiodarona_oral','metadona_desmame','ondansetron','ciprofloxacina']},
{a:'azitromicina',m:'Interacções dos macrólidos',b:['ciclosporina','tacrolimus','digoxina','warfarina']},
{a:'claritromicina',m:'Inibidor CYP3A4: interacções relevantes',b:['ciclosporina','tacrolimus','midazolam','midazolam_in','digoxina','warfarina']},
{a:'eritromicina',m:'Inibidor CYP3A4: ↑ níveis',b:['ciclosporina','tacrolimus','midazolam','midazolam_in','digoxina','aminofilina']},
{a:'metadona_desmame',m:'Interacções múltiplas: fluconazol',b:['fluconazol','eritromicina','amiodarona','amiodarona_oral']},
{a:'fenobarbital',m:'Indutor enzimático CYP450',b:['warfarina']},
{a:'acido_valproico',m:'Hiperamoniemia',b:['fenobarbital']},
{a:'acido_valproico',m:'Múltiplas interacções: ↑ lamotrigina',b:['fenobarbital','fenitoina']},
{a:'stiripentol',m:'Inibidor CYP3A4 e CYP2C19',b:['acido_valproico','clobazam']},
{a:'canabidiol',m:'Interacção major com valproato',b:['acido_valproico']},
{a:'canabidiol',m:'Interacção com clobazam',b:['clobazam']},
{a:'clobazam',m:'Interacção com canabidiol',b:['canabidiol']},
{a:'brivaracetam',m:'Interacção com fenitoína',b:['fenitoina']},
{a:'perampanel',m:'Indutores CYP3A4',b:['fenitoina','oxcarbazepina','rifampicina']},
{a:'loratadina',m:'interacção com eritromicina',b:['eritromicina']},
{a:'aminofilina',m:'Múltiplas interacções',b:['eritromicina','ciprofloxacina','rifampicina','fenitoina']},
{a:'azatioprina',m:'Alopurinol inibe xantina-oxidase',b:['alopurinol_onco']},
{a:'alopurinol_onco',m:'Interacção com azatioprina',b:['azatioprina']},
{a:'rasburicase_slt',m:'Não usar em simultâneo com alopurinol',b:['alopurinol_onco']},
{a:'metotrexato_imuno',m:'Toxicidade aumentada com AINEs e cotrimoxazol',b:['cotrimoxazol','ibuprofeno','cetorolac']},
{a:'ibuprofeno',m:'Não usar com indometacina',b:['indometacina_neo']},
{a:'tacrolimus',m:'Uso concomitante com ciclosporina',b:['ciclosporina']},
{a:'esomeprazol',m:'Pode reduzir o Mg²⁺ sérico',b:['digoxina','furosemida']},
{a:'vitamina_k',m:'Reversão varfarina',b:['warfarina']},
{a:'levotiroxina',m:'Interacções absorção',b:['ferro_ev']},
{a:'zinc_oral',m:'Separar administração de ferro e zinco',b:['ferro_ev']},
{a:'acetilcisteina',m:'Incompatível com ampicilina',b:['ampicilina_iv','eritromicina','anfotericina_b_lipo']},
{a:'aprepitant',m:'Inibidor moderado CYP3A4',b:['dexametasona','midazolam','midazolam_in']},
{a:'aprepitant',m:'Indutor CYP2C9',b:['warfarina']},
{a:'imatinib',m:'Inibidor CYP3A4 — aumenta midazolam',b:['midazolam','midazolam_in','ciclosporina','warfarina','rifampicina','fenitoina']},
{a:'paracetamol_ev',m:'Verificar TODOS os fármacos concomitantes com paracetamol',b:['paracetamol']}
];
// Devolve as linhas de texto de uma ficha onde procurar o excerto
function interLines(d){
  var L=[].concat(d.alert||[],d.ci||[]);
  if(d.prep)L.push(String(d.prep));
  (d.dose||[]).forEach(function(x){if(x.note)L.push(String(x.note))});
  return L;
}
// Resolve a linha completa da ficha que contém o excerto (ou null)
function interLine(d,m){
  var L=interLines(d);for(var i=0;i<L.length;i++){if(String(L[i]).indexOf(m)>=0)return String(L[i]);}
  return null;
}

// ── Risco aditivo por classe ──────────────────────────────────────────────
// Não há listas manuais: um fármaco pertence a uma classe se um alerta ou contra-indicação da PRÓPRIA ficha
// descreve esse risco (expressão regular «re»). Quando 2 ou mais fármacos seleccionados partilham a classe,
// o verificador mostra o aviso com a linha de cada ficha. A ausência de aviso NÃO exclui o risco.
// Nota: em português «QT» também significa quimioterapia; por isso a expressão exige «prolongamento … QT», «QTc» ou «torsade».
var INTER_CLASSES=[
{id:'qt',t:'Prolongamento do intervalo QT / torsade de pointes',re:'prolongamento (?:do )?(?:intervalo )?QT|QTc|torsade',ref:'confirmar no BNFC 2020-21, Apêndice 1, entrada de cada fármaco'},
{id:'nefro',t:'Nefrotoxicidade',re:'nefrotox',skip:['mesna_protetor','acido_folico_onco'],ref:'confirmar no BNFC 2020-21, Apêndice 1, entrada de cada fármaco'},
{id:'oto',t:'Ototoxicidade',re:'ototox',ref:'confirmar no BNFC 2020-21, Apêndice 1, entrada de cada fármaco'},
{id:'resp',t:'Depressão respiratória / apneia',re:'depress[ãa]o respirat|apneia|hipoventila',skip:['naloxona','flumazenil','surfactante_lisa'],ref:'confirmar no BNFC 2020-21, Apêndice 1, entrada de cada fármaco'},
{id:'sero',t:'Síndrome serotoninérgica',re:'serotonin',ref:'confirmar no BNFC 2020-21, Apêndice 1, entrada de cada fármaco'}
];
function interClassHits(ids){
  var out=[];
  INTER_CLASSES.forEach(function(c){
    var re=new RegExp(c.re,'i'),mem=[];
    ids.forEach(function(id){
      if((c.skip||[]).indexOf(id)>=0)return;
      var d=DRUGS.find(function(x){return x.id===id});if(!d)return;
      var L=[].concat(d.alert||[],d.ci||[]),ln=null;
      for(var i=0;i<L.length;i++){if(re.test(String(L[i]).normalize('NFC'))){ln=String(L[i]);break}}
      if(ln)mem.push({id:id,name:d.name,ln:ln});
    });
    if(mem.length>=2)out.push({c:c,mem:mem});
  });
  return out;
}
