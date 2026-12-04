# 序枢 XUSHU

简体中文 · [English](README_EN.md)

本地优先的 AI 开发工作控制系统。用自己批准的独立检查为任务留下验收证据，并在换会话时恢复工作状态。

Windows 11 x64 / macOS Apple Silicon · Tauri 2 / Rust / React / TypeScript / SQLite · [v1.0.0 下载](https://github.com/kmld1/xushu/releases/tag/v1.0.0)

## 核心流程

- 导入 Git 项目，给任务写验收条件，预览并批准命令，查看退出状态和证据。
- 任务及验证配置的修订、Git 暂存区和工作区变化都可能使旧证据过期。
- 可选 Claude Code Hooks、项目记忆与决策、可回读的恢复包和本地备份。

导入一个无隐私数据的练习仓库，创建任务和人工验收条件。如需自动验收，添加一个已知无副作用的命令，核对程序、参数、工作目录和超时后再批准。执行结束后到验收中心查看证据，再按有效条件推进任务。

## 安装

正式发行页提供 Windows 11 x64 NSIS 与 Apple Silicon DMG。Windows 为每用户安装、未签名，macOS 为 Ad-hoc 签名、未公证。使用对应的 SHA-256 清单核对下载，升级前创建备份并在重装后复核 Hooks 接收器。

## 架构

```mermaid
flowchart LR
  UI[React desktop] --> IPC[Tauri command layer]
  IPC --> C[xushu-core]
  C --> DB[(SQLite / migrations)]
  C --> V[Approval / runner / evidence]
  V --> G[Git worktree and index fingerprint]
  H[Claude Code Hooks] --> B[xushu-hook / versioned protocol]
  B --> Q[Local metadata spool]
  Q --> C
```

## 源码构建与测试

使用 Node.js 24、`pnpm@12.16.1` 和 Rust。Windows 需要 MSVC 与 WebView2。macOS ARM64 构建在 Apple Silicon 上执行，见[贡献指南](CONTRIBUTING.md)。

```sh
pnpm install --frozen-lockfile
pnpm sidecar:prepare
pnpm tauri dev
# Windows x64: pnpm release:windows
# macOS ARM64: pnpm release:macos
```

`pnpm test`、`pnpm typecheck`、`pnpm lint` 和 Rust 工作区测试覆盖源码。Windows 宿主机隔离测试见[贡献指南](CONTRIBUTING.md)。架构决策、历史阶段与验收记录见 [架构决策](docs/architecture/ADR)、[Hooks](docs/architecture/CLAUDE_HOOKS.md)、[数据保护](docs/architecture/DATA_PROTECTION.md) 与[历史阶段](docs/phases)。

## 安全、隐私与已知限制

验收命令经确认后以当前用户权限运行。备份未加密。**R03 仍开放**，SQLite 的路径式 VFS 仍依赖私有数据目录的写权限边界。一次 Windows Snap 验收在应用布局后关窗等待超时，根因未核实。

项目处于维护阶段。后续范围见[路线图](ROADMAP.md)，参与方式见[贡献指南](CONTRIBUTING.md)，安全问题请通过[私下报告渠道](SECURITY.md)提交。

当前维护源码采用 [MIT 许可证](LICENSE)，该许可证在 v1.0.0 Tag 之后加入仓库。发行记录保留冻结源码当时的说明。依赖及许可见[第三方声明](THIRD-PARTY-NOTICES.md)。
