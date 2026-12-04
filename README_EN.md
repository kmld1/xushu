# 序枢 XUSHU

[简体中文](README.md) · English

A local-first work control system for AI-assisted development. Approve independent checks, retain the evidence for each task, and recover project context across sessions.

Windows 11 x64 / macOS Apple Silicon · Tauri 2 / Rust / React / TypeScript / SQLite · [v1.0.0 downloads](https://github.com/kmld1/xushu/releases/tag/v1.0.0)

## Workflow

- Import a Git project, define acceptance criteria, preview and approve commands, and inspect evidence and exit status.
- Edits to task or verification revisions, the Git index, and working-tree contents can invalidate old evidence.
- Optionally collect Claude Code Hook metadata, preserve decisions and project memory, and create recovery packages and backups.

Import a practice Git repository with synthetic data. Create a task with a manual criterion, or add a known read-only check. Review the executable, arguments, working directory, and timeout, then approve the run. Inspect the evidence in Verification before completing the task.

## Install

The release provides a Windows 11 x64 per-user NSIS installer and an Apple Silicon DMG. Windows is unsigned and macOS uses ad-hoc signing without notarization. Check the platform SHA-256 manifest, back up before upgrading, and review the Hooks receiver after reinstalling.

## Architecture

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

## Build and test

Use Node.js 24, `pnpm@12.16.1`, and Rust. Windows requires MSVC and WebView2. Build the ARM64 DMG on Apple Silicon. See the [contribution guide](CONTRIBUTING.md).

```sh
pnpm install --frozen-lockfile
pnpm sidecar:prepare
pnpm tauri dev
# Windows x64: pnpm release:windows
# macOS ARM64: pnpm release:macos
```

Run `pnpm test`, `pnpm typecheck`, `pnpm lint`, and the Rust workspace tests for source verification. See the [contribution guide](CONTRIBUTING.md) for isolated Windows desktop checks. Architecture decisions and historical evidence are available in the [architecture decisions](docs/architecture/ADR), [Hooks guide](docs/architecture/CLAUDE_HOOKS.md), [data protection guide](docs/architecture/DATA_PROTECTION.md), and [historical reports](docs/phases).

## Security, privacy, and limits

Approved verification commands run as the current user. Backups are unencrypted. **R03 remains open** because SQLite's path-based VFS still relies on the private app-data directory's write boundary. One Windows Snap trial applied the layout and then timed out while waiting for exit. Its cause remains unverified.

The project is in maintenance. See the [roadmap](ROADMAP.md) and [contribution guide](CONTRIBUTING.md). Report security issues through the [private channel](SECURITY.md).

The current maintenance source is licensed under [MIT](LICENSE), added to the repository after the v1.0.0 tag. The release retains its historical licensing statement. See the [third-party notices](THIRD-PARTY-NOTICES.md) for dependencies.
