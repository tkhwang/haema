# Source group: mail

Status: stub, 2026-12-15. Source: email. The common ingestion model and the `records` envelope are in [../sources.md](../sources.md). Not worked out yet; this page holds what is known.

| | Email |
|---|---|
| Original | **open**: no crawler chosen |
| Trigger to sync | **open** |
| Retain | **open** |
| Stable pointer | `Message-ID`; thread id |
| Change detection | provider history id, or `UIDVALIDITY` + `UID` |
| Episode | a thread I sent to or replied in |
| Sensitivity | high |

## Open

- Which crawler or API, given that data is stored only locally.
- Scope: most mail is newsletters and notifications. Proposal: only threads the user sent to or replied in.
