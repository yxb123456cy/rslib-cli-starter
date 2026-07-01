import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { cosmiconfig } from 'cosmiconfig';
import { parse } from 'dotenv';

import type { CommandContext, GlobalOptions, LoadedConfig } from './types';

const APP_NAME = 'cli-rslib-starter';

const getEnvCandidates = (envName: string): string[] => [
  `.env.${envName}.local`,
  `.env.${envName}`,
  '.env.local',
  '.env',
];

const loadEnvFiles = (
  cwd: string,
  envName: string,
): { env: Record<string, string>; envFilePaths: string[] } => {
  const mergedEnv: Record<string, string> = {};
  const envFilePaths: string[] = [];

  for (const candidate of getEnvCandidates(envName)) {
    const fullPath = resolve(cwd, candidate);
    if (!existsSync(fullPath)) {
      continue;
    }

    const parsed = parse(readFileSync(fullPath));
    envFilePaths.push(fullPath);

    for (const [key, value] of Object.entries(parsed)) {
      mergedEnv[key] = value;
      process.env[key] = value;
    }
  }

  mergedEnv.NODE_ENV = envName;
  process.env.NODE_ENV = envName;

  return { env: mergedEnv, envFilePaths };
};

export const resolveCommandContext = (
  options: GlobalOptions,
  cwd = process.cwd(),
): CommandContext => ({
  cwd,
  env: options.env,
  verbose: options.verbose,
});

export const loadAppConfig = async (
  context: CommandContext,
): Promise<LoadedConfig> => {
  const { env, envFilePaths } = loadEnvFiles(context.cwd, context.env);
  const explorer = cosmiconfig(APP_NAME);
  const result = await explorer.search(context.cwd);

  return {
    appName: APP_NAME,
    cwd: context.cwd,
    envName: context.env,
    envFilePaths,
    configFilePath: result?.filepath ?? null,
    config: isRecord(result?.config) ? result.config : {},
    env,
  };
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);
