# haema sources (draft)

Status: draft, 2026-12-15. The overview of what haema reads and the model every source follows. Each source group has its own page under [sources/](sources/), worked out one group at a time; coding agents first. Decisions marked **open** are not settled. The overall design is in [architecture.md](architecture.md); this page is the working draft of how its capture contract (§8) is met, and unlike that page it names formats and tools, which may change.

haema's goal: turn the tacit knowledge a person produces while working into structured memory that an LLM can reason with. A source is worth reading when it carries that knowledge: corrections, decisions, preferences, procedures.

## 1. Source groups

| Group | Sources | Kind | Trigger to sync | Retain | Page | Status |
|---|---|---|---|---|---|---|
| Coding agents | Claude Code, Codex, Grok | conversation | agent hooks + sweep | copy | [coding-agents.md](sources/coding-agents.md) | **in progress** |
| Talk | Slack, KakaoTalk | conversation | after the crawler syncs; KakaoTalk **open** | pointer; KakaoTalk **open** | [talk.md](sources/talk.md) | stub |
| Mail | Email | conversation | **open** | **open** | [mail.md](sources/mail.md) | stub |
| Calendar | Calendar | state change | periodic snapshot | copy (snapshots) | [calendar.md](sources/calendar.md) | stub; start snapshots early |
| Notes | Notion, Markdown vault | document | file watch or sweep; Notion **open** | copy (revisions) | [notes.md](sources/notes.md) | stub |

**Open:** PR review comments (`gh`) as a source. The README names "the convention you keep fixing in review" as a motivating case.

The kind decides the episode unit and whether haema must keep history the original does not:

| Kind | Episode | Signal | Original keeps history? |
|---|---|---|---|
| conversation | a thread, or a request→resolution span | corrections, decisions, stated preferences | yes, append-mostly |
| state change | one change to one event | repeated moves and declines | no: haema snapshots, history before the first snapshot is lost |
| document | the diff between two revisions | rules and procedures written down or revised | no: haema snapshots revisions |

## 2. Ingestion model

Every source goes through the same two stages. Only the adapter differs.

```text
original (owned by the tool)            haema home (~/.haema)
────────────────────────────            ──────────────────────────────────────────
agent session files            ──┐
crawler stores                 ──┼─ capture ─→ raw/<source>/…      byte copy of the original
documents, calendar snapshots  ──┘     │       haema.sqlite
                                       └────→    records          one row per original record (envelope)
                                                 cursors          per original file or store
                                       sleep ─→  episodes → observations → claims, nodes/edges
```

| Stage | What it does | When | Cost |
|---|---|---|---|
| **capture** | Append new original records to the raw archive and to `records`. No interpretation beyond the envelope | on a source event (hook) and on a periodic sweep | cheap, no LLM |
| **sleep** | Build episodes, observations, claims and the graph from `records` | daily or when idle; on demand | LLM, rebuildable |

Rules:

1. **Capture never interprets.** It keeps every original record, including types haema does not understand yet. Interpretation lives in `sleep` and can be re-run when an adapter improves.
2. **Hook plus sweep.** A hook makes capture prompt; the sweep (launchd, every 15 min) catches whatever a hook missed. Capture is idempotent, so running both is safe.
3. **Retention follows the source.** `retain=copy` when the original can disappear or keeps no history, `retain=pointer` when the owning tool keeps it durably. This replaces the earlier rule "raw text is not copied".
4. **Read-only.** Originals are never written. SQLite stores open with `openReadOnlySqlite`; files are read by byte offset.
5. **Processing follows the source.** Each source names the model that may read it during `sleep` ([architecture.md](architecture.md) §7). Default: a frontier model. Held until a local model is ready: KakaoTalk. A held source is still captured, because capture stores locally and sends nothing.

## 3. Storage format

### Raw archive `~/.haema/raw/<source>/<container>.<ext>`

A byte-identical copy of the original unit (a session file, a document revision), appended as capture runs and compressed (zstd) once the container is sealed. It is the only place full raw content lives, so `haema.sqlite` stays small and a future adapter can re-read everything. Sources with `retain=pointer` have no archive; their `raw_ref` points into the crawler's store.

### `records` table in `~/.haema/haema.sqlite`

One row per original record: a fixed envelope, plus a reference to the raw record. Source-specific fields stay in the raw record and are not modeled in columns.

| Column | Meaning | Claude Code example |
|---|---|---|
| `id` | stable pointer `<source>:<container>:<native id>`, or `h<hash>.<k>` from the content where the original has no id; an adapter that splits one original record into several rows appends `#<part>` | `claude-code:<sessionId>:<uuid>` |
| `source`, `instance` | source and machine/account | `claude-code`, `macbook` |
| `container` | session, thread, channel, document | `<sessionId>` |
| `seq` | order inside the container | line number |
| `native_type` | the original record type, verbatim | `assistant`, `file-history-snapshot` |
| `kind` | normalized kind (closed list, versioned) | `message`, `tool_call`, `tool_result`, `reasoning`, `meta` |
| `parent` | reply / thread parent | `parentUuid` |
| `actor` | who produced it | `user`, `assistant`, `tool`, `system` |
| `ts` | event time (UTC) | `timestamp` |
| `text` | normalized text for search and extraction; null when none | user prompt, assistant text |
| `attrs` | small JSON of fields `sleep` uses often | `{cwd, gitBranch, model, isSidechain, tool, permissionDecision}` |
| `raw_ref` | where the raw record is: file + byte offset + length, or a crawler row | `raw/claude-code/<sessionId>.jsonl@1234+567` |
| `content_hash`, `adapter_version` | change detection, re-parse marker | |

`kind` and the `attrs` keys are the shared vocabulary; anything else stays reachable through `raw_ref`.

## 4. What each group page answers

1. **Original**: where the data lives, its format, volume, and whether the owning tool deletes or rewrites it.
2. **Trigger**: what starts a capture, and when a container counts as sealed.
3. **Retain and cursor**: copy or pointer, and how new data is detected.
4. **Records**: how an original record maps to the envelope (`id`, `kind`, `attrs`).
5. **Sleep**: the episode unit, the nodes it yields, and the signals worth extracting.
6. **Sensitivity** and what is still open.
