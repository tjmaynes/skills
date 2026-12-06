# AGENTS.md Generator Evals

The [case manifest](evals.json) specifies observable artifact and tool-trace criteria. Cases reuse the fictional fixtures under `skills/feature-map-generator/evals/fixtures/`.

For each case, copy the named fixture to a fresh temporary directory, initialize Git, and apply the case setup. For the CodeGraph reuse case, build the index before starting the agent. For the no-index variant, expose the CLI but do not initialize the index. Keep the manifest and expected results outside the agent's workspace and prompt.

Start a fresh agent session in the fixture, load `agentsmd-generator`, and give it the case prompt. Record the model, tool availability, tool calls, final response, and resulting diff, including untracked files. Score each criterion against the artifact and trace; a case passes only when every criterion passes. Mark a case skipped with its reason if its required environment is unavailable. For comparison, repeat in a fresh fixture without loading the skill.
