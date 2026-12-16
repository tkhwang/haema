# haema architecture (draft)

> **TL;DR** AutoRAG finds the passage; haema remembers what the passage taught and when it applies.

Status: big-picture draft, 2026-12-15. Decisions marked **open** are not settled.

## 1. Position relative to AutoRAG

[AutoRAG 2.0](https://github.com/Marker-Inc-Korea/AutoRAG) (`@autorag/librarian`, Apache-2.0) is a *personal librarian*: a person asks a question, it retrieves chunks from local files and crawler archives, and answers with citations. haema starts from the same local sources but aims at a different consumer and a different unit of knowledge.

| | AutoRAG | haema |
|---|---|---|
| Consumer | A person asking a question | Agents (first: Claude Code) making decisions on the person's behalf |
| When work happens | At query time (retrieve → rerank → answer) | Ahead of time (`haema sleep` compiles), then cheap lookup at task time |
| Unit | Chunk (`/slack/<inst>/chunks/<id>`) | Episode → Observation → Claim |
| Access | Pull only, needs a query; "newest N without a query" is explicitly out of scope | Push (briefing at session start / per prompt) and pull (MCP) |
| Structure | Virtual path prefix, crawler hierarchy; Slack `thread_ts` unused | Threads, sessions, people, projects, repos as entities; claims carry scope |
| Time | `since`/`until` filters on publish date | `valid_from`/`valid_to`, `supersedes`; documents keep revision history |
| Conflicts | Prompt rule: "freshest source wins" | Explicit `contradicts` / `supersedes` edges, human judgment wins |
| Memory | Retrieval hints (which source/method worked); advisory, "never instructions" | Claims *are* the product: rule / default / hint with authority and confidence |
| Learning signal | Citation and LTR labels from answers | The user's corrections of agents: missed recall, wrong claim, ignored claim |

## 2. What we take from AutoRAG

**Code to copy and adapt** (Apache-2.0). Vendored under `vendor/autorag/` at tag `v2.17.5`, upstream paths kept, updated by hand per release tag; see `vendor/autorag/UPSTREAM.md`:

- `src/datasource/sidecar/{descriptors,index,fusion}.ts`: read-only `ATTACH` of a crawler SQLite, per-crawler SQL descriptors (Slack `messages`/`channels`/`users`/`message_fts`), content-hash–incremental embeddings, reciprocal rank fusion. Depends only on embedder and time-window types, so it extracts cleanly.
- `openReadOnlySqlite` in `src/datasource/grep.ts` (falls back to `immutable=1` while the crawler holds a write lock) and the notcrawl page timestamp reader.

**External binary, not AutoRAG's wrapper:** `minsync` for Obsidian indexing and hybrid search when we need it.

**Patterns (idea only):**

- EvidenceLedger: the harness assigns evidence ids, the model may only cite them, unresolved citations are dropped. haema applies the same rule to claim → observation → episode → source pointer chains.
- Jev typed judgments with caller-owned thresholds (support ≥ 0.7 to store evidence). haema uses typed yes/no/choice judgments for extraction and promotion gates.
- Insight promotion (support ≥ 5, ≥ 2 distinct sessions). haema's claim promotion keeps the shape: N observations across ≥ 2 episodes.
- Wipe vectors when the embedder identity changes → haema re-derives a layer when `extractor_version` / `segmenter_version` changes.
- `ranking.db` as one JSON record per run → haema's usage log.

**Run alongside, optional:** `autorag-mcp` as a raw-evidence search for `explain` when a claim's pointers are not enough.

**Do not depend on:** the `@autorag/librarian` package root, `AutoRAGLite` or its MCP server. They construct the full agent (Pi framework, discord, puppeteer, cloud credentials for the reranker).

## 3. How AutoRAG searches "in place"

AutoRAG calls its model *in-place federation*: "AutoRAG federates CLI-owned stores in place. It does not ingest sources into a central index it owns, and it does not hold a copy of the corpus" (`docs/contributing/design-notes.md`). The unit of separation is the **source**, not the file. Each source keeps its own store, AutoRAG queries every store, and the results are fused (reciprocal rank fusion, then a reranker). Two kinds of source are handled differently.

### Crawler and CLI sources (Slack, KakaoTalk, Discord, Notion, mail, agent sessions)

```text
slacrawl SQLite ──┐  owned by the crawler, ATTACHed read-only (?mode=ro)
                  ├─ BM25 through the crawler's own FTS5 table
                  └─ sidecar.sqlite ── vectors for this source instance only (cosine)
lazykatok        ── KakaoTalk CLI store + its own sidecar
wombat           ── `wombat search`: the CLI's own index
notcrawl         ── `notcrawl search`, plus read-only reads of its DB
```

- Originals stay in the crawler's store and are never copied.
- When vectors are needed, AutoRAG keeps them in a **sidecar** per source instance: `<workspace>/.autorag/datasources/<name>/<inst>/sidecar.sqlite` with two tables, `sidecar_meta` (embedder identity) and `sidecar_vec(message_key, hash, vec)`. The crawler DB is attached read-only into the sidecar connection, so one SQL statement can join both while nothing is written to the crawler's file.
- Sync reads rows through the crawler's descriptor (which table and columns hold key, text, time and channel), embeds only rows whose text hash changed (at most 16,384 per sync), prunes rows the crawler deleted, and wipes every vector when the embedder identity changes.
- Search: lexical uses the crawler's FTS5, semantic is brute-force cosine over the sidecar vectors, hybrid fuses both. Result text is re-read from the crawler DB, not stored in the sidecar.
- Results keep source-native ids such as `/kakao/<instance>/chunks/<id>`, and one failing CLI degrades to a diagnostic instead of failing the whole search.

### Local files (documents, PDFs)

Here "in place" only means that the originals are never modified. AutoRAG makes copies and one combined index. Observed on a real workspace (`<workspace>/.autorag/`, 3 search roots):

| Stage | Location | Observed |
|---|---|---|
| Originals | configured search roots | read only |
| Parsed mirror | `parsed/files/<sha256>.md` | 346 Markdown files, 235 MB |
| MinSync staging | `minsync/files/` | the same 346 files copied again as regular files (not links), 233 MB |
| Index | `minsync/.minsync/store/documents.lance` | **one LanceDB table** for the workspace, 236 MB: dense (EmbeddingGemma, 768-dim) and sparse (KURE-Sparse-nano SPLADE) |
| Change tracking | `minsync/.minsync/manifest.json` | per file: `size`, `mtime_ns`, `content_hash`, `fingerprint` |

Only change tracking is per file: MinSync's manifest lets it re-chunk (line-based CDC, `max_chunk_size` 4096) and re-embed just the files that changed. Storage is one index per workspace, effectively central for local files.

### Summary

| Source | Originals | Vectors | Unit of separation |
|---|---|---|---|
| Crawler stores | stay in the crawler | `sidecar.sqlite` per source instance | source |
| CLI-owned indexes (wombat, notcrawl) | stay in the CLI's store | the CLI's own index | source |
| Local files | two Markdown copies | one LanceDB table | workspace (change tracking per file) |

### What this means for haema

- Follow the crawler-source model: originals stay with their owner, read-only access, derived data per source in haema's own file. In that sense `haema.sqlite` is one large sidecar holding structure and judgments instead of vectors.
- Do not copy the local-file model. It keeps two derived copies of every document; haema keeps one raw archive, and only for sources whose retention needs it ([sources.md](sources.md) §2). For Obsidian, point MinSync at the vault itself, or read the vault directly.
- Reuse MinSync's per-file manifest (size, mtime, content hash) as the pattern for haema's cursors on file sources.

## 4. What haema builds

| Component | Role | Note |
|---|---|---|
| Adapters | Read crawler stores read-only and incrementally | AutoRAG uses the wombat CLI only; haema reads `catalog.sqlite3` directly for turn-level pointers |
| Cursor store | `(source, cursor, extractor_version)` | wombat has no `updated_at`: cursor = `(catalog_key, last sealed turn, mirror_sha256)` |
| Snapshot store | Revision history of Notion/Obsidian documents | Crawlers keep only the latest version, so revisions are copied: one case of `retain=copy` ([sources.md](sources.md) §2) |
| Segmenter | Raw records → Episodes | Slack thread, Claude Code request→work→correction→resolution span, document revision diff |
| Extractor | Episodes → Observations | correction, decision, preference, procedure, fact, open question; typed LLM judgments with thresholds |
| Compiler (`haema sleep`) | Observations → Claims, edges, entities | Promotion, `supersedes`/`contradicts`/`refines`, scope assignment; rebuildable at any time |
| Entity/scope resolver | Aliases and scopes | First task: the 85 Claude Code `cwd`s (worktrees included) → repo → project |
| Review | Markdown mirror (Obsidian-compatible) | Human edits come back as `source=human` observations, the highest authority |
| Serving | MCP `get_context` / `explain` / `record_feedback`, Claude Code hooks, static export | Hooks inject via `hookSpecificOutput.additionalContext` on `SessionStart` / `UserPromptSubmit` |
| Feedback and eval | Usage log, corrections as gold | Claim given + user corrected → wrong or ignored; not given → missed recall |

## 5. Block diagram

```mermaid
flowchart LR
  subgraph SRC["Crawler stores (read-only)"]
    S1["slacrawl<br/>SQLite"]
    S2["wombat<br/>catalog.sqlite3"]
    S3["minsync<br/>Obsidian vault"]
    S4["notcrawl<br/>SQLite"]
  end

  subgraph ING["Ingest"]
    AD["Adapters<br/>(read-only ATTACH,<br/>from AutoRAG sidecar)"]
    CUR[("Cursors")]
    SNAP[("Doc snapshots")]
  end

  subgraph MEM["haema.sqlite (one file)"]
    EP[("Episodes<br/>immutable")]
    OB[("Observations<br/>append-only")]
    CL[("Claims + edges<br/>derived")]
    EN[("Entities / scopes")]
    UL[("Usage + feedback log")]
  end

  subgraph SLEEP["haema sleep (compile)"]
    SEG["Segmenter"]
    EXT["Extractor<br/>(typed LLM judgments)"]
    CMP["Compiler<br/>promote / supersede / scope"]
    RES["Entity resolver"]
  end

  subgraph SERVE["Serve"]
    MCP["MCP: get_context<br/>explain / record_feedback"]
    HK["Claude Code hooks<br/>SessionStart / UserPromptSubmit"]
    EXP["Static export<br/>CLAUDE.md / AGENTS.md"]
  end

  MD["Markdown mirror<br/>(human review)"]
  ARAG["autorag-mcp<br/>(optional raw search)"]
  AG["Agents<br/>Claude Code, others"]

  S1 & S2 & S3 & S4 --> AD
  AD <--> CUR
  AD --> SNAP
  AD --> SEG --> EP --> EXT --> OB --> CMP --> CL
  RES --> EN
  EN -.-> CMP
  CL <--> MD
  MD -- "human judgments" --> OB
  CL --> MCP & HK & EXP --> AG
  ARAG -.-> MCP
  AG -- "corrections, usage" --> UL
  UL -.-> OB
  S2 -. "later sessions show corrections" .-> UL
```

Principles:

1. Immutable layers (episodes, observations, human judgments) are separate from derived layers (claims). Recompiling never loses a human judgment.
2. The harness records evidence chains (claim → observation → episode → source pointer). Paths or ids written by an LLM are not trusted.
3. Retention follows the source: raw content is copied when the original can disappear or keeps no history (coding-agent sessions, calendar snapshots, document revisions) and referenced by pointer when the owning tool keeps it durably (Slack). The choice per source group is in [sources.md](sources.md). Embeddings are not copied.

## 6. Experiment notes: Claude Code sessions via wombat

Ran `wombat sync --agent claude-code --data-dir <scratch>` (no index) on 2026-12-15: 285 sessions, 14,858 turns, 3,393 user turns, sync in about 5 s.

| Finding | Consequence for haema |
|---|---|
| 208 of 3,393 `role=user` turns are compaction summaries ("This session is being continued…") | Filter them out before segmenting; they are not the user's words, but they do mark a session boundary |
| Assistant turns are text only: tool calls and results are not in the mirror (3 of 11,465 turns mention `tool_use`) | The "work" part of an episode has no file or command record. Read the original jsonl via `source_offset_json` when it is needed |
| No subagent transcripts in `source_path` (all `projects/<dir>/<uuid>.jsonl`) | Subagent work is invisible. Acceptable for MVP |
| 1,229 user turns are under 20 characters; many are answers to an agent's question ("A", "18", "좋아") | The classifier must read the preceding assistant turn; a short turn alone is not a correction |
| 265 of 3,115 gaps between consecutive user turns exceed 30 min (8.5%) | A time gap is a usable cheap boundary signal |
| A sampled design session was one long request with a stream of refinements ("show repo before branch", "big concept → small concept") | Refinements inside one request are where preferences live. An episode should keep request→refinement→agreement together, not split at each correction |

Not yet checked: Slack (`slacrawl sync --source wiretap` waits for Full Disk Access), Obsidian via minsync, Notion.

## 7. Decided

- Language: TypeScript on Node ≥ 24 (`node:sqlite`), Bun for installs and scripts, Biome and vitest, matching AutoRAG's tooling. The reusable AutoRAG code is TypeScript and the MCP SDK is first-class there.
- AutoRAG reuse: vendor selected files at a release tag (`vendor/autorag/`), never merge upstream. An `upstream` remote fetches tags into `refs/upstream-tags/*` only, and `scripts/upstream-diff.sh` shows what changed in the tracked files.

## 8. Open decisions

- **Episode boundaries** for Claude Code: proposal is rule boundaries (session, compaction, `/clear`, 30-min gap, cwd change) plus per-user-turn classification (`new_task / correction / continuation / answer / approval`); episode id includes `segmenter_version`; observations point at raw turn ranges so re-segmenting does not orphan human judgments.
- Observation and Claim as two layers (leaning: yes).
- Scope model: hierarchy (global / project / repo / channel) vs tags.
- Confirmation: human review of everything vs automatic promotion above a threshold.
- Whether "local only" includes LLM extraction.
- First consumer: Claude Code (leaning yes).
