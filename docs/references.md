# haema references (draft)

Status: draft, 2026-12-16. What haema learns from other systems, organized by the role each could fill in [architecture.md](architecture.md) §11. Nothing on this page is a dependency of the architecture: every entry is one candidate way to fill a role, and the choice is expected to change as more is reviewed. Detailed study notes, in Korean, are in [research/](research/); this page keeps their conclusions in English.

## 1. By role

| Role | What to learn | Reference | Status |
|---|---|---|---|
| Capture (§8) | Reading many personal sources through each tool's own local store, without owning a copy; one failing source degrades to a diagnostic | AutoRAG | studied; notes in §2 |
| Capture and consolidation (§7, §8) | Incremental processing: redo only what changed in the source or in the logic; lineage from a source item to what was derived from it | CocoIndex | landing page read; notes in §3 |
| Consolidation (§7) | Evidence ids assigned by the harness, typed judgments with thresholds, promotion by support count | AutoRAG | studied; notes in §2 |
| Memory (§6) | Consolidating episodes into lasting knowledge, validity over time, how a new observation updates an old memory | Agent-memory research | not reviewed; list in §4 |
| Delivery (§4) | What stays in context and what is fetched on demand; progressive disclosure | MemGPT / Letta, agent skills, MCP | not reviewed; list in §4 |
| Search over originals (delegated) | Hybrid search across the same sources | AutoRAG (`autorag-mcp`), MinSync | optional, runs alongside |
| Evaluation (§9) | Benchmarks for long-term memory | LongMemEval, LoCoMo | not reviewed; list in §4 |

## 2. AutoRAG

[AutoRAG 2.0](https://github.com/Marker-Inc-Korea/AutoRAG) (`@autorag/librarian`, Apache-2.0) is a *personal librarian*: a person asks a question, it retrieves chunks from local files and crawler archives, and answers with citations. It is where haema started and the most closely studied reference. It covers many of the sources haema wants (Slack, KakaoTalk, Discord, Telegram, WhatsApp, mail, Notion, GitHub, Obsidian, browser history, RSS, cloud drives through their synced folders, coding-agent sessions through wombat), each through its own crawler or CLI, with the data staying in that tool's store.

### 2.1 How haema differs

AutoRAG finds the passage; haema remembers what the passage taught and when it applies.

| | AutoRAG | haema |
|---|---|---|
| Consumer | A person asking a question | Agents making decisions on the person's behalf |
| When work happens | At query time (retrieve → rerank → answer) | Ahead of time (`haema sleep`), then a cheap lookup at task time |
| Unit | Chunk (`/slack/<inst>/chunks/<id>`) | Episode → Observation → Claim |
| Access | Pull only, needs a query; "newest N without a query" is explicitly out of scope | Push (a briefing at the right moment) and pull (MCP) |
| Structure | Virtual path prefix, crawler hierarchy; Slack `thread_ts` unused | Threads, sessions, people, projects, repos as entities; claims carry scope |
| Time | `since`/`until` filters on publish date | Validity from and to, supersedes; documents keep revision history |
| Conflicts | Prompt rule: "freshest source wins" | Explicit contradicts / supersedes edges, human judgment wins |
| Memory | Retrieval hints (which source or method worked); advisory, "never instructions" | Claims *are* the product: rule / default / hint with authority and confidence |
| Learning signal | Citation and LTR labels from answers | The person's corrections of agents: missed recall, wrong claim, ignored claim |

### 2.2 What haema can take

**Code** (Apache-2.0). Vendored under `vendor/autorag/` at tag `v2.17.5`, upstream paths kept, updated by hand per release tag; see `vendor/autorag/UPSTREAM.md`:

- `src/datasource/sidecar/{descriptors,index,fusion}.ts`: read-only `ATTACH` of a crawler SQLite, per-crawler SQL descriptors (Slack `messages`/`channels`/`users`/`message_fts`), content-hash–incremental embeddings, reciprocal rank fusion. Depends only on embedder and time-window types, so it extracts cleanly.
- `openReadOnlySqlite` in `src/datasource/grep.ts` (falls back to `immutable=1` while the crawler holds a write lock) and the notcrawl page timestamp reader.

The vendored code is a convenience for one kind of adapter (reading another tool's SQLite store). haema calls only `openReadOnlySqlite` today, and no contract in the architecture requires any of it.

Vendoring rules: selected files at a release tag, never a merge from upstream. An `upstream` remote fetches tags into `refs/upstream-tags/*` only, and `scripts/upstream-diff.sh` shows what changed in the tracked files.

**External binary, not AutoRAG's wrapper:** `minsync` for Obsidian indexing and hybrid search when it is needed.

**Patterns (idea only):**

- EvidenceLedger: the harness assigns evidence ids, the model may only cite them, unresolved citations are dropped. haema applies the same rule to claim → observation → episode → source pointer chains.
- Jev typed judgments with caller-owned thresholds (support ≥ 0.7 to store evidence). haema can use typed yes/no/choice judgments for extraction and promotion gates.
- Insight promotion (support ≥ 5, ≥ 2 distinct sessions). haema's claim promotion keeps the shape: N observations across ≥ 2 episodes.
- Wipe vectors when the embedder identity changes → haema re-derives a layer when the version of the logic that produced it changes.
- `ranking.db` as one JSON record per run → haema's delivery log.

**Run alongside, optional:** `autorag-mcp` as search over originals, when the pointers `explain` returns are not enough.

**Do not depend on:** the `@autorag/librarian` package root, `AutoRAGLite` or its MCP server. They construct the full agent (Pi framework, discord, puppeteer, cloud credentials for the reranker).

### 2.3 How AutoRAG searches "in place"

AutoRAG calls its model *in-place federation*: "AutoRAG federates CLI-owned stores in place. It does not ingest sources into a central index it owns, and it does not hold a copy of the corpus" (`docs/contributing/design-notes.md`). The unit of separation is the **source**, not the file. Each source keeps its own store, AutoRAG queries every store, and the results are fused (reciprocal rank fusion, then a reranker). Two kinds of source are handled differently.

**Crawler and CLI sources** (Slack, KakaoTalk, Discord, Notion, mail, agent sessions)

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

**Local files** (documents, PDFs)

Here "in place" only means that the originals are never modified. AutoRAG makes copies and one combined index. Observed on a real workspace (`<workspace>/.autorag/`, 3 search roots):

| Stage | Location | Observed |
|---|---|---|
| Originals | configured search roots | read only |
| Parsed mirror | `parsed/files/<sha256>.md` | 346 Markdown files, 235 MB |
| MinSync staging | `minsync/files/` | the same 346 files copied again as regular files (not links), 233 MB |
| Index | `minsync/.minsync/store/documents.lance` | **one LanceDB table** for the workspace, 236 MB: dense (EmbeddingGemma, 768-dim) and sparse (KURE-Sparse-nano SPLADE) |
| Change tracking | `minsync/.minsync/manifest.json` | per file: `size`, `mtime_ns`, `content_hash`, `fingerprint` |

Only change tracking is per file: MinSync's manifest lets it re-chunk (line-based CDC, `max_chunk_size` 4096) and re-embed just the files that changed. Storage is one index per workspace, effectively central for local files.

**Summary**

| Source | Originals | Vectors | Unit of separation |
|---|---|---|---|
| Crawler stores | stay in the crawler | `sidecar.sqlite` per source instance | source |
| CLI-owned indexes (wombat, notcrawl) | stay in the CLI's store | the CLI's own index | source |
| Local files | two Markdown copies | one LanceDB table | workspace (change tracking per file) |

### 2.4 What this means for haema

- The crawler-source model matches the capture contract (architecture §8): originals stay with their owner, read-only access, derived data per source in haema's own store. In that sense haema's store is one large sidecar holding structure and judgments instead of vectors.
- Do not copy the local-file model. It keeps two derived copies of every document; haema keeps one raw archive, and only for sources whose retention needs it ([sources.md](sources.md) §2). For a Markdown vault, point MinSync at the vault itself, or read the vault directly.
- MinSync's per-file manifest (size, mtime, content hash) is a pattern for haema's cursors on file sources.
- AutoRAG's coverage is a map of which personal sources already have a local crawler or CLI. haema can read those stores without adopting AutoRAG's retrieval.

## 3. CocoIndex

[CocoIndex](https://cocoindex.io/) is an open-source (Apache-2.0) incremental data framework for AI workloads, a Rust core with a Python API. Read so far: the landing page only (2026-12-16). Its documentation and code are not reviewed yet.

What it does, as described there:

- A flow declares what the target should hold as a function of the source items (`target.declare_row(...)`), and the engine keeps the target in sync with the source.
- **Memoization:** a result is reused when its inputs and the function's code are unchanged.
- **Logic tracking:** the engine tracks code dependencies, so changing a function re-runs only the work that depends on it.
- **Source tracking:** each source item is connected to its declared target state. A changed item updates its rows, and target rows are removed when their source disappears.
- Connectors for sources (codebases, files and object storage, databases, message queues, meeting notes, web APIs) and for targets (relational, vector and graph stores).

What this means for haema:

- It is the same shape as "incremental, rebuildable and versioned" in architecture §7. haema's drafts carry that by hand (`adapter_version`, `content_hash` in [sources.md](sources.md) §3); CocoIndex does it in the engine, keyed by input and logic.
- Its lineage from source item to derived row is haema's evidence chain.
- Memoization matters more for haema than for an embedding pipeline, because the expensive steps are model calls.
- One difference to keep: CocoIndex removes derived rows when the source disappears. haema must not do that blindly. A coding agent deleting transcripts after 30 days is not the person forgetting; a deletion reaches derived memory only when the person asks (architecture §7).
- Its "meeting notes → knowledge graph" example is close to haema's extract step and worth reading first.
- **Open:** use it as a library (a Python process beside the TypeScript code), port the idea, or neither.

## 4. To review

Not evaluated yet. Listed so the next review has a starting point; none of it is endorsed.

| Topic | Starting points | Question for haema |
|---|---|---|
| Consolidating episodes into knowledge | Generative Agents (reflection over a memory stream); HippoRAG (retrieval modeled on the hippocampal indexing theory) | How observations become claims, and what triggers it |
| Updating memory | Mem0 (add / update / delete decisions against existing memories); A-MEM | How a new observation changes an old claim |
| Time | Zep / Graphiti (a temporal knowledge graph with validity intervals) | Validity, supersedes, and state as of a time |
| In context and on demand | MemGPT / Letta (memory kept in context and memory fetched by tools); agent skills (progressive disclosure) | The split between push and pull, and the session-start index |
| Delivery protocols | MCP (tools, resources, prompts, server instructions); hooks and instruction files of agent hosts | Which moments each host exposes |
| Evaluation | LongMemEval, LoCoMo | Whether benchmarks built on conversations say anything about corrections of agents |
