# 비정형 데이터 구조화: 참고 자료

상태: 초안, 2026-12-17. architecture §6(memory model)을 다시 정의하기 전에 읽을 자료입니다. 세 agent(claude, codex, grok)가 토론해 고른 목록과, 다른 agent가 따로 쓴 학습 경로 보고서를 하나로 합쳤습니다. 커리큘럼(순서와 분량)은 이 문서를 보고 정합니다. 토론 기록과 그 결론의 커리큘럼 후보안은 commit `2aaa6fc5`의 `docs/tasks/study-curriculum/`에 남아 있습니다.

## 읽는 법

- **표시**: ★ 정독(처음부터 끝까지) · ○ 훑기(핵심 절과 그림만) · · 참고(설계하다 막힐 때 찾아보기).
- **범위**: 1~13장은 §6 재정의에 직접 쓰입니다. 14장(부록)은 delivery, 검색, 보안을 설계할 때 볼 자료로, §6 이후에 읽습니다.
- **링크 확인**: 모든 링크는 2026-12-17에 확인했습니다. arXiv는 API로 제목을, DOI는 Crossref로 제목을, 나머지는 페이지 응답과 제목을 봤습니다. 예외는 [확인하지 못한 것](#확인하지-못한-것)에 적었습니다.
- **주의**: 현재 §6의 층(episode → observation → claim)과 분류(rule/default/hint)는 Q9에 따라 가설입니다. 아래 자료를 그 가설의 근거로 읽지 말고, 가설을 시험하는 재료로 읽습니다.

## 먼저 읽을 12편

모두 해당 장에서 ★(정독)인 자료입니다. ★ 자료 중 가장 먼저 읽을 것만 골랐고, 나머지 ★ 자료는 각 장에서 봅니다.

| # | 자료 | 왜 먼저인가 | 장 |
|---|---|---|---|
| 1 | [Memory in the Age of AI Agents](https://arxiv.org/abs/2512.13564) (Hu 외, 2025) | agent memory 분야 전체의 지도 | 1 |
| 2 | [LLM-empowered Knowledge Graph Construction: A Survey](https://arxiv.org/abs/2510.20345) (Bian, 2025) | 비정형 텍스트 → 구조의 지도: 온톨로지 설계, 추출, 통합 | 1 |
| 3 | [Personal Knowledge Graphs: A Research Agenda](https://doi.org/10.1145/3341981.3344241) (Balog & Kenter, 2019) | haema의 문제에 이름을 붙인 짧은 논문 | 4 |
| 4 | [Ontology Development 101](https://protege.stanford.edu/publications/ontology_development/ontology101-noy-mcguinness.html) (Noy & McGuinness, 2001) | 온톨로지를 쓸지 판단할 최소 개념과 competency questions | 4 |
| 5 | [Wikidata Help:Statements](https://www.wikidata.org/wiki/Help:Statements) · [The Anatomy of a Nanopublication](https://doi.org/10.3233/ISU-2010-0613) | 진술 하나에 범위·근거·순위를 다는 두 가지 모델 | 5 |
| 6 | [Bitemporal History](https://martinfowler.com/articles/bitemporal-history.html) (Fowler, 2021) | "참이던 시간"과 "알게 된 시간" | 5 |
| 7 | [Logic of Belief Revision](https://plato.stanford.edu/entries/logic-belief-revision/) (SEP) → [A Truth Maintenance System](https://doi.org/10.1016/0004-3702(79)90008-0) (Doyle, 1979) | 교정이 오면 무엇을 얼마나 고치고, 무엇을 철회하는가 | 6 |
| 8 | [A Logic for Default Reasoning](https://doi.org/10.1016/0004-3702(80)90014-4) (Reiter, 1980) | "default claim"이 정확히 무엇인가의 원전 | 4 |
| 9 | [ISO 24617-2 Second Edition](https://aclanthology.org/2020.lrec-1.69/) (Bunt 외, 2020) | "좋아"가 무엇에 동의한 것인가 | 7 |
| 10 | [Tacit and Explicit Knowledge](https://doi.org/10.7208/chicago/9780226113821.001.0001) (Collins, 2010) | 어떤 암묵지는 꺼낼 수 있고 어떤 것은 못 꺼내는가 | 8 |
| 11 | [PRELUDE/CIPHER](https://arxiv.org/abs/2404.15269) (Gao 외, NeurIPS 2024) | 사용자의 수정에서 선호를 글로 추론하고, 사람이 고칠 수 있게 함 | 8 |
| 12 | [Zep: A Temporal Knowledge Graph Architecture for Agent Memory](https://arxiv.org/abs/2501.13956) (Rasmussen 외, 2025) | 위 개념들이 실제 제품에서 어떻게 조합되었는가 | 9 |

## 1. 지도: 분야 전체를 먼저 훑기

haema가 agent memory 분야에서 어디에 서는지 정합니다.

| | 자료 | haema에 주는 것 |
|---|---|---|
| ★ | Hu 외, [Memory in the Age of AI Agents](https://arxiv.org/abs/2512.13564) (2025, 2026-01 개정), [논문 목록](https://github.com/Shichun-Liu/Agent-Memory-Paper-List) | 메모리를 형태(토큰·파라미터·잠재), 기능(사실·경험·작업), 동역학(형성·진화·검색)으로 나누고 RAG, context engineering과 경계를 긋습니다 |
| ★ | Bian, [LLM-empowered Knowledge Graph Construction: A Survey](https://arxiv.org/abs/2510.20345) (2025) | 구조화를 온톨로지 설계 → 지식 추출 → 지식 통합으로 나눕니다. schema를 고정할지, 문서별로 고를지, 실행 중 바꿀지의 선택지 |
| ○ | Sumers 외, [Cognitive Architectures for Language Agents (CoALA)](https://arxiv.org/abs/2309.02427) (2023) | 작업·일화·의미·절차 메모리와 행동 공간을 나누는 표준 틀. haema의 층과 MCP 도구의 경계를 정할 때의 개념 지도 |
| ○ | Lilian Weng, [LLM Powered Autonomous Agents](https://lilianweng.github.io/posts/2023-06-23-agent/) (2023) | 에이전트 = 계획 + 메모리 + 도구라는 기본 그림. 사람의 기억 유형을 에이전트에 대응시킨 입문 글 |
| · | Zhang 외, [A Survey on the Memory Mechanism of LLM based Agents](https://arxiv.org/abs/2404.13501) (2024) | 쓰기·관리·읽기 연산을 정리한 초기 대표 survey |
| · | Luo 외, [From Storage to Experience: A Survey on the Evolution of LLM Agent Memory Mechanisms](https://arxiv.org/abs/2605.06716) (2026) | 1번 survey 이후의 흐름 |
| · | Du, [Memory for Autonomous LLM Agents: Mechanisms, Evaluation, and Emerging Frontiers](https://arxiv.org/abs/2603.07670) (2026) | 쓰기 필터링, 모순 처리, 프라이버시, 학습된 망각. 단독 저자라 위 survey의 보조로 |

## 2. 기억의 구조와 통합(consolidation)

"빠르게 저장하고 천천히 일반화한다"는 인지과학 모델과 `haema sleep`의 근거입니다.

| | 자료 | haema에 주는 것 |
|---|---|---|
| ★ | Park 외, [Generative Agents](https://arxiv.org/abs/2304.03442) (UIST 2023) | 기억 스트림 → 주기적 reflection → 최근성·중요도·관련성으로 검색. 관찰을 상위 통찰로 올리는 consolidation의 원형 |
| ★ | Lin 외, [Sleep-time Compute](https://arxiv.org/abs/2504.13171) (Letta, 2025), [Letta: Memory & dreaming](https://docs.letta.com/guides/agents/sleep-time-agents) | 질문이 오기 전에 오프라인으로 맥락을 미리 소화하면 질의 시점 비용이 줄고, 질문을 예측하기 쉬울수록 효과가 큽니다. `haema sleep`의 직접적인 실증 |
| ○ | McClelland, McNaughton & O'Reilly, [Why there are complementary learning systems in the hippocampus and neocortex](https://doi.org/10.1037/0033-295X.102.3.419) (1995) | CLS 이론: 해마는 빠르게 저장하고 신피질은 재생(replay)으로 천천히 일반화합니다. haema라는 이름의 개념적 원조 |
| ○ | Kumaran, Hassabis & McClelland, [What Learning Systems do Intelligent Agents Need?](https://doi.org/10.1016/j.tics.2016.05.004) (2016) | CLS를 AI 에이전트 관점으로 갱신. 원본 episode를 지우지 않고 일반화된 지식과 함께 두는 이유 |
| ○ | Shinn 외, [Reflexion](https://arxiv.org/abs/2303.11366) (2023) | 실패 피드백을 언어로 된 반성으로 쌓아 다음 시도에 씁니다. 피드백이 규칙으로 바뀌는 학습 루프의 원형 |
| · | Tulving, Episodic and semantic memory (1972), [Citation Classic 소개](https://garfield.library.upenn.edu/classics1987/A1987K743800001.pdf) | 일화 기억과 의미 기억을 처음 구분. 링크는 원문이 아니라 저자의 회고 글 |

## 3. 비정형 텍스트에서 구조를 뽑는 기본기 (정보 추출)

무엇을 어떤 단위로 뽑는가? schema를 미리 닫을까, 열어 두고 나중에 정리할까? 근거 위치를 어떻게 붙이는가?

| | 자료 | haema에 주는 것 |
|---|---|---|
| ★ | Jurafsky & Martin, [Speech and Language Processing](https://web.stanford.edu/~jurafsky/slp3/) 3판 초안, Information Extraction 장 | NER, relation·event extraction, 시간 표현, coreference의 교과서 정리 |
| ★ | Zhang & Soh, [Extract, Define, Canonicalize (EDC)](https://aclanthology.org/2024.emnlp-main.548/) (EMNLP 2024) | 열린 추출 → schema 정의 → 정규화. "schema를 미리 닫지 않는다"의 대표 사례 |
| ○ | Banko 외, [Open Information Extraction from the Web](https://www.ijcai.org/Proceedings/07/Papers/429.pdf) (IJCAI 2007) | schema 없이 관계를 뽑는다는 발상의 원전 |
| ○ | Mo 외, [KGGen](https://arxiv.org/abs/2502.09956) (2025) · Bai 외, [AutoSchemaKG](https://arxiv.org/abs/2505.23628) (2025) | LLM 추출 → 군집화 → schema 유도 |
| ○ | Google, [LangExtract](https://github.com/google/langextract) (2025) | 추출 항목마다 원문의 문자 위치를 붙입니다. "근거는 pipeline이 붙인다"(§7.6)의 산업 구현 |
| · | Christophides 외, [End-to-End Entity Resolution for Big Data: A Survey](https://arxiv.org/abs/1905.06397) (ACM CSUR 2020) | 같은 사람·repo·채널이 여러 이름으로 나올 때 합치는 문제 |

## 4. 지식 표현과 온톨로지: 쓸 것인가, 더 가벼운 대안은 무엇인가

개인 데이터에 형식 온톨로지(RDF/OWL)가 필요한가, "작은 닫힌 schema + 열린 predicate"로 충분한가? 그리고 rule/default/hint가 어떤 추론 의미를 갖는가?

| | 자료 | haema에 주는 것 |
|---|---|---|
| ★ | Noy & McGuinness, [Ontology Development 101](https://protege.stanford.edu/publications/ontology_development/ontology101-noy-mcguinness.html) (2001) | 클래스·속성·인스턴스를 정하는 절차와 흔한 실수. competency questions("이 모델이 답해야 할 질문")는 온톨로지를 쓰지 않더라도 가져올 도구 |
| ★ | Balog & Kenter, [Personal Knowledge Graphs: A Research Agenda](https://doi.org/10.1145/3341981.3344241) (ICTIR 2019) | 개인 그래프는 술어가 많고 희소하고 수명이 짧습니다. 형식 온톨로지가 개인 데이터에 잘 맞지 않는 이유의 출발점 |
| ★ | Reiter, [A Logic for Default Reasoning](https://doi.org/10.1016/0004-3702(80)90014-4) (1980) | "반례가 없으면 성립"하는 기본값 규칙의 형식화. default claim의 원전 |
| ○ | Brachman & Levesque, [Knowledge Representation and Reasoning](https://doi.org/10.1016/B978-1-55860-932-7.X5083-3) (2004) | KR 표준 교과서. 전부가 아니라 기본값과 상속, 불확실성 장만 |
| ○ | [Non-monotonic Logic](https://plato.stanford.edu/entries/logic-nonmonotonic/) (Stanford Encyclopedia of Philosophy) | 새 정보로 결론을 철회하는 추론 계열의 지도. rule/default/hint의 강도 차이를 말로 정리할 때 |
| ○ | Hogan 외, [Knowledge Graphs](https://arxiv.org/abs/2003.02320) (ACM CSUR 2021) | 데이터 모델, schema, 시간·출처 주석, 추론, 품질. 특히 context 장은 사실에 유효 기간과 출처를 붙이는 방식들을 비교합니다 |
| ○ | Skjæveland, Balog 외, [An Ecosystem for Personal Knowledge Graphs](https://arxiv.org/abs/2304.09572) (AI Open 2024) | PKG 연구의 현재 정리 |
| ○ | W3C, [SKOS Reference](https://www.w3.org/TR/skos-reference/) (2009) | 개념, 동의어(prefLabel, altLabel), 상하위 관계만으로 가벼운 분류 체계. OWL 없이 개인 용어집과 별칭을 다룰 때 |
| ○ | Palantir, [Foundry Ontology Overview](https://www.palantir.com/docs/foundry/ontology/overview/) | 산업에서 "온톨로지"가 뜻하는 것: 객체·속성·링크에 행동(action)을 걸고 호출마다 권한을 검사. 팀이 유지하는 모델과 한 사람의 기억의 대조용 |
| · | Sauermann, van Elst & Dengel, [PIMO](https://www.researchgate.net/publication/225070182_PIMO_-_a_Framework_for_Representing_Personal_Information_Models) (I-SEMANTICS 2007) | 개인 데이터에 형식 온톨로지를 적용하려던 semantic desktop의 시도. 왜 널리 퍼지지 못했는지를 교훈으로 |
| · | Allemang, Hendler & Gandon, [Semantic Web for the Working Ontologist](https://doi.org/10.1145/3382097) 3판 (2020) | RDF, RDFS, OWL 모델링 패턴의 실무서 |
| · | Baader 외, [An Introduction to Description Logic](https://doi.org/10.1017/9781139025355) (2017) | schema 수준 규칙(TBox)과 개별 사실(ABox)을 나누는 이론 |
| · | W3C, [SHACL](https://www.w3.org/TR/shacl/) (2017) | 그래프가 형태 제약을 지키는지 검사. LLM이 뽑은 claim을 저장 전에 검증하는 계층을 설계할 때 |
| · | W3C, [OWL 2 Primer](https://www.w3.org/TR/owl2-primer/) | 위 자료를 읽고 추론·상호운용이 꼭 필요하다고 판단될 때만 |

## 5. 진술 하나의 모양: 출처, 시간, 확신

claim 한 건에 범위·예외·근거·화자·확신·권위·유효기간을 어디에, 어떻게 다는가?

| | 자료 | haema에 주는 것 |
|---|---|---|
| ★ | [Wikidata Help:Statements](https://www.wikidata.org/wiki/Help:Statements), Vrandečić & Krötzsch, [Wikidata](https://doi.org/10.1145/2629489) (CACM 2014) | statement = 값 + qualifier(조건·기간) + reference(근거) + rank(preferred/normal/deprecated). 다만 rank는 "어떤 값을 우선 쓸지"이고 haema의 authority("얼마나 따라야 하는지")와는 다를 수 있습니다(토론에서 codex 지적) |
| ★ | Groth, Gibson & Velterop, [The Anatomy of a Nanopublication](https://doi.org/10.3233/ISU-2010-0613) (2010), [nanopub.net](https://nanopub.net/) | 주장(assertion), 출처(provenance), 발행 정보를 묶은 자기완결 단위 |
| ★ | Fowler, [Bitemporal History](https://martinfowler.com/articles/bitemporal-history.html) (2021) | valid time과 record time. claim의 유효 기간과, 교정으로 과거 claim이 바뀐 이력을 함께 다룰 때 필요합니다 |
| ○ | W3C, [PROV-O](https://www.w3.org/TR/prov-o/) · [PROV-DM](https://www.w3.org/TR/prov-dm/) · [PROV-Overview](https://www.w3.org/TR/prov-overview/) (2013) | Entity, Activity, Agent와 wasDerivedFrom, wasGeneratedBy. 파생 체인과 "교정은 사람(Agent)의 Activity"라는 모델링 |
| ○ | Buneman, Khanna & Tan, [Why and Where: A Characterization of Data Provenance](https://doi.org/10.1007/3-540-44503-X_20) (2001) | "어디서 왔나"와 "왜 결과에 있나"의 구분. 출처 포인터를 원문 위치와 지지 근거 집합으로 나누는 근거 |
| · | Snodgrass, [Developing Time-Oriented Database Applications in SQL](https://www2.cs.arizona.edu/~rts/tdbbook.pdf) (1999) | bitemporal의 원전. 저장 설계 단계에서 |
| · | W3C, [RDF 1.2 Concepts](https://www.w3.org/TR/rdf12-concepts/) | 진술에 대한 진술(triple term). "사용자가 X라고 말했다"와 "X가 사실이다"의 구분 |

## 6. 믿음 수정, 철회, 예외

교정이 오면 기존 claim을 얼마나 고치는가? 근거가 무너지면 어떤 파생 claim이 떨어지는가? 기본값과 예외, 대체는 어떻게 표현하는가?

세 갈래의 자료가 같은 구조를 다른 말로 설명합니다. TMS의 정당화 링크, PROV의 파생 관계, 이벤트 소싱의 투영(11장)은 모두 "claim은 근거에서 다시 계산되는 파생물"이라는 하나의 설계로 모입니다.

| | 자료 | haema에 주는 것 |
|---|---|---|
| ★ | Hansson, [Logic of Belief Revision](https://plato.stanford.edu/entries/logic-belief-revision/) (SEP) | AGM의 확장·축소·수정과 belief base를 쉽게 정리한 입문. 교정이 왔을 때 "최소한으로 고친다"가 무슨 뜻인지. 원 논문보다 먼저 |
| ★ | Doyle, [A Truth Maintenance System](https://doi.org/10.1016/0004-3702(79)90008-0) (1979) | 믿음마다 justification 링크를 두고, 근거가 무너지면 철회를 전파합니다. 엔진을 만들자는 것이 아니라 철회가 무엇을 따라 전파되는가의 개념. §7의 rebuild·사람 판단 보존·forgetting과 직결 |
| ○ | Nute, [Defeasible Logic](https://doi.org/10.1093/oso/9780198537472.003.0007) (1994) | "기본은 A, 이런 경우는 예외"를 우선순위로 표현. "repo 문서는 영어, 연구 노트는 한국어" 같은 구조 |
| ○ | de Kleer, [An Assumption-based TMS](https://doi.org/10.1016/0004-3702(86)90080-9) (1986) | 믿음을 지지하는 가정 집합과 함께 저장해 여러 맥락을 동시에 유지. agent별·출처별로 다른 claim 집합을 다룰 때 |
| · | Alchourrón, Gärdenfors & Makinson, [On the Logic of Theory Change](https://doi.org/10.2307/2274239) (1985) | AGM 원 논문 |
| · | Green, Karvounarakis & Tannen, [Provenance Semirings](https://doi.org/10.1145/1265530.1265535) (2007) | 여러 근거의 결합과 대안을 대수로 표현. 여러 observation이 한 claim을 지지할 때 신뢰도와 철회를 일관되게 계산하는 틀 |
| · | OASIS, [LegalRuleML Core Specification](https://docs.oasis-open.org/legalruleml/legalruleml-core-spec/v1.0/) · [Deontic Logic](https://plato.stanford.edu/entries/logic-deontic/) (SEP) | 조건부. 예외 충돌을 "조건 + 우선순위"로 설명할 수 없다고 확인될 때만 |

## 7. 대화의 의미: 발화가 무엇에 걸리는가

"좋아"는 이번 한 번의 승인인가, 앞으로의 원칙의 승인인가? 누가 말했는가? `docs/sources/coding-agents.md`의 실측(사용자 turn 3,393개 중 1,229개가 20자 미만, 208개가 compaction summary) 때문에 중요합니다.

| | 자료 | haema에 주는 것 |
|---|---|---|
| ★ | Bunt 외, [The ISO Standard for Dialogue Act Annotation, Second Edition](https://aclanthology.org/2020.lrec-1.69/) (LREC 2020) | ISO 24617-2. 2판은 발화 간 의존 관계 표기를 강화했습니다. 승인·거절·수정이 어느 선행 발화에 걸리는지 |
| ★ | Michel 외, [Reading Between the Turns](https://aclanthology.org/2026.luhme-1.3/) (LUHME 2026) | LLM assistant 대화에서 사용자의 repair는 맥락에 따라 실패 신호이기도, 정상 진행이기도 합니다. "바로잡음 = 선호"로 바로 읽으면 안 되는 이유 |
| ○ | Clark & Brennan, [Grounding in Communication](https://doi.org/10.1037/10096-006) (1991) | 대화 참여자가 "서로 이해했다"를 확립하는 과정 |
| · | Core & Allen, [Coding Dialogs with the DAMSL Annotation Scheme](https://www.eecis.udel.edu/~carberry/CIS-885/Papers/Core-Allen-Coding-Damsl.pdf) (1997) | dialogue act 표기의 고전, ISO 24617-2의 전신 |

## 8. 암묵지: 무엇을 꺼낼 수 있고, 바로잡음에서 어떻게 배우는가

어떤 암묵지는 원리적으로 꺼낼 수 없는가? 로그에서 캐는 것과 사람에게 묻는 것 중 무엇을 언제 쓰는가? 수정·반복·거절에서 판단 기준을 어떻게 추론하는가? procedure도 claim인가?

| | 자료 | haema에 주는 것 |
|---|---|---|
| ★ | Collins, [Tacit and Explicit Knowledge](https://doi.org/10.7208/chicago/9780226113821.001.0001) (2010) | 암묵지를 관계적·신체적·집단적으로 나눕니다. 관계적 암묵지는 말로 꺼낼 수 있고 집단적 암묵지는 어렵다는 구분이 haema가 목표로 삼을 claim을 정하는 실용적 기준 |
| ★ | Klein, Calderwood & MacGregor, [Critical Decision Method for Eliciting Knowledge](https://doi.org/10.1109/21.31053) (1989) | 결정적 사건을 질문으로 파고들어 단서와 판단 기준을 뽑는 면담법. 사람에게 무엇을 확인할지의 모델 |
| ★ | Gao 외, [Aligning LLM Agents by Learning Latent Preference from User Edits](https://arxiv.org/abs/2404.15269) (PRELUDE/CIPHER, NeurIPS 2024), [코드](https://github.com/gao-g/prelude) | 수정 기록에서 선호를 글로 된 설명으로 추론하고, 사람이 그 설명을 고칠 수 있습니다. 한계: 실험의 사용자는 GPT-4가 흉내 낸 것 |
| ○ | Liang 외, [Learning Personalized Agents from Human Feedback](https://arxiv.org/abs/2602.16173) (PAHF, Meta 2026), [코드](https://github.com/facebookresearch/PAHF) | 행동 전 확인 질문 + 기억에서 선호 검색 + 행동 후 피드백으로 갱신, 선호가 바뀌는 경우의 평가. haema의 전달·피드백 루프와 같은 모양 |
| ○ | Cooke, [Varieties of knowledge elicitation techniques](https://doi.org/10.1006/ijhc.1994.1083) (1994) | 관찰·면담·과정 추적·개념 기법의 분류. 로그 마이닝과 능동 질문 중 무엇을 고를지의 지도 |
| ○ | Polanyi, [The Tacit Dimension](https://press.uchicago.edu/ucp/books/book/chicago/T/bo6035368.html) (1966) | "말할 수 있는 것보다 더 많이 안다"의 원전. 1장만 |
| ○ | Zhao 외, [ExpeL](https://arxiv.org/abs/2308.10144) (AAAI 2024) | 성공·실패 경험에서 일반 규칙(insight)을 뽑아 쌓기 |
| ○ | Wang 외, [Agent Workflow Memory](https://arxiv.org/abs/2409.07429) (2024) | 반복된 작업 흐름을 절차 기억으로. procedure를 claim으로 볼지의 판단 자료 |
| · | Crandall, Klein & Hoffman, [Working Minds](https://doi.org/10.7551/mitpress/7304.001.0001) (2006) | 인지 과업 분석(CTA) 실무서. 분석과 표현 장이 claim 스키마 설계에 옮겨집니다 |
| · | Nonaka & Takeuchi, [The Knowledge-Creating Company](https://doi.org/10.1093/oso/9780195092691.001.0001) (1995) | SECI 모델. episode → claim을 외재화, briefing을 내면화로 보면 haema의 루프가 SECI 한 바퀴와 같은 모양 |

## 9. LLM 시대의 agent memory 시스템

위 개념들을 실제 시스템은 어떻게 조합했는가? 화자·권위·근거 id·규범·철회를 어디에 두는가? 2~8장을 읽은 뒤 대조표로 읽기를 권합니다. 먼저 읽으면 이 시스템들의 용어가 설계 근거로 굳을 수 있습니다.

| | 자료 | haema에 주는 것 |
|---|---|---|
| ★ | Rasmussen 외, [Zep](https://arxiv.org/abs/2501.13956) (2025), [Graphiti](https://github.com/getzep/graphiti) | 원본 episode와 파생 엔티티 그래프를 함께 두고, bi-temporal로 사실을 지우지 않고 무효화합니다. haema §6과 가장 가까운 공개 설계 |
| ○ | Chhikara 외, [Mem0](https://arxiv.org/abs/2504.19413) (2025) | 추출 → 통합(ADD/UPDATE/DELETE/NOOP) → 검색. 새 관찰이 기존 claim과 부딪힐 때의 가장 단순한 갱신 규칙 |
| ○ | Latimer 외, [Hindsight is 20/20](https://arxiv.org/abs/2512.12818) (2025) | world / experience / opinion / observation 네 네트워크. 의견과 믿음을 확신도와 함께 갱신하는, 사실과 판단을 분리한 설계 |
| ○ | Xu 외, [A-MEM](https://arxiv.org/abs/2502.12110) (2025) | 제텔카스텐식 노트 연결, 새 기억이 옛 기억을 고쳐 쓰는 기억 진화 |
| ○ | Packer 외, [MemGPT](https://arxiv.org/abs/2310.08560) (2023) | context 안팎의 메모리를 OS처럼 계층화. push(briefing)와 pull(get_context)의 역할 분담을 생각할 때 |
| · | Gutiérrez 외, [HippoRAG](https://arxiv.org/abs/2405.14831) (2024) | 해마 색인 이론을 검색에 적용. 이름은 같은 이론에서 왔지만 목적은 검색(non-goal)이라 차이를 확인하는 용도 |

## 10. 개인 정보 관리(PIM)

흩어진 개인 기록을 하나의 색인으로 묶어 다시 쓰는 일은 PIM 연구가 20년 넘게 다뤘습니다. "다 저장하는 것보다 주석, 연결, 다시 찾기가 어렵다"는 교훈이 "아카이브가 아니라 색인"이라는 원칙을 뒷받침합니다.

| | 자료 | haema에 주는 것 |
|---|---|---|
| ★ | Dumais 외, [Stuff I've Seen](https://doi.org/10.1145/860435.860451) (SIGIR 2003) | 메일·파일·웹을 하나의 색인으로 묶은 시스템과 사용 연구. 여러 저장소를 읽기 전용으로 통합 색인하는 haema 구조와 가장 닮았습니다 |
| ★ | Gemmell, Bell & Lueder, [MyLifeBits](https://doi.org/10.1145/1107458.1107460) (CACM 2006) | 평생 기록을 전부 저장해 본 실험. 저장은 쉽고 주석·링크·검색이 어렵다는 교훈 |
| ○ | Bush, [As We May Think](https://www.w3.org/History/1945/vbush/vbush-all.shtml) (1945, W3C 보관본) | 연상 경로(trail)를 가진 개인 기억 장치 Memex |
| ○ | Kleppmann 외, [Local-first software](https://www.inkandswitch.com/essay/local-first/) (Ink & Switch, 2019) | 로컬 퍼스트의 일곱 가지 이상과 CRDT. local-only 원칙과 나중의 여러 기기 동기화 |
| · | Jones, [Keeping Found Things Found](https://doi.org/10.1016/b978-0-12-370866-3.x5001-2) (2007) | PIM 표준 교과서 |
| · | Whittaker, [Personal information management: From information consumption to curation](https://doi.org/10.1002/aris.2011.1440450108) (ARIST 2011) | PIM 연구를 보관·관리·활용 관점으로 정리한 리뷰 |

## 11. 파생 데이터와 이벤트 소싱

episode와 observation을 append-only 로그로, claim을 그 로그의 투영(projection)으로 보면 6장의 철회가 "투영을 다시 계산한다"는 문제로 바뀝니다.

| | 자료 | haema에 주는 것 |
|---|---|---|
| ★ | Kleppmann & Riccomini, [Designing Data-Intensive Applications](https://www.oreilly.com/library/view/designing-data-intensive-applications/9781098119058/) 2판 (2026) | 파생 데이터와 스트림 처리 장만. "원천 저장소는 진실의 원천, haema는 파생 데이터"라는 구분의 이론적 바탕 |
| ○ | Fowler, [Event Sourcing](https://martinfowler.com/eaaDev/EventSourcing.html) (2005) | 상태를 이벤트 로그에서 재생. 교정과 피드백을 도메인 이벤트로 두면 평가 사례가 로그에서 나옵니다 |
| ○ | Fowler, [CQRS](https://martinfowler.com/bliki/CQRS.html) (2011) | 쓰기 모델과 읽기 모델의 분리. 수집·통합(sleep)은 쓰기, briefing·get_context는 읽기 |
| · | Evans, [Domain-Driven Design](https://www.domainlanguage.com/ddd/) (2003) · Vernon, [Implementing Domain-Driven Design](https://www.informit.com/store/implementing-domain-driven-design-9780321834577) (2013) | 수집·지식·제공을 bounded context로 나눌 때 |

## 12. 법률 실무자의 암묵지 (두 번째 도메인)

같은 방법론이 법률 실무자의 판단(계약 검토 기준, 협상 입장, 예외 승인)에도 통하는가? 법령·판례 자체는 대상이 아닙니다(Q8).

정본 논문은 없고 산업 관행이 기준입니다. 핵심 구조는 **contract playbook**입니다. 조항별로 preferred position(선호 입장), fallback(양보 가능한 대안), walk-away 또는 must-escalate(받을 수 없는 선, 상급 승인 필요), 그리고 그 이유를 적습니다. haema의 claim(규범 + 범위 + 예외 + 이유 + 권위)과 같은 모양입니다.

| | 자료 | haema에 주는 것 |
|---|---|---|
| ★ | eBrevia, [Playbook-Driven Contract Review](https://www.ebrevia.com/playbook-driven-contract-review) | playbook의 구성 요소(선호 문구, fallback, 위험 등급, escalation 규칙)와 출처 추적 |
| ○ | Haqq, [How to Turn a Legal Playbook Into an AI Skill (and Govern It)](https://www.haqq.ai/blog/legal-playbook-ai-skill-governance) | playbook을 AI skill로 만들고 과거 계약으로 검증하며, 누가 소유·버전·승인하는지. "procedure를 host skill로 내보낼 것인가"(decisions.md Open)와 연결 |
| · | Thomson Reuters, [Are legal playbooks right for your business?](https://legal.thomsonreuters.com/en/insights/articles/are-legal-playbooks-right-for-your-business) (2021) | 법률 실무에서 playbook이 쓰이는 맥락 |

## 13. 평가: 무엇으로 좋아졌다고 말할 것인가

공개 benchmark는 모두 "대화 속 사실·선호를 기억해서 답하는가"를 잽니다. §9가 재려는 "agent가 그 claim을 갖고 있었는가, 무시했는가, 틀렸는가"는 직접 재지 않으므로 자체 평가 사례가 필요합니다.

| | 자료 | haema에 주는 것 |
|---|---|---|
| ★ | Zhao 외, [Do LLMs Recognize Your Preferences? (PrefEval)](https://arxiv.org/abs/2502.09597) (ICLR 2025) | 긴 대화에서 명시적·암묵적 선호를 추론하고 따르는지. 암묵지 전달에 가장 가까운 benchmark |
| ★ | Wu 외, [LongMemEval](https://arxiv.org/abs/2410.10813) (ICLR 2025) | 정보 추출, 세션 간 추론, 시간 추론, 지식 갱신, 답하지 않기(abstention). claim 갱신과 "모름" 처리를 시험하는 틀 |
| ★ | Husain, [Your AI Product Needs Evals](https://hamel.dev/blog/posts/evals/) (2024), [FAQ](https://hamel.dev/blog/posts/evals-faq/) | 실행 기록 검토 → 도메인 맞춤 테스트 → LLM 심판 순서의 실무 지침. "교정을 평가 사례로"와 바로 맞습니다 |
| ○ | Jiang 외, [Know Me, Respond to Me (PersonaMem)](https://arxiv.org/abs/2504.14225) (2025) | 선호가 시간에 따라 바뀌는 것을 따라가는지 |
| ○ | Hu 외, [Evaluating Memory in LLM Agents via Incremental Multi-Turn Interactions (MemoryAgentBench)](https://arxiv.org/abs/2507.05257) (2025) | 정확한 검색, 학습, 장기 이해, 충돌 해소. sleep 단계 회귀 테스트 설계에 참고 |
| ○ | Maharana 외, [LoCoMo](https://arxiv.org/abs/2402.17753) (ACL 2024) | 매우 긴 대화 기억. Mem0, Zep이 주로 이것으로 비교합니다 |
| · | Shankar 외, [Who Validates the Validators?](https://arxiv.org/abs/2404.12272) (2024) | LLM 심판을 사람 판단에 맞추기. 교정 데이터로 심판 자체를 검증할 때 |

## 14. 부록: §6 이후에 볼 자료 (delivery, 검색, 보안)

§6을 다시 정한 뒤, delivery(§4·§5, Q9에서 고정)와 공개 범위, 저장소 보호(decisions.md Open)를 설계할 때 봅니다.

### 14.1 Context engineering: briefing에 무엇을 얼마나, 어떤 순서로

| | 자료 | haema에 주는 것 |
|---|---|---|
| ★ | Anthropic, [Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) (2025) | just-in-time, compaction, 구조화된 노트, 서브에이전트. "가장 적은 수의 고신호 토큰"이 briefing 설계 기준 |
| ★ | Chroma, [Context Rot](https://research.trychroma.com/context-rot) (2025) · Liu 외, [Lost in the Middle](https://arxiv.org/abs/2307.03172) (2023) | 입력이 길수록 성능이 흔들린다는 실험과, 위치에 따른 차이. "골라서 짧게"와 항목 순서의 근거 |
| ○ | Anthropic, [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) (2024) | 워크플로와 에이전트의 구분. sleep을 정해진 워크플로로 둘지 판단하는 에이전트로 둘지 |
| ○ | LangChain, [Context Engineering](https://blog.langchain.com/context-engineering-for-agents/) (2025) | 쓰기·고르기·압축·격리의 네 전략 |
| ○ | Ji, [Context Engineering for AI Agents: Lessons from Building Manus](https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus) (2025) | KV 캐시를 위해 앞부분 고정, 파일시스템을 컨텍스트로, 실패 흔적 남기기 |
| ○ | Anthropic, [How Claude remembers your project](https://code.claude.com/docs/en/memory) · [Memory tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool) | CLAUDE.md 계층, 자동 메모리, 파일 기반 메모리 도구. haema가 host memory와 겹치지 않고 무엇을 보완할지(decisions.md Open "Host memory") |

### 14.2 검색 (검색은 위임 대상이지만, 위임할 도구를 고를 때)

| | 자료 | haema에 주는 것 |
|---|---|---|
| ○ | Anthropic, [Introducing Contextual Retrieval](https://www.anthropic.com/news/contextual-retrieval) (2024) | 조각마다 문맥 설명을 붙이고 BM25와 임베딩으로 함께 색인. 맥락이 끊기기 쉬운 메시지·메일 조각에 맞습니다 |
| ○ | Robertson & Zaragoza, [The Probabilistic Relevance Framework: BM25 and Beyond](https://doi.org/10.1561/1500000019) (2009) | BM25와 필드별 가중치(BM25F) |
| ○ | Cormack, Clarke & Büttcher, [Reciprocal Rank Fusion](https://doi.org/10.1145/1571941.1572114) (SIGIR 2009) | 학습 없이 여러 검색 순위를 합치는 하이브리드 검색의 기본 |
| · | Manning, Raghavan & Schütze, [Introduction to Information Retrieval](https://nlp.stanford.edu/IR-book/) (2008) | 역색인, tf-idf, 평가 지표의 공통 어휘. 무료 교과서 |
| · | Thakur 외, [BEIR](https://arxiv.org/abs/2104.08663) (2021) · Muennighoff 외, [MTEB](https://arxiv.org/abs/2210.07316) (2022) | 도메인이 바뀌면 임베딩 검색이 BM25보다 약해질 수 있다는 근거, 로컬 임베딩 모델 비교 |
| · | Kim 외, [AutoRAG](https://arxiv.org/abs/2410.20878) (2024), [저장소](https://github.com/Marker-Inc-Korea/AutoRAG) | RAG 파이프라인 자동 최적화의 원 논문. 저장소는 이후 AutoRAG 2.0(개인 사서 agent)으로 방향을 바꿨습니다. haema와의 관계는 [references.md](../references.md) §2 |

### 14.3 프라이버시, 접근 범위, 도구 설계

| | 자료 | haema에 주는 것 |
|---|---|---|
| ★ | Willison, [The lethal trifecta for AI agents](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/) (2025) | 개인 데이터 + 신뢰할 수 없는 콘텐츠 + 외부 통신이 한 에이전트에 모이면 데이터가 샙니다. haema 위협 모델의 출발점 |
| ★ | Nissenbaum, [Privacy as Contextual Integrity](https://digitalcommons.law.uw.edu/wlr/vol79/iss1/10/) (2004) | 정보는 원래 맥락의 규범을 따라 흘러야 한다. "카톡 내용을 업무 에이전트에 넘기지 않는다" 같은 disclosure policy(§5)를 말로 정의하는 틀 |
| ○ | Debenedetti 외, [Defeating Prompt Injections by Design (CaMeL)](https://arxiv.org/abs/2503.18813) (2025) | 제어 흐름과 데이터 흐름을 나누고 capability 기반 정책으로 인젝션을 막습니다. 남이 쓴 메일이 claim이나 briefing에 명령으로 스며들지 않게 |
| ○ | Anthropic, [Writing effective tools for agents](https://www.anthropic.com/engineering/writing-tools-for-agents) (2025) | 도구 이름, 토큰 효율적인 응답, 평가로 도구 고치기. get_context, explain, record_feedback에 적용 |
| ○ | [Model Context Protocol 명세 (2025-11-25)](https://modelcontextprotocol.io/specification/2025-11-25) · [Security Best Practices](https://modelcontextprotocol.io/specification/2025-11-25/basic/security_best_practices) | Tools, Resources, Prompts, Roots, Elicitation. 로컬 서버의 위협 목록과 confused deputy |
| · | Miller, [Robust Composition](http://www.erights.org/talks/thesis/) (2006) | object-capability 보안. 에이전트에게 전역 권한 대신 좁은 범위의 핸들을 주는 원리 |

## 설계 질문 → 먼저 볼 자료

| 설계 질문 | 먼저 볼 자료 | 장 |
|---|---|---|
| 층(record, episode, observation, claim)을 어디서 나눌까, 아니면 다르게 나눌까 | CoALA, CLS 이론, Generative Agents, Hu survey | 1, 2 |
| sleep을 언제, 무엇을 미리 계산할까 | Sleep-time Compute, Letta, Mem0 | 2, 9 |
| 텍스트에서 무엇을 어떤 단위로 뽑을까, schema를 닫을까 | Jurafsky & Martin, EDC, LangExtract | 3 |
| 온톨로지를 쓸까, 가벼운 schema로 충분할까 | Ontology 101, Balog & Kenter, Hogan, SKOS | 4 |
| rule, default, hint의 의미를 어떻게 정의할까 | Reiter, Brachman & Levesque, Non-monotonic Logic SEP | 4 |
| claim 레코드에 근거, 범위, 우선순위를 어떻게 붙일까 | Wikidata Statements, Nanopublication, PROV-O, Buneman | 5 |
| 시간에 따라 바뀐 claim을 어떻게 보관할까 | Bitemporal History, Zep | 5, 9 |
| 교정이 오면 무엇을 고치고 무엇을 철회할까 | Belief Revision SEP, Doyle TMS, Provenance Semirings, Nute | 6 |
| 짧은 응답이 무엇에 동의한 것인지 어떻게 알까 | ISO 24617-2, Michel 2026, Clark & Brennan | 7 |
| 로그에서 무엇을 끌어낼 수 있고, 언제 사람에게 물을까 | Collins, Critical Decision Method, Cooke, PRELUDE, PAHF | 8 |
| claim을 그래프로 저장할까 | Hogan, Balog & Kenter, Zep | 4, 9 |
| 원본과 파생 데이터를 어떻게 나눌까 | DDIA, Event Sourcing, CQRS | 11 |
| 같은 방법이 법률 실무에도 통할까 | contract playbook 자료 | 12 |
| 잘 동작하는지 어떻게 알까 | PrefEval, LongMemEval, Husain | 13 |
| briefing에 얼마나, 어떤 순서로 넣을까 | Context engineering, Context Rot, Lost in the Middle | 14.1 |
| 에이전트별 범위와 보안을 어떻게 강제할까 | Lethal trifecta, Contextual Integrity, CaMeL, MCP 보안 | 14.3 |

## 뺀 것

- RDF/OWL/SKOS 스택 정독: 4장 자료로 필요성이 확인될 때만 봅니다.
- 고전 NER/RE 모델 학습: 추출은 frontier model이 맡습니다(Q1). 3장의 교과서 장으로 개념만 잡습니다.
- lifelogging 연구사, GraphRAG, LightRAG: 검색과 아카이브는 non-goal입니다.
- 법령·판례 구조화 표준(Akoma Ntoso, ELI 등): Q8에서 대상 밖으로 정했습니다.

## 확인하지 못한 것

- Introduction to Information Retrieval: 이 환경에서 페이지가 응답하지 않았습니다. 널리 알려진 공식 주소입니다.
- PIMO: 원문 PDF 링크가 깨져 있어 ResearchGate 서지 페이지로 연결했습니다.
- Tulving 1972: 원문 대신 저자의 Citation Classic 회고 글로 연결했습니다.
- RDF 1.2 Concepts: 페이지는 있지만 정식 권고안(Recommendation) 상태인지는 확인하지 않았습니다.
- 책은 출판사 페이지나 DOI로 연결했고, 본문은 열어 보지 않았습니다.
