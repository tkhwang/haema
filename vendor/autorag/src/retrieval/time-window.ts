// haema: TRIMMED copy of AutoRAG v2.17.5 src/retrieval/time-window.ts. Only the symbols the vendored sidecar needs are kept,
// copied verbatim; see vendor/autorag/UPSTREAM.md. Do not add haema code here.

export interface TimeWindow {
	readonly since?: number;
	readonly until?: number;
}
