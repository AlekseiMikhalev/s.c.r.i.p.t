import type { KnipConfig } from 'knip';

const config: KnipConfig = {
  entry: ['src/main.tsx'],
  project: ['src/**/*.{ts,tsx}', 'e2e/**/*.ts'],
  ignoreExportsUsedInFile: true,
};

export default config;
