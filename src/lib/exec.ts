import { execa } from 'execa';

import { createLogger } from './logger';
import type { CommandExecutionOptions, CommandExecutionResult } from './types';

export const runCommand = async (
  command: string,
  args: string[] = [],
  options: CommandExecutionOptions = {},
): Promise<CommandExecutionResult> => {
  const logger = createLogger(options.verbose);

  logger.debug(`$ ${command} ${args.join(' ')}`.trim());

  const result = await execa(command, args, {
    preferLocal: true,
    reject: true,
    ...(options.cwd ? { cwd: options.cwd } : {}),
    ...(options.env ? { env: options.env } : {}),
  });

  return {
    command,
    args,
    stdout: normalizeOutput(result.stdout),
    stderr: normalizeOutput(result.stderr),
    exitCode: result.exitCode ?? 0,
  };
};

const normalizeOutput = (
  value: string | string[] | Uint8Array | unknown[] | undefined,
): string => {
  if (typeof value === 'string') {
    return value;
  }

  if (value instanceof Uint8Array) {
    return Buffer.from(value).toString('utf8');
  }

  if (Array.isArray(value)) {
    return value.map((item) => String(item)).join('\n');
  }

  return '';
};
