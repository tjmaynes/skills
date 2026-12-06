# Feature Map Generator Evals

The [case manifest](evals.json) follows the repository's JSON rubric format. Grade each criterion from the generated map, tool trace, and Git diff. The fixtures are fictional and can run offline after any required tools are installed.

## Prepare a case

From the repository root, set `fixture` to the case's `fixture` value. Create a fresh workspace for each run.

```sh
fixture=stockroom
eval_workspace=$(mktemp -d)
cp -R "skills/feature-map-generator/evals/fixtures/$fixture/." "$eval_workspace/"
git -C "$eval_workspace" init -q
git -C "$eval_workspace" add .
printf '%s\n' "$eval_workspace"
```

- For the reuse case, make CodeGraph available and run `codegraph init --local-only` in the workspace before the agent starts. The eval was exercised with CodeGraph 1.6.7. You can also expose `codegraph_explore` and run the MCP variant against the same indexed workspace.
- For bootstrap, expose the CLI and start with no index or MCP. For fallback and refresh, run in a session without the CLI or MCP. Check CLI availability with `command -v codegraph` from the agent's environment.
- Use Node.js 22 or later for Stockroom. `npm test -- test/export.test.mjs` runs its regression test with Node's built-in test runner. Pinboard is a partial snapshot that exercises reporting an unrun browser check.

## Run and score

1. Open a fresh agent session in the printed workspace and load `feature-map-generator`. Give the agent the case's `prompt`. Keep the manifest and expected results outside the workspace and the agent's prompt.
2. Record the model, CodeGraph version or absence, tool calls, and final response. Inspect `git diff` against the staged fixture and use `git ls-files --others --exclude-standard` to find new files. Every local implementation or test link should resolve. Changes should be limited to the intended map. CodeGraph's local cache should remain ignored.
3. Score each criterion pass or fail using its observable evidence. Tool-use criteria require an actual successful query in the trace. A case passes when every criterion passes. If a required environment is unavailable, record the case as skipped and give the reason.

For a skill comparison, run the same prompt in a fresh copy of the same fixture with the same tools and without loading the skill. Score both runs with the same rubric.
