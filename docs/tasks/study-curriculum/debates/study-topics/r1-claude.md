## Recommendation

**C. 7개 주제를 그대로 따르지 않고, haema가 내려야 할 설계 결정 순서로 다시 짭니다.** 맨 앞에 사용자 자신의 데이터로 하는 작은 실습(probe)을 두고, 각 단원은 `docs/research/`에 결정 메모를 하나씩 남기는 것으로 끝납니다. 기간은 6~8주를 잡습니다.

| 순서 | 주제 | haema에 던지는 질문 | 핵심 자료 (연도) | 필수/선택 |
|---|---|---|---|---|
| 0 | **Probe: 정답 claim 손으로 써 보기** | 내 Claude Code 세션 30~50개 episode에서 "agent가 미리 알았어야 했던 것"은 무엇이고, 어떤 모양인가? | 자료 없음. 이미 수집한 coding-agent 기록(`docs/sources/coding-agents.md`)을 직접 읽고 claim·이유·범위·근거를 손으로 씁니다 | 필수 |
| 1 | **Agent memory의 지형과 분류** | 층(record/episode/observation/claim)과 종류(fact/norm/procedure)는 기존 분류와 무엇이 같고 다른가? 새 관찰이 옛 기억을 어떻게 바꾸는가? | CoALA (Sumers et al., 2023): episodic/semantic/procedural 구분 · Generative Agents (Park et al., 2023): reflection · MemGPT (Packer et al., 2023) · Mem0 (Chhikara et al., 2025): add/update/delete · Zep/Graphiti (Rasmussen et al., 2025): 시간 구간 · A-MEM (Xu et al., 2025) · memory survey (Zhang et al., 2024) | 필수 |
| 2 | **진술 모델: 출처·시간·권위를 단 statement** | claim 한 건의 "해부도"는 무엇인가? 범위·유효기간·근거·권위를 어디에 다는가? | Wikidata statement model: qualifier·reference·rank (Vrandečić & Krötzsch, CACM 2014) · Nanopublication: assertion/provenance/pubinfo (Groth et al., 2010) · PROV-O의 Entity/Activity/Agent 핵심 용어만 (W3C, 2013) · bitemporal: Snodgrass, *Developing Time-Oriented Database Applications in SQL* (1999), Fowler "Bitemporal History" (2021, 확인 필요) | 필수 |
| 3 | **바로잡음에서 암묵지 배우기** | 수정·반복·거절에서 선호와 규칙을 어떻게 뽑는가? 절차는 어떻게 뽑는가? 사람에게 확인받을 때 무엇을 묻는가? | PRELUDE/CIPHER, "Aligning LLM Agents by Learning Latent Preference from User Edits" (Gao et al., NeurIPS 2024) · ExpeL (Zhao et al., AAAI 2024) · Reflexion (Shinn et al., 2023) · Agent Workflow Memory (Wang et al., 2024) · Cognitive Task Analysis와 Critical Decision Method: Crandall, Klein & Hoffman, *Working Minds* (2006) · Nonaka & Takeuchi SECI (1995)는 요약만 | 필수 |
| 4 | **예외와 우선순위가 있는 규범** | rule/default/hint는 defeasible한 규범 체계로 볼 수 있는가? "~할 때는 예외", 상충, 대체(supersede)를 어떻게 표현하는가? 법률 실무에도 같은 모양이 통하는가? | Defeasible logic 입문 (Nute, 1994; Governatori의 규범 추론 논문들) · LegalRuleML 개요 (Athan et al., 2013; OASIS Core Specification 2021, 확인 필요): defeasibility·authority·temporal 부분만 · contract playbook 실무 자료 (구체 문헌은 확인 필요) | 필수(얇게) |
| 5 | **추출 파이프라인의 기술 결정** | observation 스키마를 닫을지 열지(schema 기반 vs Open IE) 정해야 하고, 근거 span은 어떻게 붙이고, 사람·프로젝트 alias는 어떻게 합치는가? | Open IE (Banko et al., 2007)는 개념만 · LLM schema-guided extraction과 source grounding: Google LangExtract (2025) · entity resolution survey (Christophides et al., ACM CSUR 2020) · coreference는 개념만 | 필수 |
| 6 | **평가: 무엇으로 좋아졌다고 말할 것인가** | 공개 benchmark가 "바로잡음 기반" 지표(§9)와 얼마나 맞는가? 0번 probe 데이터를 평가 세트로 쓸 수 있는가? | LongMemEval (Wu et al., ICLR 2025) · LoCoMo (Maharana et al., ACL 2024) · 0번 probe 결과 | 필수 |
| 7 | **산업 사례 훑기 (기간 제한)** | 실제 제품은 memory를 자유 텍스트로 두는가, 구조로 두는가? "action"을 ontology의 일부로 두는가? | ChatGPT memory·Claude memory 공식 문서 · `CLAUDE.md`/`AGENTS.md` 관례 · Palantir Ontology 문서: objects/links/actions · Glean의 knowledge graph 공개 글 | 선택 |
| — | 뺄 것 | | 전체 OWL/RDF 추론, SKOS, schema.org(필요할 때 어휘 사전으로만), 고전 NER/RE 모델, PIMO/NEPOMUK, lifelogging, GraphRAG·HippoRAG(검색 위임이 non-goal이라 선택), Personal KG 연구 아젠다(Balog & Kenter, 2019)는 한 편만 선택 | — |

## Rationale

1. **haema의 핵심 산출물은 "claim 한 건의 모양"입니다.** 이유·범위·근거·권위·유효기간을 단 명시적 진술이 그것입니다. 이 모양을 가장 직접 가르치는 자료는 온톨로지 언어 전체가 아니라 statement 수준의 모델입니다. Wikidata의 qualifier/reference/rank는 범위·유효기간/근거/권위와 거의 1:1로 대응하고, nanopublication은 "진술 + 그 진술의 출처"를 한 단위로 묶습니다. A안의 2번(RDF/OWL, SKOS, schema.org…)은 범위가 넓은 데 비해 설계에 남는 것이 적습니다. 그래서 2번 단원은 이 대응 관계에 집중합니다.

2. **haema에서 가장 독특한 부분, 즉 바로잡음에서 암묵지를 배우는 일은 A안에서 가장 약하게 다뤄집니다.** A안의 4번은 Nonaka SECI 같은 지식경영 이론 중심입니다. 하지만 설계에 쓸 수 있는 것은 사용자의 수정에서 잠재 선호를 학습하는 연구(PRELUDE/CIPHER), 경험에서 규칙을 추출하는 연구(ExpeL), 작업 흐름을 절차 기억으로 만드는 연구(AWM), 그리고 사람에게서 판단 근거를 끌어내는 면담 기법(CTA/CDM)입니다. CDM 같은 면담 기법은 review surface에서 사람에게 확인을 받을 때 무엇을 물을지에 바로 쓰입니다. SECI는 개념 틀로 요약만 봅니다.

3. **0번 probe를 맨 앞에 두는 이유는 세 가지입니다.**
   - 이후 모든 읽기를 "이 기법이 내 정답 claim을 만들 수 있는가"로 걸러 낼 기준이 생깁니다. 판단 기준의 "설계에 반영되지 않을 주제는 뺀다"를 실제로 적용할 수단입니다.
   - 같은 데이터가 6번의 평가 세트 씨앗이 됩니다. LongMemEval·LoCoMo는 대화 속 사실을 회상하는 능력을 재는 benchmark이고, §9가 말하는 "agent가 그 claim을 갖고 있었나"는 재지 않을 가능성이 큽니다. 결국 자체 평가가 필요합니다.
   - 데이터는 이미 수집되고 있어서 추가 비용이 적습니다.

4. **순서는 A와 B의 장점을 섞었습니다.** 1번에서 지형을 먼저 봅니다. 사용자가 이미 아는 이름들이라 진입이 쉽고, 이 시스템들이 어디서 haema의 요구(권위, 예외, 근거)를 채우지 못하는지가 2~4번을 읽을 동기가 됩니다. 다만 B안처럼 응용 시스템의 설계를 그대로 기준점으로 삼지는 않고, 바로 기초 단원으로 내려갑니다.

5. **분량이 현실적입니다.** 필수 핵심 자료는 25편 안팎이고, 단원마다 결과물은 결정 메모 하나입니다(Q10의 `docs/research/` 규칙). 단원이 끝나면 §6의 어느 줄을 바꾸거나 확인하는지를 적습니다. 메모에 남길 결정이 없는 단원이면 그 단원은 줄입니다.

## Risks of my option · Risks of the others

**제 안의 위험**
- **기초가 얕아질 수 있습니다.** OWL 추론과 고전 IE를 건너뛰면, 이미 풀린 문제(예: reification의 함정, entity resolution의 blocking)를 다시 만들 수 있습니다. 2번과 5번에서 survey 한 편씩으로 막지만 완전하지는 않습니다.
- **Probe가 coding 도메인에 치우칩니다.** Slack·메일·캘린더의 사실·상태형 claim과, 법률 실무 같은 두 번째 도메인은 0번에서 잘 드러나지 않습니다. 4번과 5번이 이를 일부 보완합니다.
- **사용자의 학습 의도와 어긋날 수 있습니다.** 사용자는 "특정 기술 이전의 기초"를 원한다고 했습니다. 문제 중심 구성은 체계적인 교과서식 이해보다 조각난 지식을 남길 수 있습니다.
- **Probe 결과가 가설에 오염될 수 있습니다.** 현재 §6의 틀로 정답 claim을 쓰면 그 틀을 확인하는 결과만 나옵니다. 그래서 0번에서는 의도적으로 kind나 authority 라벨을 붙이지 않고 자유 서술로 씁니다.

**A안의 위험**
- 7개 주제가 각각 하나의 연구 분야입니다. 한 사람이 다 보면 수개월이 걸리고, Q9 재정의가 계속 밀립니다.
- 지식 표현을 앞쪽에서 넓게 배우면 RDF/OWL 스택 쪽으로 과설계할 유인이 생깁니다. 로컬 SQLite 중심의 현재 저장 모델과도 거리가 멉니다.
- 고전 NER/RE 모델 학습은 frontier LLM으로 추출한다는 Q1 결정과 맞지 않아, 설계에 남는 것이 적습니다.
- 평가가 맨 끝이라, 무엇을 좋다고 볼지 정하지 않은 채 설계를 끝내게 됩니다.

**B안의 위험**
- Mem0·Zep 같은 시스템은 채팅 맥락에서 사실을 회상하도록 만들어졌습니다. 이것을 기준점으로 삼으면 haema의 차별점(권위, 예외가 있는 규범, 사람의 판단이 이김)이 "사실 목록 + 시간"으로 축소될 위험이 큽니다.
- 기초로 "필요할 때 내려간다"는 원칙은 실제로는 잘 내려가지 않습니다. 각 시스템이 만든 용어가 기준 어휘가 되어 버립니다.

## What would change my mind

- **0번 probe에서 가치 있는 claim 대부분이 암묵적 규범이 아니라 사람·프로젝트에 관한 사실과 관계로 나온다면**, 5번(entity resolution, IE)과 Personal KG를 필수로 올리고 3·4번을 줄이겠습니다.
- **법률 도메인을 기존 법률 ontology나 RDF 생태계와 상호운용할 계획이라면**, OWL/RDF와 LegalRuleML을 본격적으로 다루는 단원을 추가하겠습니다. 다른 도구와의 export·import 계획이 있는 경우도 같습니다.
- **사용자가 학습 시간을 수개월 이상 확보했고, 체계적인 bottom-up 이해 자체를 목표로 한다면**, A안의 순서가 더 맞습니다. 그 경우에도 평가를 앞으로 당기고 고전 IE는 줄이자고 하겠습니다.
- **1번을 읽은 뒤 기존 시스템 하나(예: Graphiti)가 권위·예외·근거 요구를 거의 채운다는 것이 확인되면**, 2~4번을 그 시스템의 확장 설계 연구로 축소하는 B안 쪽으로 옮기겠습니다.
