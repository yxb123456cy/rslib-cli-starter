import pc from 'picocolors';
import type { CommandModule } from 'yargs';

import { loadAppConfig, resolveCommandContext } from '../lib/config';
import { createLogger } from '../lib/logger';
import type { GlobalOptions } from '../lib/types';

interface ConfigCommandOptions extends GlobalOptions {
  json: boolean;
}

export const configCommand: CommandModule<GlobalOptions, ConfigCommandOptions> =
  {
    command: 'config',
    describe: '查看当前工作目录下解析到的配置与环境变量',
    builder: (yargs) =>
      yargs.option('json', {
        type: 'boolean',
        default: false,
        describe: '以 JSON 格式输出',
      }),
    handler: async (args) => {
      const logger = createLogger(args.verbose);
      const context = resolveCommandContext(args);
      const loadedConfig = await loadAppConfig(context);

      if (args.json) {
        process.stdout.write(`${JSON.stringify(loadedConfig, null, 2)}\n`);
        return;
      }

      logger.info(`${pc.bold('应用名')}: ${loadedConfig.appName}`);
      logger.info(`${pc.bold('工作目录')}: ${loadedConfig.cwd}`);
      logger.info(`${pc.bold('运行环境')}: ${loadedConfig.envName}`);
      logger.info(
        `${pc.bold('配置文件')}: ${loadedConfig.configFilePath ?? '未找到'}`,
      );
      logger.info(
        `${pc.bold('环境文件')}: ${
          loadedConfig.envFilePaths.length > 0
            ? loadedConfig.envFilePaths.join(', ')
            : '未找到'
        }`,
      );
      logger.info(
        `${pc.bold('环境变量键')}: ${
          Object.keys(loadedConfig.env).length > 0
            ? Object.keys(loadedConfig.env).join(', ')
            : '无'
        }`,
      );
    },
  };
