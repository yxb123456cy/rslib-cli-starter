import { defineConfig } from '@rslib/core';

export default defineConfig({
  source: {
    entry: {
      bin: './src/bin.ts',
      index: './src/index.ts',
    },
  },
  lib: [
    {
      format: 'esm',
      syntax: ['node 18'],
      dts: true,
    },
    {
      format: 'cjs',
      syntax: ['node 18'],
    },
  ],
  output: {
    target: 'node',
    sourceMap: true,
  },
});
