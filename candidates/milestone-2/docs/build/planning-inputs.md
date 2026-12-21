---
title: Publish and inspect a planning Review
description: Use exact Review inputs to publish a plan, compare options, request assessment and read delivery coverage.
slug: build/planning-inputs
section: build
contentType: tutorial
published: false
updated: 2026-12-22
---

These are operation inputs for the [Review API](review-api-workflows.md). Replace example IDs and digests with returned values. For HTTP, put path parameters in the URL, encode structured GET parameters as JSON and send remaining write fields as the body. Check each operation for scopes and headers. For MCP, use the corresponding tool’s action and put the operation fields in `input`.

## Create the invitation pilot

Use a fresh Idempotency-Key for **createReview**. Keep the resulting private Draft, Review ID, revision and ETag together.

```json
{"workspaceId":"w","title":"Invitations","planningNarrative":"Invite ten recipients without exposing their addresses."}
```

Read that version with **getReview**. Copy its actual targets and retain the native source. Use **reviseReview** with If-Match and a new Idempotency-Key. This example assumes a Draft target. Replace the sample hash with the exact manifest value.

```json
{
  "reviewId":"r",
  "targets":[{"resource":{"type":"draft_review","id":"draft"},"revisionId":"draft-1","sha256":"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"}],
  "intent":{"narrative":"Invite ten people","constraints":[{"id":"privacy","text":"Hide other addresses"}]},
  "plan":{"title":"Pilot","narrative":"Test two inboxes first","steps":[{"id":"send","title":"Send","description":"Send individual invitations"}]}
}
```

Preserve the step ID when moving it. On revision supply the selected plan predecessor and a reason. Reject circular dependencies. Assigning a step grants no access. Pin requirements by reviewVersionId, id, revisionId and sha256, and Decisions by id, revision and version. Keep stable Intent entry IDs and supply the previous Intent revision when changing their text. Read both versions before reconciling a stale write. Retry a lost response with identical body, key and conditional headers.

## Establish the criteria

Run **previewReviewExpectations** on the resulting version. This first application assumes no earlier local criteria and an authorized published Privacy Profile.

```json
{"reviewId":"r","revisionId":"v2","planning":true,"items":[{"kind":"criterion","text":"Send ten invitations","method":"Count the redacted receipts"}],"profileVersions":[{"profileId":"privacy","versionId":"pv"}]}
```

For **saveReviewExpectations**, include the returned previewSha256, current ETag and a fresh key. On later edits resubmit complete retained definitions with priorId, name optional withdrawals with reasons and preserve Profile lineage across upgrades. After material changes supply priorReviewVersionId for the last publication with expectations. Preview again when policy changes. Link [saved content](guided-reviews.md) in the Guide before requesting agreement.

## Compare without overwriting the Guide

A participant with write access can contribute with **publishReviewComparison** and a fresh key.

```json
{"reviewId":"r","content":{"kind":"alternative","title":"Single-use link","summary":"Verify the invited address on redemption."}}
```

The organizer defines the shared question with **publishReviewComparison**.

```json
{"reviewId":"r","content":{"kind":"dimension","name":"Privacy"}}
```

A reviewer supplies both returned pins to **publishReviewComparison**. Evidence and option material use the original Review version and exact manifest target key.

```json
{
  "reviewId":"r",
  "content":{
    "kind":"evaluation",
    "option":{"kind":"alternative","reviewId":"r","id":"a","revisionId":"a1","sha256":"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"},
    "dimension":{"kind":"dimension","reviewId":"r","id":"d","revisionId":"d1","sha256":"bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"},
    "conclusion":"Concern","rationale":"The spec leaves forwarded links untested."
  }
}
```

Read **getReviewComparison** with revisionIds for saved options. For discovery pass next as after, adding historyId for one contribution. Authors revise with previous and reason. A synthesis uses two to six distinct input pins. Organizers publish the selected pins alongside retained Intent and Plan in the next Review. An unavailable original must stay unavailable.

## Deliver against the agreed version

Assume v3 is agreed. Supply the new targets and baseline to **reviseReview**. Use the current ETag and a distinct key.

```json
{"reviewId":"r","deliveryBaselineRevisionId":"v3","targets":[{"resource":{"type":"draft_review","id":"draft"},"revisionId":"draft-2","sha256":"bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"}]}
```

Read the returned delivery (here v4) with **getReview**.

```json
{"reviewId":"r","revisionId":"v4","includeIntent":true,"includePlan":true,"coverage":{"baselineRevisionId":"v3","profileVersionId":"pv","offset":0,"limit":20}}
```

Follow nextOffset until null with the same pair and filters. Omit profileVersionId and restart at zero for the full authorized record. Inspect the partial flag, both manifest digests and original and delivered requirement pins. A missing delivered pin leaves the original unresolved.

## Ask for an independent check

Choose an eligible reviewer from the assessment candidates. Use the current delivery ETag and a fresh key with **requestReviewAgentAssessment**.

```json
{"reviewId":"r","revisionId":"v4","assignedAgentId":"agt_critic","selection":{"baselineRevisionId":"v3","profileVersionId":"pv","bindingId":"explicit:pv","criterionIds":["visibility"]}}
```

Use actual baseline item IDs and the applied binding. Omit both Profile fields for a cross-Profile selection. The assigned reviewer claims the run, maintains its lease and submits against the run ETag. Include one coverage result per selected ID (covered, failed, inconclusive or missing), exact checked revisions and limitations. Link each failure to a finding with affected material, criterion IDs and requested remediation. Only complete coverage can support a satisfactory result. [Reassess corrections](../workflows/verify-a-delivery.md) with the later result and latest correction response IDs.
