import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Resolves the path aliases declared in tsconfig.json, including the ones
  // added by `nest g library`. Requires Vite 8, which ships this option.
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    root: './',
    include: ['**/*.spec.ts'],
    coverage: {
      // Wide columns keep file names whole; the file copy feeds the CI job summary.
      reporter: [
        ['text', { maxCols: 200 }],
        ['text', { maxCols: 200, file: 'coverage.txt' }],
      ],
      thresholds: { lines: 80 },
    },
  },
});
