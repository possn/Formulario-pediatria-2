// UCIP Pediatria — Sedação, Analgesia & BNMND
// 31 fármacos
// Fontes: ver drugs_sources.js

var DRUGS_SEDACAO = [
  {
    "id": "midazolam",
    "name": "Midazolam",
    "category": "sedacao",
    "class": "Benzodiazepina — potenciador GABA-A",
    "brands": "Dormicum 5 mg/ml; 1 mg/ml",
    "indication": [
      "Sedação em UCIP (perfusão contínua)",
      "Status epilepticus (2ª linha após BZD rectais/nasais)",
      "Pré-medicação / procedimentos",
      "Sedação para intubação",
      "Sedação em RN ventilado (adjuvante ao fentanil)",
      "Convulsões neonatais refractárias ao fenobarbital (2ª/3ª linha)",
      "Pré-medicação para procedimentos dolorosos",
      "Status epilepticus neonatal refractário (perfusão)"
    ],
    "dose": [
      {
        "ind": "Estado de mal epiléptico — bucal",
        "val": "RN: 300 mcg/kg; 1–2 meses: 300 mcg/kg; 3–11 meses: 2,5 mg; 1–4 anos: 5 mg; 5–9 anos: 7,5 mg; 10–17 anos: 10 mg",
        "max": "2,5 mg/dose (1–2 meses)",
        "freq": "Repetir a mesma dose após 10 min se necessário",
        "note": "BNFC 2020-21 (p. 239). Solução oromucosa; formulações não licenciadas podem ter doses diferentes."
      },
      {
        "ind": "Estado de mal epiléptico — EV (bólus + perfusão)",
        "val": "Bólus 150–200 mcg/kg; depois perfusão 0,06 mg/kg/hora, aumentando 0,06 mg/kg/hora cada 15 min",
        "max": "300 mcg/kg/hora",
        "freq": "Até controlo das crises",
        "note": "BNFC 2020-21 (p. 239), RN e criança; uso fora de licença."
      },
      {
        "ind": "Sedação em UCI — bólus EV lento (6 meses–11 anos)",
        "val": "50–200 mcg/kg em ≥ 3 min",
        "max": "—",
        "freq": "Dose inicial (pode ser dispensada); reduzir/omitir se hipovolémia, vasoconstrição ou hipotermia",
        "note": "BNFC 2020-21 (p. 239). 12–17 anos: 30–300 mcg/kg em passos de 1–2,5 mg cada 2 min."
      },
      {
        "ind": "Sedação em UCI — perfusão EV (6 meses–11 anos)",
        "val": "0,03–0,12 mg/kg/hora",
        "max": "0,12 mg/kg/hora",
        "freq": "Contínua, ajustar à resposta",
        "note": "BNFC 2020-21 (p. 239); menores se associado a opioide. 1–5 meses: 60 mcg/kg/h. 12–17 anos: 30–200 mcg/kg/h. Shann (ventilado): 1–4 mcg/kg/min (0,06–0,24 mg/kg/h)."
      },
      {
        "ind": "Sedação em UCI — RN (perfusão EV)",
        "val": "0,06 mg/kg/hora (≥ 32 sem IGc); < 32 sem: 0,06 mg/kg/hora durante 24 h, depois 0,03 mg/kg/hora",
        "max": "Duração máx. 4 dias",
        "freq": "Contínua, ajustar à resposta",
        "note": "BNFC 2020-21 (p. 239)."
      },
      {
        "ind": "Sedação para procedimentos / pré-medicação — oral ou retal",
        "val": "Oral: 500 mcg/kg; retal (6 meses–11 anos): 300–500 mcg/kg",
        "max": "20 mg (oral)",
        "freq": "Oral 30–60 min (sedação) ou 15–30 min (pré-medicação) antes; retal 15–30 min antes",
        "note": "BNFC 2020-21 (p. 239). Shann: oral 0,5 mg/kg (máx. 20 mg); nasal 0,2 mg/kg."
      }
    ],
    "prep": "EV: diluir em SF ou SG5%. Perfusão UCIP: (0,3 × Peso kg) mg em 50 ml → 1 ml/h = 0,1 mg/kg/h. Concentração máxima periférico: 1 mg/ml. Concentração central: até 5 mg/ml. Bólus procedimento: 0,1 mg/kg em 2 min (diluir a 0,5–1 mg/ml). Bucal (Buccolam): aplicar entre gengiva e mucosa bocal — não engolir. Intranasal: atomizador MAD, 0,5 ml/narina. Fonte: NHS Medusa 2024.",
    "ci": [
      "Glaucoma de ângulo fechado",
      "Miastenia gravis (relativa)",
      "Choque não controlado",
      "Hipotensão grave não controlada",
      "Prematuridade extrema (risco apneia e hipotensão severas)"
    ],
    "alert": [
      "⚠️ Depressão respiratória — ter equipamento de VNI/entubação disponível",
      "⚠️ Síndrome de abstinência se > 7 dias ou > 0,1 mg/kg/h — desmame gradual",
      "⚠️ Potenciado por eritromicina, fluconazol, cimetidina (inibidores CYP3A4)",
      "Efeito atenuado pela teofilina",
      "RN: metabolismo hepático imaturo — usar doses baixas",
      "⚠️ HIPOTENSÃO — especialmente em prematuros < 28 semanas. Monitorização TA contínua",
      "⚠️ Apneia e depressão respiratória",
      "⚠️ Metabolismo muito lento em prematuros (CYP3A4 imaturo) — acumulação",
      "⚠️ Movimentos mioclónicos paradoxais (não são convulsões — efeito paradoxal)",
      "⚠️ Leucomalácia periventricular (dados controversos — cautela em prematuros)"
    ],
    "source": "BNFC 2020-21, Midazolam (p. 239); Shann Drug Doses (Midazolam)",
    "review": ["Doses nasais/bucais e perfusões acima de 0,12 mg/kg/h (anteriormente na ficha) removidas por excederem o BNFC 2020-21; confirmar protocolo local para sedação profunda/estado de mal refractário."]
  
  },
  {
    "id": "morfina",
    "name": "Morfina",
    "category": "sedacao",
    "class": "Opioide — agonista receptores µ",
    "brands": "Morfina 10 mg/ml; 1 mg/ml",
    "indication": [
      "Analgesia moderada a intensa",
      "Sedoanalgesia em UCIP (perfusão)",
      "Dispneia grave (cuidados paliativos)",
      "Edema agudo do pulmão",
      "Analgesia em RN ventilado (procedimentos, pós-operatório)",
      "Síndrome de abstinência neonatal (NAS/NOWS) por opioides maternos — 1ª linha",
      "Sedação em RN com EHI em hipotermia",
      "Analgesia paliativa neonatal"
    ],
    "dose": [
      {
        "ind": "Analgesia — EV bólus",
        "val": "0,05–0,1 mg/kg",
        "max": "5 mg/dose (criança); 10 mg (adolescente)",
        "freq": "cada 2–4h",
        "note": "RN e lactentes < 3 meses: 0,025–0,05 mg/kg (maior sensibilidade respiratória)"
      },
      {
        "ind": "Perfusão UCIP",
        "val": "0,01–0,04 mg/kg/hora",
        "max": "0,1 mg/kg/hora",
        "freq": "contínua",
        "note": "Titular por scores de dor (FLACC, NRS, COMFORT-B). Associar analgesia não-opioide Shann (ventilado): criança 20–80 mcg/kg/h."
      },
      {
        "ind": "PCA (> 5–6 anos)",
        "val": "Bólus 0,02 mg/kg; lockout 5–10 min; máx. 4 bólus/hora",
        "max": "—",
        "freq": "—",
        "note": " Shann: bólus 20 mcg/kg, bloqueio 5 min, basal 5 mcg/kg/h."
      },
      {
        "ind": "Analgesia — EV bólus (RN termo)",
        "val": "50–100 mcg/kg EV em 5 min",
        "max": "100 mcg/kg/dose",
        "freq": "cada 4–6h",
        "note": "RN prematuro: 25–50 mcg/kg/dose (maior sensibilidade respiratória)"
      },
      {
        "ind": "Neonatal — Analgesia — perfusão EV",
        "val": "5–20 mcg/kg/hora",
        "max": "30 mcg/kg/hora",
        "freq": "contínua; titular pelo score dor (NFCS, N-PASS)",
        "note": " Shann (ventilado): RN 10–30 mcg/kg/h."
      },
      {
        "ind": "Neonatal — NAS — oral (tratamento)",
        "val": "Iniciar morfina oral 0,04–0,08 mg/kg cada 3–4h",
        "max": "—",
        "freq": "cada 3–4h; guiado pelo score Finnegan/NOWS",
        "note": "Desmame 10% da dose/dia quando score < 8 por 48h. Protocolo institucional obrigatório"
      }
    ],
    "prep": "EV: diluir em SF ou SG5%. Perfusão UCIP: Peso(kg) mg em 50 ml SG5% → 1 ml/h = 0,02 mg/kg/h. Concentrações standard: 1 mg/ml (pediátrico) ou 5–10 mg/ml (central). Periférico: ≤ 2 mg/ml. Bólus: 0,1 mg/kg em SF, administrar em 5 min. ⚠️ Incompatível com furosemida e ciclosporina na mesma linha. Fonte: NHS Medusa 2024.",
    "ci": [
      "Depressão respiratória grave não monitorizada",
      "Íleo paralítico (relativa)",
      "Hipotensão grave não controlada",
      "Depressão respiratória não monitorizada"
    ],
    "alert": [
      "⚠️ Depressão respiratória — antídoto: naloxona (dose depende da indicação: ver ficha)",
      "⚠️ Síndrome abstinência após uso prolongado — desmame 10–20%/dia",
      "⚠️ Libertação histamina — hipotensão, broncoespasmo (menos fentanil)",
      "Obstipação — administrar laxante profilático em uso > 3 dias",
      "Monitorização SpO2 contínua",
      "⚠️ Hipotensão (especialmente em RN hemodinamicamente instável)",
      "⚠️ Rigidez torácica com bólus rápidos",
      "⚠️ Síndrome abstinência se uso prolongado > 5–7 dias — desmame obrigatório",
      "⚠️ NAS: não usar naloxona em RN de mãe dependente de opioides (convulsões)"
    ],
    "source": "Shann Drug Doses (Morphine); BNFC 2020-21 (monografia não localizada no texto extraído — doses por confirmar na versão impressa)"
  },
  {
    "id": "fentanil",
    "name": "Fentanil",
    "category": "sedacao",
    "class": "Opioide — agonista µ (lipofílico, curta duração)",
    "brands": "Fentanil 0,05 mg/ml (50 mcg/ml)",
    "indication": [
      "Analgesia para procedimentos (maior potência, onset rápido)",
      "Sedoanalgesia em UCIP (perfusão contínua)",
      "ISR — analgesia pré-intubação",
      "Dor crónica intensa",
      "Analgesia em procedimentos dolorosos no RN (intubação, colocação cateter, cirurgia)",
      "Sedoanalgesia em RN ventilado",
      "Analgesia em hipertensão pulmonar (melhor hemodinâmica que morfina)"
    ],
    "dose": [
      {
        "ind": "Analgesia em ventilação assistida — bólus EV",
        "val": "RN e 1 mês–11 anos: inicial 1–5 mcg/kg; depois 1–3 mcg/kg se necessário",
        "max": "—",
        "freq": "EV em ≥ 30 s",
        "note": "BNFC 2020-21 (p. 297). Respiração espontânea (1 mês–11 anos): 1–3 mcg/kg, depois 1 mcg/kg. Shann: 5–10 mcg/kg em ventilados."
      },
      {
        "ind": "Analgesia/sedação em UCI — perfusão EV (criança)",
        "val": "1–6 mcg/kg/hora",
        "max": "6 mcg/kg/hora",
        "freq": "Contínua, após bólus inicial 1–5 mcg/kg; ajustar à resposta",
        "note": "BNFC 2020-21 (p. 297); perfusão não licenciada < 12 anos. Shann (ventilado): 5–10 mcg/kg/h — superior ao BNFC; usar com monitorização apertada."
      },
      {
        "ind": "Analgesia em UCI — RN (perfusão EV)",
        "val": "1,5 mcg/kg/hora",
        "max": "—",
        "freq": "Contínua, após bólus inicial 1–5 mcg/kg; ajustar à resposta",
        "note": "BNFC 2020-21 (p. 297)."
      },
      {
        "ind": "Doentes não ventilados — EV/IM",
        "val": "1–2 mcg/kg",
        "max": "50 mcg/dose (criança)",
        "freq": "Repetir conforme resposta",
        "note": "Shann: perfusão 2–4 mcg/kg/h."
      }
    ],
    "prep": "EV bólus: administrar não diluído (50 μg/ml) ou diluir em SF para 10–25 μg/ml em 3–5 min. Perfusão UCIP: (Peso kg × 0,05) mg em 50 ml SG5% → 1 ml/h = 1 μg/kg/h. Concentração padrão 10 μg/ml. EV central preferido. Patch transdérmico: não usar em < 2 anos ou opioides-naive. Intranasal: 2 μg/kg de concentração 150 μg/ml (volume ≤ 0,3 ml/narina). Fonte: NHS Medusa 2024.",
    "ci": [
      "Depressão respiratória grave não monitorizada",
      "Depressão respiratória não monitorizada"
    ],
    "alert": [
      "⚠️ Rigidez torácica ('wooden chest') com bólus rápidos e doses altas — tratar com naloxona (ver ficha) ou BNMND",
      "⚠️ Síndrome abstinência após uso prolongado",
      "Vantagens vs morfina: sem histamina, maior estabilidade hemodinâmica",
      "100× mais potente que morfina",
      "Antídoto: naloxona",
      "⚠️ Apneia — monitorização contínua SpO2",
      "⚠️ Bradicardia",
      "⚠️ Síndrome abstinência com uso > 5–7 dias",
      "Preferido em HPPRN (menos histamina → melhor hemodinâmica)"
    ],
    "source": "BNFC 2020-21, Fentanyl (p. 297); Shann Drug Doses (Fentanyl)"
  },
  {
    "id": "ketamina",
    "name": "Ketamina",
    "category": "sedacao",
    "class": "Antagonista NMDA — anestésico dissociativo",
    "brands": "Ketalar 10 mg/ml; 50 mg/ml; 100 mg/ml",
    "indication": [
      "Procedimentos dolorosos (redução dislocações, pensos queimados, punção lombar)",
      "Indução anestésica em emergência",
      "ISR em doente asmático ou hipovolémico",
      "Sedação UCIP (adjuvante — poupadora de opioides)",
      "Status epilepticus refractário",
      "Analgesia procedural — sub-dissociativa (redução fracturas, suturas, pensos queimados)",
      "Indução anestésica em criança instável hemodinamicamente",
      "Status asmático grave — broncodilatação",
      "Adjuvante opioide (poupança de morfina) em dor aguda intensa",
      "Sedação dissociativa para procedimentos de emergência"
    ],
    "dose": [
      {
        "ind": "Procedimentos — EV",
        "val": "1–2 mg/kg EV em 1–2 min",
        "max": "4 mg/kg/dose",
        "freq": "dose única; pode repetir 0,5–1 mg/kg",
        "note": "Onset 30–60 seg, duração 10–20 min"
      },
      {
        "ind": "Procedimentos — IM",
        "val": "4–5 mg/kg IM",
        "max": "10 mg/kg",
        "freq": "dose única",
        "note": "Onset 3–5 min, duração 20–30 min. Útil quando sem AV"
      },
      {
        "ind": "ISR",
        "val": "1,5–2 mg/kg EV",
        "max": "200 mg",
        "freq": "dose única",
        "note": "Preferir em asma e hipovolemia (broncodilatação, ↑TA)"
      },
      {
        "ind": "Status epilepticus refractário",
        "val": "1,5 mg/kg EV → perfusão 0,3–3 mg/kg/hora",
        "max": "—",
        "freq": "contínua",
        "note": "Evidência crescente como opção no SE refractário"
      },
      {
        "ind": "Analgesia sub-dissociativa (procedimentos)",
        "val": "0,3–0,5 mg/kg EV em 2–3 min",
        "max": "30 mg/dose",
        "freq": "Dose única; repetir 0,25 mg/kg se necessário após 5 min",
        "note": "Dose sub-dissociativa: mantém consciência, elimina dor. Onset 1–2 min, duração 15–30 min"
      },
      {
        "ind": "Sedação dissociativa (procedimentos)",
        "val": "1–2 mg/kg EV em 1–2 min (ou 4 mg/kg IM)",
        "max": "—",
        "freq": "Dose única; repetir 0,5–1 mg/kg se < 5 min de duração necessária",
        "note": "Estado dissociativo em 1–2 min (EV) ou 3–5 min (IM); duração 15–30 min (EV) ou 20–45 min (IM)"
      },
      {
        "ind": "Status asmático refractário",
        "val": "1–2 mg/kg EV carga; 0,5–2 mg/kg/h perfusão",
        "max": "—",
        "freq": "Perfusão contínua até melhoria",
        "note": "Broncodilatação por mecanismo simpatomimético e antagonismo NMDA"
      }
    ],
    "prep": "EV bólus (dissociativo): diluir a 10 mg/ml em SF; administrar 1–2 mg/kg em 1–2 min. EV sub-dissociativo: diluir a 1 mg/ml; administrar 0,3–0,5 mg/kg em 10 min. Perfusão analgesia: 10 mg/kg em 50 ml SF → concentração variável. IM: usar solução 50 mg/ml não diluída. Status asmático: carga 1–2 mg/kg EV seguida de 0,5–2 mg/kg/h. Fonte: NHS Medusa 2024.",
    "ci": [
      "HTA grave não controlada",
      "Hipertensão intracraniana (relativa — evidência recente questiona esta CI)",
      "Psicose activa",
      "Doença coronária grave",
      "Psicose activa ou história de esquizofrenia",
      "Hipertensão intracraniana grave (relativa — ketamina pode aumentar PIC)",
      "Glaucoma / lesão ocular penetrante",
      "Tireoide hiperfuncionante não tratada"
    ],
    "alert": [
      "⚠️ Alucinações/pesadelos (emergence reactions) — reduzidos com midazolam 0,05 mg/kg em pré-medicação",
      "⚠️ Hipersalivação — atropina pré-medicação 0,02 mg/kg (controverso, prática variável)",
      "⚠️ Não deprime reflexos das vias aéreas — mas NÃO garante protecção: aspiração possível",
      "Broncodilatador — opção ideal no asmático",
      "Efeito simpaticomimético: útil no choque hipovolémico",
      "⚠️ Laringoespasmo — raro mas grave; ter material de via aérea e succinilcolina disponíveis",
      "⚠️ Hipertensão e taquicardia — efeito simpatomimético; monitorizar em cardiopatia",
      "⚠️ Emergência dissociativa pós-procedimento (adultos > crianças) — associar midazolam 0,05 mg/kg se risco",
      "Preserva reflexos de via aérea — vantagem única vs outros agentes",
      "Hipersialorreia — associar atropina ou glicopirrolato profilático",
      "Hipertensão intracraniana: evidência actual sugere que com boa ventilação não aumenta PIC — rever"
    ],
    "source": "BNFC 2020-21, Ketamine (p. 879: IV 1–2 mg/kg, IM 4–13 mg/kg, sedação 1–2 mg/kg)",
    "review": ["Doses em estado de mal epiléptico/asmático refractário, ISR e analgesia sub-dissociativa não constam do BNFC 2020-21: fontes originais (Green SM 2011) por confirmar."]

  },
  {
    "id": "propofol",
    "name": "Propofol",
    "category": "sedacao",
    "class": "Hipnótico EV — mecanismo GABA-A (parcial)",
    "brands": "Propofol 1% (10 mg/ml); 2% (20 mg/ml). Diprivan, Recofol.",
    "indication": [
      "Indução anestésica (sala de operações / UCI adultos)",
      "Sedação para procedimentos de curta duração (> 3 anos)",
      "Sedação em UCI — uso MUITO limitado e controverso em pediatria"
    ],
    "dose": [
      {
        "ind": "Indução anestésica",
        "val": "2,5–3,5 mg/kg EV (criança > 3 anos)",
        "max": "—",
        "freq": "dose única, titulada",
        "note": "Crianças mais jovens necessitam doses mais altas. RN: não usar"
      },
      {
        "ind": "Sedação procedimentos (> 3 anos)",
        "val": "Bólus 0,5–1 mg/kg → perfusão 2–4 mg/kg/hora",
        "max": "5 mg/kg/hora; máx. 48h",
        "freq": "contínua",
        "note": "Contexto UCI/anestesia com monitorização completa"
      }
    ],
    "prep": "Solução lipídica — não misturar com outros fármacos. Linha dedicada. Preparação asséptica rigorosa (crescimento bacteriano rápido na emulsão). Usar dentro de 6h após abertura.",
    "ci": [
      "⛔ NÃO usar para sedação prolongada em UCIP pediátrica",
      "< 3 anos para procedimentos",
      "Doenças do metabolismo lipídico",
      "Hipertensão intracraniana (relativa)",
      "Epilepsia não controlada (relativa)"
    ],
    "alert": [
      "⛔ SÍNDROME DE INFUSÃO DE PROPOFOL (SIP): acidose metabólica + rabdomiólise + insuf. cardíaca + morte. Risco MAJOR em crianças com perfusões > 48h ou > 5 mg/kg/h",
      "⚠️ Não aprovado para sedação em UCIP pediátrica (< 18 anos) — a FDA emitiu alerta em 2001",
      "Dor na injecção — injectar em veia grande ou pré-medicar com lidocaína",
      "Depressão respiratória e hipotensão significativas",
      "Hipertrigliceridemia em perfusões prolongadas — monitorizar"
    ],
    "source": "BNFC 2020-21, Propofol (p. 864: indução 2,5–4 mg/kg; sedação para procedimentos 1–2 mg/kg)",
    "review": ["Perfusão de 2–4 mg/kg/h em < 16 anos: o BNFC só refere sedação em UCI a partir dos 16 anos (0,3–4 mg/kg/h); em crianças ventiladas há risco de síndrome de infusão de propofol — confirmar indicação e duração antes de usar."]

  },
  {
    "id": "dexmedetomidina",
    "name": "Dexmedetomidina",
    "category": "sedacao",
    "class": "Agonista selectivo α2-adrenérgico — sedação sem depressão respiratória",
    "brands": "Dexdor 200 mcg/2 ml. Precedex 200 mcg/2 ml.",
    "indication": [
      "Sedação leve-moderada em UCIP (doentes ventilados e não-ventilados)",
      "Desmame ventilatório / extubação difícil",
      "Redução de opioides e BZD (poupadora)",
      "Prevenção e tratamento do delirium em UCIP",
      "Procedimentos em doente colaborante (sedação consciente)"
    ],
    "dose": [
      {
        "ind": "Sedação em cuidados intensivos / pré-anestesia — perfusão EV (≥ 4 semanas)",
        "val": "Carga opcional 0,5–1 mcg/kg em ≥ 15 min; manutenção 0,1–1,4 mcg/kg/hora, titulada ao efeito",
        "max": "1,4 mcg/kg/hora",
        "freq": "Perfusão contínua; apenas em áreas de cuidados críticos",
        "note": "PCH Medication Monograph — Dexmedetomidine (Perth Children's Hospital, rev. abr. 2026). A dose de carga associa-se a bradicardia e hipotensão e é decisão do intensivista. Neonatos: seguir protocolo neonatal próprio."
      },
      {
        "ind": "Pré-medicação / sedação para procedimento pouco doloroso — intranasal (≥ 1 ano e ≥ 10 kg)",
        "val": "1–4 mcg/kg em dose única, 30–60 min antes",
        "max": "200 mcg",
        "freq": "Dose única",
        "note": "PCH Monograph. Início de efeito em 30–45 min. Procedimentos dolorosos exigem analgésico associado. Em obesos usar peso ideal. Usar dispositivo de atomização mucosa."
      }
    ],
    "prep": "EV: diluir 200 mcg (2 mL) em 48 mL de fluido compatível (glicose 5%, Hartmann, manitol 20% ou NaCl 0,9%) = 4 mcg/mL. Usar bomba de perfusão controlada; administração rápida pode causar paragem sinusal; preferir linha própria para evitar bólus. Incompatível: diazepam, pantoprazol, fenitoína (lista não exaustiva).",
    "ci": ["Hipersensibilidade à dexmedetomidina ou a algum excipiente"],
    "alert": ["⚠️ Bradicardia e hipotensão (mais frequentes com dose de carga) — monitorizar ECG, TA, SpO₂ e escala de sedação", "Licença pediátrica limitada — uso em cuidados críticos com decisão do intensivista", "Não tem efeito anticonvulsivante"],
    "source": "Perth Children's Hospital (CAHS), Dexmedetomidine — Medication Management Manual Monograph, rev. 2026",
    "review": ["Removidas as doses neonatais (0,1–0,2 mcg/kg/h) e outras alegações da ficha anterior que não constam da monografia PCH nem do BNFC 2020-21 (que não inclui dexmedetomidina)."]
  
  },
  {
    "id": "rocuronio",
    "name": "Rocurônio",
    "category": "bnmnd",
    "class": "Bloqueador neuromuscular não-despolarizante (aminoesteroide)",
    "brands": "Esmeron 50 mg/5 ml; 100 mg/10 ml",
    "indication": [
      "ISR (intubação de sequência rápida) — alternativa à succinilcolina",
      "Facilitação da intubação electiva",
      "Relaxamento muscular em UCIP (ventilação controlada, HICP)",
      "Laringoespasmo refractário"
    ],
    "dose": [
      {
        "ind": "Bloqueio neuromuscular (intubação / cirurgia) — RN e criança",
        "val": "0,6 mg/kg EV, depois 0,15 mg/kg conforme necessário; ou perfusão 0,3–0,6 mg/kg/h",
        "max": "—",
        "freq": "Bólus ou perfusão",
        "note": "BNFC 2020-21, Rocuronium bromide (p. 874). Em obesos calcular pelo peso ideal."
      },
      {
        "ind": "Ventilação assistida em cuidados intensivos",
        "val": "Inicial 0,6 mg/kg (opcional), depois perfusão 0,3–0,6 mg/kg/h na 1.ª hora e ajustar à resposta",
        "max": "—",
        "freq": "Perfusão",
        "note": "BNFC 2020-21 (p. 874). Shann: 0,6–1,2 mg/kg EV; manutenção 0,1–0,2 mg/kg em bólus ou 5–15 mcg/kg/min."
      },
      {
        "ind": "Intubação de sequência rápida",
        "val": "1,2 mg/kg EV",
        "max": "—",
        "freq": "Dose única",
        "note": "Shann, Drug Doses (entrada Rocuronium: 0,6–1,2 mg/kg). O BNFC 2020-21 indica 0,6 mg/kg; 1,2 mg/kg é o limite superior do Shann."
      }
    ],
    "prep": "EV bólus ISR: administrar NÃO DILUÍDO (10 mg/ml) em bólus rápido 5–10 seg. Perfusão: diluir em SF, SG5% ou LR para 0,5–2 mg/ml. Refrigerar 2–8°C; estável 12h à T ambiente após abertura. ⚠️ Incompatível com tiopental, dantroleno, furosemida — não misturar. Ter sugammadex disponível. Fonte: SmPC Esmeron.",
    "ci": [
      "Hipersensibilidade ao rocurônio ou brometo",
      "Miastenia gravis (hipersensibilidade extrema — doses muito reduzidas se necessário)"
    ],
    "alert": [
      "⚠️ Usar APENAS em doentes com ventilação assegurada",
      "⚠️ Maior risco de anafilaxia entre BNMND (0,06–0,1%) — ter adrenalina disponível",
      "⚠️ Duração prolongada na insuf. hepática e no RN",
      "Reversão com sugammadex (não com neostigmina)",
      "Monitorização TOF (Train-of-Four) em perfusões prolongadas"
    ],
    "source": "BNF for Children 2020-21, Rocuronium bromide (p. 874); Shann F. Drug Doses",
    "review": ["Removido o máximo de 150 mg e a faixa neonatal 0,3–0,6 mg/kg (o BNFC indica 0,6 mg/kg no RN) por falta de fonte."]
  
  },
  {
    "id": "vecuronio",
    "name": "Vecurônio",
    "category": "bnmnd",
    "class": "Bloqueador neuromuscular não-despolarizante (aminoesteroide)",
    "brands": "Norcuron 10 mg pó. Brometo vecurônio 4 mg/2 ml.",
    "indication": [
      "Facilitação da intubação (alternativa ao rocurônio)",
      "Relaxamento muscular em UCIP",
      "Ventilação controlada em HICP, ARDS grave"
    ],
    "dose": [
      {
        "ind": "Bloqueio neuromuscular na UCI",
        "val": "0,1 mg/kg EV, repetir se necessário",
        "max": "—",
        "freq": "SOS, guiado por monitorização do bloqueio (TOF)",
        "note": "Shann, Drug Doses (entrada Vecuronium): UCI 0,1 mg/kg SOS; no bloco operatório 0,1 mg/kg e depois 0,5–2 mcg/kg/min. BNFC 2020-21 (p. 875) não indica dose (\"consultar o RCM\"). Calcular pelo peso ideal em obesos."
      }
    ],
    "prep": "EV: reconstituir pó 10 mg com 5 ml SWFI (2 mg/ml). Perfusão: diluir em SF, SG5% ou LR para 0,1–0,2 mg/ml. Estabilidade: 24h a 25°C; 5 dias a 4°C após reconstituição. Reversão: sugammadex 2–4 mg/kg (moderado) ou 16 mg/kg (profundo/urgência). Fonte: Trissel's 2023.",
    "ci": [
      "Hipersensibilidade",
      "Miastenia gravis"
    ],
    "alert": [
      "⚠️ Usar APENAS em doentes ventilados com sedação adequada",
      "⚠️ Acumulação e duração prolongada na insuf. hepática e renal",
      "⚠️ Fraqueza muscular prolongada após uso prolongado em UCIP ('ICUAW')",
      "Reversão com neostigmina (0,05 mg/kg) + atropina (0,02 mg/kg) OU sugammadex",
      "Monitorização TOF em perfusão"
    ],
    "source": "Shann F. Drug Doses; BNF for Children 2020-21, Vecuronium bromide (p. 875)",
    "review": ["A ficha anterior incluía manutenção 0,02–0,05 mg/kg e dose neonatal 0,05–0,1 mg/kg sem fonte verificável nos documentos disponíveis: removidas. Consultar o RCM para doses neonatais."]
  
  },
  {
    "id": "sugammadex",
    "name": "Sugammadex",
    "category": "bnmnd",
    "class": "Agente de reversão seletivo de BNMND (γ-ciclodextrina modificada)",
    "brands": "Bridion 200 mg/2 ml",
    "indication": [
      "Reversão do bloqueio neuromuscular por rocurônio ou vecurônio",
      "Reversão imediata pós-ISR em cenário 'cannot intubate, cannot oxygenate'"
    ],
    "dose": [
      {
        "ind": "Reversão de bloqueio moderado por rocurónio (recuperação espontânea)",
        "val": "2 mg/kg EV",
        "max": "—",
        "freq": "Bólus único",
        "note": "BNFC 2020-21 (p. 875): 2–17 anos, 2 mg/kg (consultar RCM). Shann: 2 mg/kg após recuperação espontânea."
      },
      {
        "ind": "Reversão de bloqueio profundo (1–2 contagens pós-tetânicas)",
        "val": "4 mg/kg EV",
        "max": "—",
        "freq": "Bólus único",
        "note": "Shann, Drug Doses (entrada Sugammadex). Não consta do BNFC 2020-21."
      },
      {
        "ind": "Reversão imediata de rocurónio",
        "val": "16 mg/kg EV",
        "max": "—",
        "freq": "Bólus único",
        "note": "Shann, Drug Doses: para reversão imediata de rocurónio (não de vecurónio)."
      }
    ],
    "prep": "EV: administrar NÃO DILUÍDO (100 mg/ml = 200 mg/2 ml) em bólus rápido em 10 segundos. Preparar seringa imediatamente antes (estabilidade 8h após saída de embalagem). Refrigerar 2–8°C; estável 5 dias a 25°C. ⚠️ Dose de emergência (cannot intubate): 16 mg/kg = 3,2 ml/kg (bólus muito rápido). Fonte: SmPC Bridion.",
    "ci": [
      "Insuf. renal grave TFG < 30 ml/min (não recomendado — acumulação)",
      "Hipersensibilidade"
    ],
    "alert": [
      "⚠️ Aprovado ≥ 2 anos. Off-label < 2 anos (dados limitados — usar com cautela)",
      "⚠️ Anafilaxia em ~0,3% — monitorizar 15–20 min pós-administração",
      "⚠️ Recurarização rara se dose insuficiente — monitorizar TOF após reversão",
      "⚠️ Contraceptivos hormonais: eficácia reduzida 7 dias após sugammadex (equivale a dose de contracetivo oral falhada)",
      "Não reverte succinilcolina, atracúrio ou cisatracúrio"
    ],
    "source": "BNF for Children 2020-21, Sugammadex (p. 875); Shann F. Drug Doses"
  },
  {
    "id": "paracetamol",
    "name": "Paracetamol",
    "category": "analgesico",
    "class": "Analgésico/antipirético — inibição COX central",
    "brands": "Ben-u-ron; Panadol; Perfalgan 10 mg/ml (EV)",
    "indication": [
      "Analgesia ligeira a moderada",
      "Febre",
      "Adjuvante em analgesia multimodal"
    ],
    "dose": [
      {
        "ind": "Dor / febre — oral (RN ≥ 32 sem IGc)",
        "val": "20 mg/kg dose única; depois 10–15 mg/kg",
        "max": "60 mg/kg/dia",
        "freq": "Cada 6–8 h",
        "note": "BNFC 2020-21 (p. 288). RN 28–32 sem IGc: 20 mg/kg, depois 10–15 mg/kg cada 8–12 h, máx. 30 mg/kg/dia. Rectal RN ≥ 32 sem: 30 mg/kg, depois 15–20 mg/kg cada 8 h."
      },
      {
        "ind": "Dor / febre — oral por idade",
        "val": "1–2 meses: 30–60 mg; 3–5 meses: 60 mg; 6–23 meses: 120 mg; 2–3 anos: 180 mg; 4–5 anos: 240 mg; 6–7 anos: 240–250 mg; 8–9 anos: 360–375 mg; 10–11 anos: 480–500 mg; 12–15 anos: 480–750 mg; 16–17 anos: 0,5–1 g",
        "max": "4 doses/dia (1–2 meses: 60 mg/kg/dia, cada 8 h)",
        "freq": "Cada 4–6 h",
        "note": "BNFC 2020-21 (p. 288)."
      },
      {
        "ind": "Dor pós-operatória — oral",
        "val": "1 mês–11 anos: 20–30 mg/kg dose única (máx. 1 g); depois 15–20 mg/kg",
        "max": "75 mg/kg/dia",
        "freq": "Cada 4–6 h",
        "note": "BNFC 2020-21 (p. 288)."
      },
      {
        "ind": "EV (perfusão em 15 min)",
        "val": "RN ≥ 32 sem: 7,5 mg/kg; RN e criança < 10 kg: 10 mg/kg; 10–50 kg: 15 mg/kg; ≥ 50 kg: 1 g",
        "max": "< 10 kg: 30 mg/kg/dia; 10–50 kg: 60 mg/kg/dia; ≥ 50 kg: 4 g/dia (3 g/dia se factores de risco de hepatotoxicidade)",
        "freq": "RN ≥ 32 sem: cada 8 h; restantes cada 4–6 h",
        "note": "BNFC 2020-21 (p. 288)."
      }
    ],
    "prep": "EV: ver paracetamol_ev (Perfalgan). Oral: suspensão 120 mg/5 ml (lactentes), 250 mg/5 ml (crianças) — agitar bem; medir com seringa oral. Comprimidos 500/1000 mg. Rectal: supositórios 60/125/250/500 mg — absorção mais lenta e variável que oral.",
    "ci": [
      "Insuf. hepática grave",
      "Hipersensibilidade"
    ],
    "alert": [
      "⚠️ Dose total diária NÃO exceder 75 mg/kg/dia (crianças) / 4 g/dia (adolescentes/adultos)",
      "⚠️ Hepatotoxicidade em sobredosagem — antídoto: acetilcisteína",
      "⚠️ Atenção a formulações combinadas (risco sobredosagem inadvertida)",
      "Seguro em asmáticos (ao contrário dos AINEs)"
    ],
    "source": "BNFC 2020-21, Paracetamol (p. 288)"
  },
  {
    "id": "cetorolac",
    "name": "Cetorolac",
    "category": "analgesico",
    "class": "AINE — inibidor não-selectivo COX-1/COX-2 (uso parentérico de curta duração)",
    "brands": "Toradol; ampolas 30 mg/1 ml (também 10 mg/ml)",
    "indication": [
      "Dor pós-operatória moderada a grave — apenas tratamento de curta duração (máx. 2 dias)",
      "Analgesia multimodal poupadora de opióides (Livrinho de Intensivos 2015)"
    ],
    "dose": [
      {
        "ind": "EV — 6 meses–15 anos (dor pós-operatória)",
        "val": "Inicial 0,5–1 mg/kg; depois 0,5 mg/kg",
        "max": "15 mg/dose; 60 mg/dia",
        "freq": "Cada 6 h, se necessário, durante no máximo 2 dias",
        "note": "BNFC 2020-21 (p. 876-877). Não licenciado < 16 anos."
      },
      {
        "ind": "EV ou IM — 16–17 anos, < 50 kg",
        "val": "Inicial 10 mg; depois 10–30 mg",
        "max": "60 mg/dia",
        "freq": "Cada 4–6 h se necessário (pode ser cada 2 h no pós-operatório imediato); máx. 2 dias",
        "note": "BNFC 2020-21."
      },
      {
        "ind": "EV ou IM — 16–17 anos, ≥ 50 kg",
        "val": "Inicial 10 mg; depois 10–30 mg",
        "max": "90 mg/dia",
        "freq": "Cada 4–6 h se necessário; máx. 2 dias",
        "note": "BNFC 2020-21."
      },
      {
        "ind": "Referências do serviço (> 1 mês)",
        "val": "0,5 mg/kg/dose",
        "max": "15 mg/dose; 60 mg/dia",
        "freq": "Cada 6–8 h",
        "note": "Livrinho de Intensivos 2015 (> 1 mês; contra-indicado se hemorragia activa; > 16 anos máx. 30 mg/dose). López-Herce: 0,4–1 mg/kg EV cada 6 h (máx. 15 mg/dose EV, 90 mg/dia). Shann 17.ª ed.: 0,2 mg/kg 6/6 h, ou 0,6 mg/kg 6/6 h (máx. 120 mg/dia) até 5 dias — a dose mais baixa é a que se alinha com o BNFC."
      }
    ],
    "prep": "EV: ampola 30 mg/ml (ou 10 mg/ml). Injecção directa lenta (BNFC: ≥ 15 segundos; Livrinho de Intensivos: em 5 min), diluindo se necessário até 1 mg/ml em SF ou G5% (Livrinho de Intensivos). López-Herce: concentração máxima 30 mg/ml.",
    "ci": [
      "Hemorragia gastrointestinal activa ou antecedentes; úlcera gastrointestinal activa ou antecedentes",
      "Perfuração GI associada a AINE prévio",
      "Perturbações da coagulação, diátese hemorrágica, suspeita ou confirmação de hemorragia cerebrovascular",
      "Pós-operatório de alto risco de hemorragia ou hemóstase incompleta",
      "Desidratação / hipovolemia; insuficiência cardíaca grave",
      "Hipersensibilidade a AAS ou outro AINE (incl. asma, angioedema, urticária ou rinite desencadeados)",
      "Insuficiência hepática (falência hepática)"
    ],
    "alert": [
      "⚠️ Duração máxima 2 dias (BNFC) — nefrotoxicidade e hemorragia aumentam com o tempo",
      "⚠️ Insuficiência renal: evitar se possível ou usar com precaução; evitar se creatinina > 160 µmol/l; máx. 60 mg/dia (BNFC) — monitorizar função renal",
      "⚠️ Corrigir hipovolemia e desidratação antes de administrar",
      "⚠️ Inibição plaquetária e risco hemorrágico — cuidado em associação com anticoagulantes ou antiagregantes",
      "Neonatos: meia-vida prolongada e acumulação provável (BNFC, farmacocinética em AINE); não licenciado em < 16 anos",
      "Asma: pode exacerbar broncospasmo em doentes sensíveis a AINE",
      "Interacções: BNFC 2020-21, Apêndice 1 (AINE)"
    ],
    "source": "BNFC 2020-21, Cetorolac trometamol (p. 876-877) · Livrinho de Intensivos PT 2015 · López-Herce, Tabla de fármacos · Shann Drug Doses 17.ª ed."
  },
  {
      "id": "metamizol",
      "name": "Metamizol (Dipirona)",
      "category": "analgesico",
      "class": "Analgésico não opióide / antipirético — pirazolona (dipirona magnésica)",
      "brands": "Nolotil; ampola 2 g/5 ml (400 mg/ml); supositórios 500 mg (infantil) e 1 g (adulto); cápsulas 575 mg; gotas 500 mg/ml (1 ml = 20 gotas; 1 gota = 25 mg)",
      "indication": [
          "Dor aguda moderada a grave e febre refractária a outros antipiréticos",
          "Analgesia multimodal poupadora de opióides (Livrinho de Intensivos 2015)"
      ],
      "dose": [
          {
              "ind": "EV lento — referência do serviço (Livrinho de Intensivos 2015)",
              "val": "10–15 mg/kg/dose",
              "max": "Adolescente/adulto: 4 g/dia",
              "freq": "Cada 6 h (6–8 h na tabela de analgesia do Livrinho)",
              "note": "Livrinho de Intensivos 2015: volume por faixa etária — 1–3 anos (9–15 kg) 0,2–0,5 ml; 4–6 anos (16–23 kg) 0,3–0,8 ml; 7–9 anos (24–30 kg) 0,4–1 ml; 10–12 anos (31–45 kg) 0,5–1,5 ml; 13–14 anos (46–53 kg) 0,8–1,8 ml; ≥ 15 anos/adultos 1–2 ml (máx. 10 ml/dia) — volumes de ampola 400 mg/ml."
          },
          {
              "ind": "EV ou IM — López-Herce (Nueva tabla de fármacos)",
              "val": "20–40 mg/kg/dose",
              "max": "2 g/dose",
              "freq": "Cada 6 h",
              "note": "López-Herce. DIVERGE do Livrinho (10–15 mg/kg): a dose do Livrinho é 2 a 3 vezes inferior; usar a do protocolo do serviço e confirmar antes de usar o limite superior."
          },
          {
              "ind": "Oral — gotas (López-Herce)",
              "val": "4 meses–4 anos: 2–6 gotas; 5–14 anos: 10–15 gotas",
              "max": "4 doses/dia",
              "freq": "Até 4 vezes/dia",
              "note": "Solução 500 mg/ml: 1 ml = 20 gotas; 1 gota = 25 mg (López-Herce). Tomar com um pouco de água."
          },
          {
              "ind": "Rectal — supositório infantil 500 mg (López-Herce)",
              "val": "Existem supositórios infantis de 500 mg e de adulto de 1 g",
              "max": "—",
              "freq": "—",
              "note": "López-Herce lista as apresentações rectais mas, no extracto consultado, não indica a dose rectal por idade/peso — não consta aqui dose rectal."
          }
      ],
      "prep": "EV: ampola 2 g/5 ml (400 mg/ml). Diluir em G5% ou SF até ≤ 20 mg/ml (Livrinho de Intensivos) e administrar lentamente, em 15 min (Livrinho). López-Herce: IV lento ou perfusão, diluído em SF ou G5%, a administrar em 30 min. Não administrar em bólus rápido (hipotensão).",
      "ci": [
          "Antecedente de anafilaxia ou agranulocitose com metamizol (efeitos adversos descritos em López-Herce)"
      ],
      "alert": [
          "⚠️ Agranulocitose — efeito adverso grave descrito (López-Herce): suspender se febre inesperada, mucosite ou infecção sem causa; hemograma se uso prolongado",
          "⚠️ Hipotensão com administração rápida — administrar em 15–30 min e vigiar TA, sobretudo em choque/hipovolemia",
          "⚠️ Anafilaxia e reacções cutâneas — efeitos adversos descritos (López-Herce)",
          "⚠️ As duas fontes divergem na dose EV (10–15 vs 20–40 mg/kg); ver notas de dose",
          "Não consta do BNFC 2020-21, Nelson 2020 nem Shann 17.ª ed.; fontes: Livrinho de Intensivos 2015 e López-Herce",
          "Ajuste renal: a tabela de ajuste na IR do HFF indica «sem informação»"
      ],
      "source": "Livrinho de Intensivos PT 2015 (Sedoanalgesia) · López-Herce, Nueva tabla de fármacos",
      "review": [
          "Sem BNFC 2020-21, Nelson 2020 nem Shann 17.ª ed. — contra-indicações e restrições por idade (p. ex. lactentes pequenos) não constam das fontes disponíveis; confirmar no RCM do Nolotil antes de uso em lactentes",
          "Divergência de dose EV entre Livrinho (10–15 mg/kg) e López-Herce (20–40 mg/kg): por confirmar com o protocolo do serviço",
          "Dose rectal por idade/peso não verificada nas fontes disponíveis"
      ]
  },
  {
    "id": "ibuprofeno",
    "name": "Ibuprofeno",
    "category": "analgesico",
    "class": "AINE — inibidor não-selectivo COX-1/COX-2",
    "brands": "Brufen; Nurofen",
    "indication": [
      "Analgesia ligeira-moderada",
      "Febre (alternativa ao paracetamol)",
      "Dor inflamatória / pós-operatória",
      "Encerramento do canal arterial (ibuprofeno EV — RN)",
      "Encerramento farmacológico do canal arterial persistente hemodinamicamente significativo no prematuro",
      "Alternativa preferida à indometacina pelo menor efeito na perfusão renal e mesentérica",
      "Encerramento do canal arterial persistente hemodinamicamente significativo em prematuro",
      "Alternativa à indometacina quando indometacina não disponível"
    ],
    "dose": [
      {
        "ind": "Analgesia / antipirético — oral",
        "val": "1–2 meses: 5 mg/kg; 3–5 meses: 50 mg; 6–11 meses: 50 mg; 1–3 anos: 100 mg; 4–6 anos: 150 mg; 7–9 anos: 200 mg; 10–11 anos: 300 mg; 12–17 anos: 300–400 mg",
        "max": "30 mg/kg/dia (máx. 2,4 g/dia); 12–17 anos até 600 mg 4×/dia",
        "freq": "3–4×/dia (1–2 meses: 3–4×/dia; 3 meses–11 anos: 3×/dia)",
        "note": "BNFC 2020-21 (p. 707). Fora de licença < 3 meses ou < 5 kg."
      },
      {
        "ind": "Canal arterial — EV (RN)",
        "val": "10 mg/kg → 5 mg/kg → 5 mg/kg",
        "max": "—",
        "freq": "3 doses em 24h intervalos",
        "note": "Usar formulação EV específica para RN"
      },
      {
        "ind": "Neonatal — PCA — EV (1º ciclo)",
        "val": "10 mg/kg → 5 mg/kg → 5 mg/kg",
        "max": "—",
        "freq": "3 doses com intervalos de 24h",
        "note": "Infusão em 15 min. 2º ciclo possível se sem encerramento"
      },
      {
        "ind": "Neonatal — Oral (off-label, alternativa)",
        "val": "10 mg/kg → 5 mg/kg → 5 mg/kg",
        "max": "—",
        "freq": "cada 24h × 3 doses",
        "note": "Evidência crescente de eficácia similar ao EV"
      },
      {
        "ind": "Neonatal — Encerramento PCA",
        "val": "Dia 1: 10 mg/kg EV; Dias 2–3: 5 mg/kg EV",
        "max": "—",
        "freq": "1 dose/dia × 3 dias (intervalo 24h entre doses)",
        "note": "Eficácia semelhante à indometacina com menor efeito na perfusão cerebral e renal (Ohlsson A et al. Cochrane 2020). Segundo ciclo possível se ecocardiograma confirmar PCA persistente"
      }
    ],
    "prep": "Oral: suspensão 20 mg/ml (100 mg/5 ml) — agitar antes. Comprimidos 200/400/600 mg. Tomar SEMPRE com alimentos ou leite (reduz irritação gástrica). EV (Caldolor, quando disponível): diluir em SF para ≤ 4 mg/ml; infusão 30 min. PCA neonatal (Pedea): ver ficha específica. Fonte: NHS Medusa 2024.",
    "ci": [
      "< 3 meses ou < 5–6 kg",
      "Asma induzida por AINEs",
      "Insuf. renal",
      "Úlcera péptica activa",
      "Desidratação (risco IRA)",
      "Creatinina > 1,8 mg/dL",
      "Débito urinário < 1 ml/kg/hora nas 6h precedentes",
      "Trombocitopenia grave (< 60 000/mcL)",
      "NEC confirmada/suspeita",
      "Hiperbilirrubinemia significativa (desloca bilirrubina da albumina)",
      "Hemorragia activa (especialmente IVH grau III-IV)",
      "Trombocitopenia < 60.000/μL",
      "Insuficiência renal (creatinina > 140 μmol/L)",
      "Malformações congenitas dependentes de PCA (coarctação grave, TGA com septo intacto)"
    ],
    "alert": [
      "⚠️ NÃO usar em doentes desidratados ou hipovolémicos — IRA",
      "⚠️ NÃO usar em varicela (síndrome de fasciíte necrotizante descrita)",
      "⚠️ Sangramento GI — usar protecção gástrica se uso prolongado",
      "⚠️ Altera função plaquetar — evitar perioperatório",
      "⚠️ Nefrotoxicidade — menos que indometacina mas monitorizar diurese e creatinina",
      "⚠️ Hipertensão pulmonar (risco teórico — vigiar SpO2)",
      "⚠️ Hiperbilirrubinemia — evitar se bilirrubina próxima do limiar de exsanguinotransfusão",
      "Meta-análise Cochrane 2015: eficácia similar à indometacina, melhor perfil renal",
      "⚠️ Verificar eco cardíaco antes e após tratamento",
      "⚠️ Oligúria durante tratamento — monitorizar débito urinário e creatinina",
      "⚠️ Não usar com indometacina (sem evidência de benefício adicional, toxicidade aumentada)",
      "Hiperbilirrubinemia — ibuprofeno compete com bilirrubina na albumina (monitorizar bili)",
      "NEC: monitorizar achados abdominais durante tratamento"
    ],
    "source": "BNFC 2020-21, Ibuprofen (p. 707: fecho do canal arterial no RN 10 mg/kg, depois 5 mg/kg cada 24 h × 2; analgesia oral)"
  },
  {
    "id": "naloxona",
    "name": "Naloxona",
    "category": "analgesico",
    "class": "Antagonista opioide — competitivo receptores µ, κ, δ",
    "brands": "Narcan 0,4 mg/ml; 1 mg/ml",
    "indication": [
      "Reversão de depressão respiratória por opioides",
      "Intoxicação por opioides",
      "Apneia neonatal por opioides maternos",
      "Depressão respiratória por opioides — emergência",
      "Coma/inconsciência por intoxicação opioide",
      "Apneia neonatal por opioides maternos intraparto",
      "Prurido refractário e retenção urinária por opioides (doses baixas)"
    ],
    "dose": [
      {
        "ind": "Intoxicação por opioides — EV (RN e 1 mês–11 anos)",
        "val": "100 mcg/kg",
        "max": "2 mg/dose",
        "freq": "Repetir cada 1 min se sem resposta, até máx. 2 mg; depois rever diagnóstico",
        "note": "BNFC 2020-21 (p. 901). Perfusão se recorrência: ~60% da dose de reversão por hora. Shann (esquema titulado, menos agressivo): 0,01 mg/kg EV cada 2 min (cada 15 min se IM/SC), até 4 doses; depois perfusão 0,01 mg/kg/h."
      },
      {
        "ind": "Intoxicação por opioides — 12–17 anos",
        "val": "400 mcg; depois 800 mcg (até 2 doses, 1 min); depois 2 mg",
        "max": "4 mg/dose em intoxicação grave",
        "freq": "Intervalos de 1 min; rever diagnóstico",
        "note": "BNFC 2020-21 (p. 901). IM/SC só se EV inviável. Intranasal 14–17 anos: 1,8 mg numa narina, repetir às 2–3 min."
      },
      {
        "ind": "Depressão respiratória pós-operatória por opioide — EV",
        "val": "1 mcg/kg",
        "max": "—",
        "freq": "Repetir cada 2–3 min se necessário",
        "note": "BNFC 2020-21 (p. 901), RN e 1 mês–11 anos. 12–17 anos: 100–200 mcg. Shann: 0,002 mg/kg/dose."
      },
      {
        "ind": "RN — depressão por opioide administrado à mãe no parto",
        "val": "IM: 200 mcg ou 60 mcg/kg (dose única ao nascer); EV/SC: 10 mcg/kg",
        "max": "—",
        "freq": "EV/SC: repetir cada 2–3 min se necessário",
        "note": "BNFC 2020-21 (p. 901). Garantir ventilação eficaz antes."
      }
    ],
    "prep": "EV urgência: diluir 0,4 mg em 10 ml SF (0,04 mg/ml) para titulação precisa. Bólus em 15 seg; repetir q2–3 min. Perfusão: 0,4–1 mg em 100 ml SF. IM/SC: usar 0,4 mg/ml não diluído. Intranasal: atomizador MAD — usar solução concentrada (1 mg/ml, máx 0,3 ml/narina, atomizar). Fonte: PALS AHA 2020.",
    "ci": [
      "NÃO há contra-indicações absolutas em emergência",
      "Hipersensibilidade à naloxona",
      "Cautela em dependentes de opioides (precipita abstinência aguda grave)"
    ],
    "alert": [
      "⚠️ Semi-vida 30–80 min — MAIS CURTA que a maioria dos opioides. Risco de re-sedação",
      "⚠️ Em dependentes crónicos: síndrome abstinência aguda grave (convulsões, EAP, morte)",
      "⚠️ Edema pulmonar agudo após reversão brusca",
      "Objectivo: ventilação adequada, NÃO analgesia zero",
      "Observação mínima 4h após última dose de naloxona",
      "⚠️ Semi-vida 60–90 min — mais curta que maioria dos opioides; ressedação frequente, especialmente com metadona ou fentanil LP",
      "⚠️ Reversão demasiado rápida/dose excessiva: dor aguda, hipertensão, edema pulmonar, arritmias, PCR (descrito em adultos)",
      "⚠️ NÃO administrar a RN de mãe em programa de metadona — abstinência neonatal grave",
      "Titular para manter FR > 8/min e SpO2 > 94% — não para acordar completamente",
      "Alternativa à naloxona em prurido opioide: doses muito baixas 0,5–2 μg/kg/h"
    ],
    "source": "BNFC 2020-21, Naloxone hydrochloride (p. 901); Shann Drug Doses (Naloxone)"
  },
  {
    "id": "tramadol",
    "name": "Tramadol",
    "category": "analgesico",
    "class": "Opioide fraco + inibidor recaptação serotonina/noradrenalina",
    "brands": "Tramal 50/100 mg caps.; 100 mg/2 ml EV; gotas 100 mg/ml",
    "indication": [
      "Dor moderada a intensa (não controlada com paracetamol/ibuprofeno)",
      "Analgesia pós-operatória",
      "Dor neuropática (adjuvante)"
    ],
    "dose": [
      {
        "ind": "Dor moderada a grave — oral/EV/IM/SC (12–17 anos)",
        "val": "50–100 mg",
        "max": "400 mg/24 h",
        "freq": "Cada 4–6 h (EV em 2–3 min); oral dose inicial 100 mg",
        "note": "BNFC 2020-21 (p. 305). Sem dose pediátrica < 12 anos no BNFC 2020-21."
      },
      {
        "ind": "Dor pós-operatória — EV (12–17 anos)",
        "val": "Inicial 100 mg; depois 50 mg cada 10–20 min se necessário (máx. 250 mg na 1.ª hora); depois 50–100 mg",
        "max": "400 mg/24 h",
        "freq": "Depois cada 4–6 h",
        "note": "BNFC 2020-21 (p. 305)."
      }
    ],
    "prep": "EV: diluir em SF ou SG5% (50–100 ml). Administrar LENTAMENTE em 15–20 min (bólus rápido causa náuseas, tonturas, convulsões). Concentração máxima EV: 50 mg/ml não diluído para IM/SC; ≤ 4 mg/ml para infusão EV. Oral: gotas 100 mg/ml (1 gota = 2,5 mg); cápsulas 50 mg. Fonte: NHS Medusa 2024.",
    "ci": [
      "< 12 anos (EMA 2019)",
      "Epilepsia não controlada",
      "Uso com IMAOs",
      "Insuf. respiratória grave"
    ],
    "alert": [
      "⛔ NÃO usar < 12 anos (risco convulsões e depressão respiratória — EMA proibiu em 2019)",
      "⛔ Evitar em amigdalectomia/adenoidectomia em crianças (mortes relatadas)",
      "⚠️ Convulsões (abaixa limiar)",
      "⚠️ Síndrome serotoninérgica com SSRIs/IMAOs",
      "Náuseas e vómitos frequentes"
    ],
    "source": "BNFC 2020-21, Tramadol hydrochloride (p. 305)"
  },
  {
    "id": "pregabalina",
    "name": "Pregabalina",
    "category": "analgesico",
    "src": "added",
    "class": "Análogo do GABA — ligação subunidade α2δ canais Ca2+ voltagem-dependentes",
    "brands": "Lyrica caps. 25/50/75/100/150/200/300 mg; sol. oral 20 mg/ml",
    "indication": [
      "Dor neuropática (≥ 18 anos aprovado; off-label pediátrico)",
      "Epilepsia focal refractária (adjuvante ≥ 7 anos)",
      "Dor crónica musculoesquelética",
      "Ansiedade generalizada (adulto)"
    ],
    "dose": [
      {
        "ind": "Epilepsia focal (≥ 7 anos)",
        "val": "2,5 mg/kg/dia → alvo 10–14 mg/kg/dia",
        "max": "600 mg/dia",
        "freq": "2–3 doses/dia",
        "note": ""
      },
      {
        "ind": "Dor neuropática (adulto)",
        "val": "75 mg × 2/dia → 150–300 mg × 2/dia",
        "max": "600 mg/dia",
        "freq": "2–3 doses/dia",
        "note": ""
      }
    ],
    "prep": "Oral: cápsulas 25/50/75/100/150/200/300 mg — podem ser abertas e conteúdo misturado em água ou sumo. Solução oral 20 mg/ml. Tomar com ou sem alimentos.",
    "ci": [
      "Hipersensibilidade"
    ],
    "alert": [
      "⚠️ Sedação e tonturas (especialmente início do tratamento)",
      "⚠️ Ganho de peso e edema periférico",
      "⚠️ Dependência e síndrome de abstinência — não suspender abruptamente",
      "⚠️ Potencial de abuso (substância controlada em alguns países)",
      "Ajuste renal obrigatório"
    ],
    "source": "Lyrica SmPC 2023",
    "review": ["Sem monografia no BNFC 2020-21; citação «BNF for Children 2023-24» removida por não ser verificável. Shann só refere dose de adulto. Dose pediátrica em epilepsia da ficha por confirmar no RCM (indicação pediátrica não licenciada na UE)."]

  },
  {
    "id": "gabapentina",
    "name": "Gabapentina",
    "category": "analgesico",
    "src": "added",
    "class": "Análogo GABA — ligação α2δ canais Ca2+ (antiepiléptico + analgésico neuropático)",
    "brands": "Neurontin caps. 100/300/400 mg; sol. oral 50 mg/ml",
    "indication": [
      "Dor neuropática (pediátrico — off-label comum)",
      "Epilepsia focal refractária (adjuvante ≥ 3 anos)",
      "Dor crónica musculoesquelética",
      "Síndrome de abstinência opioide (adjuvante)"
    ],
    "dose": [
      {
        "ind": "Epilepsia — dose inicial (≥ 3 anos)",
        "val": "10–15 mg/kg/dia",
        "max": "—",
        "freq": "3 doses/dia; aumentar ao longo de 3 dias",
        "note": ""
      },
      {
        "ind": "Epilepsia — dose alvo",
        "val": "25–40 mg/kg/dia (< 5 anos); 25–35 mg/kg/dia (≥ 5 anos)",
        "max": "3600 mg/dia (adulto)",
        "freq": "3 doses/dia",
        "note": ""
      },
      {
        "ind": "Dor neuropática (off-label)",
        "val": "5 mg/kg ao deitar (dia 1) → 5 mg/kg 2×/dia (dia 2) → 5 mg/kg 3×/dia",
        "max": "—",
        "freq": "3 doses/dia; titular pela resposta e tolerância",
        "note": ""
      }
    ],
    "prep": "Oral: cápsulas 100/300/400 mg — podem ser abertas e conteúdo misturado em sumo ou alimento mole. Solução oral 50 mg/ml (extemporânea ou importada). Tomar com ou sem alimentos (com alimentos reduz variabilidade de absorção).",
    "ci": [
      "Hipersensibilidade"
    ],
    "alert": [
      "⚠️ Sedação e tonturas (frequentes no início — transitórias)",
      "⚠️ Ataxia em crianças pequenas",
      "⚠️ Ajuste renal obrigatório (excreção renal exclusiva)",
      "⚠️ Não suspender abruptamente (convulsões de rebote)",
      "Sem indução enzimática — poucas interacções"
    ],
    "source": "Harriet Lane 23rd Ed",
    "review": ["O texto do BNFC 2020-21 sobre gabapentina estava cortado (2–5 anos: 10 mg/kg no dia 1, 10 mg/kg 2×/dia no dia 2, 10 mg/kg 3×/dia no dia 3). As restantes doses não foram verificadas contra o BNFC."]

  },
  {
    "id": "amitriptilina_pain",
    "name": "Amitriptilina (dor neuropática)",
    "category": "analgesico",
    "src": "original",
    "class": "Antidepressivo tricíclico — analgésico neuropático (independente do efeito antidepressivo)",
    "brands": "Tryptizol comp. 10/25/50/75 mg",
    "indication": [
      "Dor neuropática crónica (cefaleia tensional, neuropatia, fibromialgia)",
      "Profilaxia enxaqueca (> 6 anos)",
      "Enurese nocturna (> 6 anos — 2ª linha)",
      "Depressão (adolescente — raramente 1ª linha)"
    ],
    "dose": [
      {
        "ind": "Dor neuropática — oral, 2–11 anos",
        "val": "Inicial 200–500 mcg/kg 1×/dia à noite; aumentar se necessário (máx. 1 mg/kg 2×/dia, sob aconselhamento especializado)",
        "max": "10 mg/dose inicial",
        "freq": "1×/dia à noite",
        "note": "BNFC 2020-21 (p. 255)."
      },
      {
        "ind": "Dor neuropática — oral, 12–17 anos",
        "val": "Inicial 10 mg 1×/dia à noite; aumentar gradualmente até 75 mg/dia",
        "max": "75 mg/dia (doses superiores sob aconselhamento especializado)",
        "freq": "1×/dia à noite",
        "note": "BNFC 2020-21 (p. 255)."
      }
    ],
    "prep": "Oral: comprimidos 10/25/50 mg — podem ser triturados. Solução extemporânea 5 mg/5 ml estável 14 dias a 4°C. Tomar ao deitar (sedação máxima nocturna). Inicio com dose baixa e titular semanalmente (2–4 semanas para efeito analgésico).",
    "ci": [
      "< 6 anos",
      "Arritmia cardíaca / QTc prolongado",
      "IAM recente",
      "Uso com IMAOs"
    ],
    "alert": [
      "⚠️ CARDIOTÓXICO — prolongamento QTc e PR. ECG de base obrigatório",
      "⚠️ Efeitos anticolinérgicos: xerostomia, obstipação, retenção urinária, visão turva",
      "⚠️ Sedação (pode ser vantajosa quando tomado ao deitar)",
      "⚠️ Overdose: arritmias fatais — guardar fora do alcance de crianças",
      "⚠️ Não suspender abruptamente"
    ],
    "source": "BNFC 2020-21, Amitriptyline hydrochloride (p. 255); Formulário de Pediatria 3ª Ed.",
    "review": ["Removidas por não terem sido verificadas no BNFC 2020-21: profilaxia de enxaqueca (0,1–0,5 mg/kg) e enurese noturna (10–20 mg). Monitorizar QTc em doses altas."]
  
  },
  {
    "id": "clonidina",
    "name": "Clonidina",
    "category": "sedacao",
    "src": "added",
    "class": "Agonista α2-adrenérgico central — sedativo, analgésico, antihipertensor",
    "brands": "Catapressan comp. 0,1/0,15/0,3 mg; EV 0,15 mg/ml; adesivo TTS",
    "indication": [
      "Sedação em UCIP (adjuvante — poupadora de opioides/BZD)",
      "Desmame de opioides (atenua síndrome de abstinência)",
      "Hipertensão arterial refractária",
      "PHDA (off-label — quando estimulantes contra-indicados)",
      "Analgesia adjuvante pós-operatória"
    ],
    "dose": [
      {
        "ind": "Sedação UCIP — oral/SNG",
        "val": "1–5 mcg/kg/dose oral",
        "max": "150 mcg/dose",
        "freq": "cada 6–8h",
        "note": "Útil em desmame de sedação (associada a dexmedetomidina)"
      },
      {
        "ind": "Desmame opioides — oral",
        "val": "1–5 mcg/kg/dose",
        "max": "150 mcg/dose",
        "freq": "cada 6h; reduzir gradualmente",
        "note": ""
      },
      {
        "ind": "PHDA — oral (off-label)",
        "val": "25–50 mcg ao deitar → até 3–5 mcg/kg/dia",
        "max": "400 mcg/dia",
        "freq": "2–4 doses/dia",
        "note": ""
      },
      {
        "ind": "Hipertensão grave — EV lenta (2–17 anos)",
        "val": "2–6 mcg/kg",
        "max": "300 mcg/dose",
        "freq": "Dose única",
        "note": "BNFC 2020-21 (p. 108). Oral: 0,5–1 mcg/kg 3×/dia, até 25 mcg/kg/dia (máx. 1,2 mg/dia)."
      }
    ],
    "prep": "EV: diluir em SF para concentração 15–45 μg/ml. Infusão em 10–15 min (bólus rápido → HTA paradoxal transitória por estimulação α1 periférica antes do efeito central). Perfusão: 150 μg em 50 ml SF (3 μg/ml). Oral: comprimidos 25/100/150 μg; solução extemporânea 5 μg/ml. Patch transdérmico (TTS): para desmame lento. Fonte: NHS Medusa 2024.",
    "ci": [
      "Bradicardia sinusal grave",
      "Bloqueio AV 2º/3º grau",
      "Depressão grave"
    ],
    "alert": [
      "⚠️ Bradicardia e hipotensão — monitorizar FC e TA",
      "⚠️ HTA de rebote se suspensão abrupta — desmame gradual obrigatório",
      "⚠️ Sedação e xerostomia",
      "Útil na transição dexmedetomidina EV → clonidina oral",
      "Antídoto: atropina para bradicardia"
    ],
    "source": "BNFC 2020-21, Clonidine hydrochloride (p. 108: hipertensão); sedação/desmame: ESICM 2018 (por confirmar)",
    "review": ["Doses de sedação em UCI e desmame de opioides não constam do BNFC 2020-21: por confirmar em fonte primária."]
  
  },
  {
    "id": "remifentanil",
    "name": "Remifentanil",
    "category": "sedacao",
    "class": "Opioide ultra-curta duração — agonista μ; hidrólise por esterases plasmáticas",
    "brands": "Ultiva — frascos 1 mg, 2 mg, 5 mg pó liofilizado",
    "indication": [
      "Analgesia/sedação em doente ventilado UCIP — quando titulação rápida necessária",
      "Procedimentos dolorosos de curta duração (PICC, drenagem, penso)",
      "Analgesia intraoperatória com desmame rápido planeado",
      "Ventilação com necessidade de acordar rápido (desmame diário)"
    ],
    "dose": [
      {
        "ind": "Analgesia/sedação ventilado UCIP",
        "val": "0,05–0,4 μg/kg/min EV perfusão",
        "max": "1,3 μg/kg/min",
        "freq": "Perfusão contínua; titular por resposta a cada 2–5 min",
        "note": "Offset em 3–5 min após paragem — ideal para avaliações neurológicas frequentes"
      },
      {
        "ind": "Procedimento curto",
        "val": "0,1–0,5 μg/kg/min",
        "max": "—",
        "freq": "Duração do procedimento + 5 min; paragem imediata no fim",
        "note": "Associar midazolam se sedação também necessária (remifentanil é apenas analgésico)"
      }
    ],
    "prep": "EV: reconstituir liofilizado com SWFI; diluir em SF ou SG5% para 20–250 μg/ml. Concentração UCIP habitual: 20–50 μg/ml. Via central ou periférica de grande calibre (metabolismo ubíquo — sem risco acumulação). ⚠️ NÃO administrar em bólus rápido (rigidez torácica). Sem efeito memória — paragem imediata elimina fármaco em 3–5 min. Fonte: NHS Medusa 2024.",
    "ci": [
      "Administração peridural ou intratecal (contém glicina — neurotóxico)",
      "Sem suporte ventilatório disponível"
    ],
    "alert": [
      "⚠️ Hiperalgesia induzida por opioides (OIH) com uso prolongado ou doses altas — associar adjuvantes (ketamina, AINEs)",
      "⚠️ Paragem abrupta: retorno imediato de dor — planear analgesia de transição antes de parar",
      "⚠️ Rigidez torácica com bólus — evitar administração em bólus rápido",
      "⚠️ Náuseas e bradipneia — dose-dependentes",
      "Sem acumulação em IR, IH ou RN — metabolismo independente de órgãos",
      "Não substitui sedação — associar midazolam ou propofol"
    ],
    "source": "BNF for Children 2020-21, Remifentanil (p. 878); Shann F. Drug Doses"
  },
  {
    "id": "cisatracurio",
    "name": "Cisatracúrio",
    "category": "sedacao",
    "class": "Bloqueador neuromuscular não despolarizante — eliminação de Hofmann",
    "brands": "Nimbex — ampolas 5 mg/2,5 ml (2 mg/ml); 10 mg/5 ml",
    "indication": [
      "Relaxamento neuromuscular em doente ventilado — quando rocu/vecurônio inadequados",
      "ARDS grave — protocolo de bloqueio neuromuscular precoce (ACURASYS, ROSE trial)",
      "Hipertensão intracraniana — redução de pressão abdominal/torácica",
      "Termogenesis controlada — shivering pós-PCR"
    ],
    "dose": [
      {
        "ind": "Intubação",
        "val": "0,15–0,2 mg/kg EV",
        "max": "—",
        "freq": "Dose única",
        "note": "Onset mais lento que rocurônio (3–5 min vs 60–90 seg)"
      },
      {
        "ind": "Perfusão contínua UCIP",
        "val": "0,06–0,12 mg/kg/h EV",
        "max": "—",
        "freq": "Perfusão contínua; titular por TOF (Train-of-Four)",
        "note": "Alvo: 1–2 twitch em TOF (2/4 respostas). ARDS grave: 48h conforme ACURASYS"
      }
    ],
    "prep": "EV bólus: administrar não diluído (2 mg/ml) ou diluir em SF/SG5%. Perfusão: diluir em SF, SG5% ou LR para 0,1–2 mg/ml. Refrigerar 2–8°C; estável 24h à T ambiente após abertura (proteger da luz). ⚠️ Incompatível com heparina, furosemida, ceftriaxona na mesma linha. Reversão: espontânea (Hofmann) — sugammadex NÃO reverte. Fonte: Trissel's 2023.",
    "ci": [
      "Miastenia gravis ou síndrome miasténico (hipersensibilidade extrema)"
    ],
    "alert": [
      "⚠️ NUNCA usar sem sedação e analgesia adequadas — paralisia consciente é tortura",
      "⚠️ Monitorização TOF obrigatória em perfusão contínua",
      "⚠️ ROSE trial (2019): bloqueio neuromuscular precoce em ARDS moderado-grave não reduziu mortalidade vs sedação profunda — usar criteriosamente",
      "Vantagem: eliminação de Hofmann — independente de fígado e rins (ideal em falência orgânica)",
      "Sugammadex NÃO reverte cisatracúrio (apenas rocurônio/vecurônio) — reversão espontânea ou neostigmina"
    ],
    "source": "BNF for Children 2020-21, Cisatracurium (p. 873)"
  },
  {
    "id": "metadona_desmame",
    "name": "Metadona (Desmame de Opioides)",
    "category": "sedacao",
    "class": "Opioide — agonista μ de longa duração; antagonista NMDA",
    "brands": "Metadona Generis — comp 5/10/40 mg; solução 1 mg/ml",
    "indication": [
      "Desmame de opioides em UCIP (fentanil, morfina, remifentanil) — prevenção síndrome abstinência",
      "Dor crónica intractável — rotação de opioides",
      "Síndrome de abstinência neonatal — protocolo específico"
    ],
    "dose": [
      {
        "ind": "Síndrome de abstinência opioide neonatal — oral",
        "val": "Inicial 100 mcg/kg; aumentar 50 mcg/kg a cada 6 h até controlo dos sintomas; manutenção: dose diária total dividida em 2 tomas",
        "max": "—",
        "freq": "A cada 6 h na titulação; 2×/dia na manutenção",
        "note": "BNFC 2020-21 (p. 317). Seguir protocolo local."
      }
    ],
    "prep": "Oral: solução 1 mg/ml (medir com seringa oral graduada de 1 ml para doses pediátricas pequenas). Comprimidos 5/10 mg — esmagar e dissolver em 10 ml água. EV (off-label): diluir em SG5% (não SF — precipita); administrar lentamente 2–3 min. ⚠️ QTc — ECG obrigatório antes e 48h após início. Fonte: NHS Medusa 2024.",
    "ci": [
      "Prolongamento QT (QTc > 500 ms)",
      "IMAOs",
      "Hipersensibilidade"
    ],
    "alert": [
      "⚠️ QT prolongado — ECG antes e 48h após início; dose-dependente; monitorizar electrólitos",
      "⚠️ Semivida muito variável (12–50h) — risco de acumulação insidiosa; sedação tardia",
      "⚠️ Interacções múltiplas: fluconazol, eritromicina, amiodarona aumentam QT + níveis metadona",
      "⚠️ Equação de conversão de opioides complexa — verificar sempre com farmácia clínica",
      "Abstinência após paragem abrupta: aguarda 24–72h (semivida longa) — mais gradual que morfina"
    ],
    "source": "BNFC 2020-21, Methadone hydrochloride (p. 317); Berde CB et al. NEJM 2019; Franck LS et al. Ped Crit Care Med",
    "review": ["A conversão EV→oral para desmame na UCIP (0,1–0,15 mg/kg/dose a cada 12–24 h) não consta do BNFC 2020-21; removida da secção de doses. A ficha anterior usava 0,05–0,1 mg/kg/dose na abstinência neonatal."]
  
  },
  {
    "id": "hidrato_cloral",
    "name": "Hidrato de Cloral",
    "category": "sedacao",
    "class": "Hipnótico-sedativo — depressor SNC (mecanismo GABA)",
    "brands": "Hidrato de Cloral — solução oral/rectal 500 mg/5 ml (100 mg/ml) — preparação magistral",
    "indication": [
      "Sedação para procedimentos diagnósticos não dolorosos (TC, RMN, EEG, ecocardiograma)",
      "Alternativa ao midazolam em procedimentos de curta duração sem acesso IV",
      "Sobretudo em lactentes 1–24 meses"
    ],
    "dose": [
      {
        "ind": "Sedação para procedimentos indolores — oral/rectal",
        "val": "RN e 1 mês–11 anos: 30–50 mg/kg; 12–17 anos: 1–2 g",
        "max": "1 g/dose (até 100 mg/kg, máx. 2 g, com monitorização respiratória)",
        "freq": "Dose única 45–60 min antes do procedimento",
        "note": "BNFC 2020-21 (p. 311). Via rectal só se a oral não for possível."
      }
    ],
    "prep": "Oral: solução 100 mg/ml — misturar em sumo açucarado para mascarar sabor amargo. Rectal: mesma solução administrada com seringa oral. Medir com seringa oral graduada. Refrigerar após abertura (prazo curto — verificar com farmácia). ⚠️ Monitorização contínua SpO2 e FC obrigatória durante sedação. Fonte: NHS Medusa 2024.",
    "ci": [
      "Cardiopatia grave (sensibilização miocárdica)",
      "Insuf. hepática grave (metabolização deficiente)",
      "Apneia do sono / via aérea comprometida",
      "Porfíria"
    ],
    "alert": [
      "⚠️ Depressão respiratória — monitorização contínua SpO2 e FC obrigatória; suporte disponível",
      "⚠️ Arritmias cardíacas — sensibiliza miocárdio a catecolaminas (evitar em cardiopatia)",
      "⚠️ Metabolito activo (tricloroetanol) acumula em neonatos e IH — evitar < 1 mês",
      "Disponibilidade limitada — formulação magistral; verificar estabilidade (prazo curto)",
      "EMA/FDA: uso restrito pelas preocupações genotóxicas — preferir alternativas quando possível"
    ],
    "source": "BNFC 2020-21, Chloral hydrate (p. 311)"
  },
{
    "id": "paracetamol_ev",
    "name": "Paracetamol EV",
    "category": "sedacao",
    "class": "Analgésico e antipirético — inibidor COX-3 central / modulação endocanabinoide",
    "brands": "Perfalgan — frascos 1 g/100 ml (10 mg/ml); 500 mg/50 ml",
    "indication": [
      "Analgesia pós-operatória — 1ª linha não-opioide",
      "Febre em doente que não tolera via oral",
      "Analgesia multimodal UCIP — redução de consumo de opioides",
      "Dor leve a moderada quando via oral impossível",
      "Pré-medicação analgésica para procedimentos"
    ],
    "dose": [
      {
        "ind": "EV — criança 10–50 kg",
        "val": "15 mg/kg em 15 min",
        "max": "60 mg/kg/dia",
        "freq": "Cada 4–6 h",
        "note": "BNFC 2020-21 (p. 288). ≥ 50 kg: 1 g/dose, máx. 4 g/dia (3 g/dia se risco de hepatotoxicidade)."
      },
      {
        "ind": "EV — RN e criança < 10 kg",
        "val": "10 mg/kg em 15 min",
        "max": "30 mg/kg/dia",
        "freq": "Cada 4–6 h",
        "note": "BNFC 2020-21 (p. 288). RN ≥ 32 sem IGc: 7,5 mg/kg cada 8 h."
      }
    ],
    "prep": "EV: frascos 10 mg/ml (Perfalgan 100 ml ou 50 ml) prontos a usar — NÃO diluir adicionalmente. Administrar em 15 min. Para < 10 kg: retirar volume calculado do frasco para seringa; administrar da seringa. ⚠️ Verificar peso e dose — dose pediátrica é 15 mg/kg; neonatos 7,5–10 mg/kg. Estabilidade após abertura: 6h. Fonte: NHS Medusa 2024.",
    "ci": [
      "Insuficiência hepática grave (necrose hepática dose-dependente)",
      "Hipersensibilidade ao paracetamol",
      "Deficiência de glicose-6-fosfato desidrogenase severa (relativa)"
    ],
    "alert": [
      "⚠️ Hepatotoxicidade por sobredose — dose tóxica > 150 mg/kg aguda; antídoto: N-acetilcisteína EV",
      "⚠️ Verificar TODOS os fármacos concomitantes com paracetamol — sobredose inadvertida frequente em UCIP",
      "⚠️ Reduzir dose e intervalo em insuf. hepática ou desnutrição grave (depleção glutatião)",
      "Efeito opioide-poupador documentado — reduz consumo de morfina 20–30% em pós-operatório",
      "Sem efeito anti-inflamatório clinicamente relevante — para inflamação usar AINE"
    ],
    "source": "BNFC 2020-21, Paracetamol (p. 288)"
  },
  {
    "id": "succinilcolina",
    "name": "Succinilcolina (Suxametônio)",
    "category": "sedacao",
    "class": "Bloqueador neuromuscular despolarizante — agonista receptor nicotínico",
    "brands": "Anectine — ampolas 200 mg/10 ml (20 mg/ml); 500 mg/10 ml",
    "indication": [
      "ISR — quando necessidade de bloqueio ultrarrápido (< 60 seg) com recuperação rápida (< 10 min)",
      "Laringoespasmo grave refractário a aprofundamento anestésico",
      "Intubação de emergência em estômago cheio",
      "Quando rocurônio + sugammadex não disponíveis"
    ],
    "dose": [
      {
        "ind": "Bloqueio neuromuscular curto — EV",
        "val": "RN e 1–11 meses: 2 mg/kg; 1–17 anos: 1 mg/kg",
        "max": "—",
        "freq": "Dose única (5–10 min de bloqueio)",
        "note": "BNFC 2020-21 (p. 872)."
      },
      {
        "ind": "Sem acesso EV — IM",
        "val": "RN: até 4 mg/kg; 1–11 meses: até 5 mg/kg; 1–11 anos: até 4 mg/kg",
        "max": "150 mg/dose",
        "freq": "Dose única (10–30 min de bloqueio)",
        "note": "BNFC 2020-21 (p. 872). Início em 2–3 min."
      }
    ],
    "prep": "EV: administrar NÃO DILUÍDO (20 mg/ml) em bólus rápido < 10 segundos. IM emergência (sem acesso EV): injecção profunda no músculo vasto lateral, concentração 20 mg/ml. Refrigerar 2–8°C; estável 2 semanas à T ambiente. ⚠️ Pré-medicar com atropina 0,02 mg/kg em < 5 anos (bradicardia). Fonte: NHS Medusa 2024.",
    "ci": [
      "Hipercaliemia documentada ou risco elevado (rabdomiólise, queimaduras extensas > 24h, lesão medular, imobilização prolongada, doença neuromuscular)",
      "Miopatias / distrofinopatias (rabdomiólise grave — evitar)",
      "Hipertermia maligna (história pessoal ou familiar)",
      "Pseudocolinesterase plasmática deficiente (bloqueio prolongado horas)",
      "Hipersensibilidade"
    ],
    "alert": [
      "⚠️ HIPERCALIEMIA GRAVE — K⁺ sobe 0,5–1 mEq/L; fatal em doentes de risco (queimados > 48h, paraplégia, rabdomiólise, imobilização > 7 dias)",
      "⚠️ HIPERTERMIA MALIGNA — raridade mas fatal; dantroleno 2,5 mg/kg EV é o antídoto",
      "⚠️ Bradicardia / assistolia — especialmente em 2ª dose ou em criança < 5 anos; pré-medicar com atropina 0,02 mg/kg",
      "⚠️ Aumento pressão ocular, intragástrica e intracraniana",
      "Rocurônio 1,2 mg/kg + sugammadex disponível é alternativa segura sem as contra-indicações da succinilcolina",
      "Miotonia paradoxal em distrofias musculares — pode tornar intubação impossível"
    ],
    "source": "BNFC 2020-21, Suxamethonium chloride (p. 872)",
    "review": ["Dose em laringoespasmo (0,1–1 mg/kg EV, intratraqueal) removida: não consta do BNFC 2020-21."]
  
  },
  {
      "id": "etomidato",
      "name": "Etomidato",
      "category": "sedacao",
      "class": "Hipnótico não barbitúrico de curta duração (indução anestésica)",
      "brands": "Hypnomidate; ampola 20 mg/10 ml (2 mg/ml)",
      "indication": [
          "Indução de anestesia / sequência rápida de intubação, sobretudo com instabilidade hemodinâmica",
          "Livrinho de Intensivos: etomidato (± hidrocortisona) ou ketamina como opções de indução"
      ],
      "dose": [
          {
              "ind": "Indução — 1 mês–14 anos (BNFC)",
              "val": "150–300 mcg/kg, pode subir a 400 mcg/kg",
              "max": "60 mg/dose",
              "freq": "Injecção EV lenta em 30–60 s (60 s se a hipotensão for perigosa)",
              "note": "BNFC 2020-21 (p. 864). 15–17 anos: 150–300 mcg/kg (máx. 60 mg), mesmo tempo."
          },
          {
              "ind": "Referências do serviço",
              "val": "0,2–0,4 mg/kg/dose",
              "max": "—",
              "freq": "Dose única",
              "note": "Livrinho de Intensivos 2015 (adulto 10–20 mg/dose). López-Herce: indução 0,2–0,6 mg/kg; sedação 0,1–0,3 mg/kg; manutenção 10–20 mcg/kg/min."
          }
      ],
      "prep": "Ampola 20 mg/10 ml (2 mg/ml); se necessário diluir até 1 mg/ml (Livrinho de Intensivos). Injecção directa, lenta, em 30–60 s (BNFC; López-Herce). Muito irritante: pode pré-medicar-se com lidocaína (López-Herce). A dor à injecção reduz-se usando veia calibrosa ou um opióide imediatamente antes (BNFC).",
      "ci": [
          "Porfirias agudas (BNFC)",
          "Insuficiência suprarrenal (BNFC); cautela em doentes com sépsis"
      ],
      "alert": [
          "⚠️ Supressão adrenocortical, sobretudo em administração contínua — não usar para manutenção; cautela na sépsis (BNFC)",
          "⚠️ Só por pessoal com formação em anestesia e via aérea, com equipamento de reanimação (BNFC)",
          "⚠️ Apneia e hipotensão (BNFC); mioclonias e convulsões descritas (López-Herce)",
          "Choque circulatório agudo, hipovolemia, doença cardiovascular: precaução (BNFC)",
          "Etomidate-Lipuro: não licenciado em < 6 meses, excepto indicações imperiosas em internamento (BNFC)",
          "Interacções: BNFC 2020-21, Apêndice 1 (etomidato)"
      ],
      "source": "BNFC 2020-21, Etomidate (p. 864) · Livrinho de Intensivos PT 2015 · López-Herce, Tabla de fármacos",
      "review": [
          "Ficha nova (22/12/2026). Redução de dose em cirrose hepática (BNFC) não quantificada."
      ]
  },
  {
      "id": "tiopental",
      "name": "Tiopental (Tiopentone)",
      "category": "sedacao",
      "class": "Barbitúrico de acção ultracurta — anestésico e anticonvulsivante",
      "brands": "Vial 0,5 g e 1 g (pó para solução EV)",
      "indication": [
          "Estado de mal epiléptico prolongado (BNFC)",
          "Hipertensão intracraniana refractária (López-Herce; Livrinho de Intensivos)",
          "Indução de anestesia"
      ],
      "dose": [
          {
              "ind": "Estado de mal epiléptico — criança (BNFC)",
              "val": "Inicial até 4 mg/kg em injecção EV lenta; depois perfusão até 8 mg/kg/h",
              "max": "—",
              "freq": "Ajustar à resposta",
              "note": "BNFC 2020-21 (p. 237). Neonato: inicial até 2 mg/kg, depois até 8 mg/kg/h. Não licenciado em estado de mal nem em perfusão."
          },
          {
              "ind": "Indução de anestesia — criança (BNFC)",
              "val": "Inicial até 4 mg/kg; depois 1 mg/kg, repetir se necessário",
              "max": "7 mg/kg por tratamento (neonato: 4 mg/kg)",
              "freq": "Injecção EV lenta",
              "note": "BNFC 2020-21."
          },
          {
              "ind": "Hipertensão intracraniana (López-Herce)",
              "val": "Bólus 1–5 mg/kg; perfusão 1–3 mg/kg/h",
              "max": "—",
              "freq": "Administração lenta (10–60 min)",
              "note": "López-Herce. Níveis 30–50 mcg/ml."
          },
          {
              "ind": "Hipertensão intracraniana (Livrinho de Intensivos)",
              "val": "Bólus 2–5 mg/kg em 10 min; depois perfusão 3–5 mg/kg/h",
              "max": "—",
              "freq": "—",
              "note": "Livrinho de Intensivos 2015 (protocolo de HIC): tiopental 1–3 mg/kg EV."
          },
          {
              "ind": "Convulsões / indução (López-Herce)",
              "val": "Convulsões: 2–3 mg/kg/dose; indução anestésica: 3–5 mg/kg",
              "max": "—",
              "freq": "—",
              "note": "López-Herce."
          },
          {
              "ind": "Referência Shann 17.ª ed.",
              "val": "2–5 mg/kg EV lento em dose única",
              "max": "—",
              "freq": "Perfusão 1–5 mg/kg/h; nível 150–200 µmol/l",
              "note": "Shann: cuidado com a hipotensão."
          }
      ],
      "prep": "Reconstituir o pó; concentração máxima 50 mg/ml (López-Herce); Shann: ampola 25 mg/ml em perfusão. Administração lenta, 10–60 min (López-Herce). Extravasamento causa necrose tecidular (López-Herce). Só por pessoal com experiência (BNFC).",
      "ci": [
          "Hipotensão e instabilidade hemodinâmica: precaução (Shann; López-Herce)"
      ],
      "alert": [
          "⚠️ Depressão respiratória e miocárdica, hipotensão, bradicardia (López-Herce)",
          "⚠️ Reacção anafiláctica, laringospasmo, broncospasmo (López-Herce)",
          "⚠️ Necrose tecidular se extravasamento (López-Herce)",
          "⚠️ Só administrar por, ou sob supervisão directa de, pessoal experiente (BNFC)",
          "Niveis terapêuticos: 30–50 mcg/ml (López-Herce)"
      ],
      "source": "BNFC 2020-21, Thiopental sodium (p. 237) · Livrinho de Intensivos PT 2015 · López-Herce, Tabla de fármacos · Shann Drug Doses 17.ª ed.",
      "review": [
          "Ficha nova (22/12/2026). Lista de contra-indicações e interacções do BNFC não extraída (texto ilegível na extracção); conferir antes de uso. Doses de HIC divergem entre fontes."
      ]
  },
  {
    "id": "neostigmina",
    "name": "Neostigmina",
    "category": "bnmnd",
    "class": "Anticolinesterásico — reversão de bloqueio neuromuscular não despolarizante",
    "brands": "Neostigmina 2,5 mg/ml (ampola); associação neostigmina 2,5 mg + glicopirrónio 0,5 mg/ml",
    "indication": [
      "Reversão de bloqueio neuromuscular não despolarizante (rocurónio, vecurónio, atracúrio)",
      "Miastenia gravis (formas orais e SC/IM)"
    ],
    "dose": [
      {
        "ind": "Reversão de bloqueio neuromuscular — EV, RN",
        "val": "50 mcg/kg",
        "max": "—",
        "freq": "Em 1 min, depois ou com glicopirrónio/atropina; se necessário, 25 mcg/kg",
        "note": "BNFC 2020-21 (p. 701)."
      },
      {
        "ind": "Reversão de bloqueio neuromuscular — EV, 1 mês–11 anos",
        "val": "50 mcg/kg",
        "max": "2,5 mg/dose",
        "freq": "Em 1 min, depois ou com glicopirrónio/atropina; se necessário, 25 mcg/kg",
        "note": "BNFC 2020-21 (p. 701)."
      },
      {
        "ind": "Reversão de bloqueio neuromuscular — EV, 12–17 anos",
        "val": "50 mcg/kg",
        "max": "2,5 mg/dose (também na dose repetida)",
        "freq": "Em 1 min, depois ou com glicopirrónio/atropina; se necessário, 25 mcg/kg",
        "note": "BNFC 2020-21 (p. 701)."
      },
      {
        "ind": "Associação neostigmina + glicopirrónio (2,5 mg + 0,5 mg/ml) — reversão EV, criança",
        "val": "0,02 ml/kg",
        "max": "2 ml por curso",
        "freq": "Repetir se necessário; em alternativa diluir a 1:10 e dar 0,2 ml/kg",
        "note": "BNFC 2020-21 (p. 875). RN: consultar a informação do produto."
      },
      {
        "ind": "Miastenia gravis — SC/IM, RN",
        "val": "150 mcg/kg",
        "max": "—",
        "freq": "Cada 6–8 h, 30 min antes das refeições; se necessário até 300 mcg/kg cada 4 h",
        "note": "BNFC 2020-21 (p. 701). Uso SC/IM em RN não licenciado."
      },
      {
        "ind": "Miastenia gravis — SC/IM, 1 mês–11 anos",
        "val": "200–500 mcg por dose",
        "max": "—",
        "freq": "Repetir a intervalos adequados ao longo do dia",
        "note": "BNFC 2020-21 (p. 701). 12–17 anos: 1–2,5 mg por dose."
      },
      {
        "ind": "Miastenia gravis — oral",
        "val": "1 mês–5 anos: 7,5 mg; 6–11 anos: 15 mg; 12–17 anos: 15–30 mg (por dose inicial)",
        "max": "Dose diária: 15–90 mg (1 mês–11 anos); 75–300 mg (12–17 anos, a maioria tolera até 180 mg)",
        "freq": "Repetir ao longo do dia",
        "note": "BNFC 2020-21 (p. 701)."
      }
    ],
    "prep": "EV: administrar sem diluir ou diluído em glucose 5% ou NaCl 0,9% (BNFC). Dar lentamente, em cerca de 1 min, depois ou em conjunto com glicopirrónio ou atropina.",
    "ci": [
      "Obstrução intestinal",
      "Obstrução urinária"
    ],
    "alert": [
      "⚠️ Dar sempre com glicopirrónio ou atropina na reversão do bloqueio: previne bradicardia, hipersalivação e outros efeitos muscarínicos (BNFC)",
      "⚠️ Início de acção em 1 min e duração de 20–30 min: pode ser preciso repetir (BNFC)",
      "⚠️ Prolonga o efeito da suxametónio (BNFC)",
      "Sinais de sobredosagem: broncoconstrição, aumento das secreções brônquicas, lacrimejo, sudorese, defecação involuntária (BNFC)",
      "Precaução: asma (cautela extrema), arritmias, bradicardia, epilepsia, hipotensão, parkinsonismo, úlcera péptica, EAM recente (BNFC)",
      "Insuficiência renal: pode ser necessária redução da dose (BNFC)",
      "Interacções: BNFC 2020-21, Apêndice 1 (neostigmina)"
    ],
    "source": "BNFC 2020-21, Neostigmina (p. 700–701); neostigmina com glicopirrónio (p. 875)",
    "review": [
      "Ficha nova (22/12/2026). Dose em IR não quantificada (BNFC)."
    ]
  },
  {
    "id": "haloperidol",
    "name": "Haloperidol",
    "category": "sedacao",
    "class": "Antipsicótico butirofenona — antagonista dopaminérgico D2",
    "brands": "Haloperidol 5 mg/ml (ampola); solução oral 2 mg/ml; comprimidos",
    "indication": [
      "Delírio e agitação psicomotora (Livrinho de Intensivos)",
      "Náuseas e vómitos em cuidados paliativos (infusão EV/SC)",
      "Inquietação e confusão em cuidados paliativos"
    ],
    "dose": [
      {
        "ind": "Delírio em > 3 anos — IM",
        "val": "0,025–0,075 mg/kg (adolescentes 2,5–5 mg)",
        "max": "—",
        "freq": "Bólus IM",
        "note": "Livrinho de Intensivos PT 2015 (alternativa: levomepromazina 0,5 mg/kg/dose, máx. 25–50 mg)."
      },
      {
        "ind": "Agitação psicomotora em intoxicação alcoólica — IM",
        "val": "0,025–0,075 mg/kg",
        "max": "10 mg",
        "freq": "Dose única IM",
        "note": "Livrinho de Intensivos PT 2015."
      },
      {
        "ind": "Agitação — oral (López-Herce)",
        "val": "10–50 mcg/kg/dia numa toma",
        "max": "—",
        "freq": "Dose diária única",
        "note": "López-Herce, Tabla de fármacos. IM 6–12 anos: 1–3 mg/dose cada 4–8 h, máx. 0,15 mg/kg/dia."
      },
      {
        "ind": "Náuseas e vómitos em cuidados paliativos — infusão EV ou SC, 1 mês–11 anos",
        "val": "25–85 mcg/kg em 24 h",
        "max": "—",
        "freq": "Infusão contínua em 24 h",
        "note": "BNFC 2020-21 (p. 261). 12–17 anos: 1,5–5 mg em 24 h; oral 12–17 anos 1,5 mg à noite, até 1,5 mg 2×/dia (máx. 5 mg por dose, 2×/dia)."
      },
      {
        "ind": "Inquietação e confusão em cuidados paliativos — oral, 1–17 anos",
        "val": "10–20 mcg/kg",
        "max": "—",
        "freq": "Cada 8–12 h",
        "note": "BNFC 2020-21 (p. 262). Não licenciado em cuidados paliativos."
      }
    ],
    "prep": "Ampola 5 mg/ml. A via EV em bólus para delírio não consta do BNFC nem do Livrinho (IM): decisão clínica e monitorização de ECG.",
    "ci": [
      "Depressão do SNC, estado comatoso",
      "Síndrome do QT longo congénito, história de torsade de pointes, história de arritmia ventricular",
      "Prolongamento do intervalo QTc",
      "EAM recente, insuficiência cardíaca descompensada",
      "Hipocaliemia não corrigida"
    ],
    "alert": [
      "⚠️ Risco de prolongamento do QT e torsade de pointes: corrigir electrólitos antes de iniciar e fazer ECG antes e durante o tratamento (BNFC)",
      "⚠️ Interacções com outros fármacos que prolongam o QT: BNFC 2020-21, Apêndice 1 (haloperidol)",
      "Efeitos extrapiramidais, síndrome neuroléptico maligno, hipotensão (BNFC; López-Herce)",
      "Insuficiência hepática: reduzir a dose inicial para metade e subir com incrementos menores (BNFC)",
      "Insuficiência renal grave: dose inicial baixa (BNFC)",
      "Parentérico: reacções cutâneas graves descritas (BNFC)"
    ],
    "source": "BNFC 2020-21, Haloperidol (p. 261–262) · Livrinho de Intensivos PT 2015 · López-Herce, Tabla de fármacos",
    "review": [
      "Ficha nova (22/12/2026). Dose EV para delírio em UCIP não consta do BNFC; a dose de carga EV/IM de López-Herce vem sem unidade legível no texto extraído e não foi usada."
    ]
  },
  {
    "id": "bupivacaina",
    "name": "Bupivacaína",
    "category": "analgesico",
    "class": "Anestésico local tipo amida — bloqueio de canais de sódio",
    "brands": "Marcaína / bupivacaína 0,25% (2,5 mg/ml), 0,5% (5 mg/ml), 0,75% (7,5 mg/ml); perfusões 0,1%",
    "indication": [
      "Anestesia regional e analgesia (epidural, bloqueio de nervo periférico, intrapleural)",
      "Analgesia epidural contínua em UCIP"
    ],
    "dose": [
      {
        "ind": "Dose máxima total (Shann)",
        "val": "2–3 mg/kg",
        "max": "0,4–0,6 ml/kg de 0,5%",
        "freq": "Dose total",
        "note": "Shann, Drug Doses 17.ª ed."
      },
      {
        "ind": "Epidural — carga e perfusão (Shann)",
        "val": "2 mg/kg (0,4 ml/kg de 0,5%) à cabeça; depois 0,25 mg/kg/h (0,2 ml/kg/h de 0,125%)",
        "max": "—",
        "freq": "Carga intra-operatória; perfusão pós-operatória",
        "note": "Shann 17.ª ed."
      },
      {
        "ind": "Epidural — López-Herce",
        "val": "Carga 2–2,5 mg/kg; perfusão < 4 meses 0,2–0,25 mg/kg/h; > 4 meses 0,4–0,5 mg/kg/h",
        "max": "—",
        "freq": "Carga + perfusão contínua",
        "note": "López-Herce, Tabla de fármacos. Usar sem diluir ou diluída em SF sem conservantes."
      },
      {
        "ind": "Bloqueio de nervo periférico (López-Herce)",
        "val": "5 ml de 0,25% ou 0,5%",
        "max": "400 mg/dia; não usar concentrações > 0,5%",
        "freq": "Conforme técnica",
        "note": "López-Herce, Tabla de fármacos."
      },
      {
        "ind": "Intrapleural / intratecal (Shann)",
        "val": "Intrapleural 0,5%: 0,5 ml/kg; intratecal 1 mg/kg (0,2 ml/kg de 0,5%)",
        "max": "Intrapleural: 20 ml por dose",
        "freq": "Intrapleural cada 8–12 h",
        "note": "Shann 17.ª ed."
      }
    ],
    "prep": "BNFC: dose individualizada conforme o estado físico da criança e o procedimento; consultar protocolo local. Preparações com conservantes não devem ser usadas em bloqueio caudal, epidural ou espinhal (BNFC). Calcular a dose pelo peso ideal em obesos.",
    "ci": [
      "Injecção em tecidos infectados ou inflamados",
      "Anestesia regional intravenosa (bloqueio de Bier)",
      "Preparações com conservantes em via caudal, epidural ou espinhal"
    ],
    "alert": [
      "⚠️ Só por pessoal com formação em anestesia e via aérea, com equipamento de reanimação disponível (BNFC)",
      "⚠️ Toxicidade sistémica (SNC e cardiovascular) por concentração plasmática elevada, sobretudo por injecção intravascular inadvertida; início pode ser tardio: monitorizar ≥ 30 min (BNFC)",
      "Arritmias, bloqueio cardíaco, depressão miocárdica mais grave e mais resistente ao tratamento (BNFC)",
      "Precaução em crianças (considerar redução da dose), hipovolemia, choque, miastenia gravis, epilepsia (BNFC)",
      "Interacções: BNFC 2020-21, Apêndice 1 (anestésicos locais)"
    ],
    "source": "BNFC 2020-21, Bupivacaína (p. 882–883) · Shann Drug Doses 17.ª ed. · López-Herce, Tabla de fármacos",
    "review": [
      "Ficha nova (22/12/2026). O BNFC não indica doses numéricas para uso regional."
    ]
  },
  {
    "id": "ropivacaina",
    "name": "Ropivacaína",
    "category": "analgesico",
    "class": "Anestésico local tipo amida — bloqueio de canais de sódio",
    "brands": "Naropin 2 mg/ml (0,2%), 5 mg/ml, 7,5 mg/ml, 10 mg/ml",
    "indication": [
      "Anestesia regional e analgesia (caudal, epidural, bloqueios periféricos)",
      "Analgesia epidural contínua pós-operatória"
    ],
    "dose": [
      {
        "ind": "Dose máxima total (Shann)",
        "val": "2–3 mg/kg",
        "max": "Adulto: 200–250 mg",
        "freq": "Dose total",
        "note": "Shann 17.ª ed."
      },
      {
        "ind": "Perfusão pós-operatória (Shann)",
        "val": "0,2–0,4 mg/kg/h (0,1–0,2 ml/kg/h de 0,2%)",
        "max": "—",
        "freq": "Perfusão contínua",
        "note": "Shann 17.ª ed. Intratecal: 1 mg/kg (0,1 ml/kg de 1%)."
      },
      {
        "ind": "Bloqueio caudal / epidural (López-Herce)",
        "val": "Caudal 2 mg/kg; epidural 1,7 mg/kg",
        "max": "—",
        "freq": "Dose única",
        "note": "López-Herce, Tabla de fármacos."
      },
      {
        "ind": "Epidural contínua (López-Herce)",
        "val": "Bólus 1 mg/kg; perfusão 0,4 mg/kg/h",
        "max": "—",
        "freq": "Perfusão contínua",
        "note": "López-Herce, Tabla de fármacos. Ajustar em insuficiência hepática."
      }
    ],
    "prep": "BNFC: dose individualizada conforme o estado físico e o procedimento (consultar protocolo local). A concentração de 2 mg/ml não está licenciada < 12 anos, excepto para analgesia por bloqueio epidural caudal e perfusão epidural contínua; 7,5 e 10 mg/ml não estão licenciadas < 12 anos (BNFC).",
    "ci": [
      "Injecção em tecidos infectados ou inflamados",
      "Anestesia regional intravenosa (bloqueio de Bier)"
    ],
    "alert": [
      "⚠️ Só por pessoal com formação em anestesia e via aérea, com equipamento de reanimação disponível (BNFC)",
      "⚠️ Toxicidade sistémica por injecção intravascular inadvertida ou concentração plasmática elevada; monitorizar ≥ 30 min (BNFC)",
      "Reacções de hipersensibilidade são menos frequentes com amidas do que com ésteres (BNFC)",
      "Ajustar dose em insuficiência hepática (López-Herce)",
      "Interacções: BNFC 2020-21, Apêndice 1 (anestésicos locais)"
    ],
    "source": "BNFC 2020-21, Ropivacaína (p. 889) · Shann Drug Doses 17.ª ed. · López-Herce, Tabla de fármacos",
    "review": [
      "Ficha nova (22/12/2026). O BNFC não indica doses numéricas para uso regional."
    ]
  },
  {
    "id": "glicopirronio",
    "name": "Glicopirrónio (glicopirrolato)",
    "category": "bnmnd",
    "class": "Antimuscarínico",
    "brands": "Glicopirrónio 200 mcg/ml (ampola); Sialanar solução oral",
    "indication": [
      "Pré-medicação na indução anestésica",
      "Bradicardia intra-operatória",
      "Controlo dos efeitos muscarínicos da neostigmina na reversão de bloqueio neuromuscular",
      "Controlo de secreções das vias aéreas superiores e sialorreia (não licenciado)"
    ],
    "dose": [
      {
        "ind": "Pré-medicação — IM ou EV, RN",
        "val": "5 mcg/kg",
        "max": "—",
        "freq": "Dose única",
        "note": "BNFC 2020-21 (p. 870)."
      },
      {
        "ind": "Pré-medicação — IM ou EV, 1 mês–11 anos",
        "val": "4–8 mcg/kg",
        "max": "200 mcg/dose",
        "freq": "Dose única",
        "note": "BNFC 2020-21 (p. 870). 12–17 anos: 200–400 mcg, ou 4–5 mcg/kg (máx. 400 mcg)."
      },
      {
        "ind": "Bradicardia intra-operatória — EV, RN",
        "val": "10 mcg/kg",
        "max": "—",
        "freq": "Repetir se necessário",
        "note": "BNFC 2020-21 (p. 870)."
      },
      {
        "ind": "Bradicardia intra-operatória — EV, criança",
        "val": "4–8 mcg/kg",
        "max": "200 mcg/dose",
        "freq": "Repetir se necessário",
        "note": "BNFC 2020-21 (p. 870)."
      },
      {
        "ind": "Efeitos muscarínicos da neostigmina na reversão de bloqueio — EV, RN",
        "val": "10 mcg/kg",
        "max": "—",
        "freq": "Dose única",
        "note": "BNFC 2020-21 (p. 870)."
      },
      {
        "ind": "Efeitos muscarínicos da neostigmina na reversão de bloqueio — EV, 1 mês–11 anos",
        "val": "10 mcg/kg",
        "max": "500 mcg/dose",
        "freq": "Dose única",
        "note": "BNFC 2020-21 (p. 870). 12–17 anos: 10–15 mcg/kg, ou 200 mcg por cada 1 mg de neostigmina."
      },
      {
        "ind": "Secreções das vias aéreas / hipersalivação — SC, IM ou EV, 1 mês–11 anos",
        "val": "4–10 mcg/kg",
        "max": "200 mcg/dose",
        "freq": "4×/dia, se necessário",
        "note": "BNFC 2020-21 (p. 870). Oral: 40–100 mcg/kg 3–4×/dia (máx. 2 mg/dose). Infusão SC: 12–40 mcg/kg em 24 h (máx. 1,2 mg). Uso não licenciado."
      }
    ],
    "prep": "Pode ser administrado EV, IM ou SC. Para uso oral podem usar-se o soluto injectável ou comprimidos esmagados em água (BNFC).",
    "ci": [
      "Consultar o BNFC 2020-21 (glicopirrónio): contra-indicações não transcritas"
    ],
    "alert": [
      "⚠️ Antimuscarínicos como pré-medicação só por pessoal com experiência no seu uso, ou sob supervisão directa (BNFC)",
      "Com uso oral: acatisia, ansiedade, alterações de comportamento, diminuição de secreções brônquicas, febre, obstipação (BNFC)",
      "Interacções: BNFC 2020-21, Apêndice 1 (glicopirrónio)"
    ],
    "source": "BNFC 2020-21, Glicopirrónio (p. 870)",
    "review": [
      "Ficha nova (23/12/2026). Contra-indicações não transcritas; a ficha da neostigmina cita a associação neostigmina + glicopirrónio."
    ]
  },
  {
    "id": "melatonina",
    "name": "Melatonina",
    "category": "sedacao",
    "class": "Hormona pineal — hipnótico",
    "brands": "Circadin 2 mg LP; Slenyto 1 mg e 5 mg LP",
    "indication": [
      "Insónia de início do sono e síndrome de fase atrasada do sono (início sob supervisão especializada; não licenciado)",
      "Insónia em doentes com dificuldades de aprendizagem",
      "Insónia com perturbação do espectro do autismo ou síndrome de Smith-Magenis (Slenyto, 2–17 anos)"
    ],
    "dose": [
      {
        "ind": "Insónia de início do sono / síndrome de fase atrasada do sono — oral, comprimidos de libertação modificada",
        "val": "Criança: inicial 2–3 mg/dia durante 1–2 semanas; depois, se necessário, 4–6 mg/dia",
        "max": "10 mg/dia",
        "freq": "Antes de deitar",
        "note": "BNFC 2020-21 (p. 312). Uso não licenciado."
      },
      {
        "ind": "Insónia em doentes com dificuldades de aprendizagem — oral, libertação modificada",
        "val": "Criança: inicial 2 mg 1×/dia; depois, se necessário, 4–6 mg 1×/dia",
        "max": "10 mg/dia",
        "freq": "30–60 min antes de deitar",
        "note": "BNFC 2020-21 (p. 312). Se medidas de higiene do sono insuficientes; não licenciado."
      },
      {
        "ind": "Insónia com autismo ou síndrome de Smith-Magenis — Slenyto, 2–17 anos",
        "val": "Inicial 2 mg 1×/dia; depois, se necessário, 5 mg 1×/dia",
        "max": "10 mg/dia",
        "freq": "30–60 min antes de deitar",
        "note": "BNFC 2020-21 (p. 312). Se medidas de higiene do sono insuficientes."
      }
    ],
    "prep": "Comprimidos de libertação modificada tomados com ou após alimentos (BNFC).",
    "ci": [
      "Consultar o BNFC 2020-21 (melatonina): contra-indicações não transcritas"
    ],
    "alert": [
      "Cautela em doença autoimune (o fabricante aconselha evitar; sem informação) (BNFC)",
      "Insuficiência hepática: o fabricante aconselha evitar; insuficiência renal: sem informação, usar com cautela (BNFC)",
      "Pouco se sabe sobre efeitos a longo prazo na criança; rever a necessidade de continuar a cada 6 meses (BNFC p. 311)",
      "Usada também antes de RM, TC ou EEG (BNFC p. 311), sem posologia específica no BNFC",
      "Interacções: BNFC 2020-21, Apêndice 1 (melatonina)"
    ],
    "source": "BNFC 2020-21, Melatonina (p. 311–312)",
    "review": [
      "Ficha nova (23/12/2026). Contra-indicações não transcritas. Sem posologia para uso em UCIP/sedação."
    ]
  }
];
