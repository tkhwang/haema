# Debate · haema의 memory model(architecture §6)을 재정의하고 구현에 들어가기 전에, 무엇을 어떤 순서로 학습해야 하는가?

decision: Q11 · artifact: docs/decisions.md (standalone; task: docs/tasks/study-curriculum/) · run: 2026-12-17 · peers: claude, codex (gpt-6.3-astra), grok

## Question

haema의 memory model(architecture §6)을 재정의하고 구현에 들어가기 전에, 무엇을 어떤 순서로 학습해야 하는가?

## Context

- `docs/architecture.md` §1: Goals 5(도메인 중립 암묵지 방법론, 법률 실무가 두 번째 검증 도메인), Non-goals(공적 법령·판례 구조화 제외)
- `docs/architecture.md` §6: 조사 후 재정의할 가설 (serving needs, layers, claim kinds, authority levels 전부)
- `docs/decisions.md`: Open "Memory model (after research)", Decision Log Q8–Q10
- `docs/references.md`: AutoRAG, CocoIndex 정리; §4 미검토 목록(Generative Agents, HippoRAG, Mem0, A-MEM, Zep/Graphiti, MemGPT/Letta, LongMemEval, LoCoMo)
- `docs/sources.md`, `docs/sources/*.md`: 소스 그룹과 ingestion 초안
- `README.ko.md`: 개념(사실·상태·암묵지; episode → observation → claim → briefing)
- 사용자 요청: 특정 기술(AutoRAG 등) 이전의 비정형 데이터 구조화 기본 기술 이해, 온톨로지 적용 방법 또는 더 나은 방안, 논문과 산업 best practice

## Options on the table

- A. 7개 주제, 기초 → 응용 순서: (1) 정보 추출 기초 (2) 지식 표현(온톨로지, property graph, 출처·시간·규범 표현) (3) 개인 지식 그래프 (4) 암묵지(지식경영, elicitation, 피드백에서 규칙 학습) (5) LLM 시대 agent memory (6) 산업 사례(개인·법률 실무) (7) 평가
- B. 응용 먼저: (5)(6)으로 현재 수준을 본 뒤 필요한 기초로 내려간다
- C. 주제를 더하거나 빼거나 재구성한다 (peer가 제안)

## Rounds

- r1 · claude: C. 결정 순서로 재구성, 맨 앞에 정답 claim probe, agent memory 지형을 1번에, 6~8주 ([r1-claude.md](study-topics/r1-claude.md))
- r1 · codex: C. 평가 사례와 competency questions로 시작, dialogue act·truth maintenance를 독립 주제로, 16시간 ([r1-codex.md](study-topics/r1-codex.md))
- r1 · grok: C. §6 결정 목록과 제품 빈칸으로 시작, 출처·시간·규범을 1번에, agent memory는 뒤로, 약 4주 ([r1-grok.md](study-topics/r1-grok.md))
- r2 · claude: C. 세 첫 단계를 합침, dialogue act·TMS 수용, agent memory를 뒤로, deontic은 조건부, statement model과 선호 학습 유지, 약 50시간 ([r2-claude.md](study-topics/r2-claude.md))
- r2 · codex: C. 정답 briefing을 먼저, statement model·PRELUDE 수용, rank ≠ authority, LegalRuleML 발췌는 필수, 24시간 ([r2-codex.md](study-topics/r2-codex.md))
- r2 · grok: C. IE 기초는 독립 단원 없이 dialogue 단원의 메모로, 형식 온톨로지·LegalRuleML은 조건부로 내림, 약 4주(상한 5주) ([r2-grok.md](study-topics/r2-grok.md))

## Synthesis

**모두 동의한 것**

- 원래 A안(7개 주제, 기초 → 응용)이 아니라 재구성(C). 학습의 산출물은 분야 개론이 아니라 §6의 네 칸(serving needs, layers, claim kinds, authority)에 대한 유지·변경·기각 결정이다.
- 각 단원은 `docs/research/` 노트 하나로 끝나고, 노트에 §6의 어느 줄을 유지·변경·기각하는지 적는다. 적을 것이 없으면 그 단원의 읽기를 멈춘다.
- 0단계: §6 결정 목록, 평가 사례 12개(coding 6, 생활 4, 법률 2; 일부는 마지막까지 봉인), 라벨 없는 산문 정답, "말하면 안 되는 것" 사례, ChatGPT·Claude memory가 비워 둔 칸 확인.
- 필수 주제: dialogue act(발화가 무엇에 걸리는가), claim 해부도(statement model, provenance, bitemporal), 철회(truth maintenance의 개념만), 바로잡음에서 규범으로의 승격(PRELUDE/CIPHER와 Critical Decision Method), 온톨로지 채택 여부를 결정 하나로 내는 단원(닫힌 schema + open predicate와 비교), 평가.
- agent memory 시스템(Generative Agents, CoALA, Mem0, Zep/Graphiti)은 기초 뒤에 대조표로 읽는다. 먼저 읽으면 그 용어가 설계의 근거로 굳는다.
- 범위 밖: RDF/OWL 스택 정독, SKOS, schema.org, 고전 NER/RE, lifelogging, PIMO/NEPOMUK 정독, HippoRAG·GraphRAG, MemGPT 정독, SECI를 기둥으로 두는 것. 조건부: OWL, deontic logic, LegalRuleML 심화, contextual integrity.
- 법률은 출발점이 아니라 일반화 시험대(봉인 사례 2건).

**남은 차이 (사람이 정할 것)**

1. IE 기초를 독립 단원으로 둘 것인가. claude·codex: 독립(3~6시간). grok: dialogue 단원 끝의 메모로 흡수. 사용자의 원 요청("특정 기술 이전의 기본 기술 이해")은 독립 쪽을 지지한다.
2. 분량. codex 24시간(주 6시간, 4주), grok 약 4주(상한 5주), claude 약 50시간(주 10~12시간, 4~5주).
3. 0단계의 출발점. codex: 정답 briefing을 먼저 쓰고 필요한 지식을 역추적(outside-in, §2). claude·grok: 정답 claim을 라벨 없이 산문으로. 둘은 순서만 다르고 함께 쓸 수 있다.
4. LegalRuleML 발췌(defeasibility·authority·temporal). codex: 필수 발췌. claude·grok: 조건부.

**토론 중 정리된 사실**

- codex가 Round 1에서 든 "Learning Personalized Agents from Human Feedback"(arXiv 2602.16173)은 claude·grok 모두 확인하지 못했고, codex도 Round 2 최종안에서 뺐다. 커리큘럼에 넣지 않는다.
- Michel et al., "Reading Between the Turns"(LUHME 2026)는 claude가 확인하지 못했다. 노트에서 읽기 전 확인 대상.
- Wikidata rank와 haema authority가 1:1로 대응하는가(claude) 아닌가(codex)는 사실 문제가 아니라 claim 해부도 단원이 답할 질문이다. codex가 든 차원(attribution, evidence, confidence, confirmation, authority, scope)을 그 단원의 질문 목록에 넣는다.

**추천**

9단원 통합 커리큘럼, 약 40시간(주 10시간, 4주, 상한 5주).

0 결정 목록·사례·빈칸 (briefing을 먼저 쓰고 claim으로 역추적) → 1 IE 기초(얇게, 독립) → 2 dialogue act → 3 claim 해부도 → 4 철회와 예외 → 5 바로잡음에서 규범으로 → 6 개념 모델과 온톨로지 채택 → 7 agent memory 대조 → 8 평가와 §6 재작성. LegalRuleML·deontic·OWL·contextual integrity는 조건부.

뒤집을 조건: 장기적인 분야 소양 자체가 목표라면 원래 A안. 0단계 사례에서 가치 있는 claim 대부분이 사람·프로젝트에 관한 사실로 나오면 IE·entity resolution과 온톨로지 단원을 앞당기고 비중을 키운다.
