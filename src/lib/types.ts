export interface GlobalOptions {
  env: string;
  verbose: boolean;
}

export interface CommandContext extends GlobalOptions {
  cwd: string;
}

export interface LoadedConfig {
  appName: string;
  cwd: string;
  envName: string;
  envFilePaths: string[];
  configFilePath: string | null;
  config: Record<string, unknown>;
  env: Record<string, string>;
}

export interface CommandExecutionOptions {
  cwd?: string;
  env?: NodeJS.ProcessEnv;
  verbose?: boolean;
}

export interface CommandExecutionResult {
  command: string;
  args: string[];
  stdout: string;
  stderr: string;
  exitCode: number;
}

export interface InitCommandOptions extends GlobalOptions {
  name?: string;
  template: string;
  packageManager: 'pnpm' | 'npm' | 'yarn';
  install: boolean;
  force: boolean;
  yes: boolean;
}
