import { defineConfig } from "vitest/config";

export default defineConfig({
	test: {
		include: ["test/**/*.test.ts", "vendor/autorag/test/**/*.test.ts"],
	},
});
