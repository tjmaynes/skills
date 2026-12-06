---
name: blog-it
description: Generate a complete blog post with cross-platform social media copy, all organized in a dated directory structure. Use this skill whenever someone wants to write a blog post, create blog content, draft an article for their blog, or needs social media copy to promote a blog post. Also trigger when the user mentions writing for LinkedIn or X/Twitter to promote written content, or when they want to brainstorm and then publish a post.
license: MIT
metadata:
  generated-at: "2026-04-01T00:00:00Z"
  group: "content"
  category: "blogging"
  difficulty: "beginner"
  step-count: "4"
---

# Blog It

## What You'll Do
- Brainstorm and refine a blog post idea with the writer, exploring angles, audience, and tone
- Draft a complete, publish-ready blog post in Markdown
- Generate tailored social media copy for LinkedIn and X to promote the post
- Organize everything into a clean directory structure: `posts/{YYYY-mm-dd}-{post-title}/`

---

## Phase 1 · Brainstorm & Ideate

The goal here is to help the writer move from a vague idea to a focused concept worth writing about. Good brainstorming uncovers the *angle* — the specific take that makes a post worth reading rather than just another article on the topic.

1. **Understand the idea**
   - Ask what the writer wants to write about. This could be anything from a single word ("observability") to a detailed pitch.
   - If they already have a clear concept, skip ahead to clarifying the angle. If it's fuzzy, help them explore.

2. **Explore angles**
   - Suggest 2–3 distinct angles the post could take. For example, a post about "developer onboarding" could be:
     - A personal story about a painful onboarding experience
     - A how-to guide for improving onboarding at a startup
     - An opinion piece arguing that most onboarding is broken
   - Ask which resonates or if they want to riff on a combination.

3. **Identify audience and tone**
   - Who is this for? Fellow engineers, hiring managers, general tech readers?
   - What tone fits? Conversational, authoritative, vulnerable, humorous?
   - Understanding the audience shapes everything — vocabulary, depth, examples.

4. **Nail down the details**
   - Confirm the post title (used in the directory name and file frontmatter).
   - Identify the audience's question or search intent, and ask for firsthand experience, supporting evidence, and any must-include points or references.
   - Ask for the actual public article URL and a public social-preview image URL and description if known. Do not guess them; note missing details for the publishing handoff.
   - Ask about target length — a quick 500-word take, a thorough 1500-word guide, or something longer.

> **Outcome:** A clear post concept with a working title, defined audience, chosen tone, and any constraints or must-haves noted.

---

## Phase 2 · Draft the Blog Post

Now turn the brainstorm into a full, publish-ready post. The writer should be able to copy-paste this into their CMS with minimal edits.

1. **Plan the structure**
   - Outline 3–5 main sections before writing. Share this outline with the writer for a quick gut-check.
   - A strong post typically has: a hook that earns attention, a body that delivers on the hook's promise, and a closing that leaves the reader with something to do or think about.

2. **Write the draft**
   - Write in the agreed-upon tone. Match the writer's voice if prior posts exist — ask if they'd like you to read an older post for reference.
   - Use concrete, supported examples and the writer's firsthand insight. Do not invent experiences, statistics, credentials, or citations; label a hypothetical as hypothetical.
   - Answer the reader's question and use natural search terms in a descriptive title, main heading, and relevant subheadings. Avoid keyword stuffing or content written primarily for search engines.
   - Keep paragraphs short (2–4 sentences). Blog readers scan.
   - Use subheadings to break up the piece — they serve as an outline for scanners and give focused readers natural pause points.

3. **Add frontmatter**
   - Include YAML frontmatter with `title`, `date`, `tags`, and a concise `description` for search and previews. Include `author` when known; otherwise omit it and flag it for the writer.

4. **Review with the writer**
   - Present the full draft and ask for feedback before moving on. This is the most important review — the social copy in Phase 3 flows from the final post.

> **Checklist:** Post has a compelling title, clear structure, concrete examples, YAML frontmatter, and the writer has approved the draft.

---

## Phase 3 · Generate Social Media Copy

Social copy isn't just a shorter version of the post — each platform has its own culture and format. The goal is to make the writer look native on each platform, not like they pasted the same blurb everywhere.

1. **LinkedIn post**
   - Lead with a specific insight, use natural language, and make the post useful on its own. Match the writer's voice and use a relevant call to action when appropriate.
   - Keep the post within LinkedIn's 3,000-character limit. Check the opening in the composer; the fold varies. Use a few relevant, readable hashtags when useful, such as `#DeveloperExperience`.
   - Include the known article link in the post by default. Link placement is an experiment, not a guaranteed ranking rule. If the URL is unknown, mark it as needed rather than inventing one.

2. **X post**
   - Draft a concise single post within the standard 280-character limit. X counts a URL as 23 characters; use X's composer or a compatible weighted character counter to validate URLs, Unicode, and emoji. Longer posts require an eligible subscription, so use them only when requested and available.
   - Offer a thread when the material benefits from one or the writer requests it. If included, make each post understandable and keep each within the applicable limit. Include the known article URL in the single post and the thread's final post.
   - Include hashtags only when useful. For images, provide meaningful alt text describing what matters in context; suggest captions for video.

3. **Review social copy**
   - Present the platform versions for the writer's review, including any optional thread. Identify missing links or image details rather than fabricating them.

> **Checklist:** Platform-specific copy is reviewed, fits the applicable limits, includes the known URL, and has accessible descriptions for any proposed media.

---

## Phase 4 · Assemble & Deliver

1. **Create directory structure**
   - Confirm the target location with the writer (share `pwd` so they know where files will land).
   - Create the directory: `{blog-name}/posts/{YYYY-mm-dd}-{post-title}/`
     - `blog-name`: the blog's name, kebab-cased (e.g., `my-tech-blog`)
     - `YYYY-mm-dd`: today's date
     - `post-title`: the post title, kebab-cased (e.g., `why-onboarding-is-broken`)
   - Example: `my-tech-blog/posts/2026-04-01-why-onboarding-is-broken/`

2. **Write files**
   - `post.md` — the full blog post with YAML frontmatter
   - `post.html` - Convert the Markdown body to semantic HTML with readable, responsive inline styling. Include a descriptive `<title>` and description meta tag, and carry over author and date. Preserve the article content and use meaningful alt text for content images.
   - For the known, final public URL, add `<link rel="canonical">` and `og:url` using the clean URL without tracking parameters. Add `og:type`, `og:title`, and `og:description`, and X `twitter:card`, `twitter:title`, and `twitter:description` metadata. When a public preview image URL and description are supplied, include `og:image`, `og:image:alt`, `twitter:image`, and `twitter:image:alt`. Use `summary_large_image` only with a suitable image, otherwise use `summary`. Escape all HTML attribute values.
   - Never invent a canonical URL, image URL, image description, or author. Omit unknown URL and image tags and identify the missing details in the handoff. Note that CMS templates may own these tags, so publishers should avoid duplicates. The article must be publicly accessible and indexable for search and social crawlers; test the live preview after publication.
   - `social.md` — the social media copy, organized by platform:
     ```markdown
     # Social Media Copy

     ## LinkedIn
     {linkedin post}

     ## X (Twitter)

     ### Single Tweet
     {single tweet}

     ### Thread (optional)
     {thread, when requested or useful}
     ```

3. **Avoid overwrites**
   - If the directory already exists, confirm with the writer before overwriting. Offer to append a suffix (e.g., `-v2`) if they want to keep both versions.

4. **Publishing reminders**
   - Check the published page on mobile, confirm it can be indexed, and test the LinkedIn and X link previews. LinkedIn's documented link preview frame is 1.91:1 (1200 x 627 pixels). Supply descriptive alt text for images and captions for video.
   - Test posting times and link placement with the writer's own audience. Treat reach and timing advice as hypotheses, not guaranteed algorithm rules. Respond to relevant comments and share through a newsletter or RSS when appropriate.
   - If the writer uses analytics and supplies a final URL, offer separate UTM-tagged social links for LinkedIn and X using the writer's campaign naming conventions. Keep the canonical URL clean. Compare clicks, engaged visits, and the desired conversion as well as impressions; avoid asserting results without data.
   - Flag missing public URLs or preview imagery as manual steps and explain that supplying them enables canonical and social preview metadata. Do not imply the content has been published.

5. **Final summary**
   - Share the file paths for `post.md`, `post.html`, and `social.md`.
   - Offer to revise any section based on final feedback.
   - Suggest next steps: publish the post, schedule the social copy, or iterate further.

> **Checklist:** Deliverables are written without accidental overwrites, known metadata and accessible media descriptions are included, missing publishing details are identified, and the writer has the file paths and next steps.

---

## Reference Templates

### post.md
```markdown
---
title: "Why Developer Onboarding Is Broken"
date: 2026-04-01
author: Your Name
tags: [onboarding, engineering-culture, developer-experience]
description: Most onboarding programs dump information on new hires instead of building context. Here's a better approach.
---

# Why Developer Onboarding Is Broken

Your opening hook goes here — a story, a bold claim, or a question that makes the reader want to keep going.

## The Problem
...

## A Better Approach
...

## What I'd Do Differently
...

## Wrapping Up
A closing thought and call to action.
```

### social.md
```markdown
# Social Media Copy

## LinkedIn

Most developer onboarding is just a checklist of tools to install and docs to read.

But the real onboarding — understanding *why* things are built a certain way — takes months of osmosis.

What if we designed for that from day one?

Three ways to give new engineers context sooner:

1. Context beats documentation
2. Pair programming > Confluence pages
3. The first PR should ship on day one

Full post: [link]

#DeveloperExperience #Onboarding #EngineeringCulture

## X (Twitter)

### Single Tweet
Most onboarding is broken because it teaches tools, not context. What if new engineers shipped their first PR on day one? [link]

### Thread
1/ Most developer onboarding is broken.

Not because companies don't try — but because they optimize for information transfer instead of context building.

2/ The typical onboarding:
- Install these 14 tools
- Read these 8 docs
- Shadow someone for a week
- Good luck

The problem? None of this builds understanding of *why* things work the way they do.

3/ What works better:
- Ship a real (small) PR on day one
- Pair with someone who explains the *why*, not just the *how*
- Replace docs with guided exploration

4/ Full post with the details and what I'd do differently: [link]
```

### post.html
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Why Developer Onboarding Is Broken</title>
  <meta name="author" content="Your Name">
  <meta name="description" content="Most onboarding programs dump information on new hires instead of building context. Here's a better approach.">
  <meta name="keywords" content="onboarding, engineering-culture, developer-experience">
  <meta name="date" content="2026-04-01">
  <style>
    body {
      max-width: 680px;
      margin: 2rem auto;
      padding: 0 1rem;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      line-height: 1.7;
      color: #1a1a1a;
    }
    h1 { font-size: 2rem; margin-bottom: 0.25rem; }
    h2 { margin-top: 2rem; }
    .meta { color: #666; font-size: 0.9rem; margin-bottom: 2rem; }
    a { color: #0366d6; }
  </style>
</head>
<body>
  <article>
    <h1>Why Developer Onboarding Is Broken</h1>
    <p class="meta">By Your Name &middot; April 1, 2026</p>

    <p>Your opening hook goes here — a story, a bold claim, or a question that makes the reader want to keep going.</p>

    <h2>The Problem</h2>
    <p>...</p>

    <h2>A Better Approach</h2>
    <p>...</p>

    <h2>What I'd Do Differently</h2>
    <p>...</p>

    <h2>Wrapping Up</h2>
    <p>A closing thought and call to action.</p>
  </article>
</body>
</html>
```

Use these templates as starting points — adapt the structure and voice to match each writer's style and topic.

## Current platform references

Verify platform limits and guidance when applying this skill, since they can change.

- [Google Search Essentials](https://developers.google.com/search/docs/essentials) and [AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).
- [LinkedIn post limits](https://www.linkedin.com/help/linkedin/answer/a522483) and [link previews](https://www.linkedin.com/help/linkedin/answer/a525301).
- [X post types](https://help.x.com/en/using-x/types-of-posts), [link counting](https://help.x.com/en/using-x/how-to-post-a-link), and [image descriptions](https://help.x.com/en/using-x/write-image-descriptions).
