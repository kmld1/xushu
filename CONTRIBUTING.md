# 贡献指南 · Contributing

使用 Node.js 24、`pnpm@12.16.1`、Rust 和 Git。Windows 需要 MSVC Build Tools 与 WebView2，macOS 构建需要 Apple Silicon、Xcode Command Line Tools 和 ARM64 Rust 目标。

```sh
pnpm install --frozen-lockfile
pnpm format
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm sidecar:prepare
# Run pnpm sidecar:prepare before pnpm tauri dev on a clean checkout.
cargo fmt --all -- --check
cargo clippy --locked --workspace --all-targets -- -D warnings
cargo test --locked --workspace --all-targets
```

`pnpm release:windows` 生成 NSIS，`pnpm release:macos` 生成 DMG。构建通过与安装、运行、签名状态有各自的证据。

## Windows 宿主机

在有 WebView2 的桌面会话使用 `python scripts/desktop-e2e.py`，脚本创建独立应用标识和合成项目。该脚本覆盖应用退出与隔离 SQLite 回读。另在交互式 Windows 桌面使用新建练习仓库复验 Win+Z、布局切换、关窗、重启读回。记录安装包 SHA-256、系统版本、缩放、进程退出与日志。保留历史 [v1.0.0 发行回执](https://github.com/kmld1/xushu/releases/tag/v1.0.0)。

PR 请写明受影响的操作、验证命令、证据新鲜度和数据兼容性。提交合成测试资料，安全问题见 [SECURITY.md](SECURITY.md)。
