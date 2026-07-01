# cli-rslib-starter

基于 `Rslib + TypeScript` 的 CLI 应用模板 MVP，提供可直接扩展的命令行骨架、基础配置加载、日志封装和示例初始化能力。

## 当前 MVP

- `hello [name]`: 输出欢迎信息，验证 CLI 链路
- `config`: 查看当前工作目录下解析到的配置与环境变量
- `init [name]`: 生成一个最小可用的 CLI 示例项目
- 全局参数: `--help`、`--version`、`--env`、`--verbose`

## 开发环境

- Node.js `>=18.12.0`
- pnpm `>=8`

## 安装依赖

```bash
pnpm install
```

## 本地运行

```bash
pnpm run start -- hello Trae
pnpm run start -- config --json
pnpm run start -- init demo-app --yes
```

## 构建

```bash
pnpm run build
```

构建产物位于 `dist/`，并包含 CLI 启动入口 `dist/bin.js`。

## 测试

```bash
pnpm run test
```

## 质量检查

```bash
pnpm run check
pnpm run typecheck
```

## 项目结构

```text
src/
  bin.ts           CLI 可执行入口
  cli.ts           Yargs 主入口
  commands/        内置命令
  lib/             公共能力封装
tests/             单元与集成测试
```

## 下一阶段

- 补充 `build` 与 `template` 命令
- 引入 `.env.example`、CI 工作流和更完整的集成测试
- 增强模板能力，支持内置模板目录和远程模板下载
