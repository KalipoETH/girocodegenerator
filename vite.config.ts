import process from 'node:process';
import { defineConfig } from 'vitest/config';
import preact from '@preact/preset-vite';

// Base path is configurable for GitHub Pages project-site deploys
// (production served under /girocodegenerator/, PR previews under a subpath).
// Set VITE_BASE at build time; defaults to '/' for local dev and custom domains.
const base = process.env.VITE_BASE ?? '/';

// Short build id: prefer the CI commit SHA, else 'dev'.
const commit = (process.env.GITHUB_SHA ?? '').slice(0, 7);
const appVersion = commit || 'dev';

export default defineConfig({
  base,
  plugins: [preact()],
  define: {
    __APP_VERSION__: JSON.stringify(appVersion),
  },
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.test.ts', 'tests/**/*.test.tsx', 'src/**/*.test.ts'],
  },
});
