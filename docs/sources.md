# haema sources (draft)

Status: scope draft, 2026-12-15. Lists the data haema reads, how each source is handled, and the first slice. Decisions marked **open** are not settled. The overall design is in [architecture.md](architecture.md).

## 1. Scope

| # | Source | Kind | Crawler / access | Local status (2026-12-15) | Priority |
|---|---|---|---|---|---|
| 1 | Claude Code sessions | conversation | wombat (`--agent claude-code`) | works: 286 sessions, 14,794 turns | **first slice** |
| 2 | Codex sessions | conversation | wombat (`--agent codex`) | works: 1,509 sessions, 100,054 turns | **first slice** |
| 3 | Grok sessions | conversation | none: not in wombat's agent list | needs a parser (own or upstream to wombat) | later |
| 4 | Calendar | state change | none yet | no crawler | start snapshots early |
| 5 | Email | conversation | none yet | no crawler | later |
| 6 | Notion | document | notcrawl | not installed | later |
| 7 | KakaoTalk | conversation | none yet (macOS store is encrypted) | no crawler | last |
| 8 | Slack | conversation | slacrawl | installed, waits for Full Disk Access | after the first slice |
| 9 | Second brain (Markdown) | document | read the vault directly; minsync for search | installed | after the first slice |

**Open:** PR review comments (`gh`) as a source. The README names "the convention you keep fixing in review" as a motivating case, but it is not in scope yet.

## 2. Source kinds

The kind decides the episode unit and whether haema must keep its own history.

| Kind | Sources | Episode | Where the signal is | Original keeps history? |
|---|---|---|---|---|
| Conversation | agent sessions, Slack, KakaoTalk, email | a thread, or a request→resolution span | corrections, decisions, stated preferences | yes, append-mostly (edits and deletes in Slack/email) |
| State change | calendar | one change to one event (create, move, cancel) | repeated moves and declines | **no**: only the current state |
| Document | Notion, Markdown | the diff between two revisions | rules and procedures written down or revised | **no**: only the latest revision |

For state-change and document sources haema keeps its own snapshots, as architecture.md §4 already says for documents. History before the first snapshot is lost, so snapshot collection for calendar should start before calendar is otherwise worked on.

## 3. Per-source notes

Each row answers the same questions: access, stable pointer, change detection, episode unit, sensitivity.

| Source | Access | Stable pointer | Change detection / cursor | Episode unit | Sensitivity |
|---|---|---|---|---|---|
| Claude Code | wombat `catalog.sqlite3`, read-only | `catalog_key` (`claude-code:<uuid>`) + `turn_index` range; raw via `source_offset_json` (`{"kind":"lines",…}`) | no `updated_at`: `(catalog_key, last turn_index, mirror_sha256)` | request→refinement→resolution span (architecture.md §8) | medium: code, paths, sometimes secrets |
| Codex | same catalog, same schema | `codex:<uuid>` + `turn_index` range | same | same | same |
| Grok | **open** | **open** | **open** | same as above | same |
| Calendar | **open** (local crawler vs. API) | provider event id + snapshot time | periodic snapshot, diff by event id | one event change | high: family and work schedule |
| Email | **open** | Message-ID / thread id | provider history id or `UIDVALIDITY`+`UID` | a thread I sent to or replied in | high |
| Notion | notcrawl SQLite, read-only | page id + snapshot revision | page `last_edited_time` | revision diff | medium |
| KakaoTalk | **open** | chat id + message id | **open** | a chat span (time-gap bounded) | **highest**: family chats |
| Slack | slacrawl SQLite, read-only | `channel` + `ts`; thread `thread_ts` | `ts` / edit time | a thread | medium |
| Markdown | vault files, read-only | vault-relative path + content hash | `size`, `mtime_ns`, `content_hash` (MinSync manifest pattern) | revision diff | medium to high |

## 4. Contracts every source must meet

Fixed before the first adapter, so that later sources do not reshape them.

1. **Pointer.** `<source>:<native id>#<range>`, written by the adapter, never by an LLM. A range is a turn, message or line span inside the native unit. Human judgments attach to pointers, so the format must survive re-segmentation.
2. **Cursor.** `(source, instance, cursor, adapter_version)`. A cursor is opaque to the core; each adapter owns its meaning.
3. **Read-only.** Crawler stores are opened read-only (`openReadOnlySqlite`, falls back to `immutable=1`). Raw text is not copied, except snapshots for state-change and document sources.
4. **Schema guard.** An adapter that reads a crawler's internal tables checks the schema it expects and fails loudly on a mismatch. wombat's catalog has no schema version, so the check is on tables and columns.
5. **Sensitivity.** Each source instance carries a sensitivity level. Whether a level may go to a non-local LLM follows the open decision "whether local only includes LLM extraction" (architecture.md §8).

## 5. First slice: Claude Code and Codex → MCP guidance

**Goal.** Keep a durable record of Claude Code and Codex conversations, and serve it over MCP so an agent starting work in a repo can be told what happened before and what is left to do.

**Why these two.** The data already exists locally, both arrive through one wombat catalog with one schema, and the first consumer (Claude Code) is also a source, so its corrections feed back directly.

### Retention: why "keep a record" comes first

Claude Code covers only 2026-11-14 to 2026-12-15, while Codex reaches back to 2025-12-08. Claude Code deletes session transcripts after `cleanupPeriodDays` (30 days by default), so anything haema does not record within that window is gone. **To check:** whether wombat's mirror keeps sessions whose source jsonl was deleted, or prunes them on the next sync. If it prunes, haema must keep its own pointer-stable copy of the turns, which is an exception to "raw text is not copied" and needs a decision.

### Pipeline in this slice

```text
wombat sync (claude-code, codex)
  → adapter: read catalog.sqlite3 read-only, cursor per session
  → segmenter (rules only): drop compaction summaries; split on session, /clear, 30-min gap, cwd change
  → episodes in haema.sqlite (pointer = catalog_key + turn range, segmenter_version)
  → scope: cwd → repo → project (290 distinct cwds, worktrees included)
  → MCP server
```

No LLM extraction in the first cut. Observations and claims come in the next slice, once episodes look right on real data.

### MCP surface for this slice (draft)

| Tool | Input | Returns |
|---|---|---|
| `recent_work` | `cwd` or project, optional time window | recent episodes in that scope: what was asked, where it ended, and whether it looks finished |
| `get_context` | `cwd`, task text | episodes relevant to the task in that scope, each with its pointer |
| `explain` | pointer | the turns behind an episode, read from wombat on demand |

"What to do next" in this slice means episodes in the current scope that ended without resolution (last user turn unanswered, session ended mid-request, explicit TODO or follow-up left open). Rule-based first; an LLM judgment for "finished or not" comes with the extractor.

### Open for this slice

- Whether haema keeps its own copy of turns (retention, above).
- Episode boundaries beyond the rule set (architecture.md §8).
- How a project is identified from a cwd: git remote, repo root, or workbranch task folder.
- Whether the MCP server also injects `recent_work` through a Claude Code `SessionStart` hook, or stays pull-only at first.
