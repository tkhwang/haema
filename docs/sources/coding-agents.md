# Source group: coding agents

Status: draft, 2026-12-15. Sources: Claude Code, Codex, Grok. The common ingestion model and the `records` envelope are in [../sources.md](../sources.md).

**Why this group first.** The data is already on disk, the first consumer (Claude Code) is also a source so its corrections feed back directly, and the work in these sessions is where coding conventions and preferences get corrected.

## Measured on this machine (2026-12-15)

| | Claude Code | Codex | Grok |
|---|---|---|---|
| Original | `~/.claude/projects/<cwd-slug>/<sessionId>.jsonl`; subagents in `<sessionId>/subagents/*.jsonl` | `~/.codex/sessions/YYYY/MM/DD/rollout-<time>-<id>.jsonl`; also `~/.codex/archived_sessions/` | `~/.grok/sessions/<url-encoded cwd>/<sessionId>/` with `chat_history.jsonl`, `updates.jsonl`, `summary.json` |
| Volume | 475 files (183 subagent), 2.0 GB | 4,860 files, 12 GB | 133 sessions, 809 MB |
| Oldest data | 2026-11-14 | 2025-12-08 | 2026-09-16 |
| Deleted by the tool? | **yes**, after `cleanupPeriodDays` (30 days by default) | not observed | not observed |
| Line format | one JSON record per line, 17 `type`s (`user`, `assistant`, `system`, `attachment`, `file-history-snapshot`, …); `uuid` + `parentUuid` form a DAG | `{type, payload}` per line: `session_meta`, `turn_context`, `response_item` (`message`, `reasoning`, `custom_tool_call`, `custom_tool_call_output`), `event_msg`, `token_usage_record` | `chat_history.jsonl` by `role` (`system`, `user`, `assistant`, `reasoning`, `tool_call`, `tool_result`); `updates.jsonl` is the ACP event stream |
| Hooks available | `Stop`, `PreCompact`, `SessionEnd`, `SubagentStop`, … | `~/.codex/hooks.json`: `Stop`, `SessionStart`, `UserPromptSubmit`, … (already in use) | `~/.grok/hooks/*.json`; which events fire **open** |
| Sealed when | `SessionEnd`, or no append for 30 min | `task_complete` event, or no append for 30 min | `turn_completed`, or no append for 30 min |

**wombat** is not used for capture. It keeps only user and assistant text and drops tool calls, permission decisions, branch and subagent work, which is where the correction signal is. It stays available for search and as a fallback parser for agents haema has no adapter for.

## Claude Code

- **Trigger.** A haema hook on `Stop` (each finished turn), `PreCompact` (before context is summarized) and `SessionEnd` runs `haema capture claude-code --session <id>`. The hook reads `transcript_path` from its input and returns immediately; capture runs in the background. The sweep covers sessions where no hook ran.
- **Retain.** `copy`: the tool deletes transcripts after 30 days.
- **Cursor.** Per file: `(path, inode, size, byte_offset, last_uuid)`. A smaller size or a different inode means the file was rewritten: re-read from the start and skip every line whose `id` already exists, so only unseen lines reach the archive and `records`. Lines the rewrite dropped stay captured.
- **Raw archive.** `raw/claude-code/<sessionId>.jsonl` (subagents: `raw/claude-code/<sessionId>/subagents/<agentId>.jsonl`), appended byte for byte.
- **Records.** One row per line. `id` = `claude-code:<sessionId>:<uuid>`. A line without `uuid` is identified by its bytes, not its position, so a rewrite that inserts or drops lines does not move it: `claude-code:<sessionId>:h<hash>.<k>`, with `<hash>` the first 16 hex digits of the line's `content_hash` (taken over the raw line) and `<k>` the number of earlier lines in the same file with the same hash. `seq` still holds the line number. An assistant line with several content blocks (`thinking`, `text`, `tool_use`) becomes one row per block, so a tool call is addressable on its own. Those rows share the line's `raw_ref` and add the block's 0-based index in `message.content` to the id, `claude-code:<sessionId>:<uuid>#<n>`, so `raw_ref` finds the line and `<n>` the block in it. The part before `#` is still the line: `parent` points at it (`parentUuid` names a line, not a block), and the cursor dedupes on it.
- **Kept in `attrs`.** `cwd`, `gitBranch`, `version`, `model`, `isSidechain`, tool name and input path for `tool_use`, `permissionDecision`, `is_error` for tool results.
- **Known noise.** Compaction summaries arrive as `user` lines ("This session is being continued…"): `kind=meta`, not the user's words. `api-request*`, `cost-state` and similar are kept as `kind=meta` and ignored by `sleep`.

## Codex

- **Trigger.** A haema entry in `~/.codex/hooks.json` on `Stop`, plus the sweep. The sweep also picks up `archived_sessions/`.
- **Retain.** `copy` (**open**: all 12 GB or from a cut-off date).
- **Cursor, archive, records.** Same shape as Claude Code. `container` = the session id from `session_meta`; lines have no own id, so every `id` takes the content form `codex:<sessionId>:h<hash>.<k>`.
- **Kept in `attrs`.** From `turn_context`: `cwd`, `model`, `approval_policy`, `sandbox_policy`; from tool calls: tool name and arguments.

## Grok

- **Trigger.** Sweep over `~/.grok/sessions/*/*/chat_history.jsonl`. A hook only if Grok fires one at turn end (**open**).
- **Retain.** `copy` (**open**).
- **Records.** From `chat_history.jsonl`; `summary.json` gives title, created and updated time, model. `updates.jsonl` is the streamed form of the same conversation and is archived but not turned into records.

## What `sleep` makes of these records

| Layer | From | Example |
|---|---|---|
| Episode | a request→refinement→resolution span; boundaries: session start, `/clear`, compaction, 30-min gap, cwd change | "add the sources doc", turns 12–58 |
| Nodes | `cwd`, `gitBranch`, tool paths | `worktree` → `repo` → `project`, `branch`, `file`, `agent` |
| Observations (later, LLM) | user turns read with the preceding assistant turn; denied permissions; reverted edits | correction: "write repo docs in English" |
| Serving (first slice) | MCP `recent_work`, `get_context`, `explain` over episodes in the current scope | what was left unfinished in this repo |

## Open

- Codex: copy all 12 GB or from a cut-off date. zstd should shrink jsonl several times; measure first.
- Grok: whether `chat_history.jsonl` is append-only or rewritten (rewind points exist), which decides the cursor.
- How a project is identified from a cwd: git remote, repo root, or workbranch task folder.
- Whether MCP also injects `recent_work` through a `SessionStart` hook, or stays pull-only at first.
