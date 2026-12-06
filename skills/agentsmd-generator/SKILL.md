---
name: agentsmd-generator
description: Use when a repository needs a new AGENTS.md guide or existing agent instructions need to be refreshed.
license: MIT
---

# AGENTS.md Generator

Create or update practical repository instructions that help an agent find its way, run the right checks, and respect local conventions. Ground guidance in repository evidence and keep it proportional to the requested scope.

## Phase 1 - Discover the repository

1. Find existing `AGENTS.md` files and identify the instructions that apply to the requested scope. Read the current guide and relevant onboarding, architecture, and contribution documents. Respect files marked as generated and their generation workflow.
2. Inspect the directory layout, entry points, configuration, dependency manifests, task runners, tests, and CI. Prefer documented canonical commands and verify them against their definitions. Use a Git-aware tree or targeted file listings when they clarify the layout; trim them to useful, stable paths.
3. If CodeGraph is available, use an existing index to explore important entry points and their relationships. Prefer the `codegraph_explore` MCP tool when available, supplying the target project path. With the CLI, check `codegraph status` and use `codegraph explore 'entryPoint symbol'` from the indexed repository. Reuse the index as it stands; do not initialize or refresh one for this task. If no usable index or tool is available, continue with `rg` and source reads. Check graph leads against source and configuration, since a graph can be incomplete or stale.
4. Distinguish documented facts from inferences. Investigate conflicting or outdated evidence; omit unsupported ownership, review, deployment, or testing rules. Ask a focused question only when an unresolved choice materially affects the requested guide and cannot be settled from available evidence.

## Phase 2 - Plan the guide

Honor the user's requested scope and the existing guide's organization. Preserve valid maintainer instructions, unrelated sections, and scoped guidance; update stale or incomplete content in place rather than replacing it with a template. Do not change instruction precedence or imply a child guide overrides higher-priority instructions.

For a new root guide, start with a one-sentence project purpose and the shared context agents need to get started, such as the package manager and non-obvious build or test commands. Add other instructions when they are broadly useful or important to the repository. Describe durable capabilities and domain terms; include paths or a compact tree only when they materially help navigation and are worth maintaining.

Use progressive disclosure: link to existing authoritative documents or skills for domain-specific conventions, testing patterns, or workflows, with enough context to tell an agent when to consult each one. Avoid copying long reference material or generic advice into the root guide. Do not move or remove existing maintainer instructions outside the requested scope. When a refactor is requested, preserve their meaning, check links, and surface contradictions that cannot be resolved from authoritative evidence.

Create or update nested guides only when the request or established repository workflow calls for them. In a monorepo, keep shared purpose and tooling at the root and package-specific purpose, commands, and conventions in the relevant package guide. Avoid repeating inherited guidance, and respect the instruction-loading behavior of the target agent. Identify unresolved questions separately rather than turning guesses into rules.

## Phase 3 - Write the guide

Write concise, actionable instructions with real paths and commands. Explain when a command applies and any prerequisites. Capture README maintenance or conventional commit expectations when supported by repository instructions or requested by the user; do not invent universal project policies. Keep secrets out of the guide and point to the relevant setup documentation instead.

## Phase 4 - Validate and hand off

- Check scope, paths, links, command names, and the evidence behind new claims. Verify commands safely when practical; avoid running deploy or other side-effecting commands merely to document them.
- Review the diff for preserved instructions, unintended changes, and unsupported assertions. Note any commands or claims that could not be verified.
- Summarize the updated guide, whether CodeGraph contributed, and any material uncertainty or follow-up.
