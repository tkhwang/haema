Round 2 반박을 쓰기 전에 Round 1 질문과 세 peer의 답을 먼저 읽겠습니다. 저장소 파일은 수정하지 않습니다.

세 답이 갈리는 지점을 architecture와 결정 기록에 대어 확인하겠습니다.

인용가 갈리는 자료만 확인한 뒤, 첫 단계·분량·독립 주제·온톨로지·agent memory 시점을 정리하겠습니다.

## Where I now agree

세 안이 C로 모인 이유는 유지합니다. 학습의 산출은 분야 개론이 아니라 architecture §6의 serving needs, layers, claim kinds, authority를 유지·변경·기각으로 다시 쓰는 것이고, 노트는 `docs/research/`에 주제당 하나씩 둡니다. Delivery(§4, §5)는 Q9대로 고정합니다. RDF/OWL 스택, SKOS, schema.org, 고전 NER/RE, lifelogging, PIMO/NEPOMUK 사서, HippoRAG·GraphRAG, MemGPT 정독, Nonaka SECI를 기둥으로 두는 과정은 이번 범위 밖에 둡니다.

Claude의 순서가 제 Round 1의 1번을 이겼습니다. Agent memory 정독은 뒤로 갑니다. `references.md` §4는 아직 미검토인데, architecture는 이미 consolidation과 hippocampal index라는 말로 §6을 적어 두었습니다. CoALA, Mem0, Zep/Graphiti를 앞에서 읽으면 그 말이 설계의 근거가 됩니다. Graphiti의 timestamp가 valid time인지 transaction time인지는, 그 논문을 읽기 전에 이름부터 정해 두어야 합니다. 앞에 둘 것은 반나절짜리 빈칸 카드입니다. ChatGPT memory와 Claude memory가 이유, 범위, 근거, 화자, 권위, 유효기간, 철회, 유보 중 어디를 비우는지만 적습니다.

Codex의 사례 설계도 가져옵니다. 제 0번의 30–50 episode는 코딩 세션에 치우치고, 분량만 큽니다. 사례는 12개로 줄입니다. 코딩 6, 생활 4, 법률 2입니다. 코딩 6개만 실제 세션에서 씁니다. 각 사례에는 "agent가 미리 알았어야 할 답"과 "말하면 안 되는 답"을 kind나 authority 라벨 없이 산문으로 적습니다. 생활 4개 중 2개와 법률 2개는 설계 노트에 쓰지 않고 마지막에 엽니다. Q8의 법률은 두 번째 시험대이고, 여기서 그 시험이 설계를 따라가게 두지 않기 위해서입니다. 각 노트의 끝은 Claude의 형식, 곧 그 단원이 §6의 어느 줄을 유지·변경·기각하는가로 닫습니다.

Dialogue act는 독립 단원으로 올립니다. `docs/sources/coding-agents.md`가 이미 재어 두었습니다. `role=user` 3,393개 중 1,229개는 20자 미만이고, 208개는 compaction summary이며, 선호는 한 요청 안의 refinement에 있습니다. 같은 "좋아"라도 선행 assistant turn이 "이번 문서"인지 "이 저장소의 모든 설계 문서"인지에 따라 범위가 갈립니다. 같은 문서의 미결 항목도 turn을 `new_task / correction / continuation / answer / approval`로 나누자고 이미 제안합니다. Bunt et al.의 ISO 24617-2 제2판(LREC 2020)은 발화 사이 의존을 주제로 삼고, Michel et al.(LUHME 2026)은 repair가 그 자체로는 실패 신호가 아니라고 보고합니다. 이 단원의 산출은 "바로잡음은 곧 선호"가 아니라, 이 발화가 어느 선행 발화의 어느 부분에 걸리는지입니다.

Truth maintenance도 독립으로 둡니다. 유효 기간이 끝나는 것과, 전제가 철회될 때 어떤 파생 claim이 떨어지는 것은 다른 연산입니다. §7은 rebuild, 사람 판단의 보존, contradiction을 조용히 풀지 않음, 의도적 forgetting을 이미 요구합니다. Doyle의 TMS(1979)가 이 네 줄에 이름을 줍니다. 구현으로 JTMS나 ATMS를 만들자는 뜻은 아닙니다. 파생 claim이 기대고 있는 observation id를 보존하고, 철회가 그 링크를 따라가게 할지만 결정하면 됩니다.

형식 온톨로지와 법률 규범 언어는 필수에서 내립니다. 제 Round 1의 LegalRuleML "필수(얇게)"도 포함입니다. Q8에서 법령과 판례는 non-goal이고, 배울 것은 규범·유효·권위를 개인 판단에 어떻게 적는지입니다. Von Wright의 deontic logic(1951)을 provenance·시간과 한 주에 묶으면, haema의 선호와 관례가 obligation과 permission으로 번역됩니다. 예외를 조건과 우선순위로 표현하지 못하는 사례가 봉인 사례에서 나올 때 올립니다.

분량은 Claude 쪽으로 옮깁니다. 약 4주, 상한 5주입니다. 노트가 유지·변경·기각을 적지 못하면 그 읽기는 거기서 멈춥니다.

## Where I still disagree, and why

16시간은 §6 재정의의 시간이 아닙니다. Codex의 필수 7단계는 논문 발췌와 같은 사례를 다시 보는 시간까지 합쳐 약 16시간입니다. Q9가 기다리는 산출은 네 칸을 다시 쓴 메모입니다. PROV-DM, 두 시간 축, dialogue act의 의존, TMS의 justification, 봉인 사례 대조를 그 안에 넣으면 노트는 논문 요약으로 끝납니다. PrefEval(Zhao et al., ICLR 2025)은 긴 대화에서 모델이 명시·암묵 선호를 따르는지를 재는 benchmark입니다. §9가 재려는 것은 "delivery가 무시했는가, memory가 틀렸는가, claim이 없었는가"입니다. 관점은 가져오되, 1.5시간짜리 1번의 종료 조건으로 두면 평가가 문제 정의를 대신합니다.

교과서 IE를 dialogue act 앞에 두는 구성도 남기지 않습니다. Banko et al.의 Open IE(IJCAI 2007)와 Jurafsky & Martin의 Information Extraction 장은 triple과 event의 지도입니다. 이 기계의 1차 신호는 짧은 응답, compaction, 한 요청 안의 refinement입니다. Q1은 추출을 frontier model에 맡깁니다. 필요한 기술 결정은 단위를 정한 뒤에 오는 세 가지입니다. schema를 닫을지, 근거 span을 어떻게 붙일지, 사람·repo·channel의 alias를 어디까지 합칠지입니다. 이것은 dialogue 단원 끝의 메모이지, 2.5시간짜리 독립 단원이 아닙니다.

Claim 한 건의 해부도는 빼지 않습니다. 두 안은 이 모양을 PROV, bitemporal, 온톨로지, TMS에 나누어 둡니다. §5의 serving item은 이미 `statement · kind · authority · why · scope and exceptions · validity · id`입니다. 공부해서 압박할 대상은 이 레코드입니다. Wikidata의 qualifier, reference, rank(Vrandečić & Krötzsch, CACM 2014)는 범위·근거·순위를 한 statement에 다는 작업 모델이고, nanopublication(Groth, Gibson & Velterop, 2010)은 진술과 그 진술의 출처를 한 단위로 묶습니다. PROV-DM(W3C, 2013)은 Entity, Activity, Agent를 말하고, 범위와 예외를 어느 칸에 적을지는 statement model이 말합니다.

온톨로지 채택 여부는 필수 결정으로 남기되, 4일 단원으로는 두지 않습니다. Balog & Kenter(ICTIR 2019)의 요지는 개인 그래프의 술어가 길고, 희소하고, 수명이 짧다는 것입니다. Skjæveland, Balog et al.(AI Open 2024)은 소유자가 한 사람이고 목적이 개인화 서비스라는 점을 PKG의 정의로 둡니다. 여기서 나올 결정은 "person, project, repo, channel은 닫힌 schema로 두고, 그 밖의 개인적 사실은 열린 predicate로 둔다"를 채택하거나 기각하는 것입니다. Palantir Ontology는 팀이 유지하는 객체에 action이 걸릴 때 성립한다는 대조 한 단락이면 됩니다. haema는 한 사람의 기억이고 스스로 행동하지 않습니다. PIMO를 정독하는 시간은 semantic desktop이 이미 지나간 길을 다시 밟습니다.

바로잡음에서 선호를 배우는 단원의 기둥은 확인된 자료로 둡니다. Gao et al.의 PRELUDE/CIPHER(NeurIPS 2024)는 사용자의 수정에서 기술 가능한 선호를 만들고, 그 기술을 사람이 고치게 합니다. 실험은 GPT-4가 흉내 낸 사용자의 요약과 메일입니다. 제품이 보여 줄 모양으로는 쓰고, 코딩 세션에서 같은 학습이 된다는 근거로는 쓰지 않습니다. 사람에게 무엇을 물을지는 Klein, Calderwood & MacGregor의 Critical Decision Method(1989)가 맡습니다. Codex가 기둥으로 든 "Learning Personalized Agents from Human Feedback"(2026, arXiv:2602.16173)은 이번 라운드에서 확인하지 못했으므로 넣지 않습니다.

Contextual integrity는 별도 단원으로 두지 않습니다. statement와 reason, evidence의 민감도가 다를 수 있다는 한 단락은 claim 해부도에 넣으면 됩니다. 공개 정책은 §5이고, Q9가 delivery를 고정했습니다.

## Final recommendation

C를 유지하되 세 안을 한 커리큘럼으로 합칩니다. 약 4주, 상한 5주입니다. 0번에서 문제와 빈칸과 무라벨 정답을 만들고, 발화의 단위, claim의 모양, 철회, 바로잡음의 승격, 온톨로지 채택을 결정한 뒤에야 Mem0와 Zep을 같은 표에 올립니다. 법률 규범의 형식 언어는 봉인 사례가 조건과 우선순위로 깨질 때만 엽니다.

| 순서 | 주제 | haema에 던지는 질문 | 핵심 자료 (논문/시스템, 연도) | 필수/선택 | 예상 분량 |
|---|---|---|---|---|---|
| 0 | 결정 목록, 12사례, 제품의 빈칸 | 노트가 닫혀야 할 §6 칸은 무엇인가. 코딩 6개에서 agent가 미리 알았어야 할 답과 말하면 안 되는 답은, 라벨 없이 어떤 문장인가. 지금 제품이 비운 칸은 어디인가 | architecture §6·§9. ChatGPT memory, Claude memory 공개 설명 (2024년 전후). Noy & McGuinness, Ontology Development 101의 competency questions (2001). 코딩 사례의 원본은 `docs/sources/coding-agents.md`의 세션 | 필수 | 2–3일 |
| 1 | 발화가 무엇에 걸리는가 | "좋아"와 거절과 refinement는 어느 선행 발화의 어느 부분에 걸리는가. 누가 말했는가. compaction summary를 사용자의 말로 세지 않으려면 무엇을 버려야 하는가. observation schema는 어디서 닫고 어디서 여는가 | Bunt et al., ISO 24617-2 dialogue acts, 2nd ed., LREC 2020. Core & Allen, DAMSL, 1997. Michel et al., Reading Between the Turns, LUHME 2026. alias는 Elmagarmid, Ipeirotis & Verykios, IEEE TKDE 2007의 문제 설정만. Open IE는 Banko et al., IJCAI 2007의 대비만 | 필수 | 3–4일 |
| 2 | claim 한 건의 해부도 | 범위, 예외, 근거, 순위, 화자를 어느 칸에 다는가. 사실이 참이던 시간과 시스템이 알게 된 시간을 가르는가. statement와 reason·evidence의 민감도가 달라질 수 있는가 | Vrandečić & Krötzsch, Wikidata, CACM 2014 (qualifier, reference, rank). Groth, Gibson & Velterop, nanopublication, 2010. PROV-DM, W3C 2013 (Entity, Activity, Agent만). Snodgrass, *Developing Time-Oriented Database Applications in SQL*, 1999. Fowler, "Bitemporal History", 2021 | 필수 | 4일 |
| 3 | 철회 | 전제가 틀리거나 사람이 거부하면 어떤 파생 claim이 떨어지는가. 사람 판단은 왜 재도출에서 빼야 하는가 (§7.4) | Doyle, "A Truth Maintenance System", Artificial Intelligence, 1979 (justification과 철회의 개념만) | 필수 | 2일 |
| 4 | 바로잡음을 규범으로 승격 | 한 번의 말과 반복된 행동은 어떻게 다른가. evidence, reason, authority 중 어디까지 관찰이고 어디부터 확인인가. procedure는 claim인가 | Klein, Calderwood & MacGregor, Critical Decision Method, IEEE TSMC 1989. Gao et al., PRELUDE/CIPHER, NeurIPS 2024 (GPT-4 시뮬레이션 사용자라는 한계를 노트에 명시). 선택: Zhao et al., ExpeL, AAAI 2024. Wang et al., Agent Workflow Memory, 2024 | 필수 | 4일 |
| 5 | 예외의 우선순위, 그리고 온톨로지를 채택할 것인가 | rule / default / hint와 scope 충돌을 조건과 우선순위로 적을 수 있는가. entity는 사람이 유지하는 온톨로지인가, 다시 만들 수 있는 파생물인가 | Nute, defeasible logic, 1994 (입문만). Balog & Kenter, ICTIR 2019. Skjæveland, Balog et al., AI Open 2024. Palantir Ontology 문서에서, action이 유지되는 객체 모델에 걸린다는 대조만 | 필수 (얇게) | 3일 |
| 6 | 그 언어로 기존 agent memory를 읽기 | Record → Episode → Observation → Claim을 유지할 것인가. 각 시스템이 화자, 권위, evidence id, 규범, 철회를 어느 칸에 두는가 | Park et al., Generative Agents, UIST 2023. Sumers et al., CoALA, 2023. Rasmussen et al., Zep/Graphiti, arXiv:2501.13956, 2025. Chhikara et al., Mem0, arXiv:2504.19413, 2025 | 필수 | 4일 |
| 7 | §9에 평가를 고정하고 §6을 다시 쓰기 | LongMemEval, LoCoMo, PrefEval이 무시, 오답, 공백을 재는가. 봉인한 생활·법률 사례에서 2–5의 표현이 어디서는 서고 어디서는 깨지는가 | Wu et al., LongMemEval, ICLR 2025. Maharana et al., LoCoMo, ACL 2024. Zhao et al., PrefEval, ICLR 2025. 0번의 봉인 사례 | 필수 | 2일 |
| — | 조건부 | 봉인 사례에서 예외 충돌이 조건과 우선순위로 안 풀리면 연다. 모순을 기계가 검사해야 한다는 결론이 2번 노트에 생기면 OWL-RL 수준의 짧은 우회만 허용한다 | OASIS LegalRuleML의 authority·temporal 메타데이터. OWL. 법령 지식 자체는 Q8의 non-goal | 조건부 | 상한 안에 들어올 때만 |

학습은, §6의 serving needs, layers, claim kinds, authority를 각각 유지·변경·기각으로 다시 쓸 수 있고, 설계에 쓰지 않은 생활·법률 사례에서 그 표현이 성립하는 곳과 깨지는 곳을 한 노트에 적을 수 있을 때 끝납니다.
