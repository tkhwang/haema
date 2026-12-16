<p align="center"><a href="./README.md">English</a> | 한국어</p>

<p align="center">
  <img src="./assets/readme/hero-ko.svg" width="100%" alt="haema, 데이터를 로컬에만 저장하는 개인 context engine: 가르친 것을 agent가 기억합니다. Slack thread, 카카오톡 대화, 캘린더 변경이 '월요일 10시 전에는 미팅을 잡지 않는다'는 claim 하나를 이유와 근거와 함께 가리킵니다.">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/status-design%20stage-C1734B?style=flat-square" alt="상태: 설계 단계">
  <img src="https://img.shields.io/badge/storage-local-5878A0?style=flat-square" alt="저장: 로컬">
  <img src="https://img.shields.io/badge/TypeScript-Node%2024-322F29?style=flat-square&logo=typescript&logoColor=F4EEE2" alt="TypeScript, Node 24">
</p>

<p align="center">
  어떤 모델도 학습할 수 없는 것을 agent에게 건넵니다. 나에 대한 사실, 지금의 상태, 내가 일하는 방식입니다.<br>
  데이터는 내 컴퓨터에만 저장합니다.
</p>

> **TL;DR** frontier model은 세상은 알지만 나는 모릅니다. haema는 대화, 일정, 노트, agent 세션에 드러난 나를 구조화해서, 필요한 순간에 필요한 만큼 agent에게 건넵니다.

## agent는 가르친 것을 잊습니다

agent에게 월요일 오전은 아이 등원 시간이라고 말해 둡니다. 다음 주에 agent는 또 9시 미팅을 잡습니다. 가족과 카카오톡으로 나눈 이야기, 팀과 Slack thread에서 정한 것, 매번 옮기는 미팅, review 때마다 고치는 convention은 모두 어딘가에 적혀 있지만, 정작 필요한 순간에 agent에게 닿지 않습니다.

검색만으로는 이 간극이 메워지지 않습니다. 검색 결과는 구절일 뿐이고, agent에게 필요한 것은 이유와 적용 범위가 붙어 있어서 바로 행동에 옮길 수 있는 규칙입니다.

## 모델이 알 수 없는 것

| | 무엇인가 | 예 |
| --- | --- | --- |
| **사실** | 내 주변에 누가 있고 무엇이 있는지 | 누가 release를 맡는지, 등교가 몇 시인지 |
| **상태** | 지금 무슨 일이 진행 중인지 | refactor가 어디서 멈췄는지 |
| **암묵지** | 내가 판단하고 일하는 방식. 대부분 적어 둔 적이 없습니다 | 월요일 10시 전에는 미팅을 잡지 않는다 |

가장 어려운 것은 암묵지입니다. 말로 밝히는 일이 드물고, 바로잡은 것, 반복한 것, 거절한 것에서만 드러납니다. haema는 암묵지를 명시적인 진술로 바꿔서, 실수가 난 뒤가 아니라 나기 전에 agent에게 전합니다.

## 일어난 일에서 유효한 지식까지

<p align="center">
  <img src="./assets/readme/concept-ko.svg" width="100%" alt="네 단계: episode(일어난 일)에서 observation(드러난 신호)을 뽑고, 이것을 claim(유효한 지식)으로 모은 뒤, briefing으로 agent에게 전합니다. 앞의 세 단계는 haema sleep이 미리 컴파일하고, 바로잡은 기록은 새 근거로 돌아옵니다. 원문은 원래 자리에 그대로 둡니다.">
</p>

- **Episode**: 일어난 일을 통째로 담습니다.
- **Observation**: 그 안의 신호 하나입니다. 바로잡음, 결정, 선호가 여기에 해당합니다.
- **Claim**: 어디서 무엇이 유효한지입니다. 이유, 적용 범위, 근거가 함께 붙습니다.
- **Briefing**: 지금 할 일에 중요한 claim 몇 개입니다.

haema는 분명히 해당하는 claim 몇 개만 먼저 건네고, 나머지는 agent가 물을 때 답합니다. agent를 바로잡으면 그 기록이 새 근거로 돌아옵니다.

## 보관소가 아니라 색인입니다

해마 색인 이론에 따르면 기억의 원본은 대뇌 피질에 있고, 해마는 색인을 가지고 있다가 잠자는 동안 기억을 응고(consolidation)시킵니다.

haema도 같은 방식으로 일합니다. 원본은 그것을 가진 도구에 그대로 둡니다. haema는 구조와 포인터를 내 컴퓨터에 보관하고, 모든 claim은 근거가 된 원본 메시지까지 거슬러 올라갈 수 있습니다.

데이터는 내 컴퓨터에만 저장합니다. 다만 이것을 claim으로 바꾸는 데에는 언어 모델이 필요합니다. 처음에는 frontier model을 쓰고 이후 local model로 넓히며, 어떤 모델이 읽을지는 소스별로 정합니다.

## 지금 상태

설계 단계라서 아직 설치할 수 있는 것은 없습니다. 설계는 [docs/architecture.md](docs/architecture.md)에, haema가 참고하는 시스템은 [docs/references.md](docs/references.md)에 있습니다(둘 다 영문).

## 개발

Node 24 이상과 [Bun](https://bun.sh)이 필요합니다.

```sh
bun install
bun run typecheck && bun run lint && bun run test
```

## 라이선스

아직 정하지 않았습니다. 가져온 AutoRAG 코드는 Apache-2.0입니다. [NOTICE](NOTICE)를 보세요.
