# Vendored from AutoRAG

Source: https://github.com/Marker-Inc-Korea/AutoRAG (`@autorag/librarian`), Apache-2.0. See `LICENSE` here and `NOTICE` at the repository root.

- Tag: `v2.17.5`
- Commit: `0b39351034be7dae1dece33310317396c4c27448` (2026-12-13)

## Rules

1. Files keep their upstream paths under `vendor/autorag/`, so the vendored sidecar's relative imports and tests work unchanged, and `scripts/upstream-diff.sh` maps them one to one.
2. `verbatim` files are byte-for-byte upstream. Do not edit them. haema code that changes behaviour lives in `src/` and wraps them.
3. `trimmed` files keep only the symbols the vendored code needs, with function bodies copied verbatim. Any intentional difference is listed below.
4. Nothing here is merged from upstream. To update: run `scripts/upstream-diff.sh [tag]`, port the changes you want by hand, run `bun run typecheck && bun run lint && bun run test`, then update the tag and commit above.

## Files

| Upstream path | Mode | Why haema needs it |
|---|---|---|
| `src/datasource/sidecar/index.ts` | verbatim | `CrawlerSidecar`: read-only crawler SQLite, FTS5 BM25, hash-incremental embeddings, hybrid search |
| `src/datasource/sidecar/fusion.ts` | verbatim | Vector encode/decode, cosine top-k, reciprocal rank fusion |
| `src/datasource/sidecar/descriptors.ts` | verbatim | Per-crawler SQL descriptors (slacrawl and its siblings) |
| `src/datasource/sidecar/config.ts` | verbatim | Locate a crawler's archive from its TOML config |
| `src/embedding/embedder.ts` | verbatim | `Embedder` / `EmbeddingIdentity` types |
| `src/datasource/grep.ts` | trimmed | `compileGrepPattern`, `escapeSqlLike`, `sliceContextLines`, `matchLinesInText`, `openReadOnlySqlite` |
| `src/datasource/connector.ts` | trimmed | `sanitizeIdSegment` |
| `src/retrieval/time-window.ts` | trimmed | `TimeWindow` type |
| `test/datasource/sidecar/index.test.ts` | verbatim | Upstream tests for `CrawlerSidecar` |
| `test/datasource/sidecar/fusion.test.ts` | verbatim | Upstream tests for fusion |

Not vendored on purpose: `sidecar/methods.ts` (binds to AutoRAG's retrieval engine), the rest of `grep.ts` (pulls in the Pi agent framework), `test/datasource/sidecar/config.test.ts` (depends on AutoRAG's skill factory).

## Intentional differences

- `src/datasource/grep.ts`: `openReadOnlySqlite` is exported (it is module-private upstream).
- Trimmed files carry a two-line header comment marking them as trimmed.

## Known upstream failures

- `test/datasource/sidecar/index.test.ts` › "skips a message the embedder keeps rejecting so the backlog behind it still drains" fails at `v2.17.5` with `NOT NULL constraint failed: sidecar_vec.vec`, on Node 24.11.1 in both haema and an AutoRAG checkout. `store(rejected, undefined)` writes `encodeVector([])`, an empty blob that `node:sqlite` binds as NULL. Effect: one message the embedder rejects aborts that sync. Left unpatched here; fix upstream or patch in a haema wrapper.
