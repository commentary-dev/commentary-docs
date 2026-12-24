---
title: Build guided Reviews
description: Author exact source links, reading paths, and evidence references in Markdown.
slug: build/guided-reviews
section: build
contentType: guide
published: true
updated: 2026-12-24
appBaselineSha: 17463bd5326b46af7b6c83c2b76f99fb6f406300
---

Put the story in one Review’s `purposeMarkdown` and pin the material by resource,
revision and SHA-256. Add a path for each distinct job a reviewer needs to do.
Paths may share sections. Give each path a descriptive subtitle of at most 72
characters. Prefer the reviewer’s goal over a page count.

```markdown
<!-- commentary-review-guide:v1 -->

Check that a duplicate request returns the original result.

<ReviewPath id="security" title="Security" subtitle="Check the workspace boundary and audit trail." sections="boundary,audit" />
<ReviewPath id="engineering" title="Engineering" subtitle="Inspect retry handling and the regression test." sections="retry,audit" />

## Workspace boundary {#boundary}

Explain why the workspace match is checked before writing.

## Retry behavior {#retry}

[Inspect the retry guard](review-material:draft_review/DRAFT_ID/DRAFT_REVISION?file=src%2Fretry.ts&line=17&end=22&surface=code)

## Observed behavior {#audit}

Summarize what the regression test observed and link back to [the boundary](review-section:boundary).

<ReviewEvidence id="REQUIREMENT_REVISION_ID" />
```

Replace the example with authorized exact identifiers. The evidence marker goes
on its own line in a named section. Use the exact requirement revision returned
for the Review. You can first create the Review and its expectations, then
publish its authored guide once those identifiers are available. Keep section
IDs stable. Use Markdown for the narrative and Mermaid where a diagram helps.
The Guide is a presentation of the proposal, with authored narrative, plan, options and recorded evidence. The review reader follows a path through shared sections. Enter Edit to prepare or correct the presentation. A reviewer acts in the linked Decision, Tracker, source reader, Form or native response task.

Expectations & evidence is the complete review record. Write expectations and
open questions there, attach supported claims and evidence, and disclose what
was observed, reported or remains unresolved. A guide may surface a subset.
Use a published Review Profile version when it captures a stakeholder’s review
criteria. A Profile or reading path does not change anyone’s access.

Use Conversations for shared discussion and attach exact guide passages, record
entries, or source ranges. Use native comments for feedback that belongs on a
file or document. Request formal feedback or an exact human Decision through the
Review’s response request, optionally directing the recipient to a reading path.
Keep the returned revision, source digest, and response scope. Reconcile missing
or revoked sources with the author and preserve the original references.

Use an [isolated interactive component](review-components.md) when an authored visualization adds meaningful clarity. Keep its written summary available at all times.

For a proposal that will be delivered later, publish the stable intent, plan steps and acceptance criteria, retain the selected planning baseline, and link execution to a Tracker when useful. [Verify delivery against that plan](../workflows/verify-a-delivery.md) with attributed evidence and a scoped native response.

For a complete authoring and reviewer walkthrough, see [Build a Review Guide](../workflows/build-a-review-guide.md). See [use Review guides](/docs/use/review-guides) and [CLI setup](/docs/build/cli).
