# DataPanel

[![CodeQL](https://github.com/phil616/datapanel/actions/workflows/codeql.yml/badge.svg)](https://github.com/phil616/datapanel/actions/workflows/codeql.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

DataPanel 是高密度企业级数据与运维观测控制台模板。项目面向基础设施、边缘网络、安全策略、AI Agent 编排、可观测性和实时系统场景，重点不是“后台页面”，而是可持续扩展的 operational console。

## Repository

- Owner: `phil616`
- Repository: `phil616/datapanel`
- License: MIT
- Primary language: TypeScript
- Runtime: Node.js `>=22`
- Package manager: npm

## Features

- React + TypeScript + Vite 标准工程
- TailwindCSS 高密度运维控制台样式
- Zustand 管理认证、导航、主题、实时 mock 状态
- TanStack Query 预留服务端 snapshot 数据边界
- TanStack Table 资源表，支持过滤、排序和行选择
- Apache ECharts core 实时指标图表
- xterm.js 运维终端
- Monaco Editor YAML 策略编辑器
- Ant Design Modal 处理危险操作确认
- Ctrl+K 命令面板
- 明暗主题切换，含 Ant Design、图表、终端适配
- Mock 登录、权限、session、metrics、logs、traces、deployment、region health
- GitHub CodeQL 安全与质量扫描
- Dependabot 依赖更新配置
- Git LFS 资产跟踪规则

## Quick Start

```bash
npm install
npm run dev
```

默认地址：

```txt
http://localhost:5173/
```

Mock 账号：

```txt
operator@acme.example / operator123
viewer@acme.example / viewer123
```

## Scripts

```bash
npm run dev       # Start local Vite dev server
npm run lint      # Run ESLint
npm run build     # Type-check and build production assets
npm run preview   # Preview production build
npm run format    # Format repository files
```

依赖安全检查：

```bash
npm audit --omit=dev
```

## Project Structure

```txt
src/
  app/            # Providers, query client, API boundary
  components/     # Auth, layout, views, charts, logs, table, terminal, security
  data/           # Mock data and navigation config
  lib/            # Shared helpers and state style maps
  store/          # Zustand console store
  types/          # Observability domain types
docs/
  PROJECT_GUIDE.md
  COMPONENTS.md
.github/
  workflows/codeql.yml
  dependabot.yml
  CODEOWNERS
```

## Documentation

- [project.md](project.md): 产品与架构原始规格。
- [docs/PROJECT_GUIDE.md](docs/PROJECT_GUIDE.md): 项目规范、架构边界、数据流、主题、扩展流程。
- [docs/COMPONENTS.md](docs/COMPONENTS.md): 组件职责、输入来源、扩展方式和 AI Agent 修改清单。
- [CONTRIBUTING.md](CONTRIBUTING.md): 贡献流程和质量门禁。
- [SECURITY.md](SECURITY.md): 安全策略和漏洞报告方式。

后续 AI Agent 开发前应先阅读 `project.md`、`docs/PROJECT_GUIDE.md` 和 `docs/COMPONENTS.md`。

## Git LFS

仓库已通过 `.gitattributes` 配置常见二进制资产走 Git LFS，包括图片、视频、音频、PDF 和压缩包。

首次克隆后建议执行：

```bash
git lfs install
git lfs pull
```

新增大文件资产时，优先放入 `public/` 或专门资产目录，并确认扩展名已在 `.gitattributes` 中。

## GitHub Quality Gates

CodeQL workflow 位于：

```txt
.github/workflows/codeql.yml
```

触发条件：

- push 到 `main`、`master`、`develop`
- pull request 到 `main`、`master`、`develop`
- 每周一固定扫描
- 手动 workflow dispatch

本地提交前建议至少运行：

```bash
npm run lint
npm run build
npm audit --omit=dev
```

## License

MIT License. Copyright (c) 2026 phil616.
