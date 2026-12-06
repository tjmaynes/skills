---
name: feature-map-generator
description: Use when a repository needs a new or updated feature map that helps people and agents find existing user-facing behavior and verify it through the app, CLI, API, or workflow.
license: MIT
---

# Feature Map Generator

Create a Markdown map that lets someone turn a request like “the pin button in the sidebar” into a feature, a place to start reading the code, and a repeatable check of what the user sees.

## Phase 1 - Identify features and evidence

1. Read the target repository's instructions and find any existing feature map. Honor the requested scope and path. If the user names a feature, trace that feature and its affected entry points.
2. Start at the public surface. Use visible labels and routes for an app, commands and flags for a CLI, endpoints and responses for an API, or triggers and outputs for an automation. Group entries by what a user is trying to do.
3. Use CodeGraph to trace the public entry points to their implementation. Start with one query per feature or related group, anchored on a route file, handler, command, or symbol. Follow the relevant edges and keep the shortest useful path from entry point to behavior in the map.
4. Look for documented setup, fixtures, and tests independently. Search tests by route, command, or expected output as well as by implementation symbol. An end-to-end test can exercise the feature indirectly and have no call edge to the handler. Document shipped behavior supported by the repository and flag gaps in the evidence.

### Use the repository's code graph

- Prefer `codegraph_explore` when the MCP tool is available. Pass the indexed repository or workspace as `projectPath` when working across project roots. With the CLI, run `codegraph explore 'entryPoint handlerSymbol'` from the indexed root. Use `codegraph node` for a specific symbol or file when a second lookup helps.
- Reuse the existing index. With the CLI, use `codegraph status` to check its coverage and freshness. If the index is stale, run `codegraph sync` from the indexed root. If the target has no index and the CLI is available, run `codegraph init --local-only` in the target repository to build a local cache ignored by Git.
- Use `rg`, framework configuration, and source reads when the graph is unavailable or misses a link. Check graph leads against route registration, command wiring, and test assertions as appropriate. Treat runtime verification as a separate step.

See the [CodeGraph CLI reference](https://colbymchenry.github.io/codegraph/reference/cli/).

## Phase 2 - Write or update the map

Use the existing map and conventions when present. Otherwise create `docs/FEATURE_MAP.md`. For large repositories, keep that file as an index and link to per-app or per-area maps when a single file is hard to scan. Keep scoped updates local to the requested entries and preserve unrelated notes. Follow the repository's generation workflow if the existing map is marked as generated.

Give each feature a heading at the level appropriate to its section and include these fields. Resolve Markdown links relative to the generated file.

```markdown
## Export invoices

- **Find it.** Open **Billing** and select **Download CSV**. Users may call this a billing export.
- **Behavior.** The download contains a row for each invoice in the selected date range.
- **Code.** [Billing export](../src/billing/export.ts), `exportInvoices`.
- **Verify.** Load the billing fixture with one invoice in range and one outside it. Select the range and download the CSV. Check that only the in-range invoice appears. Targeted check `npm run test:e2e -- tests/billing-export.spec.ts`. [Export spec](../tests/billing-export.spec.ts). Runtime check unrun because the billing fixture is unavailable.
```

Use the repository's real command, setup, and expected outcome. If there is no automated check, record the manual procedure and identify the coverage gap. Keep shared setup in one place when entries reuse it.

## Phase 3 - Check the map

Check changed entries for broken paths, stale labels, and commands that the repository actually supports. Run a relevant check when the required local or test environment is available. Record what ran and the observed result. For an unrun check, record what is missing. Keep `.codegraph/` as a local cache. Summarize the files, whether CodeGraph contributed, and any verification gaps.
