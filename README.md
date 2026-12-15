# haema

> **TL;DR** AutoRAG finds the passage; haema remembers what the passage taught and when it applies.

**Personal context engine for your agents.** Turns your Slack, notes, and agent sessions into memory your agents can reason with. Local only.

> Status: design stage. Nothing to install yet. See [docs/architecture.md](docs/architecture.md).

## Why

Coding agents and personal agents do better work when they know *you*: the conventions you keep correcting them on, the decisions your team made in a Slack thread last month, the way you like a repo set up. That knowledge is scattered across Slack, Notion, Obsidian, and past agent sessions, and search alone does not turn it into something an agent can act on.

haema compiles it ahead of time into **claims**: short rules, preferences, decisions, and procedures, each with a why, its exceptions, the scope where it applies, and a chain of evidence back to the original message.

## How it works

```mermaid
flowchart LR
  A["Crawler stores<br/>slacrawl · wombat · minsync · notcrawl"] --> B["Episodes<br/>threads, sessions, revisions"]
  B --> C["Observations<br/>corrections, decisions, preferences"]
  C --> D["Claims<br/>scoped, with evidence"]
  D --> E["Agents<br/>MCP · hooks · AGENTS.md"]
  E -- "your corrections" --> C
```

1. **Read, don't copy.** Existing local crawlers keep the raw data. haema reads their stores read-only and incrementally, and keeps only pointers and structure.
2. **Sleep on it.** `haema sleep` segments new data into episodes, extracts observations, and promotes repeated ones into claims. Like the hippocampus during sleep, it consolidates; it can be rerun at any time without losing your own judgments.
3. **Brief the agent.** At session start, or when you send a prompt, haema hands the agent a short briefing for the current project. `explain` traces any claim back to its sources.
4. **Learn from corrections.** When you correct an agent, haema checks whether a claim was given, wrong, or missing, and the correction becomes new evidence and an evaluation case.

## The name

해마 (*haema*) is Korean for hippocampus. In the hippocampal indexing theory, memories stay in the cortex and the hippocampus keeps the index. haema does the same: the originals stay with the crawlers, and haema keeps the index and the structure.

## Relation to AutoRAG

haema builds on ideas and some code from [AutoRAG](https://github.com/Marker-Inc-Korea/AutoRAG) (Apache-2.0), a local "personal librarian" that answers questions with cited passages. See [docs/architecture.md](docs/architecture.md#1-position-relative-to-autorag).

## Planned interface

| Surface | What it does |
|---|---|
| `haema sleep` | Incremental compile: sources → episodes → observations → claims |
| `haema brief` | Briefing for a task and scope (also MCP `get_context`) |
| MCP `explain` | A claim's evidence chain down to the original messages |
| MCP `record_feedback` | Record that a claim helped, was wrong, or was missing |
| Claude Code hooks | Inject the briefing on `SessionStart` / `UserPromptSubmit` |
| Markdown mirror | Review and edit claims in any editor (Obsidian-compatible) |

## Development

Requires Node 24 or later (`node:sqlite`) and [Bun](https://bun.sh) for installs and scripts.

```sh
bun install
bun run typecheck
bun run lint
bun run test
```

Code taken from AutoRAG lives in `vendor/autorag/`, pinned to a release tag. It is updated by hand, never merged: see [vendor/autorag/UPSTREAM.md](vendor/autorag/UPSTREAM.md) and `scripts/upstream-diff.sh`.

## License

To be decided. Vendored AutoRAG code is Apache-2.0; see [NOTICE](NOTICE).
