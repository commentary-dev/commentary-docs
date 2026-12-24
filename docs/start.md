---
title: Start with Commentary
description: Choose a first review, understand what works without sign-in, and get to a useful result.
slug: start
section: start
contentType: guide
published: true
updated: 2026-12-13
appBaselineSha: 17463bd5326b46af7b6c83c2b76f99fb6f406300
order: 1
---


Commentary helps people review agent work and record the human decision that moves it forward. Start with an existing artifact or respond to a request in [Inbox](use/inbox.md). When the work needs a deeper review, prepare the Guide, check the evidence, and ask an eligible person for the exact outcome.

## See the full workflow

1. [Walk through a Review](workflows/review-and-decide.md) using a public example. Read the rendered work, check the evidence, and see how a correction reaches approval.
2. [Build a Review Guide](workflows/build-a-review-guide.md) to give different reviewers a path through the same work.
3. [Set up a Review Profile](workflows/set-up-a-review-profile.md) to reuse questions, evidence requests, and acceptance criteria.
4. [Make a workspace Decision](workflows/make-a-workspace-decision.md) when a choice needs alternatives, a recorded human outcome, or dependent work.

## Choose your first review

| You have | Start here | Result |
| --- | --- | --- |
| A GitHub or Azure DevOps pull request | [Review a pull request](workflows/review-a-pull-request.md) | A rendered, file-aware review with comments attached to document content |
| A repository document or branch | [Review a branch document](workflows/review-a-branch-document.md) | A clean document view that can be shared before a PR exists |
| Local or generated text not in Git yet | [Review a local draft](workflows/review-a-local-draft.md) | A private review with immutable revisions and Commentary-native threads |
| A running web app | [Review a live preview](workflows/review-a-live-preview.md) | UI feedback tied to selected elements or captured screenshot regions |
| A need to collect structured answers | [Collect answers with a Form](workflows/collect-form-responses.md) | Validated responses attached to a versioned Form Contract |

## Open a public review without signing in

1. Open the [Commentary home page](https://commentary.dev/).
2. Paste a public GitHub pull request URL and select **Open review**.
3. Read in **Preview** and **Document** mode. Use **Raw** to inspect source or **Changes** to compare revisions.
4. Sign in only when you are ready to write, reply, resolve a thread, refresh private content, or submit a provider review.

Public GitHub pull requests support read-only viewing without an account. Private repositories and Azure DevOps require an authorized provider connection. Writing comments, replies, review submissions, and workspace creation also require sign-in.

![The Commentary home page intake field and Open review button](assets/homepage-intake.jpg)

## What to expect in a review

The rendered document is the main reading surface. A file navigator helps with multi-file changes; the comments pane holds conversations; comparison tools answer focused questions about changed content. You can switch between Preview and Raw without losing the selected revision or comparison.

Threads are anchored to semantic document blocks or selected text. On pull requests, new Commentary threads remain pending until you submit a review. Draft review threads stay in Commentary and do not publish to GitHub or Azure DevOps.

## Sign-in and access

OAuth is the normal sign-in path: GitHub App for GitHub access and Microsoft Entra for Azure DevOps. A personal access token is available as an advanced recovery path for restricted environments. See [choose a sign-in method](start/account-and-access.md).

After signing in, open **Workspace** to resume work or find Reviews. **Inbox** holds requests across workspaces. **Work** contains Projects, [Decisions](use/decisions.md), and Trackers. Open [Knowledge](use/knowledge.md) to explore connected guidance, or **Research & Forms** for studies and Forms.

## Explore safely

- Read the [public launch-readiness review](https://commentary.dev/review/github/commentary-dev/commentary-demo-reviews/pull/1?file=docs%2Flaunch-readiness.md), then follow the [PR walkthrough](workflows/review-a-pull-request.md).
- Try [draft review](workflows/review-a-local-draft.md) when content is not in Git yet.
- Use [Live Preview Reviews](workflows/review-a-live-preview.md) for a browser preview you own or are authorized to review.
- Browse [all task guides](use.md) or [end-to-end workflows](workflows/index.md).
