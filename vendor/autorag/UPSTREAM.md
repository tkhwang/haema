# Vendored from AutoRAG

Source: https://github.com/Marker-Inc-Korea/AutoRAG (`@autorag/librarian`), Apache-2.0. See `LICENSE` here and `NOTICE` at the repository root.

- Tag: `v2.17.5`
- Commit: `0b39351034be7dae1dece33310317396c4c27448` (2026-12-13)

## Rules

1. Files keep their upstream paths under `vendor/autorag/`, so the vendored sidecar's relative imports and tests work unchanged, and `scripts/upstream-diff.sh` maps them one to one.
2. `verbatim` files are byte-for-byte upstream. Do not edit them. haema code that changes behaviour lives in `src/` and wraps them. A `patched` file is upstream plus the minimal fixes listed under Intentional differences, each marked with a `// haema patch:` comment.
3. `trimmed` files keep only the symbols the vendored code needs, with function bodies copied verbatim. Any intentional difference is listed below.
4. Nothing here is merged from upstream. To update: run `scripts/upstream-diff.sh [tag]`, port the changes you want by hand, run `bun run typecheck && bun run lint && bun run test`, then update the tag and commit above.

## Files

| Upstream path | Mode | Why haema needs it |
|---|---|---|
| `src/datasource/sidecar/index.ts` | patched | `CrawlerSidecar`: read-only crawler SQLite, FTS5 BM25, hash-incremental embeddings, hybrid search |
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
- `src/datasource/sidecar/index.ts` `store()`: a row without a vector is written as `new Uint8Array(0)` instead of `encodeVector([])`, which `node:sqlite` on Node 24.11 binds as NULL; that aborted `sync()` on the first rejected message (found in haema PR #1).
- Trimmed files carry a two-line header comment marking them as trimmed.

## Known upstream issues (not patched)

Found in review of haema PR #1. haema does not call `CrawlerSidecar` yet (only `openReadOnlySqlite`), so none of these affects haema today. Fix them upstream or in the haema wrapper that adopts the sidecar.

- `src/datasource/sidecar/index.ts` `sync()`: when every row of the first batch is rejected, `embedded === 0` returns before later batches are tried, so one permanently rejected message at the head of the backlog blocks the rest.
- `src/datasource/sidecar/index.ts` `sync()`: after one batch succeeds, rows rejected because the embedder became unavailable are stored with their current hash and an empty vector, so they are never retried once it recovers.
- `src/datasource/sidecar/index.ts` `searchSemantic()`: does not compare the current embedder identity with the stored one; until `sync()` runs, a query from a new embedder is ranked against vectors from the old one.
- `src/datasource/sidecar/index.ts` `grep()`: the literal-search `LIKE` prefilter folds case for ASCII only, so a case-insensitive literal search drops non-ASCII matches (`'Ä' like '%ä%'` is 0) that the JavaScript matcher would accept.
- `src/datasource/connector.ts` `sanitizeIdSegment()`: a name that is already a sanitized output (`foo-bar-<hash>`) maps to itself, so it can collide with the name it was derived from (`foo bar`) and two instances would share one `sidecar.sqlite`.
