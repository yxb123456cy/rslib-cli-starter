import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { expect, test } from '@rstest/core';

import { loadAppConfig } from '../src/index';

test('loadAppConfig loads env files and rc config', async () => {
  const cwd = await mkdtemp(join(tmpdir(), 'cli-rslib-starter-config-'));

  try {
    await writeFile(join(cwd, '.env.test'), 'CLI_SAMPLE=enabled\n', 'utf8');
    await writeFile(
      join(cwd, '.cli-rslib-starterrc.json'),
      JSON.stringify({ region: 'cn', telemetry: false }, null, 2),
      'utf8',
    );

    const result = await loadAppConfig({
      cwd,
      env: 'test',
      verbose: false,
    });

    expect(result.env.CLI_SAMPLE).toBe('enabled');
    expect(result.env.NODE_ENV).toBe('test');
    expect(result.config.region).toBe('cn');
    expect(result.config.telemetry).toBe(false);
    expect(result.configFilePath).toContain('.cli-rslib-starterrc.json');
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
});
