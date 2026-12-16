# Source group: notes

Status: stub, 2026-12-15. Sources: Notion, second brain (Markdown vault). The common ingestion model and the `records` envelope are in [../sources.md](../sources.md). Not worked out yet; this page holds what is known.

| | Notion | Markdown vault |
|---|---|---|
| Original | notcrawl SQLite | vault files |
| Local status | notcrawl not installed | minsync installed (search only) |
| Trigger to sync | **open** | file watch or sweep |
| Retain | `copy`: revisions | `copy`: revisions |
| Stable pointer | page id + snapshot revision | vault-relative path + content hash |
| Change detection | page `last_edited_time` | `size`, `mtime_ns`, `content_hash` (MinSync manifest pattern) |
| Episode | the diff between two revisions | the diff between two revisions |
| Sensitivity | medium | medium to high |

Both keep only the latest revision, so haema snapshots revisions itself. Do not copy AutoRAG's local-file model (two Markdown copies plus one index); read the vault directly ([../architecture.md](../architecture.md) §3).

## Open

- How often a revision is taken: every change, or at most one per day per document.
- Whether a renamed or moved file keeps its identity.
