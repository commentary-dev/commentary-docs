---
title: Build guided Reviews
description: Author exact source links, reading paths, and evidence references in Markdown.
slug: build/guided-reviews
section: build
contentType: guide
published: false
updated: 2026-12-22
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
The product owns reading navigation, source inspection, feedback and Decisions.

Expectations & evidence is the complete review record. Write expectations and
review questions there, attach supported claims and evidence, and disclose what
was observed, reported or remains unresolved. A guide may surface a subset.
Use a published Review Profile version when it captures a stakeholder’s review
criteria. A Profile or reading path does not change anyone’s access.

Use Conversations for shared discussion and attach exact guide passages, record
entries, or source ranges. Use native comments for feedback that belongs on a
file or document. Request formal feedback or an exact human Decision through the
Review’s response request, optionally directing the recipient to a reading path.
Keep the returned revision, source digest, and response scope. Reconcile missing
or revoked sources with the author and preserve the original references.

For a complete authoring and reviewer walkthrough, see [Build a Review Guide](../workflows/build-a-review-guide.md). See [use Review guides](/docs/use/review-guides) and [CLI setup](/docs/build/cli).

## Place saved planning content

Use this Guide source after [publishing the plan](planning-inputs.md). Substitute the exact applied version and binding as a pair. Both readers see the same section. The Product path needs no Profile.

```markdown
<!-- commentary-review-guide:v1 -->

Review the invitation boundary.

<ReviewPath id="privacy" title="Privacy" sections="access" profileVersion="pv" binding="explicit:pv" />
<ReviewPath id="product" title="Product" sections="access" />

## Access control {#access}

<ReviewIntent />

<ReviewPlan />
```

Use `<ReviewPlan steps="send" />` to show just the saved send step in plan order. Place `<ReviewExpectation id="REQUIREMENT_REVISION_ID" />` on its own line using the exact requirement revision or the frozen question ID. Use a section named `alternatives` for comparison. Unresolved placements need correction before publication. Keep old citations attached to their original version.
