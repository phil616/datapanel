# DataPanel Project Guide

本文档面向后续维护者和 AI Agent，说明本项目的架构边界、编码规范、数据流、主题系统、mock 数据策略和常见增删改流程。目标是让未来的功能扩展不依赖口头上下文。

## 1. 项目定位

本项目是企业级高密度运维观测控制台模板，不是营销页面，也不是普通后台管理系统。任何新增功能都应服务以下操作闭环：

```txt
observe -> inspect -> correlate -> diagnose -> fix -> verify
```

界面应优先保证：

- 信息密度
- 状态透明
- 快速定位故障
- 指标、日志、链路、事件之间可关联
- 键盘和命令面板可快速跳转
- mock 数据结构能平滑替换为真实 API

## 2. 技术栈

当前生产栈：

- React
- TypeScript strict mode
- Vite
- TailwindCSS v4
- Zustand
- TanStack Query
- TanStack Table
- Apache ECharts core
- xterm.js
- Monaco Editor
- Ant Design
- lucide-react

Ant Design 只用于复杂基础控件，例如 Modal、Drawer、Form、Table 周边能力。不要让 Ant Design 默认视觉风格主导整个系统，业务组件应继续使用本项目的紧凑运维视觉语言。

## 3. 目录结构

```txt
src/
  app/
    AppProviders.tsx      # 全局 Provider：React Query、Ant Design 主题、DOM theme class
    mockApi.ts            # mock API envelope 示例
    queryClient.ts        # TanStack Query 默认配置
  components/
    auth/                 # 登录和认证边界
    charts/               # 图表组件
    command/              # Ctrl+K 命令面板
    layout/               # 顶栏、侧栏、应用 Shell
    logs/                 # 日志与事件时间线
    metrics/              # 顶部状态摘要
    security/             # 权限、安全操作、策略编辑器
    table/                # 资源表
    terminal/             # xterm 终端
    views/                # 导航工作区组合层
    common.tsx            # 通用 Surface、StatusPill、MetaText
  data/
    mock.ts               # 所有 mock 数据和导航配置
  lib/
    cn.ts                 # className 合并工具
    state.ts              # 状态文本、状态色映射
  store/
    consoleStore.ts       # Zustand 全局控制台状态
  types/
    observability.ts      # 核心领域类型
```

## 4. 数据流约定

### 4.1 当前 mock 数据来源

所有 mock 数据集中在 `src/data/mock.ts`：

- `mockUsers`: 登录账号
- `navItems`: 导航配置
- `summaryMetrics`: 顶部状态指标
- `resources`: 资源节点
- `timelineEvents`: 事件流
- `logs`: 日志
- `metricSeries`: 图表时序数据
- `deployment`: 当前部署状态
- `session`: 默认 session
- `regionHealth`: 区域健康状态
- `traces`: trace span 数据

不要在组件内部临时写业务 mock。新增 mock 数据时，应先在 `src/types/observability.ts` 定义类型，再放入 `src/data/mock.ts`。

### 4.2 API envelope 标准

未来真实 API 应保留可观测字段：

```ts
interface ApiEnvelope<T> {
  data: T;
  requestId: string;
  traceId: string;
  durationMs: number;
}
```

这能保证每次请求都可关联到日志、trace 和审计事件。

### 4.3 替换为真实 API 的建议路径

1. 在 `src/app/mockApi.ts` 旁新增真实请求客户端，例如 `apiClient.ts`。
2. 保持返回类型兼容 `ApiEnvelope<T>`。
3. 用 TanStack Query 包装 REST snapshot。
4. 用 WebSocket/SSE 替换 `consoleStore.tick()` 的 interval mock stream。
5. 保留 store 中的视图状态、主题状态、命令面板状态。

## 5. 状态管理规范

全局 UI 和实时状态在 `src/store/consoleStore.ts`：

- `themeMode`: `dark | light`
- `authenticated`: 登录状态
- `session`: 当前用户 session
- `activeView`: 当前工作区
- `commandOpen`: 命令面板开关
- `liveMode`: 是否启用实时模拟
- `query`: 资源表过滤
- `metrics/resources/events/logs/series/deployment`: 当前 mock runtime 数据

新增状态时先判断：

- 只被一个组件使用：优先 `useState`
- 多个兄弟组件共享：放入 Zustand
- 来自服务端 snapshot：优先 TanStack Query
- 来自实时流并持续增量更新：Zustand 或专门 stream store

## 6. 导航与工作区扩展

导航类型定义在 `ConsoleView`：

```ts
export type ConsoleView =
  | "overview"
  | "edge"
  | "security"
  | "deployments"
  | "traces"
  | "console"
  | "access";
```

新增导航项需要修改 4 个位置：

1. `src/types/observability.ts`：给 `ConsoleView` 增加 id。
2. `src/data/mock.ts`：给 `navItems` 增加 label、description、badge。
3. `src/components/layout/AppShell.tsx`：给 `navIcon` 增加图标映射。
4. `src/components/views/WorkspaceViews.tsx`：给 `views` 增加视图组件。

不要只在侧栏加按钮而不加视图，否则会回到“导航不可用”的问题。

## 7. 主题系统

主题状态在 Zustand：

```ts
themeMode: "dark" | "light";
toggleTheme: () => void;
setThemeMode: (mode) => void;
```

`AppProviders` 负责：

- 写入 `document.documentElement.dataset.theme`
- 切换 `theme-light` / `theme-dark` class
- 配置 Ant Design `theme.darkAlgorithm` 或 `theme.defaultAlgorithm`

`src/styles.css` 中的 `.theme-light` 是 Tailwind 深色 utility 的桥接层。原因是当前模板以深色运维控制台为主，大量组件使用了 `bg-zinc-*`、`text-zinc-*`、`border-zinc-*`。后续新增组件应继续保持语义清晰，必要时可逐步迁移到 CSS 变量。

新增非 Tailwind 组件时要显式接主题：

- ECharts: 根据 `themeMode` 设置 tooltip、axis、grid 颜色。
- xterm.js: 根据 `themeMode` 设置 background/foreground/cursor。
- Monaco: 当前使用 `vs-dark`，如需完整浅色支持，可根据 `themeMode` 切换 `vs` / `vs-dark`。
- Ant Design: 已由 `AppProviders` 统一注入。

## 8. 视觉规范

遵守 `project.md` 的运维控制台原则：

- 字号以 12px-14px 为主。
- 避免大卡片、大圆角、大阴影、装饰性渐变。
- 表格优先，信息密度优先。
- 颜色只表达状态或层级，不做装饰。
- 操作态必须明确：healthy、degraded、warning、retrying、syncing、deploying、failed、pending、disabled、unknown。
- 危险操作必须显示目标资源、影响范围和确认输入。

通用状态色在 `src/lib/state.ts`。新增状态色时只改这里，不要在多个组件中分散硬编码。

## 9. 编码规范

### 9.1 TypeScript

- 所有领域数据先定义 type/interface。
- 禁止用 `any` 逃避建模。
- mock seed 可以使用 tuple，但最终导出必须是明确领域类型。
- 组件 props 应显式声明。

### 9.2 React

- 组件保持单一职责。
- 页面组合层放在 `components/views`。
- 可复用基础 UI 放在 `components/common.tsx` 或独立目录。
- 不要把请求、mock、视图、状态更新混在同一个大型组件里。

### 9.3 样式

- 使用 Tailwind utility。
- 布局优先 CSS Grid，尤其是工作区。
- 不要嵌套 card inside card。
- 卡片边框半径保持 4px 或 6px。
- 新增按钮优先使用 lucide icon。

### 9.4 注释

只给架构边界、复杂逻辑和未来替换点写注释。不要写“给变量赋值”这类无信息注释。

## 10. 常见任务流程

### 10.1 新增一个工作区

1. 在 `ConsoleView` 增加 id。
2. 在 `navItems` 增加导航元信息。
3. 在 `AppShell.navIcon` 增加图标。
4. 在 `WorkspaceViews` 增加视图组件。
5. 如有 mock 数据，先加类型，再加 `mock.ts` 数据。
6. 跑 `npm run lint` 和 `npm run build`。

### 10.2 新增资源表字段

1. 修改 `ResourceNode` 类型。
2. 修改 `resourceSeeds` 或导出 mock 数据。
3. 修改 `ResourceTable.columns`。
4. 如果字段影响筛选或排序，确认 TanStack Table accessor 正确。

### 10.3 新增危险操作

1. 放在对应业务组件或安全组件中。
2. 显示目标资源、部署 ID、trace/request ID。
3. 使用 Ant Design Modal。
4. 要求 typed confirmation。
5. mock 执行后追加 event/log，未来真实实现应写审计事件。

### 10.4 接入真实登录

1. 保留 `SessionInfo` 结构。
2. 用真实 auth API 替换 `login()` 中的 `mockUsers.find()`。
3. 成功后写入 session、token、permissions。
4. 失败时写入 `authError`。
5. `logout()` 清理 token 和 session。

### 10.5 接入实时流

当前 `App.tsx` 用 `setInterval(tick, 3000)` 模拟。

真实 SSE/WebSocket 接入建议：

1. 新增 `src/app/realtimeClient.ts`。
2. 连接后将 event/log/metric delta 写入 store。
3. 断线状态应暴露到 UI，不要静默失败。
4. `liveMode` 为 false 时停止消费或暂停写入。

## 11. 质量门禁

每次改动后至少运行：

```bash
npm run lint
npm run build
```

依赖调整后运行：

```bash
npm audit --omit=dev
```

如改动主题、布局、图表、终端，需在浏览器中检查：

- 登录页深色/浅色
- 主控制台深色/浅色
- 侧栏折叠
- Ctrl+K 命令面板
- 各导航工作区切换
- 表格横向滚动
- 图表非空
- 终端非空

## 12. AI Agent 修改原则

AI Agent 继续开发时应遵守：

- 先读 `project.md`、本文件和 `docs/COMPONENTS.md`。
- 不要新增与运维控制台无关的营销式页面。
- 不要把 mock 写在组件里。
- 不要破坏 `ConsoleView -> navItems -> AppShell -> WorkspaceViews` 的导航链路。
- 不要绕过 `StatusPill` 和 `stateClass` 自行发明状态色。
- 修改共享类型后检查所有使用点。
- 修改依赖后检查 audit。
- 所有新增功能应能通过 mock 数据完整演示，但数据结构必须接近真实生产 API。
