// UCIP Pediatria — Neurologia & Antiepilépticos
// 17 fármacos
// Fontes: ver drugs_sources.js

var DRUGS_ANTIEPILEPTICOS = [
  {
    "id": "diazepam",
    "name": "Diazepam",
    "category": "antiepileptico",
    "class": "Benzodiazepina — potenciador GABA-A",
    "brands": "Valium 10 mg/2 ml. Stesolid 5 mg/2,5 ml (rectal).",
    "indication": [
      "Convulsão aguda — 1ª linha (rectal/intranasal pré-hospitalar)",
      "Status epilepticus — 1ª BZD se sem AV",
      "Abstinência alcoólica (adolescente)",
      "Espasticidade muscular"
    ],
    "dose": [
      {
        "ind": "Estado de mal epiléptico / convulsão febril / convulsão por intoxicação — EV",
        "val": "RN: 300–400 mcg/kg; 1 mês–11 anos: 300–400 mcg/kg; 12–17 anos: 10 mg",
        "max": "10 mg/dose",
        "freq": "Repetir a mesma dose após 10 min se necessário; administrar em 3–5 min",
        "note": "BNFC 2020-21, Diazepam (p. 236). Preferir emulsão; ventilação disponível (risco de depressão respiratória)."
      },
      {
        "ind": "Estado de mal epiléptico / convulsão febril — rectal",
        "val": "RN: 1,25–2,5 mg; 1 mês–1 ano: 5 mg; 2–11 anos: 5–10 mg; 12–17 anos: 10–20 mg",
        "max": "—",
        "freq": "Repetir após 10 min se necessário",
        "note": "BNFC 2020-21 (p. 236). Tubos rectais não licenciados < 1 ano."
      },
      {
        "ind": "Reacção distónica aguda grave (EV)",
        "val": "1 mês–11 anos: 100 mcg/kg; 12–17 anos: 5–10 mg",
        "max": "—",
        "freq": "Repetir se necessário; administrar em 3–5 min",
        "note": "BNFC 2020-21 (p. 236)."
      },
      {
        "ind": "Tétano",
        "val": "EV: 100–300 mcg/kg cada 1–4 h; ou perfusão 3–10 mg/kg/24 h",
        "max": "—",
        "freq": "—",
        "note": "BNFC 2020-21 (p. 236)."
      }
    ],
    "prep": "EV: NÃO diluir — precipita em qualquer diluente (forma emulsão instável). Administrar NÃO DILUÍDO (5 mg/ml) < 2 mg/min em veia de grande calibre (veia antecubital ou veia central). Via periférica distal → tromboflebite severa. Concentração máxima: 5 mg/ml (não reduzir). Rectal (Stesolid): inserir tubo 3–4 cm, comprimir e manter 5 min em decúbito. Fonte: NHS Medusa 2024.",
    "ci": [
      "Depressão respiratória grave",
      "Miastenia gravis",
      "Insuf. hepática grave"
    ],
    "alert": [
      "⚠️ Depressão respiratória — monitorização SpO2 obrigatória",
      "⚠️ Solução EV contém propilenoglicol (tóxico em RN e doses repetidas)",
      "Longa semi-vida activa (20–100h + metabolito activo) — sedação prolongada",
      "Tolerância e dependência com uso crónico"
    ],
    "source": "BNF for Children 2020-21, Diazepam (p. 236)"
  },
  {
    "id": "lorazepam",
    "name": "Lorazepam",
    "category": "antiepileptico",
    "class": "Benzodiazepina — potenciador GABA-A",
    "brands": "Ativan 4 mg/ml; 2 mg/ml",
    "indication": [
      "Status epilepticus — 1ª linha EV/IO (preferida ao diazepam EV)",
      "Convulsão aguda com AV",
      "Sedação por procedimentos"
    ],
    "dose": [
      {
        "ind": "Estado de mal epiléptico / convulsão febril / convulsão por intoxicação — EV lento",
        "val": "0,1 mg/kg (RN e 1 mês–11 anos); 12–17 anos 4 mg",
        "max": "4 mg/dose",
        "freq": "Repetir 1× após 10 min se necessário",
        "note": "BNFC 2020-21 (p. 238). Administrar em veia de grande calibre."
      },
      {
        "ind": "Pré-medicação — oral",
        "val": "1 mês–11 anos: 50–100 mcg/kg; 12–17 anos: 1–4 mg",
        "max": "4 mg/dose",
        "freq": "≥ 1 h antes do procedimento",
        "note": "BNFC 2020-21 (p. 238)."
      },
      {
        "ind": "Pré-medicação — EV",
        "val": "50–100 mcg/kg",
        "max": "4 mg/dose",
        "freq": "30–45 min antes do procedimento",
        "note": "BNFC 2020-21 (p. 238). Não licenciado < 12 anos."
      }
    ],
    "prep": "EV: conservar no frio 2–8°C. Diluir 1:1 com SF ou SG5% imediatamente antes de administrar (2 mg/ml → 1 mg/ml). Administrar em bólus lento 2 min. Concentração máxima: 2 mg/ml não diluído; 1 mg/ml diluído (reduz precipitação). Incompatível com solução alcalinas e propofol concentrado. Estabilidade após diluição: 24h a 4°C.",
    "ci": [
      "Depressão respiratória grave",
      "Miastenia gravis"
    ],
    "alert": [
      "⚠️ Depressão respiratória — monitorização SpO2 e estar preparado para ventilação",
      "Semi-vida 10–20h (sem metabolito activo — vantagem sobre diazepam)",
      "Requer refrigeração — verificar disponibilidade em emergência"
    ],
    "source": "BNFC 2020-21, Lorazepam (p. 238); Formulário de Pediatria 3ª Ed.",
    "review": ["A via IM (0,1 mg/kg, máx. 4 mg) e a vantagem de duração sobre o diazepam constavam da ficha anterior e não estão no BNFC 2020-21 (lorazepam só EV lento para estado de mal): removidas; confirmar se deseja manter."]
  
  },
  {
    "id": "fenobarbital",
    "name": "Fenobarbital",
    "category": "antiepileptico",
    "class": "Barbitúrico — potenciador GABA-A",
    "brands": "Luminal 200 mg/ml (amp. 1 ml)",
    "indication": [
      "Status epilepticus — 2ª linha (após BZD)",
      "Epilepsia neonatal — 1ª linha",
      "Epilepsia crónica (2ª linha em crianças)",
      "Convulsões neonatais — 1ª linha (qualquer etiologia)",
      "Encefalopatia hipóxico-isquémica (EHI) — tratamento convulsões e neuroprotecção",
      "Síndrome de abstinência neonatal (NAS/NOWS) — 2ª linha após morfina/metadona",
      "Profilaxia convulsões em EHI grave",
      "Hiperbilirrubinemia neonatal refractária (adjuvante à fototerapia)",
      "Colestase neonatal (estimula fluxo biliar)",
      "Síndrome de Crigler-Najjar tipo II (uso crónico)"
    ],
    "dose": [
      {
        "ind": "Estado de mal epiléptico — carga EV lenta",
        "val": "20 mg/kg EV (RN, 1 mês–11 anos); 12–17 anos 20 mg/kg",
        "max": "1 g (12–17 anos); velocidade máx. 1 mg/kg/min",
        "freq": "Carga única; depois 2,5–5 mg/kg 1–2×/dia (12–17 anos: 300 mg 2×/dia)",
        "note": "BNFC 2020-21 (p. 232). Monitorizar TA e FR."
      },
      {
        "ind": "Convulsões neonatais — carga e manutenção",
        "val": "20 mg/kg EV lenta; depois 2,5–5 mg/kg 1×/dia EV ou oral",
        "max": "—",
        "freq": "Manutenção 1×/dia, ajustar à resposta",
        "note": "BNFC 2020-21 (p. 232). 1.ª linha no RN."
      },
      {
        "ind": "Epilepsia (excepto ausências típicas) — oral",
        "val": "1 mês–11 anos: inicial 1–1,5 mg/kg 2×/dia, subir 2 mg/kg/dia; manutenção 2,5–4 mg/kg 1–2×/dia; 12–17 anos: 60–180 mg 1×/dia",
        "max": "—",
        "freq": "1–2×/dia",
        "note": "BNFC 2020-21 (p. 232). Nível terapêutico 15–40 mg/L; a tolerância torna a monitorização menos útil."
      },
      {
        "ind": "Neonatal — NAS — oral (2ª linha)",
        "val": "Carga 20 mg/kg oral → manutenção 5 mg/kg/dia",
        "max": "—",
        "freq": "manutenção 2×/dia; desmame 10%/dia quando score NAS controlado",
        "note": ""
      },
      {
        "ind": "Hiperbilirrubinemia — oral",
        "val": "5 mg/kg/dia oral",
        "max": "—",
        "freq": "1–2 doses/dia",
        "note": "Efeito demora 3–7 dias (indução enzimática) — não é de acção imediata. Papel limitado na era da fototerapia LED de alta intensidade"
      },
      {
        "ind": "Colestase neonatal",
        "val": "3–5 mg/kg/dia oral",
        "max": "—",
        "freq": "1 dose/dia",
        "note": ""
      }
    ],
    "prep": "EV: pode administrar não diluído (200 mg/ml) ou diluir em SF/SG5%. Concentração máxima EV: 16 mg/ml. Velocidade máxima: 1 mg/kg/min (máximo 30 mg/min) — velocidade excessiva causa depressão respiratória e hipotensão. Via central preferida para doses altas. Estabilidade: 24h após abertura.",
    "ci": [
      "Porfiria",
      "Depressão respiratória grave",
      "Depressão respiratória grave não monitorizada"
    ],
    "alert": [
      "⚠️ Depressão respiratória especialmente se associado a BZD — ter suporte ventilatório disponível",
      "⚠️ Hipotensão na infusão rápida",
      "⚠️ Indutor enzimático CYP450 — múltiplas interacções (varfarina, esteroides, antiretrovirais)",
      "Sedação prolongada — avaliar nível de consciência",
      "Monitorizar nível sérico",
      "⚠️ Depressão respiratória — monitorização SpO2 e estar preparado para ventilação",
      "⚠️ Sedação prolongada — avaliar nível de consciência",
      "⚠️ Indução enzimática — ↓ bilirrubina (útil) mas ↓ vitamina D e K",
      "Nível sérico: colher 1h após dose EV ou 2h após oral",
      "⚠️ Sedação — monitorizar FR e nível de consciência",
      "⚠️ Efeito não imediato (3–7 dias para indução enzimática)",
      "Papel clínico limitado na hiperbilirrubinemia — fototerapia é o tratamento principal"
    ],
    "source": "BNFC 2020-21, Phenobarbital (p. 232); Formulário de Pediatria 3ª Ed.; Volpe JJ. Neurology of the Newborn 6th Ed; ILCOR NNS Guidelines 2021; NICE NG98 Jaundice Guidelines 2016",
    "review": ["O BNFC 2020-21 indica uma carga única de 20 mg/kg. A repetição até 40 mg/kg cumulativos consta do Protocolo UCIEP/HFF (mal convulsivo, risco de apneia) e de Volpe, não do BNFC.", "Doses de síndrome de abstinência neonatal, hiperbilirrubinemia e colestase não constam do BNFC 2020-21: confirmar."]
  
  },
  {
    "id": "fenitoina",
    "name": "Fenitoína",
    "category": "antiepileptico",
    "class": "Antiepiléptico — bloqueador canais de Na+",
    "brands": "Hidantoína 50 mg/ml",
    "indication": [
      "Status epilepticus — 2ª linha (após BZD)",
      "Epilepsia focal / generalizada (manutenção)",
      "Arritmias digitálicas (uso raro)"
    ],
    "dose": [
      {
        "ind": "Estado de mal epiléptico / crises agudas sintomáticas — carga EV lenta",
        "val": "20 mg/kg (RN: 18 mg/kg em 20–30 min)",
        "max": "1,5 g (Shann)",
        "freq": "Dose única; depois 2,5–5 mg/kg 2×/dia (12–17 anos: até 100 mg 3–4×/dia)",
        "note": "BNFC 2020-21 (p. 220). Shann: 15–20 mg/kg (máx. 1,5 g) em 1 h. Monitorizar ECG e TA durante a infusão."
      },
      {
        "ind": "Epilepsia — manutenção oral",
        "val": "1 mês–11 anos: inicial 1,5–2,5 mg/kg 2×/dia; depois 2,5–5 mg/kg 2×/dia; 12–17 anos: 75–150 mg 2×/dia, depois 150–200 mg 2×/dia",
        "max": "7,5 mg/kg/dose 2×/dia; 300 mg/dia (1 mês–11 anos)",
        "freq": "2×/dia, ajustar por níveis plasmáticos",
        "note": "BNFC 2020-21 (p. 220). Fenitoína sódica e base não são bioequivalentes (100 mg sal ≈ 92 mg base)."
      }
    ],
    "prep": "EV: ⚠️ APENAS em SF (pH alcalino necessário para solubilidade) — precipita imediatamente em SG5%. Concentração máx.: 10 mg/ml (SF). Taxa de infusão máxima: 1 mg/kg/min (máx 50 mg/min) — monitorização ECG e TA contínua durante infusão (hipotensão e arritmias com velocidade excessiva). Linha DEDICADA — incompatível com qualquer outro fármaco. Filtro em linha 0,22 μm. Estabilidade: usar imediatamente.",
    "ci": [
      "Bloqueio sinoatrial / AV 2º-3º grau",
      "Síndrome de Adams-Stokes",
      "Bradicardia sinusal"
    ],
    "alert": [
      "⚠️ Cardiotoxicidade na infusão rápida: bradicardia, hipotensão, bloqueio AV",
      "⚠️ Síndrome 'purple glove' — necrose tecidular por extravasamento EV periférico",
      "⚠️ Cinética não-linear (Michaelis-Menten) — pequenas alterações de dose → grandes variações de nível sérico",
      "⚠️ Indutor enzimático CYP450 — múltiplas interacções",
      "Não usar em doença hepática grave; monitorizar LFTs"
    ],
    "source": "BNFC 2020-21, Phenytoin (p. 220); Shann Drug Doses (Phenytoin)"
  },
  {
    "id": "levetiracetam",
    "name": "Levetiracetam",
    "category": "antiepileptico",
    "class": "Antiepiléptico — ligação à proteína SV2A da vesícula sináptica",
    "brands": "Keppra 500 mg/5 ml (EV); sol. oral 100 mg/ml; comp. 250/500/750/1000 mg",
    "indication": [
      "Status epilepticus — 2ª linha (alternativa à fenitoína, evidência crescente como 1ª escolha 2ª linha)",
      "Epilepsia focal (1ª ou 2ª linha)",
      "Epilepsia mioclónica juvenil",
      "Epilepsia generalizada"
    ],
    "dose": [
      {
        "ind": "Status epilepticus — carga EV",
        "val": "40–60 mg/kg EV em 5–15 min",
        "max": "3000 mg/dose",
        "freq": "dose única de carga",
        "note": "ConSEPT e ECLIPSE trials 2019: eficácia similar à fenitoína (60% vs 50%) com melhor perfil segurança (sem cardiotoxicidade)"
      },
      {
        "ind": "Epilepsia — dose inicial oral/EV",
        "val": "10 mg/kg/dose × 2/dia",
        "max": "—",
        "freq": "2×/dia",
        "note": "Titular cada 2 semanas"
      },
      {
        "ind": "Epilepsia — dose alvo",
        "val": "20–30 mg/kg/dose × 2/dia",
        "max": "1500 mg/dose (3000 mg/dia)",
        "freq": "2×/dia",
        "note": "Adulto: 500 mg × 2/dia → até 1500 mg × 2/dia"
      }
    ],
    "prep": "EV: diluir em 100 ml SF, SG5% ou LR. Concentração ≤ 15 mg/ml. Administrar em 5–15 min (SE agudo) ou 30 min (dose de manutenção). Compatível com SF, SG5%, LR. Biodisponibilidade oral 100% — equivalência 1:1 EV=oral. Estabilidade: 24h a 25°C.",
    "ci": [
      "Hipersensibilidade"
    ],
    "alert": [
      "⚠️ Irritabilidade, labilidade emocional em 10–15% das crianças — clinicamente relevante, pode exigir alteração",
      "Ajuste renal se TFG < 50 ml/min/1,73m²",
      "Vantagens: sem indução enzimática, sem cardiotoxicidade, sem necessidade de monitorização de níveis séricos rotina",
      "Não requer monitorização ECG durante infusão (ao contrário da fenitoína)"
    ],
    "source": "BNFC 2020-21, Levetiracetam (p. 217: terapêutica adjuvante 6 meses–17 anos < 50 kg — inicial 10 mg/kg/dia, até 30 mg/kg 2×/dia); Shann Drug Doses (Levetiracetam: estado de mal 50 mg/kg, máx. 2,5 g, EV em 10 min); Lyttle MD et al. (ConSEPT). Lancet 2019; 393:2178–87; Dalziel SR et al. (ECLIPSE). Lancet 2019; 393:2155–64",
    "review": ["O BNFC 2020-21 não inclui estado de mal epiléptico para o levetiracetam. O Protocolo UCIEP/HFF (mal convulsivo) usa 40 mg/kg (máx. 3 g) em 5 min; Shann refere 50 mg/kg (máx. 2,5 g) em 10 min. A ficha mostra 40–60 mg/kg: alinhar com o protocolo do serviço."]

  },
  {
    "id": "acido_valproico",
    "name": "Valproato de Sódio",
    "category": "antiepileptico",
    "class": "Antiepiléptico — múltiplos mecanismos (Na+, GABA, Ca²+)",
    "brands": "Depakine Chronosphere; Depakine 400 mg/4 ml (EV)",
    "indication": [
      "Epilepsia generalizada (1ª linha)",
      "Epilepsia mioclónica",
      "Status epilepticus — 2ª linha EV",
      "Profilaxia enxaqueca"
    ],
    "dose": [
      {
        "ind": "Status epilepticus — carga EV",
        "val": "20–40 mg/kg EV em 5–10 min",
        "max": "3000 mg",
        "freq": "dose única",
        "note": "Boa evidência como 2ª linha no SE. Nível terapêutico: 50–100 mcg/ml"
      },
      {
        "ind": "Manutenção oral/EV",
        "val": "15–40 mg/kg/dia",
        "max": "60 mg/kg/dia",
        "freq": "2–3 doses/dia (libertação prolongada: 1–2/dia)",
        "note": ""
      }
    ],
    "prep": "EV: reconstituir vial (400 mg em 4 ml) em água SWFI; diluir em SF, SG5% ou LR. Concentração ≤ 10 mg/ml. Velocidade de infusão: até 3 mg/kg/min (dose de carga). Carga rápida (6 mg/kg/min × 5 min) em SE documentada como eficaz em estudos. Estabilidade: 24h a 25°C.",
    "ci": [
      "⛔ < 2 ANOS: contraindicado se doença hepática, doença metabólica, epilepsia grave com retardo — risco FATAL de hepatotoxicidade",
      "Disfunção hepática",
      "Doença mitocondrial (Alpers, POLG)",
      "Gravidez (teratogénico — espinha bífida)"
    ],
    "alert": [
      "⛔ HEPATOTOXICIDADE FATAL — risco máximo < 3 anos com politerapia. Monitorizar LFTs",
      "⛔ PANCREATITE aguda — rara mas fatal",
      "⚠️ Hiperamoniemia (encefalopatia) — especialmente com fenobarbital",
      "⚠️ Teratogénese: espinha bífida, atraso cognitivo — EVITAR na gravidez",
      "⚠️ Múltiplas interacções: ↑ lamotrigina, ↑ fenitoína livre, ↑ fenobarbital"
    ],
    "source": "BNFC 2020-21, Sodium valproate (p. 223: 1 mês–11 anos EV inicial 10 mg/kg, depois 20–40 mg/kg/dia em 2–4 doses; manutenção oral 25–30 mg/kg/dia, até 60 mg/kg/dia em espasmos infantis); Formulário de Pediatria 3ª Ed.; Harriet Lane 23rd Ed",
    "review": ["O BNFC 2020-21 dá 10 mg/kg como dose inicial EV. A carga de 40 mg/kg (máx. 3 g) em 15 min, seguida de perfusão a 1–5 mg/kg/h, consta do Protocolo UCIEP/HFF (mal convulsivo); a ficha mostra 20–40 mg/kg."]

  },
  {
    "id": "fosfenitoina",
    "name": "Fosfenitoína",
    "category": "antiepileptico",
    "class": "Pró-fármaco da fenitoína — dose expressa em Equivalentes de Fenitoína (PE)",
    "brands": "Pro-Epanutin 75 mg/ml (= 50 mg PE/ml). Amp. 10 ml = 500 mg PE.",
    "indication": [
      "Status epilepticus — alternativa à fenitoína EV",
      "Manutenção antiepiléptica EV quando via oral não possível"
    ],
    "dose": [
      {
        "ind": "Estado de mal epiléptico (perfusão EV)",
        "val": "5–17 anos: 20 mg PE/kg inicial a 2–3 mg PE/kg/min; depois 4–5 mg PE/kg/dia em 1–4 doses",
        "max": "150 mg PE/min (carga); 100 mg PE/min (manutenção)",
        "freq": "Manutenção a 1–2 mg PE/kg/min",
        "note": "BNFC 2020-21, Fosphenytoin sodium (p. 213). Doses em equivalentes de fenitoína (PE): fosfenitoína 1,5 mg = fenitoína 1 mg. Ajustar pelo nível residual de fenitoína."
      },
      {
        "ind": "Profilaxia/tratamento de convulsões em neurocirurgia ou traumatismo craniano",
        "val": "5–17 anos: 10–15 mg PE/kg inicial; depois 4–5 mg PE/kg/dia",
        "max": "100 mg PE/min",
        "freq": "1–4 doses/dia",
        "note": "BNFC 2020-21 (p. 213)."
      }
    ],
    "prep": "EV: diluir em SF OU SG5% (vantagem sobre fenitoína — compatível com ambos). Concentração: 1,5–25 mg EPE/ml (EPE = equivalentes de fenitoína). Taxa máx.: 3 mg EPE/kg/min (máx 150 mg EPE/min) — monitorização ECG contínua. Conversão: 1,5 mg fosfenitoína = 1 mg EPE = 1 mg fenitoína. Estabilidade: 48h a 25°C após diluição.",
    "ci": [
      "Bloqueio sinoatrial/AV 2º-3º grau",
      "Bradicardia sinusal grave"
    ],
    "alert": [
      "⚠️ Prurido e parestesias durante infusão (por ciclodextrina veículo) — transitórios, não é alergia",
      "⚠️ Monitorização ECG e TA durante infusão (menos cardiotóxico que fenitoína, mas vigilância necessária)",
      "⚠️ EQUIVALÊNCIA: 1,5 mg fosfenitoína = 1 mg PE = 1 mg fenitoína",
      "Vantagem: pode ser administrada IM e em SG5%; menos flebite; ritmo mais rápido"
    ],
    "source": "BNF for Children 2020-21, Fosphenytoin sodium (p. 213)",
    "review": ["O BNFC 2020-21 só dá dose a partir dos 5 anos. A ficha anterior indicava 15–20 mg PE/kg (máx. 1500 mg PE) e 4–8 mg PE/kg/dia sem restrição de idade: dose abaixo dos 5 anos sem fonte verificada."]
  
  },
  {
    "id": "lacosamida",
    "name": "Lacosamida",
    "category": "antiepileptico",
    "src": "added",
    "class": "Antiepiléptico — estabilização inactivação lenta canais Na+",
    "brands": "Vimpat comp. 50/100/150/200 mg; sol. oral 10 mg/ml; EV 200 mg/20 ml",
    "indication": [
      "Epilepsia focal com ou sem generalização secundária",
      "Status epilepticus refractário (EV — off-label crescente)",
      "Adjuvante ≥ 4 anos"
    ],
    "dose": [
      {
        "ind": "Epilepsia focal oral/EV (4–17 anos)",
        "val": "INÍCIO 2 mg/kg/dia → ALVO 4–8 mg/kg/dia",
        "max": "400 mg/dia (adulto)",
        "freq": "2 doses/dia",
        "note": "Aumentar 2 mg/kg/dia por semana"
      },
      {
        "ind": "Status epilepticus refractário EV",
        "val": "5 mg/kg EV em 15 min",
        "max": "300 mg",
        "freq": "dose de carga; pode repetir",
        "note": "Evidência crescente como alternativa ao valproato/fenitoína no SE refractário"
      }
    ],
    "prep": "EV: pronto a usar (10 mg/ml em 20 ml). Pode diluir em SF, SG5% ou LR se necessário. Concentração ≤ 10 mg/ml. Administrar em 15–60 min. Periférico aceitável. Oral: biodisponibilidade ~ 100% — step-down 1:1 EV=oral. Estabilidade: usar dentro do prazo.",
    "ci": [
      "Bloqueio AV 2º/3º grau (relativa)"
    ],
    "alert": [
      "⚠️ Prolongamento PR — monitorizar ECG na titulação",
      "Tonturas, diplopia, ataxia (dose-dependentes)",
      "Boa tolerabilidade — sem indução enzimática",
      "Alternativa útil quando valproato/fenitoína contra-indicados"
    ],
    "source": "BNFC 2020-21, Lacosamide (p. 215: ≥ 50 kg — inicial 50 mg 2×/dia, até 300 mg 2×/dia; 4–17 anos < 50 kg: consultar RCM); Wusthoff CJ. Epilepsia 2021",
    "review": ["Esquema por peso (< 50 kg) e carga de 5 mg/kg no estado de mal refractário não constam do BNFC 2020-21: confirmar no RCM / protocolo local."]

  },
  {
    "id": "topiramato",
    "name": "Topiramato",
    "category": "antiepileptico",
    "src": "added",
    "class": "Antiepiléptico — múltiplos mecanismos (Na+, GABA, glutamato, ANIC)",
    "brands": "Topamax comp. 25/50/100/200 mg; sprinkles 15/25 mg",
    "indication": [
      "Epilepsia focal refractária (adjuvante ≥ 2 anos)",
      "Epilepsia generalizada (Lennox-Gastaut, West)",
      "Síndrome de Dravet (adjuvante)",
      "Profilaxia enxaqueca (> 12 anos)"
    ],
    "dose": [
      {
        "ind": "Monoterapia de crises tónico-clónicas generalizadas ou focais — oral",
        "val": "6–17 anos: inicial 0,5–1 mg/kg 1×/dia (máx. 25 mg) à noite, 1 semana; depois subir 250–500 mcg/kg 2×/dia",
        "max": "Dose habitual 50 mg 2×/dia; máx. 7,5 mg/kg/dose 2×/dia; 500 mg/dia",
        "freq": "Aumentos cada 1–2 semanas (máx. 25 mg 2×/dia por passo)",
        "note": "BNFC 2020-21 (p. 227)."
      },
      {
        "ind": "Terapêutica adjuvante (crises generalizadas/focais, síndrome de Lennox-Gastaut) — oral",
        "val": "2–17 anos: inicial 1–3 mg/kg 1×/dia (máx. 25 mg) à noite, 1 semana; depois subir 0,5–1,5 mg/kg 2×/dia",
        "max": "Dose habitual 2,5–4,5 mg/kg 2×/dia; máx. 7,5 mg/kg/dose 2×/dia; 400 mg/dia",
        "freq": "Aumentos cada 1–2 semanas (máx. 25 mg 2×/dia por passo)",
        "note": "BNFC 2020-21 (p. 227). Se não tolerar, passos menores ou intervalos maiores."
      },
      {
        "ind": "Profilaxia de enxaqueca — oral (não licenciado)",
        "val": "16–17 anos: inicial 25 mg 1×/dia à noite, 1 semana; subir 25 mg por semana",
        "max": "200 mg/dia",
        "freq": "Habitual 50–100 mg/dia em 2 doses",
        "note": "BNFC 2020-21 (p. 227)."
      }
    ],
    "prep": "Oral: cápsulas sprinkle 15/25 mg — podem ser abertas e conteúdo misturado em 1 colher de alimento mole (não mastigar grânulos). Comprimidos 25/50/100/200 mg — NÃO triturar (amargor intenso). Suspensão oral 6 mg/ml (magistral). Tomar com ou sem alimentos. Hidratação adequada (risco nefrolitíase).",
    "ci": [
      "Nefrolitíase recorrente (relativa)",
      "Glaucoma (relativa)"
    ],
    "alert": [
      "⚠️ Efeitos cognitivos: lentificação, dificuldade de palavra ('dopiramato') — titular lentamente",
      "⚠️ Nefrolitíase (2–4%) — hidratação adequada",
      "⚠️ Hipohidrose e hipertermia (crianças) — vigilância em clima quente",
      "⚠️ Perda de peso (monitorizar crescimento em crianças)",
      "⚠️ Acidose metabólica hiperclorémica — monitorizar bicarbonato"
    ],
    "source": "BNFC 2020-21, Topiramate (p. 227)"
  },
  {
    "id": "vigabatrina",
    "name": "Vigabatrina",
    "category": "antiepileptico",
    "src": "added",
    "class": "Antiepiléptico — inibidor irreversível GABA transaminase (↑GABA)",
    "brands": "Sabril comp. 500 mg; pó sachets 500 mg",
    "indication": [
      "Espasmos infantis (Síndrome de West) — especialmente associados a esclerose tuberosa",
      "Epilepsia focal refractária (adjuvante)"
    ],
    "dose": [
      {
        "ind": "Espasmos infantis (síndrome de West) — monoterapia, sob supervisão especializada",
        "val": "RN e 1 mês–1 ano: inicial 15–25 mg/kg 2×/dia; ajustar em 7 dias para manutenção 40–50 mg/kg 2×/dia",
        "max": "75 mg/kg por dose",
        "freq": "2×/dia",
        "note": "BNFC 2020-21, Vigabatrin (p. 230). Risco de defeitos do campo visual; vigilância obrigatória."
      },
      {
        "ind": "Epilepsia focal — adjuvante",
        "val": "RN e 1–23 meses: inicial 15–20 mg/kg 2×/dia, aumentar em 2–3 semanas para 30–40 mg/kg 2×/dia; 2–11 anos: idem (máx. por dose 1,5 g); 12–17 anos: inicial 250 mg 2×/dia, manutenção 1–1,5 g 2×/dia",
        "max": "75 mg/kg por dose (<2 anos); 1,5 g por dose (2–11 anos)",
        "freq": "2×/dia",
        "note": "BNFC 2020-21 (p. 230). Via rectal (granulado): mesmas doses em 1 mês–11 anos."
      }
    ],
    "prep": "Oral: sachets 500 mg — dissolver em 10 ml água fria imediatamente antes de administrar. Comprimidos 500 mg — podem ser triturados. Tomar com ou sem alimentos. Solução magistral disponível para lactentes.",
    "ci": [
      "Neuropatia óptica prévia",
      "Campos visuais alterados"
    ],
    "alert": [
      "⛔ DEFEITO DO CAMPO VISUAL permanente e irreversível em 30–50% dos doentes — avaliação oftalmológica de base e a cada 6 meses",
      "⚠️ Sedação, comportamento anormal",
      "⚠️ Anomalias de sinal MRI reversíveis em lactentes (síndrome de mielinização transitória)",
      "Uso limitado por toxicidade ocular — preferir para espasmos infantis onde benefício supera risco"
    ],
    "source": "BNF for Children 2020-21, Vigabatrin (p. 230)"
  },
  {
    "id": "oxcarbazepina",
    "name": "Oxcarbazepina",
    "category": "antiepileptico",
    "src": "added",
    "class": "Antiepiléptico — bloqueador canais Na+ (análogo da carbamazepina)",
    "brands": "Trileptal comp. 150/300/600 mg; susp. 60 mg/ml",
    "indication": [
      "Epilepsia focal, em monoterapia ou adjuvante (6–17 anos, BNFC)",
      "Epilepsia focal com generalização secundária"
    ],
    "dose": [
      {
        "ind": "Monoterapia ou adjuvante — dose inicial oral, 6–17 anos",
        "val": "4–5 mg/kg 2×/dia (8–10 mg/kg/dia)",
        "max": "300 mg/dose (600 mg/dia inicial)",
        "freq": "2 doses/dia",
        "note": "BNFC 2020-21 (p. 218). Aumentar em passos até 5 mg/kg 2×/dia (10 mg/kg/dia), com intervalos semanais, conforme a resposta. Idade < 6 anos: sem dose no BNFC."
      },
      {
        "ind": "Dose de manutenção e máximo — 6–17 anos",
        "val": "Adjuvante: manutenção 15 mg/kg 2×/dia; máximo 46 mg/kg/dia (monoterapia e adjuvante)",
        "max": "46 mg/kg/dia",
        "freq": "2 doses/dia",
        "note": "BNFC 2020-21 (p. 218). Em terapêutica adjuvante pode ser preciso reduzir os outros antiepilépticos com doses altas de oxcarbazepina. O limite de 2400 mg/dia e o nível terapêutico de 10-OH-CBZ (3–35 mcg/ml) da versão anterior não constam do BNFC."
      }
    ],
    "prep": "Oral: suspensão 300 mg/5 ml (60 mg/ml) — agitar bem antes de usar (30 seg); medir com seringa oral graduada. Comprimidos 150/300/600 mg. Pode misturar suspensão em água. Tomar com ou sem alimentos.",
    "ci": [
      "Hipersensibilidade à carbamazepina (reacção cruzada 25–30%)"
    ],
    "alert": [
      "⚠️ HIPONATREMIA — mais frequente que com carbamazepina. Monitorizar Na+ sérico",
      "⚠️ Reacção alérgica cutânea (HLA-B*1502 em asiáticos — risco Steven-Johnson)",
      "Menos interacções que carbamazepina (indutor enzimático mais fraco)",
      "Boa tolerabilidade cognitiva"
    ],
    "source": "BNFC 2020-21, Oxcarbazepina (p. 218)",
    "review": ["Revisto contra o BNFC em 22/12/2026: doses e idade (6–17 anos) alinhadas. Alertas sobre hiponatremia, reacção cruzada com carbamazepina e HLA-B*1502 mantidos da versão anterior; o BNFC indica evitar em porfiria aguda, doenças da condução cardíaca, insuficiência cardíaca e hiponatremia."]
  },
  {
    "id": "stiripentol",
    "name": "Stiripentol",
    "category": "antiepileptico",
    "src": "added",
    "class": "Antiepiléptico — potenciador GABA-A + inibidor CYP enzimas",
    "brands": "Diacomit caps. 250/500 mg; pó sachets 250/500 mg",
    "indication": [
      "Síndrome de Dravet — adjuvante (com valproato + clobazam)",
      "Aprovado especificamente para Dravet — uso muito específico"
    ],
    "dose": [
      {
        "ind": "Síndrome de Dravet — adjuvante a clobazam e valproato (sob supervisão especializada) — 3–5 anos",
        "val": "20 mg/kg/dia 1 semana; 30 mg/kg/dia 1 semana; depois 50 mg/kg/dia",
        "max": "50 mg/kg/dia",
        "freq": "2–3 doses/dia",
        "note": "BNFC 2020-21 (p. 226)."
      },
      {
        "ind": "Síndrome de Dravet — 6–11 anos",
        "val": "20 mg/kg/dia 1 semana; depois +10 mg/kg/dia por semana até 50 mg/kg/dia",
        "max": "50 mg/kg/dia",
        "freq": "2–3 doses/dia",
        "note": "BNFC 2020-21 (p. 226)."
      },
      {
        "ind": "Síndrome de Dravet — 12–17 anos",
        "val": "20 mg/kg/dia 1 semana; 30 mg/kg/dia 1 semana; depois +5 mg/kg/dia por semana até à dose óptima",
        "max": "50 mg/kg/dia",
        "freq": "2–3 doses/dia",
        "note": "BNFC 2020-21 (p. 226). Cápsulas e saquetas de pó não são bioequivalentes; trocar de formulação sob supervisão clínica."
      }
    ],
    "prep": "Oral: cápsulas 250/500 mg ou sachets de pó 250/500 mg — dissolver pó em água ou sumo; cápsulas podem ser abertas. Tomar COM refeições (absorção aumenta com alimentos). ⚠️ SEMPRE em combinação com valproato e/ou clobazam — inibe CYP2C19 e CYP3A4 (ajustar doses dos outros AE). Fonte: SmPC Diacomit.",
    "ci": [
      "Uso sem valproato + clobazam no Dravet"
    ],
    "alert": [
      "⚠️ Inibidor CYP3A4 e CYP2C19 — ↑↑ níveis clobazam e valproato. Reduzir doses adjuvantes",
      "⚠️ Anorexia, perda de peso (monitorizar crescimento)",
      "⚠️ Sedação, ataxia",
      "Medicamento órfão — uso exclusivo em Síndrome de Dravet confirmada"
    ],
    "source": "BNFC 2020-21, Stiripentol (p. 226); Wirrell EC. Epilepsia 2017",
    "review": ["A ficha anterior indicava iniciar a 50 mg/kg/dia; o BNFC 2020-21 exige titulação semanal. Corrigido. Interacções (reduzir clobazam e valproato) mantêm-se nos alertas."]
  
  },
  {
    "id": "canabidiol",
    "name": "Canabidiol (CBD) — Epidyolex",
    "category": "antiepileptico",
    "class": "Fitocanabinoide — mecanismo multifactorial (modulação Ca²⁺, serotoninérgico, GPR55)",
    "brands": "Epidyolex — solução oral 100 mg/ml",
    "indication": [
      "Síndrome de Dravet — adjuvante (aprovação EMA/FDA ≥ 2 anos)",
      "Síndrome de Lennox-Gastaut — adjuvante (aprovação EMA/FDA ≥ 2 anos)",
      "Esclerose tuberosa complexa — crises associadas (aprovação EMA 2021)",
      "Síndrome CDKL5 — uso off-label com evidência crescente"
    ],
    "dose": [
      {
        "ind": "Síndrome de Lennox-Gastaut (adjuvante com clobazam; uso especializado) — oral, 2–17 anos",
        "val": "Inicial 2,5 mg/kg 2×/dia durante 1 semana; depois 5 mg/kg 2×/dia; aumentar em passos de 2,5 mg/kg 2×/dia com intervalos semanais conforme resposta",
        "max": "20 mg/kg/dia",
        "freq": "2×/dia, sempre com o mesmo padrão alimentar",
        "note": "BNFC 2020-21 (p. 208). Os alimentos afetam a absorção."
      },
      {
        "ind": "Síndrome de Dravet / esclerose tuberosa (RCM; não consta do BNFC)",
        "val": "Inicial 2,5 mg/kg 2×/dia; alvo habitual 5 mg/kg 2×/dia (10 mg/kg/dia), até 10 mg/kg 2×/dia",
        "max": "20 mg/kg/dia",
        "freq": "2×/dia",
        "note": "Devinsky O et al. NEJM 2017 (Dravet); RCM do Epidyolex. Monitorizar transaminases."
      }
    ],
    "prep": "Oral: solução 100 mg/ml (Epidyolex) — seringa de dosagem calibrada incluída na embalagem. Tomar SEMPRE com alimentos ricos em gordura (aumenta biodisponibilidade 3–4×). Refrigerar após abertura; estável 12 semanas. ⚠️ Não substituir por outros produtos de canábis — Epidyolex é formulação padronizada e aprovada. Fonte: SmPC Epidyolex.",
    "ci": [
      "Insuficiência hepática moderada a grave (ajuste de dose)",
      "Hipersensibilidade"
    ],
    "alert": [
      "⚠️ Hepatotoxicidade — TFH antes e a 1, 3, 6 meses; risco aumentado se valproato concomitante (sinergismo hepatotóxico)",
      "⚠️ Interacção major com valproato: aumenta metabolito tóxico 4-EN-VPA — reduzir valproato se combinados",
      "⚠️ Interacção com clobazam: aumenta norclobazam 3–4× — sonolência e sedação aumentadas",
      "Sonolência, diminuição apetite, diarreia — efeitos adversos mais frequentes",
      "Substância controlada em Portugal — prescrição obrigatoriamente por neurologista pediátrico",
      "Epidyolex ≠ produtos de canábis medicinal — formulação padronizada e aprovada"
    ],
    "source": "BNFC 2020-21, Cannabidiol (p. 208); Devinsky O et al. NEJM 2017 (Dravet)",
    "review": ["Indicações Dravet e esclerose tuberosa: fora do BNFC 2020-21 (usar RCM)."]
  
  },
  {
    "id": "brivaracetam",
    "name": "Brivaracetam",
    "category": "antiepileptico",
    "class": "Análogo do levetiracetam — ligação a SV2A com 10–30× maior afinidade",
    "brands": "Briviact — comp 10/25/50/75/100 mg; solução oral 10 mg/ml; EV 50 mg/5 ml",
    "indication": [
      "Epilepsia focal com ou sem generalização secundária — adjuvante ≥ 4 anos",
      "Alternativa ao levetiracetam se efeitos comportamentais intoleráveis",
      "Status epilepticus refractário — EV (uso off-label pediátrico)"
    ],
    "dose": [
      {
        "ind": "Terapêutica adjuvante de crises focais — 4–17 anos, < 50 kg (oral, EV)",
        "val": "Inicial 0,5–1 mg/kg 2×/dia; manutenção habitual 1 mg/kg 2×/dia",
        "max": "2 mg/kg/dose 2×/dia",
        "freq": "2×/dia, ajustar à resposta",
        "note": "BNFC 2020-21 (p. 208). Oral, injecção EV ou perfusão EV. Doses por toma, não por dia."
      },
      {
        "ind": "Terapêutica adjuvante de crises focais — 4–17 anos, ≥ 50 kg (oral, EV)",
        "val": "Inicial 25–50 mg 2×/dia; manutenção habitual 50 mg 2×/dia",
        "max": "100 mg/dose 2×/dia",
        "freq": "2×/dia, ajustar à resposta",
        "note": "BNFC 2020-21 (p. 208)."
      }
    ],
    "prep": "EV: pode administrar não diluído (10 mg/ml) em bólus 15 min, OU diluir em SF, SG5% ou RL. Concentração após diluição 1–10 mg/ml. Oral: solução 10 mg/ml — compatível com SNG. Equivalência oral/EV 1:1 — conversão directa sem ajuste. Fonte: SmPC Briviact.",
    "ci": ["Hipersensibilidade a levetiracetam ou brivaracetam (reactividade cruzada possível)"],
    "alert": [
      "Menores efeitos comportamentais que levetiracetam (agitação, irritabilidade) — preferir se LEV mal tolerado",
      "Sonolência e tonturas — efeitos mais frequentes",
      "Ajuste em insuficiência hepática (reduzir 50% em moderada, evitar em grave)",
      "Interacção com fenitoína/carbamazepina (indutores CYP2C19 — reduzem brivaracetam)"
    ],
    "source": "BNFC 2020-21, Brivaracetam (p. 208); EMA Briviact SmPC",
    "review": ["A ficha anterior indicava 1 mg/kg/dia (máx. 4 mg/kg/dia): no BNFC as doses são por toma, 2×/dia. Corrigido.", "A dose EV de 1–2 mg/kg em 15 min no estado de mal refractário não consta do BNFC 2020-21: removida; confirmar em protocolo local."]
  
  },
  {
    "id": "perampanel",
    "name": "Perampanel",
    "category": "antiepileptico",
    "class": "Antagonista não-competitivo AMPA — receptor glutamato",
    "brands": "Fycompa — comp 2/4/6/8/10/12 mg; suspensão oral 0,5 mg/ml",
    "indication": [
      "Epilepsia focal — adjuvante ≥ 4 anos",
      "Crises tónico-clónicas generalizadas — ≥ 7 anos",
      "Síndrome de Dravet e Lennox-Gastaut — off-label com evidência"
    ],
    "dose": [
      {
        "ind": "Terapêutica adjuvante de crises focais — 12–17 anos",
        "val": "Inicial 2 mg 1×/dia ao deitar; subir 2 mg a intervalos ≥ 2 semanas; manutenção 4–8 mg 1×/dia",
        "max": "12 mg/dia",
        "freq": "1×/dia ao deitar",
        "note": "BNFC 2020-21 (p. 219). Com carbamazepina, fosfenitoína, oxcarbazepina ou fenitoína, titular a intervalos ≥ 1 semana."
      },
      {
        "ind": "Terapêutica adjuvante de crises tónico-clónicas generalizadas primárias — 12–17 anos",
        "val": "Inicial 2 mg 1×/dia ao deitar; subir 2 mg a intervalos ≥ 2 semanas; manutenção até 8 mg 1×/dia",
        "max": "12 mg/dia",
        "freq": "1×/dia ao deitar",
        "note": "BNFC 2020-21 (p. 219)."
      }
    ],
    "prep": "Oral: comprimidos 2/4/6/8/10/12 mg — engolir inteiros com água. Suspensão oral 0,5 mg/ml. Tomar AO DEITAR (sedação; não na manhã). ⚠️ Não partir comprimidos (perda de dose).",
    "ci": [
      "Psicose activa ou história de comportamento agressivo grave (relativa — monitorizar)",
      "Hipersensibilidade"
    ],
    "alert": [
      "⚠️ Comportamento agressivo, irritabilidade, pensamentos hostis — monitorizar humor, especialmente adolescentes",
      "⚠️ Indutores CYP3A4 (carbamazepina, oxcarbazepina, fenitoína, rifampicina) reduzem perampanel 50–67% — aumentar dose",
      "Tonturas e sonolência — muito frequentes; administração nocturna minimiza impacto",
      "Substância controlada (Lista II em Portugal) — risco de abuso baixo mas registado"
    ],
    "source": "BNFC 2020-21, Perampanel (p. 219)"
  },
  {
    "id": "midazolam_in",
    "name": "Midazolam Intranasal / Bucal (SE agudo)",
    "category": "antiepileptico",
    "class": "Benzodiazepina — potenciador GABA-A",
    "brands": "Buccolam — solução oromucosa 2,5/5/7,5/10 mg; Midazolam 5 mg/ml ampola (off-label IN)",
    "indication": [
      "Status epilepticus agudo — 1ª linha pré-hospitalar ou sem acesso EV",
      "Crise prolongada (> 5 min) em criança com epilepsia conhecida",
      "Substituição de diazepam rectal em contexto domiciliar/escolar"
    ],
    "dose": [
      {
        "ind": "Estado de mal epilético / convulsão febril — bucal, RN",
        "val": "300 mcg/kg; repetir 300 mcg/kg após 10 min, se necessário",
        "max": "—",
        "freq": "Repetir 1× aos 10 min",
        "note": "BNFC 2020-21 (p. 239)."
      },
      {
        "ind": "Estado de mal epilético / convulsão febril — bucal, 1–2 meses",
        "val": "300 mcg/kg (máx. 2,5 mg); repetir após 10 min",
        "max": "2,5 mg/dose",
        "freq": "Repetir 1× aos 10 min",
        "note": "BNFC 2020-21 (p. 239)."
      },
      {
        "ind": "Estado de mal epilético / convulsão febril — bucal, 3 meses–17 anos",
        "val": "3–11 meses: 2,5 mg; 1–4 anos: 5 mg; 5–9 anos: 7,5 mg; 10–17 anos: 10 mg; repetir a mesma dose após 10 min",
        "max": "10 mg/dose",
        "freq": "Repetir 1× aos 10 min",
        "note": "BNFC 2020-21 (p. 239). Buccolam."
      },
      {
        "ind": "Estado de mal epilético — EV (RN e criança)",
        "val": "Inicial 150–200 mcg/kg; depois perfusão 60 mcg/kg/h, aumentar 60 mcg/kg/h cada 15 min até controlo",
        "max": "300 mcg/kg/h",
        "freq": "Perfusão contínua",
        "note": "BNFC 2020-21 (p. 239)."
      },
      {
        "ind": "Estado de mal epilético — intranasal (off-label)",
        "val": "0,2–0,3 mg/kg intranasal",
        "max": "10 mg",
        "freq": "Dose única; metade da dose em cada narina",
        "note": "Não consta do BNFC 2020-21. Uso fora de indicação."
      }
    ],
    "prep": "Bucal (Buccolam): pronto a usar — seringa oral calibrada. Aplicar metade do volume em cada bochecha, entre gengiva e mucosa; não engolir durante 1 min. Intranasal (off-label): atomizador MAD — usar solução 5 mg/ml para mínimo volume (0,5 ml/narina máx). Buccolam 2,5 ml: aplicar 1,25 ml por bochecha. Fonte: SmPC Buccolam.",
    "ci": [
      "Depressão respiratória grave",
      "Idade < 3 meses sem monitorização"
    ],
    "alert": [
      "⚠️ Depressão respiratória — ter material de suporte ventilatório disponível",
      "⚠️ Flumazenil como antídoto se necessário (0,01 mg/kg EV)",
      "Buccolam: solução aprovada para uso pediátrico pré-hospitalar — preferir ao diazepam rectal",
      "Via IN absorção rápida e reprodutível — alternativa valiosa quando IV indisponível"
    ],
    "source": "BNFC 2020-21, Midazolam (p. 239); Appleton R et al. Lancet 2008; NICE CG137 (2022)",
    "review": ["A ficha anterior tinha < 3 meses 0,3 mg/kg sem limite, 1–5 anos 5 mg e 5–10 anos 7,5 mg; o BNFC 2020-21 limita a 2,5 mg em 1–2 meses e define 1–4 e 5–9 anos."]
  
  },
  {
    "id": "clobazam",
    "name": "Clobazam",
    "category": "antiepileptico",
    "class": "Benzodiazepina 1,5 — potenciador GABA-A (menor sedação que 1,4-BZD)",
    "brands": "Frisium — comp 10 mg; solução oral 1 mg/ml",
    "indication": [
      "Epilepsia focal e generalizada — adjuvante",
      "Síndrome de Lennox-Gastaut — componente drop attacks",
      "Síndrome de Dravet — adjuvante (sinergia com valproato)",
      "Crises catameniais — uso intermitente peri-menstrual"
    ],
    "dose": [
      {
        "ind": "Epilepsia — terapêutica adjuvante — 1 mês–5 anos",
        "val": "Inicial 125 mcg/kg 2×/dia; manutenção 250 mcg/kg 2×/dia",
        "max": "500 mcg/kg/dose 2×/dia; 30 mg/dia",
        "freq": "Aumentar cada 5 dias se necessário",
        "note": "BNFC 2020-21 (p. 234). Não licenciado < 6 anos."
      },
      {
        "ind": "Epilepsia — terapêutica adjuvante — 6–17 anos",
        "val": "Inicial 5 mg/dia; manutenção 0,3–1 mg/kg/dia",
        "max": "60 mg/dia",
        "freq": "Aumentar cada 5 dias; até 30 mg/dia em toma única à noite, doses maiores fraccionadas",
        "note": "BNFC 2020-21 (p. 234). Não confundir clobazam com clonazepam."
      }
    ],
    "prep": "Oral: comprimidos 10 mg — podem ser triturados e dissolvidos em água. Solução oral 1 mg/ml. Tomar com ou sem alimentos. Substância psicotrópica — receita especial.",
    "ci": [
      "Miastenia gravis",
      "Insuf. respiratória grave",
      "Dependência de álcool/BZD (cruzada)"
    ],
    "alert": [
      "⚠️ Tolerância com uso prolongado — eficácia pode diminuir após semanas/meses",
      "⚠️ Dependência e síndrome de abstinência — não retirar abruptamente",
      "⚠️ Interacção com canabidiol: clobazam aumenta norclobazam 3× — reduzir clobazam se combinados",
      "Sedação inferior às BZD 1,4 (diazepam, lorazepam) — vantagem em uso crónico",
      "Substância psicotrópica — prescrição especial"
    ],
    "source": "BNFC 2020-21, Clobazam (p. 234); Sankar R Epilepsia 2012; Ng YT et al. Neurology 2011 (LGS)"
  },
  {
    "id": "carbamazepina",
    "name": "Carbamazepina",
    "category": "antiepileptico",
    "class": "Antiepiléptico — bloqueador de canais de sódio (apenas via oral)",
    "brands": "Tegretol 200 mg, 400 mg; Tegretol Retard; suspensão oral",
    "indication": [
      "Crises focais e tónico-clónicas generalizadas",
      "Nevralgia do trigémeo",
      "Profilaxia de perturbação bipolar"
    ],
    "dose": [
      {
        "ind": "Crises focais e tónico-clónicas generalizadas — oral, 1 mês–11 anos",
        "val": "Inicial 5 mg/kg 1×/dia à noite (ou 2,5 mg/kg 2×/dia); subir 2,5–5 mg/kg cada 3–7 dias",
        "max": "20 mg/kg/dia",
        "freq": "Manutenção 5 mg/kg 2–3×/dia",
        "note": "BNFC 2020-21 (p. 209–211). Formulações de libertação imediata."
      },
      {
        "ind": "Crises focais e tónico-clónicas generalizadas — oral, 12–17 anos",
        "val": "Inicial 100–200 mg 1–2×/dia; depois 200–400 mg 2–3×/dia",
        "max": "1,8 g/dia",
        "freq": "Aumentar devagar",
        "note": "BNFC 2020-21 (p. 209–211)."
      }
    ],
    "prep": "Só via oral. A suspensão oral foi usada por via rectal, devendo ser retida ≥ 2 h (pode ter efeito laxante) (BNFC). Manter a mesma marca nos doentes com epilepsia (BNFC).",
    "ci": [
      "Contra-indicações: ver BNFC 2020-21 (Carbamazepina)"
    ],
    "alert": [
      "⚠️ Pesquisar HLA-B*1502 em doentes de origem chinesa Han ou tailandesa (evitar excepto sem alternativa; risco de síndrome de Stevens-Johnson) (BNFC)",
      "⚠️ Níveis plasmáticos óptimos 4–12 mg/L, colhidos após 1–2 semanas (BNFC)",
      "Sinais de alerta: febre, exantema, úlceras orais, equimoses, hemorragia (BNFC)",
      "Redução gradual ao suspender (BNFC)",
      "Interacções (indução enzimática, muitas): BNFC 2020-21, Apêndice 1 (carbamazepina)"
    ],
    "source": "BNFC 2020-21, Carbamazepina (p. 209–211)",
    "review": [
      "Ficha nova (22/12/2026). Contra-indicações não transcritas: confirmar no BNFC antes de usar."
    ]
  },
  {
    "id": "lamotrigina",
    "name": "Lamotrigina",
    "category": "antiepileptico",
    "class": "Antiepiléptico — bloqueador de canais de sódio (via oral)",
    "brands": "Lamictal 25 mg, 50 mg, 100 mg, 200 mg; comprimidos dispersíveis",
    "indication": [
      "Crises focais e tónico-clónicas generalizadas",
      "Síndrome de Lennox-Gastaut",
      "Ausências típicas (monoterapia)"
    ],
    "dose": [
      {
        "ind": "Adjuvante COM valproato — oral, 2–11 anos, < 13 kg",
        "val": "Inicial 2 mg em dias alternados 14 dias; depois 300 mcg/kg/dia 14 dias; subir até 300 mcg/kg cada 7–14 dias",
        "max": "200 mg/dia",
        "freq": "Manutenção 1–5 mg/kg/dia em 1–2 tomas",
        "note": "BNFC 2020-21 (p. 216–217)."
      },
      {
        "ind": "Adjuvante COM valproato — oral, 2–11 anos, ≥ 13 kg",
        "val": "Inicial 150 mcg/kg/dia 14 dias; depois 300 mcg/kg/dia 14 dias; subir até 300 mcg/kg cada 7–14 dias",
        "max": "200 mg/dia",
        "freq": "Manutenção 1–5 mg/kg/dia em 1–2 tomas",
        "note": "BNFC 2020-21 (p. 216–217). 12–17 anos: 25 mg em dias alternados 14 dias, 25 mg/dia 14 dias, subir até 50 mg cada 7–14 dias; manutenção 100–200 mg/dia."
      },
      {
        "ind": "Adjuvante com indutores enzimáticos, SEM valproato — oral, 2–11 anos",
        "val": "Inicial 300 mcg/kg 2×/dia 14 dias; depois 600 mcg/kg 2×/dia 14 dias; subir até 1,2 mg/kg cada 7–14 dias",
        "max": "400 mg/dia",
        "freq": "Manutenção 5–15 mg/kg/dia em 1–2 tomas",
        "note": "BNFC 2020-21 (p. 217). 12–17 anos: 50 mg/dia 14 dias; 50 mg 2×/dia 14 dias; subir até 100 mg cada 7–14 dias; manutenção 200–400 mg/dia em 2 tomas, até 700 mg/dia."
      },
      {
        "ind": "Adjuvante SEM indutores e SEM valproato, ou monoterapia — oral, 2–11 anos",
        "val": "Inicial 300 mcg/kg/dia em 1–2 tomas 14 dias; depois 600 mcg/kg/dia 14 dias; subir até 600 mcg/kg cada 7–14 dias",
        "max": "200 mg/dia (adjuvante)",
        "freq": "Manutenção 1–10 mg/kg/dia em 1–2 tomas",
        "note": "BNFC 2020-21 (p. 217). Ausências típicas em monoterapia 2–11 anos: manutenção 1–10 mg/kg/dia, até 15 mg/kg/dia."
      },
      {
        "ind": "Monoterapia crises focais/tónico-clónicas/Lennox-Gastaut — oral, 12–17 anos",
        "val": "25 mg/dia 14 dias; 50 mg/dia 14 dias; subir até 100 mg cada 7–14 dias",
        "max": "500 mg/dia",
        "freq": "Manutenção 100–200 mg/dia em 1–2 tomas",
        "note": "BNFC 2020-21 (p. 216)."
      }
    ],
    "prep": "Só via oral. Repetir a titulação se reiniciar após intervalo > 5 dias (BNFC). Manter a mesma marca nos doentes com epilepsia (BNFC).",
    "ci": [
      "Contra-indicações: ver BNFC 2020-21 (Lamotrigina)"
    ],
    "alert": [
      "⚠️ Reacções cutâneas graves (Stevens-Johnson, necrólise epidérmica tóxica), sobretudo nas primeiras 8 semanas; risco aumentado com valproato, dose inicial acima da recomendada e subida rápida; considerar suspender se exantema (BNFC)",
      "⚠️ Síndrome de hipersensibilidade antiepiléptica (BNFC)",
      "Insuficiência hepática: reduzir cerca de 50% (moderada) e 75% (grave) (BNFC)",
      "Evitar suspensão brusca: reduzir ao longo de ≥ 2 semanas, excepto reacção cutânea grave (BNFC)",
      "Pode exacerbar crises mioclónicas (BNFC)",
      "Interacções com valproato e indutores: BNFC 2020-21, Apêndice 1 (antiepilépticos)"
    ],
    "source": "BNFC 2020-21, Lamotrigina (p. 216–217)",
    "review": [
      "Ficha nova (22/12/2026). Regimes de monoterapia 2–11 anos para crises focais não incluídos (BNFC só lista ausências)."
    ]
  }
];
