---
name: prompts-for-mortals
description: Choose, explain, or build from a Prompts for Mere Mortals spell or cantrip. Use for named catalog prompts or new projects that need opinionated stack choices, scaffolding, and a tested first feature.
---

# Prompts for Mere Mortals

Read the starter matrix in [references/incantations.md](references/incantations.md). Match a named spell or cantrip directly. For an idea, choose by the main thing the user wants to do. A spell scaffolds a project. A cantrip delivers one focused experience.

## Match the requested outcome

- **Recommendation or plan** — name the starter, explain the deciding constraint, and outline the smallest working feature and how to test it. Leave files and dependencies alone.
- **Exact prompt** — use the Markdown body from `src/content/incantations/<id>.md` in the catalog repository, or retrieve `https://promptsformortals.com/prompts/<id>.md` using the matrix ID. Strip local frontmatter. If unavailable, give the link and label any summary as a summary.
- **Build** — use the selected reference section and matrix stack. The bundled reference works offline. When the user wants full catalog instructions, use the same Markdown source as above. Respect the requested scope, explicit stack choices and existing project conventions. Explain material departures from the starter.

Ask for the project goal if missing. Ask follow-ups only when the answer materially changes the implementation. When a user leaves a creative choice open, pick a concrete example and proceed.

For music sequencing choose `music`, for rendered React videos choose `video`, and for editable Blender props choose `blender`. Help beginners install Blender and follow [Blender’s MCP setup guide](https://www.blender.org/lab/mcp-server/) if needed. Verify access to the open scene before modeling. Verify the model in Blender instead of scaffolding a web project.

For Roblox obbies, choose `roblox` and work in Roblox Studio through its built-in MCP server. Use Studio playtests in place of the web build and package setup steps. Keep the place unpublished unless the user authorizes publication.

## Optional sandbox management with the Beachside CLI

Use the Beachside CLI only when requested. The user’s own provider, such as boxd or Freestyle, hosts the sandbox. Name that provider when discussing resources and costs. For an existing project, choose `sandbox`. For a new build using the CLI, keep the project starter and apply the [sandbox instructions](references/incantations.md#sandbox) as its execution environment. First read `beachside skill` on the host. If unavailable, consult [setup.md](https://beachside.run/setup.md) and ask before installing. Keep these discovery steps in any handoff to another agent.

## Build the first working feature

1. Inspect the workspace. For new JavaScript projects use strict TypeScript and pnpm. Before create, dlx or dependency installation, include the project in the parent `pnpm-workspace.yaml` with `minimumReleaseAge: 4320` and `resolutionMode: highest`. Preserve existing workspace entries and stricter age limits. Never add age exclusions. Pin compatible releases outside the cutoff. If blocked, identify the package and earliest eligible date. For Go use modules and run `go mod tidy` after dependency changes.
2. Set up checks before feature work. Implement one end-to-end user action and its most important failure case. Use the starter-specific verification steps. Keep optional services out of the first build unless the feature requires them.
3. Run the project's checks and build. For JS, include type checking, lint, formatting checks and tests in `pnpm check`. For Workers, dry-run the deployment. Only provision remote resources or publish when authorized.
4. Report what works, how to run it, one concrete action to try, and any missing configuration or unverified behavior.
