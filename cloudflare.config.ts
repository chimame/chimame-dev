import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "chimame-site",
		compatibilityDate: "2026-10-26",
		assets: {
			htmlHandling: "drop-trailing-slash",
		},
		domains: [
			"chimame.dev",
		],
	},
});
