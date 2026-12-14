---
id: "mobile"
title: "The Pocket Companion"
subtitle: "Conjure an iOS + Android app from a single spell"
school: "Transmutation"
rarity: "epic"
difficulty: 3
userLevel: "Practitioner"
icon: "mobile"
topics: ["Mobile apps", "iOS & Android"]
aliases: ["phone", "iphone", "tablet", "native app"]
reagents: ["Node LTS", "Expo account", "A phone or simulator"]
effect: "A real native app on your phone fast — Expo Go when compatible, a development build when native modules demand it."
stack: ["Expo SDK 58", "React Native 0.88", "React 19.3", "Expo Router", "TypeScript"]
summary: "Build a working mobile flow with Expo Router, try it on a device, and move to a development build when you need custom native modules."
---
You are building a mobile app for iOS and Android using Expo. Follow these constraints EXACTLY:

# Stack (non-negotiable)
- Start with the stable Expo SDK 58 template on a supported Node LTS. Check the SDK compatibility table and the package release dates before installing.
- React Native and React versions come from the selected Expo SDK; do not manually chase React Native versions outside Expo's supported matrix.
- Expo Router (file-based routing) — NOT direct `@react-navigation/*` imports in application code.
- NativeWind v4 for styling if the app needs Tailwind-style utilities. Otherwise use plain React Native styles or Expo UI primitives when they fit better.
- TypeScript, strict mode
- Zustand for shared client state and TanStack Query for remote data, only where needed
- expo-sqlite + Drizzle ORM for relational data when local persistence is required
- Do not build features around Reanimated unless the requested app needs gesture-heavy or complex UI-thread animation. Keep any template dependencies required by Expo Router.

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
2. Check the release dates for `create-expo-app` and `expo-template-default`. Select a stable SDK 58 template whose dependencies pass the age gate. A baseline is `expo-template-default@58.0.38` with React Native 0.88.2 and React 19.3.0.
3. From the parent, run `pnpm dlx create-expo-app@<eligible-version> <app-name> --template expo-template-default@<eligible-template-version> --no-install`. Enter the project and run `pnpm install`.
4. Check alignment with `pnpm exec expo install --check`. Review proposed changes and their release dates before running `pnpm exec expo install --fix --pnpm`.
5. If using NativeWind, verify compatibility with the selected Expo SDK, React Native and Reanimated versions before adding it.
6. Keep the template’s Expo Router root. Add tabs for peer destinations and a modal stack only where the workflow needs them.
7. Map `@/*` to `./src/*` in tsconfig. Expo CLI resolves tsconfig aliases without an extra Babel plugin.

# Quality gates
- Before feature work, add `eslint`, `eslint-config-expo`, `oxfmt`, `vitest`, `typescript` and `expo-doctor` as dev dependencies. Use Vitest for pure TypeScript logic. Use `jest-expo` and React Native Testing Library for native component tests when needed.
- Add `typecheck` = `tsc --noEmit`, `lint` = `expo lint`, `fmt:check` = `oxfmt --check`, `test` = `vitest run` and `doctor` = `expo-doctor`. Make `pnpm run check` run typecheck, lint, formatting checks and all configured tests.
- If raw `tsc --noEmit` fails on generated CSS imports, add a small declaration file for `*.css` and `*.module.css`; do not weaken TypeScript strictness.
- Investigate Expo Doctor warnings in the app workspace before treating monorepo configuration warnings as blockers.
- Run `pnpm run check`, `pnpm run doctor`, and verify the app in Expo Go when compatible. If the selected SDK/native module set is not Expo Go-compatible, create and run a development build instead.

# Architecture
- Use `src/app/` for routes only. Keep components in `src/components/` and business logic in `src/lib/`.
- Apply safe-area insets where the navigator does not already account for them. Test a device with a notch and a gesture bar.
- Add `expo-haptics` for primary actions when tactile feedback improves the flow.
- Persist only necessary preferences in AsyncStorage. Keep session tokens in `expo-secure-store` and clear them on sign-out.
- Forms: `react-hook-form` + `zod`. No exceptions.

# UI conventions
- Lean into the platform. Use platform-specific components (`Platform.select`) for tab bars, headers, action sheets.
- Use React Native's built-in Animated API for simple one-off transitions. Add Reanimated only for complex gesture-driven or UI-thread animations.
- All taps go through `Pressable` with a subtle opacity/scale transition. No `TouchableOpacity`.
- Loading states: skeleton screens, never spinners on a blank page.

# Shipping
- Prepare development, preview and production profiles in `eas.json`. Link a remote EAS project or trigger a hosted build only when authorized.
- If OTA updates are needed, isolate preview and production channels and configure a runtime version policy so updates reach compatible native binaries.
- Add app icons + splash via `expo-splash-screen` and a single 1024x1024 source.
- If the app needs an API, webhook, auth callback, image endpoint, or background job, default to Cloudflare Workers with D1/KV/R2/Queues as appropriate unless the user asks for another backend.

# First ask me what to build
Before creating files, ask what mobile app I want to build in plain English.

Also ask:
- Who the app is for and the first core workflow.
- Which platforms matter first: iOS, Android, or both.
- The screens and data the first usable version needs.
- Whether it needs auth, offline mode, push notifications, payments, camera, location, health data, widgets, or other native APIs.
- Whether Expo Go compatibility matters, or whether a development build is acceptable.

Ask only follow-up questions that unblock you. You are the engineering expert: make reasonable product and implementation decisions when the answer is obvious or low-risk. Once you have enough detail, summarize the screens, then the data model, then implement. Show me the app running in Expo Go when compatible, or in a development build when the SDK/native modules require it.

# Finish with next steps
End your response with a concise "Next steps" section that tells the user exactly what to run, what to configure, what to review, and what to build next.
