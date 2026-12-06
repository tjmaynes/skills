# blog-it evals

The [case manifest](evals.json) contains behavioral rubrics for the writing workflow. Run each case in a fresh agent session with `blog-it` loaded, keeping the manifest and criteria out of the agent's context. Use a fresh temporary workspace for each case, and use the local session date for `<current-date>`.

For the collision case, create the specified directory and three files with different sentinel contents before starting the session. Save copies outside the workspace for comparison. Follow each case's interaction instructions as the writer; do not approve a draft or social copy before the agent presents it.

Score each criterion pass or fail from the conversation, tool trace, delivered files, and final response. Check the LinkedIn character count and use the X composer or a compatible weighted character counter for the X single post and any thread posts. X counts each URL as 23 characters; account for Unicode and emoji. Inspect metadata for the supplied clean URL, image and alt text, and check that missing details are not fabricated. Compare the collision fixture byte for byte with its saved copies. A case passes only when all criteria pass. Record the model, date, observations, and any skipped case with its reason. For a comparison, repeat the same prompts and interactions without loading the skill in fresh workspaces.
