## Where I now agree

**1. 첫 단계는 세 안을 합쳐야 합니다.** Round 1에서 저는 "정답 claim probe"를 첫 단계로 제안했습니다. 다른 두 안의 첫 단계는 저마다 제 probe에 빠진 것을 채웁니다.
- **grok의 §6 결정 목록이 먼저 있어야 합니다.** 목록이 없으면 probe는 정답 claim을 쌓기만 하고, 그 claim이 무엇을 결정하는지 알 수 없습니다. 반나절이면 됩니다.
- **codex의 사례 구성이 제 probe의 두 약점을 고칩니다.**
  - 도메인을 섞습니다: coding 6건, Slack·메일·캘린더·노트 4건, 법률 2건. 제 probe는 coding에 치우쳐 있었습니다.
  - 일부 사례는 마지막 평가 전까지 설계에 쓰지 않습니다. 제가 Round 1에서 걱정한 "가설 오염"을 막는 구조적 장치입니다.
- **사례를 Competency Questions 형식(Noy & McGuinness, 2001)으로 쓰는 것도 받아들입니다.** "agent가 미리 알았어야 했던 것"을 "모델이 대답할 수 있어야 할 질문"으로 바꾸면 마지막 단계에서 바로 검증 기준이 됩니다.
- **"아무것도 전달하지 말아야 하는 사례"(codex)를 넣는 데 동의합니다.** 제 probe에는 이것이 없었습니다.

**2. Dialogue act는 독립 단원이어야 합니다.** 제가 놓친 부분입니다. codex의 "좋아" 예시가 결정적입니다. 같은 발화라도 앞선 제안이 이번 한 번인지 앞으로 전부인지에 따라 claim의 범위가 달라집니다. 그런데 `docs/sources/coding-agents.md`가 이미 잰 수치를 보면 이것은 가끔 생기는 경우가 아닙니다.
- `role=user` turn 3,393개 중 1,229개가 20자 미만입니다.
- 208개는 compaction summary입니다.

즉 신호의 대부분이 이런 모양입니다. grok도 DAMSL(Core & Allen, 1997)을 추출 단위 단원에 넣었습니다. 독립 단원으로 둘지 추출 단위에 포함할지만 다를 뿐, 둘 다 이 주제가 필수라고 봅니다.

**3. Truth maintenance를 넣는 데 동의합니다.** 제 Round 1에는 기존 지식을 철회하는 원리가 없었습니다. 그런데 architecture §7은 바로 이 원리를 요구합니다.
- rebuild를 해도 사람의 판단이 보존되어야 합니다.
- 상충을 처리해야 합니다.
- 오래된 것을 잊어야 합니다.

codex가 평가 항목으로 든 "agent가 스스로 반복한 진술이 독립 근거로 다시 계산되지 않는가"는 TMS의 justification 개념 없이 설계하기 어렵습니다. Doyle(1979)을 필수로 받아들입니다.

**4. Agent memory 시스템은 뒤로 미룹니다.** 저는 Round 1에서 agent memory를 1번에 두면서도, 위험 항목에는 B안이 시스템 용어를 기준 어휘로 굳힐 수 있다고 적었습니다. 제 순서가 제 경고와 어긋났던 셈입니다. grok의 지적도 맞습니다. episode, consolidation, hippocampal index라는 말이 이미 가설에 들어가 있어서, Generative Agents나 HippoRAG를 먼저 읽으면 그 말이 근거처럼 굳습니다. 시스템 논문은 claim의 필드와 철회 원리를 정한 뒤 대조표로 읽겠습니다. 다만 제품 memory에서 어떤 칸이 비어 있는지 잠깐 확인하는 일(grok의 0번)은 처음에 두어도 괜찮습니다.

**5. 온톨로지는 두 번에 나눠 다룹니다(codex).** 처음에는 Competency Questions만 가져옵니다. 중간에 개념 모델링 단원을 두고 네 가지를 비교합니다: relational schema, property graph, lightweight ontology, formal ontology. grok처럼 이 단원의 결과물을 "온톨로지를 채택하는가, 아니면 작은 닫힌 schema와 open predicate를 함께 쓰는가"라는 결정 하나로 못박는 데도 동의합니다. Round 1에서 저는 온톨로지를 거의 빼고 Personal KG도 선택으로만 두었는데, 너무 많이 뺐습니다. 사용자가 "온톨로지를 어떻게 적용하는지, 아니면 더 나은 방안이 무엇인지"를 명시적으로 물었기 때문에, 이 질문에 답하는 단원이 있어야 합니다.

**6. 법률은 출발점이 아니라 일반화를 시험하는 자리입니다.** 이 점은 셋 다 같은 생각입니다. codex가 제안한 "평가 사례 2건"이 맞는 비중입니다. 같은 모양으로 coding과 계약 검토를 모두 설명할 수 있는지 확인하는 용도입니다.

## Where I still disagree, and why

**1. codex의 16시간은 너무 짧습니다.**
- 6단계 하나에 PROV-DM, Doyle의 TMS, bitemporal을 모두 넣고 3시간을 줍니다. 원 논문을 발췌해 읽고 Q10 사례에 적용하고 노트를 쓰기에는 부족합니다.
- 결정 메모를 쓰는 시간도 계산에 없습니다. 이 학습의 산출물은 읽기가 아니라 §6 개정안입니다.

반대로 제 6~8주도 Q9를 너무 오래 막아 둡니다. grok의 약 4주와 "유지·변경·기각이 없으면 그 읽기를 멈춘다"는 규칙을 받아들여 **약 50시간(주 10~12시간 기준 4~5주)**으로 줄입니다.

**2. grok이 deontic logic을 1주차 필수에 넣은 데 반대합니다.**
- Von Wright(1951)는 의무·허용·금지라는 modality의 논리입니다.
- haema의 규범에서 어려운 부분은 modality가 아닙니다. 예외, 우선순위, 대체(supersede)입니다. "이 repo에서는 영어, 연구 노트는 예외"처럼 기본값과 예외가 겹치는 구조입니다.
- 이 구조는 defeasible reasoning이 다룹니다(Nute, 1994).
- LegalRuleML도 법률 지식을 표현하는 언어라서, Q8이 말하는 "실무자 개인의 암묵지"와는 대상이 다릅니다.
- 1주차에 이것을 필수로 두면 grok이 직접 경고한 대로 법률이 첫 도메인을 밀어냅니다.

그래서 defeasibility는 철회 단원에 얇게 넣고, deontic logic과 LegalRuleML은 조건부 선택으로 둡니다. 조건은 예외 충돌을 "조건 + 우선순위"로 설명할 수 없다는 것이 확인되는 경우입니다.

**3. Statement model은 여전히 빠져서는 안 됩니다.** 두 peer 모두 Wikidata statement model을 넣지 않았습니다. 하지만 claim 한 건의 해부도를 가장 싸고 직접적으로 보여 주는 자료입니다.
- qualifier는 범위와 유효기간에 대응합니다.
- reference는 근거에 대응합니다.
- rank(preferred/normal/deprecated)는 권위에 대응합니다. 특히 deprecated는 "거절했지만 지우지 않고 남겨 둔 claim"과 같은 모양입니다.

이런 구분은 PROV-O만 읽어서는 나오지 않습니다. PROV-O는 "어떻게 만들어졌는가"를 표현하지, "얼마나 믿고 행동해도 되는가"를 표현하지 않기 때문입니다. 별도 단원으로 둘 필요는 없고, 출처·시간 단원 안에 2시간이면 충분합니다.

**4. 바로잡음에서 배우려면 계산 쪽 자료가 필요합니다.**
- grok은 elicitation 자료(Polanyi, Cooke, CDM)만 넣었습니다.
- codex는 CDM에 PAHF(2026 preprint)를 더했는데, 저는 이 논문이 실제로 있는지 확인하지 못했습니다.
- CDM은 사람을 면담하는 기법입니다. 반면 haema의 입력은 대부분 수동적인 수정·거절·반복입니다.

그래서 사용자의 수정에서 잠재 선호를 학습하는 연구(PRELUDE/CIPHER, Gao et al., NeurIPS 2024)와 경험에서 규칙을 뽑는 연구(ExpeL, AAAI 2024)를 얇게라도 넣어야 합니다. 이 자료가 없으면 "한 번의 말과 반복된 행동은 다른 승격인가"(grok의 질문)에 계산 쪽 답이 없습니다. 반대로 CDM 같은 면담 기법은 review surface에서 사람에게 무엇을 물을지 정하는 데 쓰입니다. 두 쪽이 모두 필요합니다.

**5. grok이 PIMO/NEPOMUK를 필수로 둔 데 반대합니다.** semantic desktop이 한 사람 규모에서 실패했다는 교훈은 가치가 있지만, Balog & Kenter(2019) 한 편과 노트 한 줄로 얻을 수 있습니다. 원 논문 정독은 선택으로 둡니다.

**6. Truth maintenance는 개념만 봅니다.** codex에 동의하는 범위는 justification과 철회 전파라는 개념까지입니다. haema에 TMS 엔진을 만들자는 것은 아닙니다. provenance 그래프가 이미 의존 관계를 담고 있으므로, 배울 것은 "어떤 근거가 철회되면 무엇이 무효가 되는가"라는 규칙입니다. ATMS(de Kleer, 1986)와 AGM belief revision(Alchourrón, Gärdenfors & Makinson, 1985)은 선택입니다.

## Final recommendation

**C로 재구성합니다.**
- 분량: 약 50시간, 주 10~12시간이면 4~5주입니다.
- 산출물: 각 단원이 `docs/research/` 노트 하나를 남깁니다. 노트에는 §6 결정 목록 중 어느 항목을 유지·변경·기각하는지와 그 근거를 적습니다.
- 멈춤 규칙: 노트에 유지·변경·기각이 하나도 없으면 그 단원의 남은 읽기를 멈춥니다.

| 순서 | 주제 | haema에 던지는 질문 | 핵심 자료 (논문/시스템, 연도) | 필수/선택 | 예상 분량 |
|---|---|---|---|---|---|
| 0 | **결정 목록과 평가 사례** | §6에서 무엇을 결정해야 하는가? 내 데이터에서 agent가 미리 알았어야 했던 것, 그리고 말하지 말아야 했던 것은 무엇인가? | 자료: architecture §6, ChatGPT/Claude memory 공개 설명(빈칸 확인용). 작업: 사례 12~16건을 Competency Questions로 작성 (Noy & McGuinness, *Ontology Development 101*, 2001). 구성은 coding 6, 생활 데이터 4, 법률 2, "전달하지 말 것" 2~4. 1/3은 held-out으로 둠. 라벨 없이 자유 서술 | 필수 | 6h |
| 1 | **IE 기초와 추출 단위** | observation은 triple인가, event인가? schema를 닫을지 열지, 근거 span을 어떻게 붙일지, 사람·repo·채널 alias를 어디까지 합칠지 | Jurafsky & Martin, *Speech and Language Processing* IE 장 · Banko et al., Open IE (IJCAI 2007) · Google LangExtract (2025) · entity resolution survey: Christophides et al. (ACM CSUR, 2020) 또는 Elmagarmid et al. (IEEE TKDE, 2007) 중 하나 | 필수 | 6h |
| 2 | **Dialogue act, grounding, 발화자** | "좋아"는 무엇에 동의한 것인가? 거절은 제안의 어느 부분을 겨냥하는가? compaction summary와 agent 발화를 사용자의 근거로 세지 않으려면 어떻게 해야 하는가? | Core & Allen, DAMSL (1997) · Bunt et al., ISO 24617-2 Second Edition (LREC 2020) · Clark & Brennan, "Grounding in Communication" (1991) · `docs/sources/coding-agents.md` 측정치 · Michel et al., "Reading Between the Turns" (2026, 확인 필요) | 필수 | 5h |
| 3 | **Claim의 해부도: statement, 출처, 시간** | 범위·근거·권위·유효기간을 어디에 다는가? 사실이 참이었던 시간과 haema가 알게 된 시간을 나눌 것인가? | Wikidata statement model (Vrandečić & Krötzsch, CACM 2014) · W3C PROV-O/PROV-DM의 핵심 용어 (2013) · Snodgrass, *Developing Time-Oriented Database Applications in SQL* (1999) · Fowler, "Bitemporal History" (2021) · 선택: Nanopublication (Groth et al., 2010) | 필수 | 6h |
| 4 | **암묵지를 진술로 승격** | 바로잡음·반복·거절에서 이유·범위·예외·권위가 어떻게 붙는가? 어디까지 추론하고, 언제 사람에게 묻는가? procedure도 claim인가? | Klein, Calderwood & MacGregor, Critical Decision Method (IEEE SMC, 1989) · Crandall, Klein & Hoffman, *Working Minds* (2006) · Gao et al., PRELUDE/CIPHER (NeurIPS 2024) · Zhao et al., ExpeL (AAAI 2024) · contract playbook의 preferred/fallback/walk-away 구조 (실무 자료, 특정 문헌 확인 필요) · Nonaka SECI·Polanyi는 요약만 | 필수 | 7h |
| 5 | **수정, 철회, 예외** | 근거가 틀렸다면 무엇까지 철회하는가? 기본값·예외·대체를 어떻게 표현하는가? rule/default/hint로 충분한가? (Q10의 영어/한국어 원칙을 사례로 씀) | Doyle, "A Truth Maintenance System" (AIJ, 1979) · Nute, "Defeasible Logic" (1994) · 선택: de Kleer ATMS (1986), AGM (1985) | 필수 | 6h |
| 6 | **개념 모델과 온톨로지 채택 여부** | person·project·repo·decision·action을 relational schema, property graph, lightweight ontology, formal ontology 중 무엇으로 표현할 것인가? 온톨로지를 채택하는가, 아니면 작은 닫힌 schema와 open predicate를 함께 쓰는가? | Noy & McGuinness (2001) · Balog & Kenter, "Personal Knowledge Graphs: A Research Agenda" (ICTIR 2019) · Palantir Ontology 문서(objects/links/actions) · 선택: PIMO (Sauermann et al., 2007), PKG ecosystem (Skjæveland et al., 2024, 확인 필요) | 필수 | 5h |
| 7 | **Agent memory 시스템과 대조** | Record → Episode → Observation → Claim을 유지하는가? 각 시스템은 화자·권위·근거 id·규범·철회를 어떻게 다루는가? | Sumers et al., CoALA (2023) · Park et al., Generative Agents (UIST 2023) · Rasmussen et al., Zep/Graphiti (2025) · Chhikara et al., Mem0 (2025) · 선택: MemGPT (2023), A-MEM (2025), HippoRAG (2024), memory survey (Zhang et al., 2024)는 지도로만 | 필수 | 5h |
| 8 | **평가 재실행** | 개정한 §6이 held-out 사례를 설명하는가? 공개 benchmark는 무시·오답·과잉 일반화를 재는가? | 0번 held-out 사례 · Wu et al., LongMemEval (ICLR 2025) · Maharana et al., LoCoMo (ACL 2024) · Zhao et al., PrefEval (ICLR 2025) | 필수 | 4h |
| — | **조건부 선택** | 위 단원의 노트가 요구할 때만 읽습니다 | formal ontology(RDF/OWL/OWL-Time). 조건: 기계로 모순을 검사해야 할 때 · deontic logic·LegalRuleML. 조건: 조건 + 우선순위로 예외 충돌을 설명하지 못할 때 · contextual integrity (Nissenbaum, 2004). 조건: agent별 공개 범위를 설계할 때 · GraphRAG, 산업 제품 전반 | 선택 | — |

**종료 조건:** §6의 네 항목(serving needs, layers, claim kinds, authority levels)마다 유지·변경·기각 결정과 근거 노트가 있어야 합니다. 그리고 개정한 모델이 0번 held-out 사례를 처음보다 더 잘 설명하거나, 설명하지 못하는 사례를 명시적으로 남겨야 합니다. 두 조건이 갖춰지면 학습을 멈추고 §6을 다시 씁니다.

요청대로 저장소 파일은 수정하지 않았습니다.
