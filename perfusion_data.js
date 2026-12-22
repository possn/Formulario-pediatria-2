// Perfusões habituais por peso. Cada linha usa a regra de diluição e a gama de dose JÁ ESCRITAS na ficha do fármaco:
//   ref = id da ficha; mp = excerto da secção «prep» da ficha (diluição); md = excerto de uma dose da ficha (gama).
// A validação (tools/validate.js) exige que mp e md existam na ficha. Os valores calculados são só aritmética.
// Regra por peso: mgkg = mg a pôr em 50 ml por cada kg (conc. final = mgkg*peso*1000/50 mcg/ml).
// Concentração fixa: conc (mcg/ml). unit = unidade da dose. cmax = concentração máxima indicada na ficha (mcg/ml).
var PERFS=[
{t:'Adrenalina',ref:'adrenalina',mp:'(0,3 × Peso kg) mg em 50 ml',md:'0,05–0,5 mcg/kg/min',mgkg:0.3,unit:'mcg/kg/min',lo:0.05,hi:0.5,cmax:500,cm:'0,5 mg/ml (central)',vehicle:'SG5%'},
{t:'Noradrenalina',ref:'noradrenalina',mp:'peso(kg)×0,3 mg/50 ml',md:'0,02–0,1 mcg/kg/min',mgkg:0.3,unit:'mcg/kg/min',lo:0.02,hi:0.1,cmax:200,cm:'200 mcg/ml (central habitual 32–200)',vehicle:'SG5% ou SF',n:'Máx. 1 mcg/kg/min (ficha). Via central.'},
{t:'Dopamina',ref:'dopamina',mp:'peso(kg)×3 mg/50 ml',md:'Inicial 5 mcg/kg/min',mgkg:3,unit:'mcg/kg/min',lo:5,hi:20,cmax:3200,cm:'3200 mcg/ml',vehicle:'SG5%',n:'RN: inicial 3 mcg/kg/min. Via central.'},
{t:'Dobutamina',ref:'dobutamina',mp:'peso(kg)×3 mg/50 ml',md:'2–20 mcg/kg/min',mgkg:3,unit:'mcg/kg/min',lo:2,hi:20,cmax:2000,cm:'2000 mcg/ml',vehicle:'SG5%, SF ou LR',n:'Inicial 5 mcg/kg/min. Via central.'},
{t:'Nitroglicerina',ref:'nitroglicerina',mp:'3 mg/kg em 50 ml',md:'0,2–0,5 mcg/kg/min',mgkg:3,unit:'mcg/kg/min',lo:0.2,hi:3,cmax:400,cm:'400 mcg/ml',vehicle:'G5% ou NaCl 0,9%',n:'Inicial 0,2–0,5; manutenção 1–3; máx. 10 mcg/kg/min (ficha).'},
{t:'Fentanil',ref:'fentanil',mp:'(Peso kg × 0,05) mg em 50 ml',md:'1–6 mcg/kg/hora',mgkg:0.05,unit:'mcg/kg/h',lo:1,hi:6,vehicle:'SG5%',n:'Concentração padrão 10 mcg/ml (ficha).'},
{t:'Morfina',ref:'morfina',mp:'Peso(kg) mg em 50 ml',md:'0,01–0,04 mg/kg/hora',mgkg:1,unit:'mg/kg/h',lo:0.01,hi:0.04,vehicle:'SG5%',n:'Concentrações padrão 1 mg/ml (pediátrico) ou 5–10 mg/ml (central).'},
{t:'Milrinona',ref:'milrinona',mp:'Concentração habitual: 200 μg/ml (20 mg em 100 ml)',md:'0,5–0,75 mcg/kg/min',conc:200,unit:'mcg/kg/min',lo:0.5,hi:0.75,vehicle:'SF, SG5% ou SRL',n:'Carga opcional 50–75 mcg/kg em 30–60 min. Linha dedicada.'},
{t:'Dexmedetomidina',ref:'dexmedetomidina',mp:'= 4 mcg/mL',md:'0,1–1,4 mcg/kg/hora',conc:4,unit:'mcg/kg/h',lo:0.1,hi:1.4,vehicle:'glicose 5%, Hartmann ou NaCl 0,9%',n:'200 mcg (2 ml) + 48 ml. Linha própria; sem bólus.'}
];
