// haema: TRIMMED copy of AutoRAG v2.17.5 src/datasource/connector.ts. Only the symbols the vendored sidecar needs are kept,
// copied verbatim; see vendor/autorag/UPSTREAM.md. Do not add haema code here.

import { createHash } from "node:crypto";

export function sanitizeIdSegment(value: string): string {
	const normalized = value.replace(/[^\p{L}\p{N}._-]+/gu, "-");
	let start = 0;
	while (start < normalized.length && (normalized[start] === "-" || normalized[start] === ".")) start += 1;
	let end = normalized.length;
	while (end > start && (normalized[end - 1] === "-" || normalized[end - 1] === ".")) end -= 1;
	const cleaned = normalized.slice(start, end);
	if (cleaned === value && cleaned.length > 0 && cleaned.length <= 80) return cleaned;
	const hash = createHash("sha256").update(value).digest("hex").slice(0, 8);
	const stem = cleaned.slice(0, 60);
	return stem.length > 0 ? `${stem}-${hash}` : hash;
}
