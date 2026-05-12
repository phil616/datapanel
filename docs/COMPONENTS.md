# Component Reference

本文档说明当前组件职责、输入来源、状态依赖、扩展方式和注意事项。后续 AI Agent 增删功能时，应优先在这里查找组件边界。

## 1. 应用入口

### `src/main.tsx`

职责：

- 创建 React root。
- 引入全局 CSS。
- 引入 xterm CSS。
- 使用 `AppProviders` 包裹 `App`。

不要在这里放业务逻辑、mock 数据或路由逻辑。

### `src/app/AppProviders.tsx`

职责：

- 提供 TanStack Query `QueryClientProvider`。
- 提供 Ant Design `ConfigProvider`。
- 根据 Zustand 中的 `themeMode` 设置 Ant Design 主题。
- 将主题写入 DOM：`data-theme`、`theme-light`、`theme-dark`。

扩展建议：

- 新增全局 provider 时放这里，例如 i18n、真实 auth provider、error boundary。
- 不要在业务组件中重复配置 Ant Design 主题。

### `src/App.tsx`

职责：

- 根据 `authenticated` 决定显示登录页还是主控制台。
- 启动 mock realtime interval。
- 渲染 `AppShell`、`StatusSummary`、breadcrumb、`WorkspaceViews`、`CommandPalette`。

注意事项：

- 真实 WebSocket/SSE 接入后，应替换 interval，但保留 `liveMode` 控制能力。
- 不要把具体业务面板直接塞回 `App.tsx`，应放到 `WorkspaceViews`。

## 2. Store 与类型

### `src/store/consoleStore.ts`

职责：

- 认证状态：`authenticated`、`authError`、`session`
- 主题状态：`themeMode`
- 导航状态：`activeView`
- 命令面板状态：`commandOpen`
- 资源表状态：`query`
- 实时开关：`liveMode`
- mock runtime 数据：metrics、resources、events、logs、series、deployment
- mock 登录、退出、实时 tick

常用 action：

- `login(email, password)`
- `logout()`
- `setActiveView(view)`
- `toggleTheme()`
- `setCommandOpen(open)`
- `setLiveMode(enabled)`
- `tick()`

扩展规则：

- UI 全局状态可放这里。
- 服务端 snapshot 优先用 TanStack Query。
- 实时流聚合状态可以放这里。
- 不要把复杂业务计算堆在组件里。

### `src/types/observability.ts`

职责：

- 定义领域类型。
- 定义运行态、主题态、导航态、资源、日志、trace、session 等结构。

新增数据前先新增或扩展这里的类型。

## 3. Layout

### `src/components/layout/AppShell.tsx`

职责：

- 顶部导航栏。
- 侧边栏。
- 侧栏折叠。
- Ctrl+K 快捷键监听。
- 明暗主题切换按钮。
- 用户角色、租户和退出登录入口。
- 侧栏导航项和最近资源跳转。

输入来源：

- `navItems` from `src/data/mock.ts`
- `activeView` / `setActiveView` from store
- `session` / `logout` from store
- `themeMode` / `toggleTheme` from store

扩展导航时必须同步：

- `ConsoleView`
- `navItems`
- `navIcon`
- `WorkspaceViews`

注意事项：

- `AppShell` 不负责渲染具体业务页面，只负责应用框架。
- 快捷键监听放在这里是因为它属于全局 Shell 行为。

## 4. Auth

### `src/components/auth/LoginScreen.tsx`

职责：

- mock 登录表单。
- 快速填充 mock 账号。
- 登录页主题切换。
- 展示认证错误。

输入来源：

- `mockUsers`
- `login`
- `authError`
- `themeMode`
- `toggleTheme`

替换真实登录时：

- 保留 UI。
- 将 store 中 `login()` 的 mock 校验替换为真实 API。
- 成功后写入 `SessionInfo`。

## 5. Common Components

### `src/components/common.tsx`

#### `Surface`

通用运维面板容器。

Props：

- `title?: string`
- `action?: ReactNode`
- `className?: string`
- `children`

使用场景：

- 图表面板
- 表格面板
- 安全面板
- 终端面板
- 权限面板

不要把 `Surface` 嵌套在另一个 `Surface` 中。

#### `StatusPill`

运行状态标签。

输入：

- `state: RuntimeState`

颜色来源：

- `stateClass` from `src/lib/state.ts`

所有资源、部署、区域、trace 状态都应优先使用它。

#### `MetaText`

低优先级 metadata 文本，通常用于 trace ID、request ID、辅助说明。

## 6. Metrics

### `src/components/metrics/StatusSummary.tsx`

职责：

- 顶部固定状态摘要。
- 展示 CPU、MEM、P99、错误率、部署中、告警数。
- 展示当前部署进度。

输入来源：

- `metrics`
- `deployment`

扩展建议：

- 新增 summary 指标时改 `summaryMetrics` mock。
- 如果指标支持跳转，应给按钮绑定 `setActiveView` 或选中上下文。

## 7. Charts

### `src/components/charts/MetricsPanel.tsx`

职责：

- 使用 Apache ECharts core 绘制实时指标。
- 展示 P99 latency、throughput、saturation。
- 支持 dataZoom。
- 支持 live mode 开关。
- 跟随明暗主题调整坐标轴、tooltip、grid。

输入来源：

- `series`
- `liveMode`
- `themeMode`

注意事项：

- 当前使用 ECharts core 按需注册，避免引入完整 ECharts 造成过大 bundle。
- 新增图表类型时需要 import 对应 chart/component 并 `echarts.use()`。
- 不要重新引入 `echarts-for-react`，除非接受额外封装体积。

## 8. Tables

### `src/components/table/ResourceTable.tsx`

职责：

- 使用 TanStack Table 展示资源节点。
- 支持全局过滤。
- 支持列排序。
- 行点击写入 `selectedResourceId`。

输入来源：

- `resources`
- `query`
- `setQuery`
- `setSelectedResourceId`

扩展字段流程：

1. 改 `ResourceNode` 类型。
2. 改 `resources` mock。
3. 改 `columns`。

注意事项：

- TanStack Table 与 React Compiler 规则有兼容提示，当前已在 `useReactTable` 行精确豁免。
- 表格是本项目最重要组件之一，新增功能应优先考虑表格密度、横向滚动、列排序和筛选。

## 9. Logs & Events

### `src/components/logs/LogsPanel.tsx`

职责：

- 展示 streaming logs。
- 使用固定列布局：timestamp、level、service、trace_id、message。
- hover 展示 payload JSON title。

输入来源：

- `logs`

未来扩展：

- 搜索框
- level 过滤
- JSON payload 展开
- copy 单行日志
- 虚拟滚动

### `src/components/logs/EventTimeline.tsx`

职责：

- 展示事件时间线。
- 展示 severity、resource、correlationId、message。

输入来源：

- `events`

未来扩展：

- 按 severity 过滤
- 点击 correlationId 跳转 traces
- 点击 resource 跳转对应资源详情

## 10. Command Palette

### `src/components/command/CommandPalette.tsx`

职责：

- Modal 形式的命令面板。
- 由 `Ctrl+K` 或顶部搜索按钮打开。
- 当前命令会调用 `setActiveView` 切换工作区。

输入来源：

- `commandOpen`
- `setCommandOpen`
- `setActiveView`

扩展建议：

- 将 `actions` 从静态数组迁移到 `data/mock.ts` 或专门 command registry。
- 命令应支持 `title`、`meta`、`view`、可选 `resourceId`、可选 `handler`。
- 搜索输入目前是 UI 占位，后续可加 fuzzy search。

## 11. Security

### `src/components/security/SecurityPanel.tsx`

职责：

- 展示当前 role、tenant、session、location。
- 展示权限。
- 提供危险操作 rollback mock。
- 使用 typed confirmation：`ROLLBACK`。

输入来源：

- `session`

扩展危险操作时：

- 必须明确目标资源。
- 必须明确审计语义。
- 必须有 typed confirmation。
- mock 执行后应追加日志或事件。

### `src/components/security/PolicyEditor.tsx`

职责：

- 使用 Monaco Editor 展示 YAML 策略。
- 提供 Save 按钮。

当前限制：

- policy 内容是组件内常量。
- Monaco theme 固定为 `vs-dark`。

建议改进：

- 将 policy mock 移到 `data/mock.ts`。
- 根据 `themeMode` 切换 `vs` / `vs-dark`。
- 增加 YAML 校验、dirty state、保存成功事件。

## 12. Terminal

### `src/components/terminal/TerminalPanel.tsx`

职责：

- 使用 xterm.js 展示运维终端。
- 根据 `themeMode` 设置 terminal background/foreground/cursor。
- 展示 kubectl rollout mock 输出。

输入来源：

- `themeMode`

未来扩展：

- 接入真实 PTY/WebSocket。
- 支持 command history。
- 支持只读/可写权限控制。
- 将 mock 输出移到数据层。

## 13. Workspace Views

### `src/components/views/WorkspaceViews.tsx`

职责：

- 根据 `activeView` 选择当前工作区。
- 组合已有业务组件，不承载全局 Shell 行为。

当前视图：

- `OverviewView`: metrics、timeline、resource table、logs
- `EdgeView`: regional health、resource table
- `SecurityView`: security panel、policy editor、timeline
- `DeploymentsView`: active deployment、logs
- `TracesView`: trace correlation、logs
- `ConsoleViewPanel`: terminal、policy editor、logs
- `AccessView`: current session、permissions

扩展原则：

- 一个导航项对应一个工作区组件。
- 工作区组件可以组合已有面板。
- 新面板如果复用价值高，应放到独立目录，而不是只写在 `WorkspaceViews` 内。

## 14. Data & Helpers

### `src/data/mock.ts`

职责：

- 所有 mock 数据集中定义。
- 保持结构接近真实后端响应。

注意事项：

- 不要从组件中动态拼接核心 mock。
- mock 数据需要体现异常状态，不要全是 healthy。
- 时间字段使用 ISO string。
- ID 命名要接近生产：`req_`、`trc_`、`dep_`、`evt_`。

### `src/lib/state.ts`

职责：

- `stateLabel`: runtime state 文案。
- `stateClass`: runtime state 样式。
- `severityClass`: log/event severity 样式。

新增状态或 severity 时先改这里。

### `src/lib/cn.ts`

职责：

- 合并 className。
- 使用 `clsx` + `tailwind-merge`。

## 15. Theme Touchpoints

明暗主题涉及以下文件：

- `src/store/consoleStore.ts`: 状态和 localStorage。
- `src/app/AppProviders.tsx`: DOM class 和 Ant Design token。
- `src/styles.css`: Tailwind 深色 utility 的浅色覆盖。
- `src/components/layout/AppShell.tsx`: 主控制台切换按钮。
- `src/components/auth/LoginScreen.tsx`: 登录页切换按钮。
- `src/components/charts/MetricsPanel.tsx`: 图表颜色。
- `src/components/terminal/TerminalPanel.tsx`: 终端颜色。

新增第三方可视化组件时必须检查主题适配。

## 16. Testing Checklist for Agents

改完后检查：

- 登录页能显示。
- mock 账号能登录。
- 登录失败有错误提示。
- 侧栏导航每个按钮都切换内容。
- Ctrl+K 能打开命令面板并跳转。
- 明暗主题按钮在登录页可用。
- 明暗主题按钮在主控制台可用。
- 图表在两种主题下非空。
- 终端在两种主题下非空。
- `npm run lint` 通过。
- `npm run build` 通过。
- 依赖变更后 `npm audit --omit=dev` 无漏洞。
