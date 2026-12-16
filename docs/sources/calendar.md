# Source group: calendar

Status: stub, 2026-12-15. Source: calendar. The common ingestion model and the `records` envelope are in [../sources.md](../sources.md). Not worked out yet; this page holds what is known.

| | Calendar |
|---|---|
| Original | **open**: local crawler or provider API |
| Trigger to sync | periodic snapshot |
| Retain | `copy`: haema keeps the snapshots |
| Stable pointer | provider event id + snapshot time |
| Change detection | diff of consecutive snapshots by event id |
| Episode | one change to one event (create, move, cancel) |
| Sensitivity | high: family and work schedule |

The signal is in the changes (a meeting moved again, an invitation declined), and the original keeps only the current state. History before the first snapshot cannot be recovered, so snapshot collection should start before the rest of this group is designed.

## Open

- Which crawler or API.
- Snapshot interval, and how far into the past and future each snapshot reaches.
