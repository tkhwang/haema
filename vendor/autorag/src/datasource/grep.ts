// haema: TRIMMED copy of AutoRAG v2.17.5 src/datasource/grep.ts. Only the symbols the vendored sidecar needs are kept,
// copied verbatim; see vendor/autorag/UPSTREAM.md. Do not add haema code here.

import { DatabaseSync } from "node:sqlite";
import { pathToFileURL } from "node:url";

export function compileGrepPattern(pattern: string, options?: { literal?: boolean; ignoreCase?: boolean }): RegExp {
	if (pattern.length === 0) throw new Error("grep pattern must not be empty");
	const source = options?.literal ? pattern.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&") : pattern;
	return new RegExp(source, options?.ignoreCase ? "i" : "");
}

export function escapeSqlLike(literal: string): string {
	return literal.replace(/[\\%_]/gu, "\\$&");
}

// haema: exported here (private upstream) so haema adapters can open crawler stores read-only.
export function openReadOnlySqlite(dbPath: string): DatabaseSync | undefined {
	// Node 24+ supports file://...?mode=ro URIs directly; Bun's node:sqlite shim expects a plain path with readOnly: true.
	const uri = `${pathToFileURL(dbPath).href}?mode=ro`;
	try {
		return new DatabaseSync(uri, { readOnly: true });
	} catch {
		try {
			return new DatabaseSync(dbPath, { readOnly: true });
		} catch {
			return undefined;
		}
	}
}

export function sliceContextLines(
	lines: readonly string[],
	lineNumber: number,
	context: number,
): { readonly lineStart: number; readonly lineEnd: number; readonly snippet: string } {
	if (lines.length === 0 || lineNumber < 1) {
		return { lineStart: lineNumber, lineEnd: lineNumber, snippet: "" };
	}
	const idx = Math.min(Math.max(0, lineNumber - 1), lines.length - 1);
	const lo = Math.max(0, idx - context);
	const hi = Math.min(lines.length - 1, idx + context);
	return {
		lineStart: lo + 1,
		lineEnd: hi + 1,
		snippet: lines.slice(lo, hi + 1).join("\n"),
	};
}

export function matchLinesInText(
	text: string,
	matcher: RegExp,
	context: number,
	maxMatches: number,
): Array<{ readonly lineNumber: number; readonly lineEnd: number; readonly line: string; readonly snippet: string }> {
	const lines = text.split(/\r?\n/u);
	const out: Array<{
		readonly lineNumber: number;
		readonly lineEnd: number;
		readonly line: string;
		readonly snippet: string;
	}> = [];
	for (let idx = 0; idx < lines.length; idx += 1) {
		const line = lines[idx] ?? "";
		if (!matcher.test(line)) continue;
		const sliced =
			context > 0
				? sliceContextLines(lines, idx + 1, context)
				: { lineStart: idx + 1, lineEnd: idx + 1, snippet: line };
		out.push({
			lineNumber: idx + 1,
			lineEnd: sliced.lineEnd,
			line,
			snippet: sliced.snippet,
		});
		if (out.length >= maxMatches) break;
	}
	return out;
}
