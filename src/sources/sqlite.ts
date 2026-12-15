// Crawler stores (slacrawl, wombat, notcrawl) are SQLite files owned by their crawler.
// haema only ever opens them read-only; the helper comes from AutoRAG (vendor/autorag).
export { openReadOnlySqlite } from "../../vendor/autorag/src/datasource/grep.ts";
