설계 토론이므로 저장소 문서부터 읽고, 현재 memory model 가설과 이미 모아 둔 자료가 학습 순서에 어떻게 걸리는지 확인하겠습니다.

문서상 §6은 전부 가설이고, 학습은 그 가설을 다시 쓰게 하는 결정에만 써야 합니다. 인용할 논문이 실제로 있는지 확인한 뒤 커리큘럼을 짜겠습니다.

## Recommendation

C입니다. 한 사람 기준 약 4주이고, 단위마다 `docs/research/` 노트 하나가 나오며, 마지막에 architecture §6의 유지·변경·기각 표가 있어야 끝입니다. 이미 정리된 AutoRAG와 CocoIndex는 다시 배우지 않습니다. Delivery(§4, §5)는 Q9대로 고정입니다.

| 순서 | 주제 | haema에 던지는 질문 | 핵심 자료 (논문/시스템, 연도) | 필수/선택 |
| --- | --- | --- | --- | --- |
| 0 | 결정 목록과 제품 기억의 빈칸 | 노트가 끝날 때 고쳐야 할 §6 항목은 무엇인가. 지금 제품이 비워 둔 칸(이유, 범위, 근거, 화자, 권위, 유효기간)은 어디인가 | architecture §6. ChatGPT memory, Claude memory의 공개 제품 설명 (2024년 전후) | 필수. 하루 이내 |
| 1 | 출처, 시간, 규범 | claim에 고정할 필드는 무엇인가. 사실이 참이었던 시간과 시스템이 알게 된 시간을 가를 것인가. 규범은 사실과 다른 형식인가. rule / default / hint로 충분한가 | PROV-O (W3C, 2013). valid time / transaction time: Snodgrass, *Developing Time-Oriented Database Applications in SQL*, 1999. Von Wright, "Deontic Logic", *Mind*, 1951. OASIS LegalRuleML (규범의 authority와 시간 메타데이터만) | 필수. 약 1주 |
| 2 | 추출 단위 | observation은 triple인가, event인가, dialogue act인가. 서빙용 schema는 닫고 개인적 사실은 열 것인가. 사람, repo, channel의 동일시는 어디까지인가 | Banko et al., Open Information Extraction, IJCAI 2007. Jurafsky & Martin, *Speech and Language Processing*, Information Extraction 장. Elmagarmid, Ipeirotis, Verykios, "Duplicate Record Detection: A Survey", IEEE TKDE 2007. Core & Allen, DAMSL, 1997. `docs/sources/coding-agents.md`의 측정(짧은 응답, compaction, 한 요청 안의 refinement)에 대어 본다. 선택: Wadhwa, Amir, Wallace의 LLM relation extraction, 2023 (서지 확인 필요) | 필수. 약 1주 |
| 3 | 암묵지를 진술로 승격 | 바로잡음, 반복, 거절에서 이유, 범위, 예외, 권위가 어떻게 붙는가. 한 번의 말과 반복된 행동은 다른 승격인가. procedure는 claim인가 | Polanyi, *The Tacit Dimension*, 1966 (일부). Cooke, "Varieties of knowledge elicitation techniques", IJHCS 1994. Klein, Calderwood, MacGregor, Critical Decision Method, IEEE Trans. SMC 1989. contract playbook 실무: preferred / fallback / walk-away와 rationale (정본 논문 없음, WorldCC 계열 실무). 기본 예는 월요일 미팅과 commit 언어. 선택: Nonaka, "The Knowledge-Creating Company", HBR 1991 (externalization만) | 필수. 약 4일 |
| 4 | 한 사람의 그래프 | entity와 scope를 사람이 유지하는 온톨로지로 둘 것인가, 다시 만들 수 있는 파생물로 둘 것인가. 온톨로지를 채택할 것인가 | Balog & Kenter, "Personal Knowledge Graphs: A Research Agenda", ICTIR 2019. Skjæveland, Balog 등, "An Ecosystem for Personal Knowledge Graphs", AI Open 2024. Sauermann, van Elst, Dengel, PIMO, 2007. Palantir Ontology 제품 문서 (논문 아님, 유지되는 객체 모델과의 대조). NEPOMUK는 프로젝트(2006–2008)로만 보고, 정본 논문 1편은 노트에서 고름 (제목 확인 필요) | 필수. 약 4일 |
| 5 | 현재 agent memory와 대조 | Record → Episode → Observation → Claim을 유지할 것인가. 각 시스템이 화자, 권위, harness가 부여한 evidence id, 규범을 어떻게 다루는가 | Park et al., Generative Agents, UIST 2023. Sumers et al., CoALA, 2023. Gutiérrez et al., HippoRAG, arXiv 2405.14831, 2024. Rasmussen et al., Zep / Graphiti, arXiv 2501.13956, 2025. Mem0, 2025 (서지 확인 필요). Zhang et al., "A Survey on the Memory Mechanism of Large Language Model-based Agents", ACM TOIS 2025 (지도로만. 인용을 따라가지 않음). 선택: Packer et al., MemGPT, arXiv 2310.08560, 2023. Edge et al., GraphRAG, 2024. A-MEM, 2025 (서지 확인 필요) | 필수. 약 1주 |
| 6 | 평가를 §9에 고정 | LongMemEval과 LoCoMo가 무시, 오답, 공백을 재는가 | Wu et al., LongMemEval, arXiv 2410.10813, 2024. Maharana et al., LoCoMo, ACL 2024 | 필수. 이틀 |

뺀 것입니다. RDF/OWL/SKOS/schema.org를 스택으로 배우는 과정, OWL-Time 명세 정독, Allen interval algebra, lifelogging, Glean, Apple semantic index, Microsoft Graph를 주제로 삼는 과정, IE 시스템 목록(OLLIE, ClausIE 등), Nonaka를 기둥으로 두는 과정입니다.

## Rationale

이 학습의 산출은 §6 개정안입니다. Q9가 재정의를 기다리는 것은 serving needs, 층, claim 종류, authority입니다. 다른 미결 항목은 그 결과를 기다립니다. 교양으로 읽히고 이 네 칸을 바꾸지 못하는 자료는 이번 범위 밖에 있습니다.

순서는 결정이 의존하는 방향입니다. 0은 제품 기억이 비워 둔 칸을 적어, 이후 읽기의 대조표로 씁니다. 1은 그 칸의 이름입니다. 유효 시간과 기록 시간, 출처(누가, 무엇에서 나왔는가), 규범의 modality가 정해지지 않으면 Graphiti의 timestamp가 어느 시간인지 물을 수 없습니다. 2는 observation의 종류입니다. 코딩 세션의 신호는 뉴스 기사식 triple보다 dialogue act에 가깝고, `coding-agents.md`는 이미 짧은 응답, compaction 요약, 한 요청 안의 refinement를 재어 두었습니다. 3은 IE가 뽑지 못하는 연산입니다. 말로 하지 않은 규칙이 이유, 범위, 예외, 권위를 얻는 과정이고, 한 번의 진술과 반복된 행동의 승격이 여기서 갈립니다. procedure를 claim으로 둘지도 여기서 답합니다. 4는 온톨로지 채택 여부입니다. Balog와 Kenter(2019)의 핵심은 개인 그래프의 술어가 많고, 희소하고, 수명이 짧다는 점입니다. Palantir Ontology는 행동이 걸리는 객체 모델을 팀이 유지할 때 성립합니다. haema는 한 사람의 기억이고 스스로 행동하지 않습니다. 이 단위의 노트가 "채택" 또는 "작은 닫힌 schema와 그 밖의 open predicate"을 명시해야 합니다. 5는 그 언어를 가진 뒤에 가설과 논문을 같은 표에 올립니다. HippoRAG는 해마 색인 이론을 multi-hop 검색에 쓰고, haema의 이름과 "보관소가 아니라 색인"이라는 문장이 검색 제품으로 끌려갈 위험이 여기 있습니다. 6은 §9의 세 비율을 기준으로 두고, 두 벤치마크가 대화 QA라는 점을 확인한 뒤 채택하지 않는 노트입니다.

A의 1번과 2번 안에 필요한 조각은 남겼습니다. Open IE와 schema의 대비, entity resolution, PROV-O, bitemporal, deontic, LegalRuleML의 메타데이터입니다. 스택과 명세 정독은 §11이 미룬 저장 기술이라 설계 필드를 바꾸지 않습니다.

## Risks of my option · Risks of the others

이 안의 위험은 네 가지입니다. 1–3이 길어지면 필드만 늘고 세션과 어긋납니다. 그래서 2는 이 기계의 세션에 대어 보고, 노트에 유지·변경·기각이 없으면 그 읽기를 멈춥니다. OWL을 빼면 모순을 기계가 검사해야 한다는 결론의 돌아올 자리가 없습니다. 1의 노트가 추론이 필요하다고 하면 OWL-RL 수준의 짧은 우회만 허용합니다. Graphiti를 늦게 만나 이미 공개된 temporal 모델을 한 주 늦게 봅니다. 그 지연은, timestamp의 의미를 먼저 정하기 위한 것입니다. LegalRuleML과 playbook이 있으면 법률이 첫 도메인을 밀어냅니다. 3의 기본 예는 architecture에 이미 있는 코딩과 일상입니다.

A는 §6에 막힌 결정을 일곱 주제 분량만큼 기다리게 합니다. schema.org, SKOS, lifelogging, Glean, Apple semantic index, LoCoMo 채점은 claim의 필드와 승격 규칙을 바꾸지 않습니다. 교과서 순서는 텍스트에서 지식 그래프를 만드는 연습을 시키고, semantic desktop은 그 연습을 한 사람 규모에서 이미 통과하지 못했습니다.

B는 가설이 이미 episode, consolidation, hippocampal index라는 말로 적혀 있는데 references.md §4가 아직 미검토라는 점과 맞물립니다. Generative Agents와 Graphiti를 먼저 읽으면 그 말이 설계의 근거가 됩니다. 두 시스템은 화자, 권위, harness가 부여하는 evidence id, 규범을 중심 문제로 두지 않아서, "필요하면 기초로 내려간다"는 규칙만으로는 빈칸이 필요로 보이지 않습니다. 사용자가 요구한 순서, 곧 특정 기술 이전의 구조화 기본기와도 어긋납니다. 0의 반나절 제품 대조는 B가 아닙니다. 빈칸 목록이고, schema를 주는 논문은 1–4 뒤에 읽습니다.

## What would change my mind

- 목표가 약 한 달 안의 §6 재정의가 아니라 이 분야의 장기 소양이라면 A가 맞습니다.
- Graphiti와 Generative Agents를 이틀만 읽었을 때, 두 논문이 haema에 없는 구분을 새로 이름 붙이고 그 구분이 PROV-O, bitemporal, deontic에 없다면 그 둘을 1 앞으로 올립니다.
- 코딩 세션에 대어 봤더니 valid time과 규범 modality가 문장과 citation으로 충분하면 1을 하루로 줄이고 2를 앞으로 당깁니다. 그때 먼저 읽을 자료는 제품 논문이 아니라 이 기계의 세션입니다.
- procedure를 host skill로 내보내기로 이미 정하면 그 자료를 3으로 올립니다. 지금은 그 결정이 §6을 기다립니다.
