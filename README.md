<p align="center">English | <a href="./README.ko.md">한국어</a></p>

<p align="center">
  <img src="./assets/readme/hero-en.svg" width="100%" alt="haema, a local-only personal context engine: your agents remember what you taught them. A Slack thread, a KakaoTalk chat and calendar changes point into one claim, no meetings before 10 on Mondays, with its reason and evidence.">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/status-design%20stage-C1734B?style=flat-square" alt="Status: design stage">
  <img src="https://img.shields.io/badge/local-only-5878A0?style=flat-square" alt="Local only">
  <img src="https://img.shields.io/badge/TypeScript-Node%2024-322F29?style=flat-square&logo=typescript&logoColor=F4EEE2" alt="TypeScript on Node 24">
</p>

<p align="center">
  Turns your chats, calendar, notes, and agent sessions into memory your agents can reason with.<br>
  Local only.
</p>

> **TL;DR** AutoRAG finds the passage; haema remembers what the passage taught and when it applies.

## Agents forget what you taught them

You tell your agent that Monday mornings are for school drop-off. Next week, it books a 9 a.m. meeting again. What you told your family on KakaoTalk, what your team agreed on in a Slack thread, the meetings you keep moving, the convention you keep fixing in review: all of it is written down somewhere, and none of it reaches the agent when it matters.

Search does not close the gap. A search result is a passage; an agent needs a rule it can act on, with the reason behind it, where it applies, and proof that you actually meant it.

## From what happened to what holds

<p align="center">
  <img src="./assets/readme/concept-en.svg" width="100%" alt="Four stages: an episode (what happened) yields observations (what it signals), which consolidate into claims (what holds), which reach agents as a briefing. haema sleep compiles the first three ahead of time; your corrections flow back as new evidence. Originals stay in the crawlers.">
</p>

- **Episode**: what happened, kept whole. A Slack or KakaoTalk thread, a calendar change, a request-to-resolution span of an agent session, a revision of a document.
- **Observation**: one signal inside an episode. A correction, a decision, a stated preference, a procedure someone demonstrated.
- **Claim**: what holds, and where. A short statement with its *why*, its exceptions, its scope, and links to every observation behind it. Claims you confirmed are **rules**, claims seen again and again are **defaults**, inferred ones are only **hints**.
- **Briefing**: the few claims that matter for the task at hand, handed to the agent at session start or per prompt.

## An index, not an archive

해마 (*haema*) is Korean for hippocampus. In the hippocampal indexing theory, memories stay in the cortex; the hippocampus keeps the index and consolidates it during sleep.

haema works the same way. Local crawlers such as [slacrawl](https://github.com/openclaw/slacrawl), [wombat](https://crates.io/crates/wombat-sessions) and MinSync keep the original messages. haema reads their stores read-only, keeps pointers and structure, and runs `haema sleep` to consolidate. Every claim can be traced back to the exact messages it came from, and nothing leaves your machine.

## Corrections are the signal

When you correct an agent, haema asks one question: did the agent have a claim for this?

- **It had the right one** and ignored it: the briefing needs work.
- **It had a wrong one**: the claim loses confidence or is superseded.
- **It had none**: a gap in recall, and a new observation.

Each correction becomes evidence and an evaluation case. Your own judgments always outrank inference, and recompiling never drops them.

## Where it stands

haema is in the design stage; there is nothing to install yet. The planned surface:

| Surface | What it does |
| --- | --- |
| `haema sleep` | Compile new episodes into observations and claims |
| `haema brief` / MCP `get_context` | A briefing for a task and scope |
| MCP `explain` | A claim's evidence chain down to the original messages |
| MCP `record_feedback` | Mark a claim as helpful, wrong, or missing |
| Claude Code hooks | Inject the briefing on `SessionStart` and `UserPromptSubmit` |
| Markdown mirror | Review and edit claims in any editor |

The full design, including the comparison with AutoRAG, is in [docs/architecture.md](docs/architecture.md).

## Built on AutoRAG

haema reuses ideas and some code from [AutoRAG](https://github.com/Marker-Inc-Korea/AutoRAG) (Apache-2.0), a local personal librarian that answers questions with cited passages. The vendored code is pinned to a release tag under `vendor/autorag/`; see [UPSTREAM.md](vendor/autorag/UPSTREAM.md).

## Development

Requires Node 24 or later and [Bun](https://bun.sh).

```sh
bun install
bun run typecheck && bun run lint && bun run test
```

## License

To be decided. Vendored AutoRAG code is Apache-2.0; see [NOTICE](NOTICE).
