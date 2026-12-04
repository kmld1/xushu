# Third-party notices

The repository source on the current maintenance branch is MIT licensed. See [LICENSE](LICENSE). Dependencies and generated packages retain their upstream notices.

- JavaScript dependencies are pinned by [pnpm-lock.yaml](pnpm-lock.yaml). After a frozen install, run the following command from the repository root:

  ```sh
  pnpm --filter @xushu/desktop licenses list --prod --json | node scripts/check-production-licenses.mjs
  ```

  The check covers direct and transitive production packages. The current allowlist is MIT, Apache-2.0, Apache-2.0 OR MIT, ISC, and 0BSD. Review new license expressions and carry their required notices before distribution.

- Rust dependencies are pinned by [Cargo.lock](Cargo.lock). Run `cargo metadata --locked --format-version 1` to collect package license identifiers and declared license files.
- The dependency inventories cover source dependencies. The release receipts identify the components actually built and packaged for [v1.0.0](https://github.com/kmld1/xushu/releases/tag/v1.0.0).

Review upstream license files and required notices against each proposed release payload. Tauri, React, SQLite, and Claude Code are separate upstream projects.
