## Where I now agree

**C를 유지하되, Round 1의 16시간 커리큘럼을 24시간으로 확대하겠습니다.** Claude의 `statement model`과 바로잡음에서의 선호 학습을 독립 주제로 받아들이고, Grok의 §6 결정 목록을 학습의 시작과 종료에 사용하겠습니다.

두 peer의 답을 읽고 수정한 부분은 네 가지입니다.

1. **Claude의 수작업 probe가 필요합니다.** Competency Questions만 작성하면 우리가 이미 예상하는 질문에 학습이 편향됩니다. 실제 coding-agent 대화에서 예상하지 못한 지식의 형태를 발견하는 과정이 필요합니다.
2. **Claude의 `statement model`은 독립 단원으로 만들 가치가 있습니다.** Round 1에서 저는 Knowledge Representation과 Provenance에 이 내용을 분산했습니다. 그러나 진술 하나에 조건·시간·근거를 어떻게 결합하는가는 haema의 핵심 설계 문제입니다. [Wikidata statement model](https://www.wikidata.org/wiki/Help:Statements)은 좋은 출발점입니다.
3. **바로잡음에서의 선호 학습에는 직접적인 선행 연구가 있습니다.** Claude가 제시한 [PRELUDE/CIPHER (2024)](https://proceedings.neurips.cc/paper_files/paper/2024/hash/f75744612447126da06767daecce1a84-Abstract-Conference.html)는 사용자가 agent의 출력을 수정한 기록에서 잠재 선호를 추론합니다. 제가 Round 1에서 제안한 일반적인 feedback 학습 자료보다 haema에 직접적입니다.
4. **Grok의 §6 결정 목록과 유지·변경·기각 표를 채택합니다.** 주제별 연구 노트가 쌓여도 설계 결정으로 이어지지 않을 수 있습니다. [Q9·Q10](docs/decisions.md#decision-log)에 따라 각 연구 노트가 어떤 가설을 지지하거나 반박하는지 명시해야 합니다.

## Where I still disagree, and why

### 1. 첫 단계는 정답 claim보다 정답 briefing이 먼저입니다

Claude의 probe, Grok의 결정 목록, 제가 제안한 Competency Questions는 함께 사용할 수 있습니다. 다만 순서가 중요합니다.

| 순서 | 작업 | 목적 |
|---|---|---|
| ① | §6의 네 가지 결정 대상 기록 | 학습 범위 제한 |
| ② | Competency Questions 작성 | agent가 해결해야 하는 문제 정의 |
| ③ | 실제 대화에서 당시 필요했던 briefing을 자유 서술 | 예상하지 못한 요구 발견 |
| ④ | 그 briefing을 만들기 위해 보존해야 했던 정보 역추적 | memory model 후보 도출 |

예를 들어 다음 상황을 생각해 봅시다.

> 사용자가 지난 세션에서 migration 작업을 중단했고, 재개 전에 기존 데이터의 호환성을 확인하라고 했다.

다음 세션의 agent에게 필요한 정보는 무엇일까요?

- 어디까지 진행했는가?
- 무엇이 미완료 상태인가?
- 다음에 무엇을 확인해야 하는가?
- 호환성 확인은 이번 작업에만 해당하는가?
- 사용자가 앞으로 모든 migration에 적용하라고 했는가?

정답 claim부터 작성하면 미완료 작업과 다음 행동까지 지속적인 지식으로 표현하려는 경향이 생깁니다. [architecture §2](docs/architecture.md#2-direction-outside-in)의 outside-in 원칙에 따라, 필요한 briefing을 먼저 작성하고 이를 구성하는 지식의 형태를 발견하는 편이 좋습니다.

Claude가 제안한 30~50개 episode는 **탐색 표본**으로 사용하고, 그중 일부와 다른 source의 사례를 골라 **12개 정밀 평가 사례**를 만들겠습니다.

### 2. Wikidata의 rank와 haema의 authority는 구분해야 합니다

Claude의 statement model 제안에는 동의하지만, qualifier/reference/rank가 haema의 범위·근거·권위와 거의 1:1로 대응한다는 해석에는 동의하지 않습니다.

[Wikidata의 rank](https://www.wikidata.org/wiki/Help:Ranking)는 여러 진술 중 어떤 값을 우선적으로 사용할지 표현합니다. haema에서는 다음 질문들을 추가로 구분해야 합니다.

| 차원 | 질문 |
|---|---|
| Attribution | 누가 말하거나 행동했는가? |
| Evidence | 어떤 원본이 진술을 뒷받침하는가? |
| Confidence | 추론이 정확하다고 얼마나 확신하는가? |
| Confirmation | 사용자가 직접 확인했는가? |
| Authority | agent가 행동할 때 어느 정도로 따라야 하는가? |
| Scope | 어느 상황까지 적용되는가? |

예를 들어 팀장이 명시적으로 지시한 convention은 그 발언의 존재에 대한 confidence가 높아도 사용자의 개인적 선호로 확정할 수 없습니다. 반면 사용자가 직접 확인한 일회성 예외는 authority가 높아도 scope가 매우 좁습니다.

[Q3](docs/decisions.md#decision-log)의 화자 귀속 원칙을 유지하면서, 이 차원들을 `rule/default/hint` 하나로 충분히 표현할 수 있는지 검토해야 합니다.

### 3. Dialogue Act와 Truth Maintenance는 각각 독립 주제로 유지합니다

두 주제 모두 다른 단원의 일부로 축소하기에는 haema에서 발생하는 실패가 뚜렷합니다.

**Dialogue Act**

[기존 coding-agent 표본](docs/sources/coding-agents.md#findings-from-an-earlier-wombat-run)에서 `role=user` 3,393개 중 1,229개가 20자 미만이고, 208개는 compaction summary였습니다.

“좋아”가 이번 변경의 승인인지, 앞으로 적용할 원칙의 승인인지는 선행 발화와의 관계에 달려 있습니다. 이 관계를 잘못 해석하면 이후의 정교한 지식 표현도 잘못된 근거 위에 구축됩니다. [Bunt et al. (2020)](https://aclanthology.org/2020.lrec-1.69/)의 dialogue act 간 dependence가 직접 관련됩니다.

**Truth Maintenance**

두 peer 모두 시간과 규범을 비중 있게 다루었지만, 근거가 철회될 때 파생된 지식을 어떻게 수정할지 충분히 다루지 않았습니다.

예를 들어 월요일 오전 회의를 세 번 옮긴 기록에서 선호를 추론했는데, 나중에 세 건 모두 동일한 출장 일정 때문에 발생했다고 밝혀졌다고 합시다.

| 학습 분야 | 해결해야 하는 문제 |
|---|---|
| Provenance | 어떤 세 건에서 선호를 추론했는가? |
| Bitemporal modeling | 언제부터 그렇게 믿었고 언제 오류를 알았는가? |
| Defeasible reasoning | 출장 중에는 별도의 예외가 적용되는가? |
| Truth Maintenance | 기존 선호의 근거가 여전히 성립하는가? 어떤 파생 결론을 철회해야 하는가? |

[Doyle의 A Truth Maintenance System (1979)](https://www.sciencedirect.com/science/article/pii/0004370279900080)이 다루는 justification과 belief revision은 [architecture §7](docs/architecture.md#7-consolidation)의 rebuild 및 human judgment 보존을 검토하는 데 필요합니다.

TMS 자체를 구현하자는 제안은 아닙니다. **수정 가능한 지식 모델이 갖춰야 할 성질을 배우자는 것입니다.**

### 4. Ontology는 필수이고, 법률 규범 표현은 범위를 제한해 필수로 조정합니다

이 부분에서는 Grok의 의견에 더 가깝습니다.

Ontology를 채택할지 결정하려면 최소한 다음 세 가지를 직접 비교해야 합니다.

- Typed schema와 open predicate의 조합
- Entity와 관계를 중심으로 한 Personal Knowledge Graph
- 개념의 의미와 관계, 제약을 명시하는 lightweight ontology

같은 repository의 여러 worktree, 하나의 프로젝트에 속하는 여러 repository, 여러 source에서 서로 다른 이름으로 등장하는 동일 인물을 어떻게 표현하는지 비교해야 합니다.

법률 규범 표현에 대해서는 Round 1의 입장을 일부 수정합니다. Claude와 Grok의 제안대로 **LegalRuleML의 defeasibility, authority, temporal metadata는 필수 발췌 대상으로 올립니다.** [OASIS LegalRuleML Core Specification 1.0 (2021)](https://docs.oasis-open.org/legalruleml/legalruleml-core-spec/v1.0/os/legalruleml-core-spec-v1.0-os.html)은 이 문제들을 명시적으로 다룹니다.

다만 [Q8](docs/decisions.md#decision-log)에 따라 법률 실무자의 암묵지를 검증하는 중심 자료는 contract playbook으로 둡니다. 법률 ontology나 규범 추론 언어 전체를 학습하는 것은 구체적인 표현 한계가 발견될 때 진행합니다.

### 5. Agent memory 시스템은 기초 학습 이후에 읽겠습니다

Claude는 초반에 agent memory의 지형을 먼저 보자고 했습니다. 저는 Grok과 마찬가지로 후반을 추천합니다.

현재 §6에는 이미 `Episode`, `Observation`, `Claim`, `consolidation`이라는 가설이 있습니다. 유사한 용어를 사용하는 시스템을 먼저 공부하면 기존 가설의 타당성을 독립적으로 검토하기 어려워집니다.

특히 다음 비교는 기초를 배운 뒤에 더 의미가 있습니다.

- [Mem0 (2025)](https://arxiv.org/html/2504.19413v1)의 `ADD/UPDATE/DELETE/NOOP`로 사용자의 거절과 일회성 예외를 표현할 수 있는가?
- [Zep/Graphiti (2025)](https://arxiv.org/html/2501.13956v1)의 temporal edge invalidation으로 잘못된 전제에서 파생된 결론까지 처리할 수 있는가?
- [Agent Workflow Memory (2024)](https://arxiv.org/abs/2409.07429)의 반복 절차 추출이 개인의 procedure를 표현하는 데 얼마나 적합한가?

초반에는 `references.md`의 기존 조사 내용을 활용하는 것으로 충분합니다.

### 6. 16시간은 짧고, 6~8주는 기본 과정으로는 깁니다

제가 제안했던 16시간은 논문의 핵심 부분을 읽는 데에는 가능하지만, 실제 사례 분석과 설계 대안 비교, 연구 노트 작성까지 포함하기에는 부족합니다.

반대로 Claude의 25편 안팎 필수 과정은 여러 agent memory 시스템과 이론적 배경을 폭넓게 이해하는 데 유리하지만 §6 재정의까지의 시간이 길어집니다.

**필수 24시간, 주당 6시간씩 약 4주**를 추천합니다. 각 단원의 시간에는 발췌 독서, 동일 사례를 이용한 실습, 결정 메모 작성을 포함합니다. 실제 소요 시간을 측정한 수치는 아닙니다.

## Final recommendation

**C. 실제 개인 데이터에서 문제를 발견하고, 구조화의 기본기를 배운 뒤, 기존 시스템과 비교하여 §6을 재설계하는 과정입니다.**

| 순서 | 주제 | haema에 던지는 질문 | 핵심 자료(논문/시스템, 연도) | 필수/선택 | 예상 분량 |
|---|---|---|---|---|---:|
| 0 | **Competency Questions와 수작업 probe** | agent가 무엇을 미리 알아야 했는가? 언제 침묵해야 했는가? 어떤 정보가 부족했는가? | [Ontology Development 101](https://protege.stanford.edu/publications/ontology_development/ontology101-noy-mcguinness.html) (2001), 실제 coding-agent 기록, architecture §3·§6·§9 | 필수 | 3h |
| 1 | **Information Extraction 기초** | Entity, relation, event, argument, time을 어떻게 추출하는가? schema를 어디까지 닫고 근거 span을 어떻게 연결하는가? | [Speech and Language Processing Ch.21](https://web.stanford.edu/~jurafsky/slp3/21.pdf) (2026 draft), [Open Information Extraction from the Web](https://ijcai.org/proceedings/2007/429) (2007), [LangExtract](https://developers.googleblog.com/en/introducing-langextract-a-gemini-powered-information-extraction-library/) (2025) | 필수 | 3h |
| 2 | **Dialogue Act와 문맥 해석** | 승인·거절·수정은 무엇을 대상으로 하는가? 화자와 실제 작성자를 어떻게 구별하는가? | [The ISO Standard for Dialogue Act Annotation, Second Edition](https://aclanthology.org/2020.lrec-1.69/) (2020), `coding-agents.md`의 실제 표본 분석 | 필수 | 2h |
| 3 | **Statement model, Provenance, 시간** | 진술 하나에 이유·범위·근거·화자·유효기간을 어떻게 결합하는가? 실제 유효 시점과 알게 된 시점을 구분하는가? | [Wikidata: A Free Collaborative Knowledge Base](https://research.google/pubs/wikidata-a-free-collaborative-knowledge-base/) (2014), [PROV-DM](https://www.w3.org/TR/prov-dm/) (2013), [Bitemporal History](https://martinfowler.com/articles/bitemporal-history.html) (2021) | 필수 | 3h |
| 4 | **바로잡음에서의 선호 학습과 Tacit Knowledge Elicitation** | 수정·반복·거절에서 어떤 판단 기준을 추론할 수 있는가? 이유와 예외는 언제 사람에게 확인해야 하는가? | [PRELUDE/CIPHER](https://proceedings.neurips.cc/paper_files/paper/2024/hash/f75744612447126da06767daecce1a84-Abstract-Conference.html) (2024), [Critical Decision Method for Eliciting Knowledge](https://doi.org/10.1109/21.31053) (1989) | 필수 | 3h |
| 5 | **Ontology, Personal Knowledge Graph, Entity Resolution** | 개인 세계의 공통 어휘와 관계는 무엇인가? alias와 scope를 어떻게 해결하는가? Ontology를 유지할 실익이 있는가? | [Ontology Development 101](https://protege.stanford.edu/publications/ontology_development/ontology101-noy-mcguinness.html) (2001), [Personal Knowledge Graphs: A Research Agenda](https://research.google/pubs/personal-knowledge-graphs-a-research-agenda/) (2019) | 필수 | 2h |
| 6 | **Truth Maintenance, 예외와 규범** | 전제가 철회되면 무엇을 다시 계산하는가? 예외·대체·모순을 어떻게 구별하는가? 사용자의 판단을 rebuild 이후에도 보존하는가? | [A Truth Maintenance System](https://www.sciencedirect.com/science/article/pii/0004370279900080) (1979), [LegalRuleML Core Specification](https://docs.oasis-open.org/legalruleml/legalruleml-core-spec/v1.0/os/legalruleml-core-spec-v1.0-os.html) (2021, 발췌), [Thomson Reuters Legal Playbooks](https://legal.thomsonreuters.com/en/insights/articles/are-legal-playbooks-right-for-your-business) (2021) | 필수 | 3h |
| 7 | **Agent memory 시스템 비교** | 기존 시스템의 갱신·시간·절차 모델은 앞에서 발견한 요구를 어디까지 충족하는가? | [Mem0](https://arxiv.org/abs/2504.19413) (2025), [Zep/Graphiti](https://arxiv.org/abs/2501.13956) (2025), [Agent Workflow Memory](https://arxiv.org/abs/2409.07429) (2024) | 필수 | 2h |
| 8 | **평가와 §6 재설계** | 새로운 모델이 실제 사례에서 더 좋은 briefing을 만들 수 있는가? 누락·오류·무시를 구별할 정보를 제공하는가? | [LongMemEval](https://proceedings.iclr.cc/paper_files/paper/2025/hash/d813d324dbf0598bbdc9c8e79740ed01-Abstract-Conference.html) (2025), 자체 평가 사례, architecture §9 | 필수 | 3h |
| 9 | Formal Ontology와 규범 추론 심화 | 단순한 조건과 관계 표현으로 해결되지 않는 추론·상호운용 요구가 있는가? | [OWL 2 Primer](https://www.w3.org/TR/owl2-primer/) (2012), LegalRuleML (2021) 심화 | 조건부 선택 | +4~6h |
| | **필수 과정 합계** | | | | **24h** |

평가 사례는 coding-agent 6개, Slack·메일·캘린더·노트 4개, 법률 실무자의 판단 2개로 구성합니다. 이 중 4개는 마지막 평가까지 설계에 사용하지 않습니다. 구현 전에는 모델의 표현 가능성과 근거 추적을 수작업으로 검증하고, §9의 실제 실패율 측정은 delivery log가 생긴 후 진행합니다.

각 단원은 Q10에 따라 한국어 연구 노트 한 편과 §6에 대한 설계 판단을 남깁니다. 이번 토론에서는 파일을 수정하지 않았습니다.

**학습의 종료 조건은 미사용 평가 사례에서도 필요한 briefing과 침묵, 원본 추적, 예외와 철회를 설명할 수 있고, §6의 serving needs·layers·claim kinds·authority levels 각각에 대해 근거가 있는 유지·변경·기각 결정을 내리는 것입니다.**

