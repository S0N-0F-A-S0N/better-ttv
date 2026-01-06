import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
  resolve: {
    alias: {
      // This is a workaround for the "exports" issue with react-dom/test-utils
      'react-dom/test-utils':
        './node_modules/react-dom/test-utils.js',
    },
  },
});
