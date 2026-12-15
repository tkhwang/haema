<p align="center"><a href="./README.md">English</a> | 한국어</p>

<p align="center">
  <img src="./assets/readme/hero-ko.svg" width="100%" alt="haema, 로컬에서만 동작하는 개인 context engine: 가르친 것을 agent가 기억합니다. Slack thread, 카카오톡 대화, 캘린더 변경이 '월요일 10시 전에는 미팅을 잡지 않는다'는 claim 하나를 이유와 근거와 함께 가리킵니다.">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/status-design%20stage-C1734B?style=flat-square" alt="상태: 설계 단계">
  <img src="https://img.shields.io/badge/local-only-5878A0?style=flat-square" alt="로컬 전용">
  <img src="https://img.shields.io/badge/TypeScript-Node%2024-322F29?style=flat-square&logo=typescript&logoColor=F4EEE2" alt="TypeScript, Node 24">
</p>

<p align="center">
  대화, 일정, 노트, agent 세션을 agent가 판단에 쓸 수 있는 기억으로 바꿉니다.<br>
  모든 처리는 내 컴퓨터 안에서만 일어납니다.
</p>

> **TL;DR** AutoRAG는 구절을 찾고, haema는 그 구절이 가르쳐 준 것과 그것이 언제 적용되는지를 기억합니다.

## agent는 가르친 것을 잊습니다

agent에게 월요일 오전은 아이 등원 시간이라고 말해 둡니다. 다음 주에 agent는 또 9시 미팅을 잡습니다. 가족과 카카오톡으로 나눈 이야기, 팀과 Slack thread에서 정한 것, 매번 옮기는 미팅, review 때마다 고치는 convention은 모두 어딘가에 적혀 있지만, 정작 필요한 순간에 agent에게 닿지 않습니다.

검색만으로는 이 간극이 메워지지 않습니다. 검색 결과는 구절일 뿐입니다. agent에게 필요한 것은 바로 행동에 옮길 수 있는 규칙이고, 그 규칙의 이유, 적용되는 범위, 내가 정말 그렇게 생각한다는 근거까지 함께 있어야 합니다.

## 일어난 일에서 유효한 지식까지

<p align="center">
  <img src="./assets/readme/concept-ko.svg" width="100%" alt="네 단계: episode(일어난 일)에서 observation(드러난 신호)을 뽑고, 이것을 claim(유효한 지식)으로 모은 뒤, briefing으로 agent에게 전합니다. 앞의 세 단계는 haema sleep이 미리 컴파일하고, 바로잡은 기록은 새 근거로 돌아옵니다. 원문은 crawler에 그대로 둡니다.">
</p>

- **Episode**: 일어난 일을 통째로 담습니다. Slack이나 카카오톡 thread 하나, 캘린더 일정 변경 하나, agent 세션에서 요청부터 해결까지의 구간, 문서 한 번의 수정이 각각 하나의 episode입니다.
- **Observation**: episode 안의 신호 하나입니다. 바로잡음, 결정, 선호 표현, 누군가 직접 보여 준 절차가 여기에 해당합니다.
- **Claim**: 어디서 무엇이 유효한지입니다. 짧은 진술에 *이유*, 예외, 적용 범위, 그리고 근거가 된 모든 observation으로 가는 링크가 붙습니다. 내가 확인한 claim은 **rule**, 반복해서 관찰된 claim은 **default**, 추론만 된 claim은 **hint**입니다.
- **Briefing**: 지금 할 일에 중요한 claim 몇 개를 골라, 세션을 시작할 때나 prompt마다 agent에게 건넵니다.

## 보관소가 아니라 색인입니다

해마 색인 이론에 따르면 기억의 원본은 대뇌 피질에 있고, 해마는 색인을 가지고 있다가 잠자는 동안 기억을 응고(consolidation)시킵니다.

haema도 같은 방식으로 일합니다. 원본 메시지는 [slacrawl](https://github.com/openclaw/slacrawl), [wombat](https://crates.io/crates/wombat-sessions), MinSync 같은 로컬 crawler가 가지고 있습니다. haema는 그 저장소를 읽기 전용으로만 읽고 포인터와 구조만 보관하며, `haema sleep`으로 응고 작업을 합니다. 모든 claim은 그 근거가 된 원본 메시지까지 거슬러 올라갈 수 있고, 어떤 데이터도 내 컴퓨터 밖으로 나가지 않습니다.

## 바로잡은 기록이 신호입니다

agent를 바로잡을 때마다 haema는 한 가지를 확인합니다. agent에게 이 일에 대한 claim이 있었는가?

- **맞는 claim이 있었는데** 따르지 않았다면, briefing 방식을 고쳐야 합니다.
- **틀린 claim이 있었다면**, 그 claim의 신뢰도를 낮추거나 새 claim으로 대체합니다.
- **claim이 없었다면**, 기억에 빈틈이 있었다는 뜻이고 새 observation이 됩니다.

바로잡은 기록 하나하나가 근거이자 평가 사례가 됩니다. 내가 직접 내린 판단은 항상 추론보다 우선하고, 다시 컴파일해도 사라지지 않습니다.

## 지금 상태

haema는 설계 단계라서 아직 설치할 수 있는 것은 없습니다. 계획 중인 기능은 다음과 같습니다.

| 기능 | 하는 일 |
| --- | --- |
| `haema sleep` | 새 episode를 observation과 claim으로 컴파일 |
| `haema brief` / MCP `get_context` | 작업과 범위에 맞는 briefing |
| MCP `explain` | claim의 근거를 원본 메시지까지 추적 |
| MCP `record_feedback` | claim이 도움이 됐는지, 틀렸는지, 빠졌는지 기록 |
| Claude Code hook | `SessionStart`와 `UserPromptSubmit`에서 briefing 주입 |
| Markdown mirror | 아무 편집기에서나 claim을 검토하고 수정 |

AutoRAG와의 비교를 포함한 전체 설계는 [docs/architecture.md](docs/architecture.md)에 있습니다(영문).

## AutoRAG 위에서

haema는 [AutoRAG](https://github.com/Marker-Inc-Korea/AutoRAG)(Apache-2.0)의 아이디어와 일부 코드를 가져다 씁니다. AutoRAG는 질문에 인용된 구절로 답하는 로컬 개인 사서입니다. 가져온 코드는 `vendor/autorag/`에 release tag 기준으로 고정해 두었습니다. 자세한 내용은 [UPSTREAM.md](vendor/autorag/UPSTREAM.md)를 보세요.

## 개발

Node 24 이상과 [Bun](https://bun.sh)이 필요합니다.

```sh
bun install
bun run typecheck && bun run lint && bun run test
```

## 라이선스

아직 정하지 않았습니다. 가져온 AutoRAG 코드는 Apache-2.0입니다. [NOTICE](NOTICE)를 보세요.
