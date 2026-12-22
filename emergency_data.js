// Folha de emergência por peso. Cada linha aponta para a ficha (ref) e para um excerto «m» da dose dessa ficha,
// verificado por tools/validate.js. Linhas sem ref vêm directamente da tabela de reanimação do Shann Drug Doses 17.ª ed.
// perkg=[mín,máx] na unidade «u» por kg; max = limite absoluto na mesma unidade; conc = unidade por ml (lista = apresentações possíveis).
var EMERG=[
{t:'Adrenalina — PCR (EV/IO)',ref:'adrenalina',m:'0,01 mg/kg',u:'mg',perkg:[0.01,0.01],conc:[0.1],ctxt:'1:10 000 = 0,1 mg/ml',n:'Repetir conforme o algoritmo de SAV. Preparar 1:10 000: 1 ml de 1:1000 em 9 ml de SF.'},
{t:'Atropina — bradicardia (EV/IO)',ref:'atropina',m:'0,02 mg/kg EV/IO',u:'mg',perkg:[0.02,0.02],max:0.6,conc:[0.5,1],ctxt:'ampola 0,5 ou 1 mg/ml',n:'Depois 0,01 mg/kg cada 4–6 h (ficha).'},
{t:'Bicarbonato de sódio — PCR / acidose grave',ref:'bicarbonato',m:'1–2 mmol/kg',u:'mmol',perkg:[1,2],conc:[1],ctxt:'8,4% = 1 mmol/ml',n:'RN e lactentes: usar 4,2% (ver ficha). Não misturar com adrenalina nem cálcio.'},
{t:'Gluconato de cálcio 10%',ref:'calcio_gluconato',m:'0,11 mmol/kg',u:'mmol',perkg:[0.11,0.11],max:4.5,conc:[0.22],ctxt:'10% = 0,22 mmol/ml',n:'EV lento em 5–10 min (ficha).'},
{t:'Cloreto de cálcio 10% — emergência',ref:'calcio_cloreto_emerg',m:'0,2 ml/kg',u:'ml',perkg:[0.2,0.2],max:10,n:'Via central; em 2–5 min (ficha).'},
{t:'Glucose 10% — hipoglicemia grave (criança)',ref:'dextrose_emerg',m:'500 mg/kg (5 mL/kg',u:'ml',perkg:[5,5],n:'Veia calibrosa. A ficha refere também Shann: 2,5 ml/kg de glucose 10%.'},
{t:'Glucose 10% — hipoglicemia grave (RN)',ref:'dextrose_emerg',m:'250 mg/kg (2,5 mL/kg',u:'ml',perkg:[2.5,2.5],n:'Em 5 min se sintomática grave (ficha).'},
{t:'Amiodarona — FV/TV sem pulso',ref:'amiodarona',m:'5 mg/kg EV/IO em bólus',u:'mg',perkg:[5,5],max:300,n:'Em ≥ 3 min. Diluir apenas em G5% (ficha).'},
{t:'Adenosina — TSV, 1.ª dose',ref:'adenosina',m:'0,1 mg/kg EV/IO rápido',u:'mg',perkg:[0.1,0.1],max:6,conc:[3],ctxt:'3 mg/ml',n:'Bólus rápido seguido de flush de SF.'},
{t:'Adenosina — TSV, 2.ª dose',ref:'adenosina',m:'0,2 mg/kg EV/IO rápido',u:'mg',perkg:[0.2,0.2],max:12,conc:[3],ctxt:'3 mg/ml',n:'Se sem resposta à 1.ª dose.'},
{t:'Lidocaína — FV/TV (bólus)',ref:'lidocaina_pcr',m:'0,5–1 mg/kg',u:'mg',perkg:[0.5,1],conc:[10],ctxt:'1% = 10 mg/ml',n:'Máx. 3 mg/kg por ciclo (ficha).'},
{t:'Naloxona — intoxicação por opioides',ref:'naloxona',m:'100 mcg/kg',u:'mcg',perkg:[100,100],max:2000,n:'RN e 1 mês–11 anos; repetir cada 1 min até máx. 2 mg (ficha).'},
{t:'Flumazenil — reversão de benzodiazepinas',ref:'flumazenil',m:'10 mcg/kg',u:'mcg',perkg:[10,10],max:200,conc:[100],ctxt:'0,1 mg/ml = 100 mcg/ml',n:'Em 15 s; repetir cada 1 min (ficha).'},
{t:'Expansão de volume',u:'ml',perkg:[10,10],n:'Inicialmente 10 ml/kg; repetir ×2–3 se necessário.',src:'Shann Drug Doses 17.ª ed., tabela de reanimação'},
{t:'Desfibrilhação — FV/TV sem pulso',u:'J',perkg:[2,4],n:'2–4 J/kg, até 4 choques, segundo o Shann. Seguir o algoritmo e o desfibrilhador do serviço.',src:'Shann Drug Doses 17.ª ed., tabela de reanimação'}
];
