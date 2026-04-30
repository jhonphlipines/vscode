import { defineConfig } from '@playwright/test';

export default defineConfig({
	testDir: './tests',
	timeout: 60_000,
	use: {
		viewport: { width: 1280, height: 800 },
		actionTimeout: 15_000,
	},
});
