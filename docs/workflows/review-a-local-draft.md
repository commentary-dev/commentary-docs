---
title: Review and revise local draft content
description: Create a hosted review from local files, work through comments, and sync a new immutable revision.
slug: workflows/review-a-local-draft
section: workflows
contentType: workflow
published: true
updated: 2026-12-20
appBaselineSha: 94e51feebfd018a10906b904c0c3ed190c18e9a7
order: 4
---


Use a Draft Review when the content is local, generated, or not ready for a repository branch. The files remain yours to edit; Commentary hosts immutable snapshots and app-native discussion.

## Create the review

1. Sign in and choose **Open review → Draft review** in the destination workspace.
2. Choose **Paste** for a short artifact or **Upload** for files. Supported text includes Markdown, MDX, HTML, and plain text; supported visual artifacts include images, SVG, and Mermaid source.
3. Add a title, inspect the detected format, and choose **Create review**.
4. Optionally attach a GitHub base when the draft relates to an existing file, branch, or commit. This records comparison context only; it does not create or write to a Git branch.

## Review and revise

1. Read the current revision in Preview. Use Raw for source details.
2. Signed-in reviewers can create threads on semantic blocks or selected text, reply, and resolve discussions.
3. Edit the local source using the review comments as guidance.
4. Open the draft and choose **Upload new revision**, or use the CLI below. Upload only changed files if useful: omitted files carry forward into the new immutable revision.
5. Re-read the current revision. Earlier revisions remain available but cannot receive new comments.

![The fictional customer release memo in a public read-only Draft Review](../assets/draft-review-reader.jpg)

```bash
npx @commentary-dev/cli@0.7.0 review ./docs/spec.md --title "Product spec"
npx @commentary-dev/cli@0.7.0 sync --message "Address review comments"
npx @commentary-dev/cli@0.7.0 comments --format markdown --open
```

Example artifact: `docs/spec.md` has a “Data retention” section and a reviewer asks for the deletion window and affected stores. After editing locally and syncing, the review shows the new current revision while the previous revision stays readable. The original thread remains available at its semantic anchor for follow-up.

The CLI requires Node.js 22 or newer. These commands use the published `@commentary-dev/cli@0.7.0`. See [CLI setup](../build/cli-draft-reviews.md).

## Close the loop

When reviewers agree the text is ready, pull or download the reviewed content if Commentary is the desired source, then commit and push through your own Git credentials. Draft review does not create a branch, commit, pull request, or provider review comment.

Expected result: reviewers share a link to the same draft, comments remain in Commentary, and each edit creates a traceable immutable revision. If the first upload fails, check file type and size, then retry the upload; API and agent clients must send literal file content and cannot ask Commentary to read a local path.

Next: [reach a human decision](reach-a-human-decision.md) or [share the draft](../use/draft-reviews.md).

For an implementation plan that needs several reviewers, [build a Review Guide](build-a-review-guide.md) and [apply a Review Profile](set-up-a-review-profile.md).
