import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { openReadOnlySqlite } from "../../src/sources/sqlite.ts";

describe("openReadOnlySqlite", () => {
	let dir: string;
	let dbPath: string;

	beforeEach(() => {
		dir = mkdtempSync(join(tmpdir(), "haema-sqlite-"));
		dbPath = join(dir, "crawler.sqlite3");
		const db = new DatabaseSync(dbPath);
		db.exec(
			"CREATE TABLE messages (id INTEGER PRIMARY KEY, text TEXT); INSERT INTO messages (text) VALUES ('hello');",
		);
		db.close();
	});

	afterEach(() => rmSync(dir, { recursive: true, force: true }));

	it("reads a crawler store", () => {
		const db = openReadOnlySqlite(dbPath);
		expect(db?.prepare("SELECT text FROM messages").get()).toEqual({ text: "hello" });
		db?.close();
	});

	it("refuses writes", () => {
		const db = openReadOnlySqlite(dbPath);
		expect(() => db?.exec("INSERT INTO messages (text) VALUES ('nope')")).toThrow();
		db?.close();
	});

	it("returns undefined for a missing store", () => {
		expect(openReadOnlySqlite(join(dir, "missing", "none.sqlite3"))).toBeUndefined();
	});
});
