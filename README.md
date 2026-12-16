<p align="center">English | <a href="./README.ko.md">한국어</a></p>

<p align="center">
  <img src="./assets/readme/hero-en.svg" width="100%" alt="haema, a personal context engine with local storage: your agents remember what you taught them. A Slack thread, a KakaoTalk chat and calendar changes point into one claim, no meetings before 10 on Mondays, with its reason and evidence.">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/status-design%20stage-C1734B?style=flat-square" alt="Status: design stage">
  <img src="https://img.shields.io/badge/storage-local-5878A0?style=flat-square" alt="Storage: local">
  <img src="https://img.shields.io/badge/TypeScript-Node%2024-322F29?style=flat-square&logo=typescript&logoColor=F4EEE2" alt="TypeScript on Node 24">
</p>

<p align="center">
  Gives your agents what no model can be trained on: your facts, your current state, and the way you work.<br>
  Your data is stored only on your machine.
</p>

> **TL;DR** A frontier model knows the world but not you. haema structures what your chats, calendar, notes and agent sessions reveal about you, and hands the relevant part to your agent at the moment it is needed.

## Agents forget what you taught them

You tell your agent that Monday mornings are for school drop-off. Next week, it books a 9 a.m. meeting again. What you told your family on KakaoTalk, what your team agreed on in a Slack thread, the meetings you keep moving, the convention you keep fixing in review: all of it is written down somewhere, and none of it reaches the agent when it matters.

Search does not close the gap. A search result is a passage; an agent needs a rule it can act on, with its reason and where it applies.

## What a model cannot know

| | What it is | Example |
| --- | --- | --- |
| **Facts** | Who and what is in your world | Who owns releases; when school starts |
| **State** | What is going on now | Where the refactor stopped |
| **Tacit knowledge** | How you decide and work, mostly never written down | No meetings before 10 on Mondays |

Tacit knowledge is the hard part: you rarely state it, and it shows only in what you correct, repeat, or decline. haema makes it explicit and gets it to the agent before the mistake, not after.

## From what happened to what holds

<p align="center">
  <img src="./assets/readme/concept-en.svg" width="100%" alt="Four stages: an episode (what happened) yields observations (what it signals), which consolidate into claims (what holds), which reach agents as a briefing. haema sleep compiles the first three ahead of time; your corrections flow back as new evidence. Originals stay where they are.">
</p>

- **Episode**: what happened, kept whole.
- **Observation**: one signal inside it, such as a correction, a decision or a preference.
- **Claim**: what holds and where, with its reason, scope and evidence.
- **Briefing**: the few claims that matter for the task at hand.

haema pushes the few claims that clearly apply and answers the rest when the agent asks. When you correct an agent, the correction comes back as new evidence.

## An index, not an archive

해마 (*haema*) is Korean for hippocampus. In the hippocampal indexing theory, memories stay in the cortex; the hippocampus keeps the index and consolidates it during sleep.

haema works the same way. Originals stay with the tools that own them. haema keeps structure and pointers on your machine, and every claim can be traced back to the messages it came from.

Your data is stored only on your machine. Turning it into claims takes a language model: a frontier model at first, local models later, chosen per source.

## Status

Design stage; there is nothing to install yet. The design is in [docs/architecture.md](docs/architecture.md), and the systems haema learns from are in [docs/references.md](docs/references.md).

## Development

Requires Node 24 or later and [Bun](https://bun.sh).

```sh
bun install
bun run typecheck && bun run lint && bun run test
```

## License

To be decided. Vendored AutoRAG code is Apache-2.0; see [NOTICE](NOTICE).
