import pc from 'picocolors';
import type { CommandModule } from 'yargs';

import { createLogger } from '../lib/logger';
import type { GlobalOptions } from '../lib/types';

interface HelloCommandOptions extends GlobalOptions {
  name?: string;
}

export const helloCommand: CommandModule<GlobalOptions, HelloCommandOptions> = {
  command: 'hello [name]',
  describe: '输出欢迎信息，验证 CLI 链路是否正常',
  builder: (yargs) =>
    yargs.positional('name', {
      type: 'string',
      describe: '欢迎信息中的名称',
      default: 'Rstack Developer',
    }),
  handler: async (args) => {
    const logger = createLogger(args.verbose);
    const name = args.name ?? 'Rstack Developer';

    logger.success(`${pc.green('Hello')} ${pc.bold(name)}!`);
    logger.info(`当前环境: ${pc.cyan(args.env)}`);
    logger.info(`CLI MVP 已就绪，可继续扩展更多命令。`);
  },
};
