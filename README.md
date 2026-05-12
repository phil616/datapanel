# DataPanel

[![CodeQL](https://github.com/phil616/datapanel/actions/workflows/codeql.yml/badge.svg)](https://github.com/phil616/datapanel/actions/workflows/codeql.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

DataPanel 是一个基于 React、TypeScript 和 Vite 的企业级数据与运维观测控制台模板。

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

## Stack

- React + TypeScript + Vite
- TailwindCSS
- Zustand
- TanStack Query / Table
- ECharts
- xterm.js
- Monaco Editor
- Ant Design Modal

## Quality

GitHub Actions 仅保留一个 CodeQL workflow：

```txt
.github/workflows/codeql.yml
```

提交前建议运行：

```bash
npm run lint
npm run build
npm audit --omit=dev
```

## License

MIT License. Copyright (c) 2026 phil616.
