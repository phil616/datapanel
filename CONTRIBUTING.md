# Contributing

感谢参与 DataPanel。这个项目是高密度数据与运维控制台模板，新增功能应围绕 observe、inspect、correlate、diagnose、fix、verify 的操作闭环。

## Development Workflow

1. 阅读 `project.md`、`docs/PROJECT_GUIDE.md`、`docs/COMPONENTS.md`。
2. 从最新主分支创建 feature 分支。
3. 保持 mock 数据集中在 `src/data/mock.ts`。
4. 共享领域结构先更新 `src/types/observability.ts`。
5. 导航新增必须同步 `ConsoleView`、`navItems`、`AppShell.navIcon`、`WorkspaceViews`。
6. 提交前运行质量检查。

```bash
npm run lint
npm run build
npm audit --omit=dev
```

## Pull Request Checklist

- 功能可通过 mock 数据完整演示。
- 没有把业务 mock 写入组件内部。
- 明暗主题都可用。
- 新增状态使用 `RuntimeState` 或更新 `src/lib/state.ts`。
- 危险操作包含明确目标、影响范围和 typed confirmation。
- README 或 docs 已随架构变化更新。
- CodeQL、lint、build 均通过。

## Commit Style

推荐使用简洁的 Conventional Commits：

```txt
feat: add trace detail workspace
fix: wire sidebar navigation state
docs: describe component extension workflow
chore: update github workflow metadata
```
