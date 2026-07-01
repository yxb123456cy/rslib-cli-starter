import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import yargs, { type Argv } from 'yargs';
import { hideBin } from 'yargs/helpers';

import { configCommand } from './commands/config';
import { helloCommand } from './commands/hello';
import { initCommand } from './commands/init';
import { createLogger } from './lib/logger';
import type { GlobalOptions } from './lib/types';

const readPackageVersion = (): string => {
  try {
    const currentDir = dirname(fileURLToPath(import.meta.url));
    const packageJsonPath = resolve(currentDir, '..', 'package.json');
    const packageJson = JSON.parse(readFileSync(packageJsonPath, 'utf8')) as {
      version?: string;
    };

    return packageJson.version ?? '0.0.0';
  } catch {
    return '0.0.0';
  }
};

const packageVersion = readPackageVersion();

export const createCli = (
  argv: string[] = hideBin(process.argv),
): Argv<GlobalOptions> =>
  yargs(argv)
    .scriptName('cli-rslib-starter')
    .usage('$0 <command> [options]')
    .option('env', {
      alias: 'e',
      type: 'string',
      default: process.env.NODE_ENV ?? 'development',
      describe: '指定运行环境',
    })
    .option('verbose', {
      type: 'boolean',
      default: false,
      describe: '输出调试日志',
    })
    .middleware((args) => {
      process.env.NODE_ENV = String(args.env ?? 'development');
    }, true)
    .command(helloCommand)
    .command(configCommand)
    .command(initCommand)
    .demandCommand(1, '请至少指定一个命令')
    .strict()
    .recommendCommands()
    .help()
    .alias('help', 'h')
    .version(packageVersion)
    .alias('version', 'v')
    .exitProcess(false)
    .fail((message, error) => {
      if (error) {
        throw error;
      }

      throw new Error(message);
    });

export const runCli = async (
  argv: string[] = hideBin(process.argv),
): Promise<void> => {
  try {
    await createCli(argv).parseAsync();
  } catch (error) {
    const logger = createLogger(argv.includes('--verbose'));
    const message = error instanceof Error ? error.message : 'CLI 执行失败';

    logger.error(message);

    if (error instanceof Error && error.stack) {
      logger.debug(error.stack);
    }

    process.exitCode = 1;
  }
};
