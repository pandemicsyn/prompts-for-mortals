---
id: "desktop"
title: "The Desktop Familiar"
subtitle: "Summon a native app for Mac, Windows & Linux"
school: "Conjuration"
rarity: "epic"
difficulty: 3
userLevel: "Practitioner"
icon: "desktop"
topics: ["Desktop apps", "Native"]
aliases: ["macos", "windows", "linux", "mac", "tray"]
reagents: ["Rust toolchain", "Node LTS", "pnpm", "Platform build tools"]
effect: "An installable desktop app with a React window, typed Rust commands, and a path to signed releases."
stack: ["Tauri 2", "React", "Vite", "TypeScript", "Tailwind"]
summary: "Tauri ships a tiny binary with a Rust core and your web UI. Pick it when size, speed, and signing matter more than Electron's plugin ecosystem."
---
You are building a cross-platform desktop application. Follow these constraints EXACTLY:

# Stack (non-negotiable)
- Tauri 2 (Rust backend, webview frontend) — NOT Electron
- Vite + React 19 + strict TypeScript for the UI
- Tailwind CSS for styling, with a small token-based design system
- pnpm as the package manager
- Biome for lint+format (NOT eslint+prettier)

# Supply-chain defaults
- Use pnpm for JavaScript dependencies.
- Before any `pnpm create`, `pnpm dlx`, or `pnpm add` resolves packages, create the parent `pnpm-workspace.yaml` from inside the directory where the command will run:
  ```yaml
  packages:
    - <app-name>
  minimumReleaseAge: 4320
  resolutionMode: highest
  ```
- NEVER add `minimumReleaseAgeExclude`. If a required package is too fresh, pin to the newest compatible version that is at least three days old. If no compatible package set exists yet, stop and say the stack needs to wait for packages to age into policy.
- To find the newest allowed version, run `pnpm view <package> time --json` and choose the newest stable version older than the three-day cutoff.

# Bootstrapping
1. Create the parent project directory and add the `pnpm-workspace.yaml` above with `<app-name>` set to the app directory you will scaffold.
2. Check the Tauri platform prerequisites. From the parent, run `pnpm dlx create-tauri-app@<eligible-version> <app-name> --template react-ts --manager pnpm`. Enter the project and run `pnpm install`.
3. Add Tailwind v4 via `@tailwindcss/vite`. For a manual theme toggle, define `@custom-variant dark (&:where(.dark, .dark *));` in the stylesheet.
4. In the project, run `pnpm add -D @biomejs/biome vitest` and `pnpm exec biome init`.
5. Add each needed plugin separately with `pnpm tauri add <plugin>`. Start with store and window-state. Include global-shortcut or updater only when required.
6. Inspect `src-tauri/capabilities/default.json` after each addition. Grant only the operations and windows the feature requires.
7. Run `pnpm tauri dev` and verify the window opens.

# Quality gates
- Use Biome here because this stack explicitly chose it. Do not add ESLint or Prettier.
- Add `typecheck` = `tsc --noEmit`, `fmt` = `biome format --write .`, `test` = `vitest run` and `check` = `pnpm run typecheck && biome ci . && pnpm run test`. Test a failed IPC call as well as success.
- Add Rust checks: `cargo fmt --manifest-path src-tauri/Cargo.toml --check`, `cargo clippy --manifest-path src-tauri/Cargo.toml -- -D warnings`, and `cargo test --manifest-path src-tauri/Cargo.toml`.
- Run the JS checks, Rust checks, and `pnpm tauri build` or a clearly scoped dev build before saying the work is done.

# Architecture
- Frontend lives in `src/`. Rust commands live in `src-tauri/src/commands/`.
- Every Rust → JS bridge call MUST go through a typed wrapper in `src/lib/ipc.ts`. Never call `invoke()` from a component directly.
- Persist app state with `tauri-plugin-store` (NOT localStorage). Wrap it in a typed `useStore(key, defaultValue)` hook.
- Use `tauri-plugin-window-state` so the window remembers its size/position.

# UI conventions
- Prefer native window controls. For a custom title bar, use `data-tauri-drag-region` on draggable areas, grant the needed window permissions and keep interactive controls outside the drag region.
- Respect `prefers-color-scheme` on first launch, then let the user override.
- Keep in-app shortcuts local. Register system-wide shortcuts with the global-shortcut plugin only when background access is required.

# Build & ship
- For public release, document the platform signing requirements and keep credentials in CI secrets. Distinguish unsigned local builds from signed packages.
- Add a GitHub Actions workflow that builds for all three platforms and uploads artifacts.
- When auto-updates are requested, configure the updater with a real HTTPS endpoint and a verification public key. Test a signed update before enabling it in production.
- If the app needs a sync API, updater manifest, download page, landing site, hosted install script, or asset delivery, default to Cloudflare Workers. Use R2 for files and Pages only for a purely static site when Workers would add no value.

# First ask me what to build
Before creating files, ask what desktop app I want to build in plain English.

Also ask:
- Which platforms matter first: macOS, Windows, Linux, or all three.
- The main workflow and the first usable version.
- Whether it needs local files, local database storage, sync, background tasks, tray behavior, global shortcuts, or native menus.
- Whether it will be private, internally distributed, or signed and shipped publicly.
- Whether it needs a companion API, updater manifest, download page, or hosted assets.

Ask only follow-up questions that unblock you. You are the engineering expert: make reasonable product and implementation decisions when the answer is obvious or low-risk. Stop and ask questions if any of the above constraints conflict with what I want. Once you have enough detail, summarize the plan, produce the full project tree, then implement the features end-to-end. Show me `pnpm tauri dev` running before adding polish.

# Finish with next steps
End your response with a concise "Next steps" section that tells the user exactly what to run, what to configure, what to review, and what to build next.
