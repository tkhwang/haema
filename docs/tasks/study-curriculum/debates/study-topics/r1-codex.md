## Recommendation

**C. 학습 순서를 재구성합니다.** A의 기초 학습 방향은 유지하되, 평가를 처음과 마지막에 배치하고, **대화의 의미 해석, 암묵지의 명시화, 기존 지식의 수정**을 각각 독립된 주제로 다루겠습니다.

제가 생각하는 haema의 핵심 연구 질문은 다음과 같습니다.

> 한 사람이 과거에 한 말과 행동으로부터, 앞으로도 적용할 수 있는 지식을 어떻게 정당하게 도출하고, 그 판단이 틀렸을 때 어떻게 수정할 것인가?

이 질문을 중심으로 **필수 7단계, 약 16시간**을 제안합니다. 논문은 설계에 관련된 부분을 발췌해서 읽고, 각 단계에서 동일한 개인 데이터 사례를 다시 분석하는 시간까지 포함한 추정입니다.

| 순서 | 주제 | haema에 던지는 질문 | 핵심 자료(논문/시스템, 연도) | 필수/선택 |
|---|---|---|---|---|
| 1 | **문제 정의와 평가 사례** · 1.5h | 어떤 질문에 답할 수 있어야 하는가? 언제 아무것도 전달하지 않아야 하는가? | [Ontology Development 101](https://protege.stanford.edu/publications/ontology_development/ontology101-noy-mcguinness.html) (2001)의 Competency Questions, [PrefEval](https://proceedings.iclr.cc/paper_files/paper/2025/hash/28a46044775d97a4efcbcf14e7f13209-Abstract-Conference.html) (2025) | 필수 |
| 2 | **Information Extraction 기초** · 2.5h | 텍스트에서 entity, relation, event, argument, time을 어떻게 추출하는가? schema는 언제 정하고 무엇을 열어 둘 것인가? | Jurafsky & Martin, [Speech and Language Processing Ch.21](https://web.stanford.edu/~jurafsky/slp3/21.pdf) (2026 draft), Google [LangExtract](https://developers.googleblog.com/en/introducing-langextract-a-gemini-powered-information-extraction-library/) (2025) | 필수 |
| 3 | **Dialogue Act, 문맥, 발화자, 바로잡음** · 2h | “좋아”는 무엇에 동의한 것인가? 거절은 제안의 어느 부분을 대상으로 하는가? 누가 실제로 말했는가? | Bunt et al., [The ISO Standard for Dialogue Act Annotation, Second Edition](https://aclanthology.org/2020.lrec-1.69/) (2020), Michel et al., [Reading Between the Turns](https://aclanthology.org/2026.luhme-1.3/) (2026) | 필수 |
| 4 | **Tacit Knowledge Elicitation과 선호 학습** · 2.5h | 여러 번의 선택에서 판단 기준을 어떻게 발견하는가? 이유와 예외를 어디까지 추론할 수 있으며 언제 사람에게 확인해야 하는가? | Klein et al., [Critical Decision Method for Eliciting Knowledge](https://doi.org/10.1109/21.31053) (1989), [Learning Personalized Agents from Human Feedback](https://arxiv.org/abs/2602.16173) (2026, preprint) | 필수 |
| 5 | **Knowledge Representation과 Personal Knowledge Graph** · 2h | 개인의 세계를 기술하려면 어떤 개념과 관계가 필요한가? 관계형 schema로 충분한가? Ontology가 추가로 해결하는 문제는 무엇인가? | Noy & McGuinness, [Ontology Development 101](https://protege.stanford.edu/publications/ontology_development/ontology101-noy-mcguinness.html) (2001), Balog & Kenter, [Personal Knowledge Graphs: A Research Agenda](https://research.google/pubs/personal-knowledge-graphs-a-research-agenda/) (2019) | 필수 |
| 6 | **Provenance, 시간, 지식 수정과 철회** · 3h | 이 판단을 왜 믿는가? 언제부터 유효했는가? 근거가 틀렸다면 어떤 결론까지 철회해야 하는가? | W3C [PROV-DM](https://www.w3.org/TR/prov-dm/) (2013), Doyle, [A Truth Maintenance System](https://www.sciencedirect.com/science/article/pii/0004370279900080) (1979), Fowler, [Bitemporal History](https://martinfowler.com/articles/bitemporal-history.html) (2021) | 필수 |
| 7 | **Agent memory와 산업 사례 비교, 재평가** · 2.5h | 기존 시스템은 앞의 문제를 어디까지 해결하는가? 동일한 표현이 coding과 법률 실무자의 판단에 모두 통하는가? | [Mem0](https://arxiv.org/html/2504.19413v1) (2025), [Zep / Graphiti](https://arxiv.org/html/2501.13956v1) (2025), [LongMemEval](https://proceedings.iclr.cc/paper_files/paper/2025/hash/d813d324dbf0598bbdc9c8e79740ed01-Abstract-Conference.html) (2025), Thomson Reuters [Legal Playbooks](https://legal.thomsonreuters.com/en/insights/articles/are-legal-playbooks-right-for-your-business) (2021) | 필수 |
| 8 | **형식적 Ontology와 규범 표현** | scope 상속, 예외, 의무와 금지의 충돌을 현재 표현으로 해결할 수 없는가? | RDF, OWL, SKOS, OWL-Time, LegalRuleML | 조건부 선택 |
| 9 | **개인정보의 맥락별 공개** | 같은 기억에서 agent마다 공개할 수 있는 진술·이유·근거를 어떻게 구분하는가? | [Operationalizing Contextual Integrity in Privacy-Conscious Assistants](https://arxiv.org/abs/2408.02373) (2024) | §6에서는 개념 필수, 정책 설계는 별도 |

## Rationale

### 1. 현재 커리큘럼에서 가장 부족한 부분은 대화의 의미 해석이다

[docs/sources/coding-agents.md](docs/sources/coding-agents.md#findings-from-an-earlier-wombat-run)의 실제 표본이 중요한 단서를 제공합니다.

- `role=user`인 3,393개 turn 중 208개는 compaction summary입니다.
- 1,229개는 20자 미만이며, 상당수가 앞선 질문에 대한 답변입니다.
- 하나의 긴 요청 안에서 여러 번의 refinement가 발생합니다.

다음 두 대화를 생각해 봅시다.

| | 대화 A | 대화 B |
|---|---|---|
| Agent | 이번 문서만 영어로 작성할까요? | 앞으로 이 repository의 모든 설계 문서를 영어로 작성할까요? |
| User | 좋아 | 좋아 |
| 도출 가능한 지식 | 이번 작업에 대한 승인 | 지속적인 작성 원칙에 대한 승인 |

사용자의 발화는 완전히 동일하지만, 도출할 수 있는 지식의 범위는 다릅니다.

Dialogue Act 연구에서 다루는 발화 간 의존 관계가 여기에 직접 관련됩니다. 실제로 Michel et al. (2026)은 사용자의 repair가 정상적인 작업 진행 중에도 나타나며, 단독으로는 실패를 판단하기 어려운 신호라는 결과를 보고했습니다. [논문](https://aclanthology.org/2026.luhme-1.3/)

haema에서는 이 문제가 NER의 정밀도를 몇 퍼센트 높이는 것보다 먼저 해결할 가치가 있습니다.

**이 단계의 산출물은 어떤 발화와 문맥을 함께 보아야 하나의 판단 근거가 성립하는지 설명하는 기준입니다.**

### 2. 암묵지 학습에는 Knowledge Elicitation을 중심에 두어야 한다

A의 SECI는 암묵지가 명시지로 전환되는 과정을 이해하는 데 유용합니다. 다만 haema가 실제로 결정해야 하는 것은 더 구체적입니다.

예를 들어 월요일 오전 9시 회의를 사용자가 세 번 옮겼다고 합시다.

| 후보 해석 | 현재 근거로 판단 가능한 정도 |
|---|---|
| 월요일 오전 9시 회의를 세 번 옮겼다 | 직접 관찰 가능 |
| 월요일 오전 회의를 꺼린다 | 추론 가능 |
| 월요일 10시 이전에는 회의를 잡으면 안 된다 | 추가 근거 필요 |
| 아이 등원 때문이다 | 이유에 대한 독립적인 근거 필요 |
| 긴급회의는 예외다 | 예외에 대한 추가 근거 필요 |

이 구분이 haema의 제품 품질을 결정합니다.

Critical Decision Method는 전문가가 실제로 내린 결정을 중심으로, 어떤 단서와 판단 기준을 사용했는지 이끌어내는 방법을 다룹니다. 원래 사람을 대상으로 한 인터뷰 기법이므로 자동 추출에 그대로 적용할 수 있다는 보장은 없습니다. 대신 haema가 **어떤 정보를 찾아야 하고, 무엇을 모르면 확인해야 하는지** 배우기에 적합합니다. [Klein et al., 1989](https://doi.org/10.1109/21.31053)

여기에 PAHF의 행동 전 clarification과 행동 후 feedback을 결합해서 공부할 가치가 있습니다. [Liang et al., 2026](https://arxiv.org/abs/2602.16173)

특히 다음 세 가지를 별개로 판단할 수 있어야 합니다.

- **Evidence** — 이 진술을 뒷받침하는 관찰은 무엇인가?
- **Reason** — 사용자가 그렇게 판단한 이유는 무엇인가?
- **Authority** — agent가 이 진술을 어느 정도까지 행동의 근거로 삼아도 되는가?

현재 §6의 `rule / default / hint`가 이 차이를 충분히 표현하는지는 학습 이후에 판단해야 합니다.

### 3. A에 반드시 추가하고 싶은 분야는 Truth Maintenance다

개인 memory는 시간이 지나면서 계속 수정됩니다. 따라서 지식을 추가하는 기술과 함께 **기존 지식을 유지하거나 철회하는 원리**를 공부해야 합니다.

실제로 이 repository의 [Q10](docs/decisions.md#decision-log)을 사례로 사용할 수 있습니다.

- 기존 원칙은 설계 문서를 영어로 작성하는 것입니다.
- 연구 노트는 한국어로 작성하고 technical terms는 원문을 유지합니다.
- 연구 결과의 요약은 `references.md`에 영어로 작성합니다.

이후 새로운 연구 노트가 한국어로 작성된 것을 관찰했다면 어떻게 해야 할까요?

1. 기존 영어 작성 원칙을 폐기한다.
2. 서로 모순된다고 기록한다.
3. 연구 노트에 적용되는 예외를 표현한다.
4. 문서의 목적에 따라 서로 다른 원칙으로 재구성한다.

이 중 어떤 처리가 적절한지 결정하려면 scope, 근거, 시간, 예외의 의미가 필요합니다.

세 분야가 각각 다른 부분을 담당합니다.

| 분야 | haema에 주는 설계 판단 |
|---|---|
| Provenance | 진술이 어떤 원본과 처리 과정을 거쳐 만들어졌는가 |
| Bitemporal modeling | 실제로 유효했던 시점과 haema가 알게 된 시점을 어떻게 구분하는가 |
| Truth Maintenance | 전제의 오류나 철회가 어떤 파생 결론에 영향을 주는가 |

이 지식은 [architecture §7](docs/architecture.md#7-consolidation)의 rebuild, human judgment 보존, contradiction, forgetting 설계를 검토하는 데도 직접 사용됩니다.

Mem0의 `ADD / UPDATE / DELETE / NOOP`와 Zep의 temporal edge invalidation을 이 단계 이후에 읽으면, 각 시스템의 설계가 어떤 상황에서 충분하고 어떤 상황에서 부족한지 판단할 수 있습니다. [Mem0](https://arxiv.org/html/2504.19413v1) · [Zep](https://arxiv.org/html/2501.13956v1)

### 4. Ontology는 두 번에 나누어 공부한다

첫 번째는 학습 시작 시 **Competency Questions**입니다.

Ontology Development 101은 지식 모델이 대답할 수 있어야 하는 질문을 먼저 작성하고, 나중에 모델의 적합성을 검증하는 데 사용하는 방법을 설명합니다. [Noy & McGuinness, 2001](https://protege.stanford.edu/publications/ontology_development/ontology101-noy-mcguinness.html)

이는 [architecture §2](docs/architecture.md#2-direction-outside-in)의 outside-in 원칙과 잘 맞습니다.

두 번째는 IE와 암묵지 학습 이후의 개념 모델링입니다.

예를 들어 `person`, `project`, `repo`, `worktree`, `action`, `decision`의 관계를 표현해 보고 다음 후보를 비교합니다.

| 표현 방식 | 검토할 장점 |
|---|---|
| Typed relational schema | 명시적인 구조, 제약 조건, 일관된 조회 |
| Property graph | 여러 entity와 근거 사이를 탐색하는 관계 표현 |
| Lightweight ontology | 개념의 공통 의미, 관계의 의미, scope와 분류 체계 |
| Formal ontology | 명시적인 공리와 논리적 추론, 외부 vocabulary와의 상호운용 |

이들은 조합할 수도 있습니다. 예를 들어 lightweight ontology로 개념을 정의하고 relational schema에 저장하는 설계도 가능합니다.

**개념 모델링은 필수이며, RDF/OWL의 상세 학습은 구체적인 추론 요구가 확인될 때 진행하는 것을 추천합니다.**

### 5. 법률 실무는 방법론의 일반화 여부를 확인하는 두 번째 시험대다

Q8에 따라 법률 실무자의 개인적 판단을 대상으로 사용합니다.

| 비교 항목 | Coding | 법률 실무 |
|---|---|---|
| 관찰 | 특정 구현을 반복적으로 수정 | 특정 계약 문구를 반복적으로 수정 |
| 판단 기준 | 호환성 유지 | 특정 거래에서의 위험 수용 기준 |
| 적용 범위 | 특정 repository 또는 API | 특정 고객 또는 계약 유형 |
| 예외 | major version 변경 | 별도 승인이 있는 거래 |
| 근거 | review, diff, 대화 | redline, 검토 의견, 협상 기록 |
| 바로잡음 | 이번 변경은 예외라고 설명 | 이번 거래에만 허용한다고 설명 |

Contract playbook에서 참고할 것은 선호 조건, 대안, 예외 승인 절차를 표현하는 방식입니다. 실제 산업 사례에서 협상 입장과 fallback을 관리하는 방법을 확인할 수 있습니다. [Thomson Reuters, 2021](https://legal.thomsonreuters.com/en/insights/articles/are-legal-playbooks-right-for-your-business)

동일한 memory model로 두 사례를 설명할 수 있다면 domain-neutral이라는 가설을 지지하는 근거가 됩니다.

### 6. 학습의 종료 조건을 먼저 정한다

한 사람이 공부하는 과정이므로 **12개 사례를 먼저 만들고, 동일한 사례를 모든 단계에서 재사용**하겠습니다.

| 사례 | 수 |
|---|---:|
| Coding-agent의 승인, 바로잡음, 거절, 예외, 작업 상태, 자동 요약 | 6 |
| Slack·메일·캘린더·노트에서 발생하는 개인 판단 | 4 |
| 법률 실무자의 판단과 예외 | 2 |

이 중 일부는 마지막 평가 전까지 모델 설계에 사용하지 않습니다.

PrefEval은 명시적·암묵적 선호를 따르는 능력을, LongMemEval은 정보 추출·시간 추론·지식 갱신·답변 유보 등을 평가합니다. 두 benchmark의 평가 관점을 가져오되 haema 고유의 질문을 추가해야 합니다. [PrefEval](https://proceedings.iclr.cc/paper_files/paper/2025/hash/28a46044775d97a4efcbcf14e7f13209-Abstract-Conference.html) · [LongMemEval](https://proceedings.iclr.cc/paper_files/paper/2025/hash/d813d324dbf0598bbdc9c8e79740ed01-Abstract-Conference.html)

- 원본이 실제로 뒷받침하는 진술인가?
- 타인의 발언을 사용자의 선호로 잘못 귀속하지 않았는가?
- 일회성 결정을 지속적인 원칙으로 과도하게 일반화하지 않았는가?
- 모르는 이유와 예외를 만들어내지 않았는가?
- 수정 이후 과거와 현재의 판단을 각각 설명할 수 있는가?
- 사용자의 거절이 재처리 이후에도 보존되는가?
- agent가 스스로 반복한 진술이 사용자의 독립적인 근거로 다시 계산되지 않는가?
- 진술을 공개하면서 민감한 이유와 근거를 숨길 수 있는가?

학습 종료 시에는 다음 네 가지 설계 결정을 내릴 수 있어야 합니다.

| 재정의 대상 | 학습 결과로 답해야 하는 질문 |
|---|---|
| Serving needs | 올바른 briefing을 만들기 위해 반드시 보존할 정보는 무엇인가? |
| Layers | 어떤 중간 표현이 독립적으로 존재해야 하며, 무엇은 계산해서 만들 수 있는가? |
| Claim kinds | 서로 다른 처리·수정·전달 방식이 필요한 지식의 종류는 무엇인가? |
| Authority levels | 발화자, 확인 여부, 추론의 확실성, 적용 강도를 어떻게 표현할 것인가? |

이 네 가지에 답할 수 있으면 §6을 다시 작성할 시점입니다. 기존 `Record → Episode → Observation → Claim` 구조 역시 비교 대상에 포함합니다.

## Risks of my option · Risks of the others

| 선택지 | 장점 | 가장 큰 위험 |
|---|---|---|
| A | 학문적 기반을 체계적으로 확보할 수 있음 | 분야별 개론을 읽는 시간이 길어지고, 대화 해석과 지식 수정처럼 haema에 결정적인 문제를 상대적으로 얕게 다룰 수 있음 |
| B | 최신 시스템의 설계와 구현 가능성을 빠르게 파악할 수 있음 | 기존 제품이 채택한 memory 단위와 평가 기준을 haema의 문제 정의에 그대로 가져올 가능성이 높음 |
| **C** | 학습 결과를 §6의 개별 설계 결정으로 연결하기 쉬움 | 초기에 선정한 사례와 질문이 이후 학습의 시야를 제한할 수 있음 |

C의 가장 큰 위험은 **현재 architecture의 가설을 정당화하는 방향으로 연구가 흐르는 것**입니다.

이를 줄이기 위해 매 주제의 연구 노트에 다음 항목을 포함하겠습니다.

1. 이 분야가 해결하는 문제
2. 주요 접근법과 각각의 전제
3. haema에서 적용 가능한 부분
4. 현재 §6의 가설과 충돌하는 발견
5. 대안적인 표현 방법과 남은 질문

그리고 다음 주제는 첫 번째 학습 과정에서 제외하거나 축소합니다.

- **Nonaka SECI** — 암묵지의 개념적 배경으로만 읽습니다.
- **PIMO/NEPOMUK, lifelogging의 역사** — Personal Knowledge Graph의 개념을 이해한 뒤 추가 요구가 생기면 읽습니다.
- **HippoRAG, GraphRAG** — 검색과 retrieval 구조를 결정할 단계로 미룹니다.
- **MemGPT/Letta** — Q9에서 유지하기로 한 delivery 구조를 다시 검토할 때 읽습니다.
- **Palantir, Glean, Microsoft Graph, Apple, ChatGPT, Claude 전체 비교** — 개별 제품을 조사해야만 해결되는 설계 질문이 생길 때 선택합니다.
- **LegalRuleML, deontic logic 심화** — 개인의 규범과 예외를 표현하는 데 실제 한계가 드러났을 때 진행합니다.

## What would change my mind

다음과 같은 증거가 나온다면 추천을 변경하겠습니다.

| 새롭게 확인된 사실 | 추천 변경 |
|---|---|
| 사용자의 일차 목표가 haema 설계와 별개로 Semantic Web과 Knowledge Engineering 전반을 깊이 공부하는 것 | **A**로 변경 |
| 기존 agent memory 시스템 하나가 개인 암묵지 추출, 원본 추적, 판단 수정, 예외 처리까지 대부분 충족한다는 실증적 근거가 발견됨 | **B**로 변경하고 해당 시스템을 먼저 분석 |
| 실제 사례에서 대부분의 문제가 사람·프로젝트·문서의 동일성 판별과 복잡한 관계 추론에서 발생함 | C에서 Entity Resolution과 Ontology를 앞당기고 비중 확대 |
| 개인 데이터에서 암묵지의 이유와 범위를 안정적으로 추론하기 어렵다는 결과가 나옴 | C에서 자동 일반화의 비중을 줄이고 Knowledge Elicitation과 human confirmation을 핵심으로 강화 |
| 서로 다른 규범과 예외의 충돌을 단순한 조건과 우선순위로 설명하기 어려움 | Formal ontology, defeasible reasoning, deontic logic을 필수 과정으로 승격 |

결론적으로, **haema가 가장 먼저 깊이 공부해야 하는 것은 관찰된 행동에서 정당한 지식을 도출하는 방법과, 그 지식을 나중에 바로잡을 수 있는 표현 방법입니다.** Ontology와 agent memory 시스템은 이 두 문제를 이해한 상태에서 평가할 때 설계에 가장 크게 기여할 것입니다.

제안한 시간과 사례 수는 학습 범위를 제한하기 위한 추정입니다. 실제 추출 성능이나 모델의 적합성은 아직 검증하지 않았으며, 요청대로 repository 파일은 수정하지 않았습니다.

