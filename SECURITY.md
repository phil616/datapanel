# Security Policy

## Supported Versions

当前模板处于 `0.x` 阶段，默认只维护主分支最新版本。

## Reporting a Vulnerability

如发现安全问题，请通过 GitHub Security Advisories 或私有渠道联系仓库维护者 `phil616`。请尽量提供：

- 受影响文件或组件
- 复现步骤
- 影响范围
- 可能的修复建议

不要在公开 issue 中披露可利用细节。

## Security Baseline

本项目启用：

- GitHub CodeQL security-and-quality 查询
- Dependabot npm 和 GitHub Actions 更新
- `npm audit --omit=dev` 本地检查建议
- 危险操作 typed confirmation 交互规范

新增依赖前应确认：

- 是否仍在维护
- 是否有已知高危漏洞
- 是否显著增加 bundle 或供应链风险
