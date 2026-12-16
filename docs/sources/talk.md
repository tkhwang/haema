# Source group: talk

Status: stub, 2026-12-15. Sources: Slack, KakaoTalk. The common ingestion model and the `records` envelope are in [../sources.md](../sources.md). Not worked out yet; this page holds what is known.

| | Slack | KakaoTalk |
|---|---|---|
| Original | slacrawl SQLite (`messages`, `channels`, `users`, `message_fts`) | **open**: the macOS store is encrypted, no crawler chosen |
| Local status | slacrawl installed, waits for Full Disk Access | no crawler |
| Trigger to sync | after `slacrawl sync` | **open** |
| Retain | `pointer`: slacrawl keeps the messages | **open** |
| Extraction model | frontier model (the default) | held until a local model is ready |
| Stable pointer | `channel` + `ts`; thread by `thread_ts` | chat id + message id |
| Change detection | `ts` and edit time; edits and deletes happen | **open** |
| Episode | a thread | a chat span bounded by time gaps |
| Sensitivity | medium | **highest**: family chats |

## Open

- KakaoTalk: how to read it at all.
- Slack: how an edited or deleted message affects an episode already built from it.
- Mapping the same person across Slack, KakaoTalk and other groups.
