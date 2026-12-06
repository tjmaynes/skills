---
name: resume-builder
description: Generates and updates job-tailored resumes from career evidence in YAML. Use when tailoring a resume to a job description or job posting URL.
---

# Resume builder

Treat the active project repository as the project root, even when an explicit input is elsewhere. Paths under `build/` are relative to the directory containing this skill file; paths under `docs/` are relative to the project root. Resolve relative input paths from the project root and use absolute paths when rendering.

## Prerequisites

- `uv` and access to a uv-managed Python 3.13 environment with `rendercv[full]==2.8` for rendering. Use `PyYAML==6.0.3` when parsing or validating YAML with Python. Reuse an existing environment when possible; do not modify global Python installations.
- A PDF inspection tool that can render every page to an image and report page count, such as `pdftoppm` and `pdfinfo` from Poppler. If unavailable, use an equivalent local tool or report that visual verification could not be completed.
- For a job posting URL, a browsing or web-reading tool capable of retrieving the complete description. If it cannot be read, request the text.

Check prerequisites before preparing artifacts. If a required tool is unavailable, report the blocker rather than claiming completion.

## Source and workflow

- Resolve the career evidence file before any document preparation: use the user-provided input path if supplied; otherwise use `career.yaml` in the project root if present, then `references/career.yaml` in the project root. If an explicit path is missing or unreadable, report that path and stop; do not fall back. If neither default exists, stop early and report that no career YAML input was found and request a file path.
- The resolved input is the source of career evidence. This guide defines how agents turn it into job-tailored resumes.
- Prepare RenderCV YAML directly from the source and render it locally. Do not recreate a permanent generator script, hardcoded content table, or separate highlight field.
- The maintained skill files are `SKILL.md` and `README.md`; the project career source is maintained separately. Keep intermediates in ignored `build/` and final documents in ignored `docs/resume-builder/` at the repository root.
- Resolve the skill and repository root paths, including when reached through a symlink. Use absolute paths in RenderCV commands to avoid its input-relative path resolution.
- Keep career evidence, client records, and application materials local. Do not upload, publish, submit applications, or contact employers without explicit authorization.

## Evidence and wording

- Read the current career source before preparing a document. Every claim must be supported by the resolved career input or an explicit user correction.
- Preserve employer IDs and project `employer_id` references. Resolve selected work projects to real employers and role dates; keep personal projects independent.
- Do not invent or inflate technologies, ownership, leadership scope, achievements, business impact, or metrics. Preserve reported-versus-measured and estimated qualifications; distinguish individual contributions from team results.
- Use employer-position dates for employment tenure and project dates for project timelines. If conflicting evidence affects a claim, ask for clarification.
- Preserve month-level dates as quoted `YYYY-MM` strings. Use `present` only for ongoing work; completed projects need an end date and `status: completed`.
- If available, read and follow the `humanizer` skill when drafting or revising reader-facing career prose. Keep supported facts, names, numbers, dates, and actors; remove filler and repeated claims.
- Write achievement bullets in the past tense, including completed achievements within ongoing roles. Keep titles, skill labels, and dates as recorded.
- Record new facts and corrections in the existing source objects. Do not rewrite evidence merely to match a job description.

## Resume design

Use this RenderCV configuration for new documents unless the user requests a change. Preserve document-specific approved design changes when updating an existing application. Use the English locale.

```yaml
design:
  theme: sb2nov
  page:
    top_margin: 0.55in
    bottom_margin: 0.55in
    left_margin: 0.5in
    right_margin: 0.5in
    show_top_note: false
  typography:
    alignment: left
    line_spacing: 0.48em
    font_size:
      body: 10pt
      name: 26pt
      section_titles: 12pt
  header:
    space_below_name: 0.5cm
    space_below_connections: 0.55cm
  section_titles:
    space_above: 0.7cm
    space_below: 0.25cm
  sections:
    space_between_regular_entries: 0.7em
locale:
  language: english
```

## Tailored resumes

- Obtain the complete job description and identify the company, role, requirements, and preferences. If a job URL cannot be read reliably, request pasted text; a title alone is insufficient.
- Assess fit and ATS coverage against the job description using supported evidence and report gaps.
- Select and edit claims using source evidence. Use job keywords only where supported.
- Select relevant employers, education, and certifications based on the job description and supported evidence. Exclude expired certifications by default, or label them accurately when historical relevance matters; preserve source expiration dates.
- Save approved applications as `docs/resume-builder/resumes/<short-description-company-job-role>/resume.yaml` and `resume.pdf`, using a safe descriptive slug. Preserve existing application directories unless the user explicitly requests a revision.
- Prepare the application YAML with RenderCV's top-level `cv`, `design`, and `locale` fields. Render it with absolute paths and a separate intermediate folder under `build/`. Set `RESUME_DIR` to the absolute application directory and `BUILD_DIR` to an absolute intermediate directory, create both directories, then run:

  ```sh
  uv run --python 3.13 --with 'rendercv[full]==2.8' rendercv render \
    "$RESUME_DIR/resume.yaml" \
    --pdf-path "$RESUME_DIR/resume.pdf" \
    --typst-path "$BUILD_DIR/resume.typ" \
    --output-folder "$BUILD_DIR/rendercv" \
    --dont-generate-html --dont-generate-markdown --dont-generate-png
  ```

  Verify the PDF exists and is nonempty. Stop and report rendering errors without claiming success.
- Application YAML is an approved snapshot: later edits to the resolved career input do not automatically update it. Refresh it only within the user's requested scope.

## Validation and handoff

- Parse source and prepared RenderCV YAML before rendering. Validate selected employer IDs, roles, dates, bullet sources/counts, skill categories, education, and certifications against the current source.
- Regenerate affected PDFs after content or design changes. Render every page to images and inspect for clipping, overlap, orphaned headings, broken links, poor spacing, and unreadable text. Text extraction alone does not verify layout.
- Keep `build/`, `docs/resume-builder/`, Python bytecode, and local environments ignored. Inspect Git status, preserve unrelated changes, and commit or publish only when requested.
- Update this guide and `README.md` when source conventions, commands, design defaults, or output paths change. Do not restore a parallel set of document rules in a script.
- In the handoff, summarize changes, checks actually completed, and unresolved evidence or rendering issues. Link only verified output files and report PDF page counts.
