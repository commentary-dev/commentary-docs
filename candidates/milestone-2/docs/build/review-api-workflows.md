---
title: Automate exact Review workflows
description: Create Reviews, publish guides, request exact responses, and read
  the priority Inbox.
slug: build/review-api-workflows
section: build
contentType: guide
published: false
updated: 2026-12-22
---

Select the explicitly granted workspace. Discover available operations through
`GET /api/v1/reviews/capabilities`, MCP `commentary_reviews.capabilities`, or
`commentary --workspace "$WORKSPACE" --json reviews capabilities`. Review,
profile, source and Interaction permissions are checked independently. Use
the [canonical catalog](../reference/project-agent-contracts.md) for required scopes and
schemas. Always use IDs returned by the server.

## Publish a planning Review

Follow the [operation inputs](planning-inputs.md) to create a private Draft or add Intent and a plan to existing targets. Read by explicit revisionId. Use previousRevisionId to recover earlier terms. Review access, original material permission and registered agent grants must still hold on every retry.

## Publish or revise a guide

Send `workspaceId`, `title`, `purposeMarkdown` and exact `targets` to
`POST /api/v1/reviews`. Use `commentary_reviews.create` for MCP or
`commentary --workspace "$WORKSPACE" --json reviews create --file review.json --idempotency-key create-1`.
An exact `targets` entry contains a typed `resource`, `revisionId`, and
`sha256`. For a native subject, resolve its exact original artifact first.

Publish a new immutable version at `POST /api/v1/reviews/{reviewId}/versions`,
MCP action `publish`, or `commentary reviews publish "$REVIEW" --file revision.json --etag "$ETAG" --idempotency-key publish-2`.
Send the exact target set and any updated guide or expectations. Keep the
returned `revisionId`, `manifestSha256`, strong ETag, and expectations reference.
Reuse the idempotency key only for an identical write. Refetch and reconcile
before changing a stale write. Preserve historical links.

## Inspect and discuss

`GET /api/v1/reviews/{reviewId}/room?revision=REVISION&view=record` retrieves
Expectations & evidence. The matching MCP and CLI calls are below.

```json
{"action":"room_read","input":{"reviewId":"REVIEW","revision":"REVISION","view":"record"}}
```

```sh
commentary --json reviews room read "$REVIEW" --revision "$REVISION" --view record
commentary --json reviews room read "$REVIEW" --revision "$REVISION" --view source --target "$TARGET" --file src/retry.ts --first 17
```

Open thread pages or [send and propose an update](review-conversations.md) with
the exact Review revision. Report reads need the entry and `evidenceRevision`.
Source reads use only the material key from the record and keep current source
authorization. The source reader supports bounded file and line pages.

For a [focused contribution or challenge](review-conversations.md), use `requestReviewPlanningWork` at `POST /api/v1/reviews/{reviewId}/room/requests`. This sends native conversation work. Use the separate response flow below for exact feedback or human acceptance.

## Request a response

Send the exact target, question, eligible recipients, `responseKind`, and
optional `guidePath` and `guideSection` to `POST /api/v1/reviews/{reviewId}/response-requests`.
The MCP action is `request`. In the CLI use
`commentary reviews request "$REVIEW" --file request.json --etag "$ETAG" --idempotency-key request-1`.
Use `feedback` for a feedback request or `exact_response` for an explicit
response to an exact Review target. The exact target includes the Review version,
manifest digest and expectations binding, when present. Hand the returned
`responseHref` to the eligible reviewer. Agents may request and read responses.
Humans record Decisions using their authenticated browser.

## Current Inbox requests

An actionable direct request must offer a usable response or a destination the
recipient can use. An informational update can omit actions. Put actions that
are alternatives for the same decision under one revision-local
`payload.responseAlternatives` key. Keep independent requests separate. Use
`payload.answerType` with `number` or `date` when an Answer should collect a
single value. A clarification leaves the original decision open. Changed terms
need a new revision and response.

An authorized sender can remind the recipient about an unchanged pending direct
request once in 24 hours. Refetch the request for its current revision and ETag.
Reminding retains the post and respects the recipient’s attention settings.

```sh
commentary --json interaction remind "$INTERACTION" "$REVISION" --etag "$ETAG" --idempotency-key remind-1
```

HTTP uses `PATCH /api/v1/interactions/{interactionId}` with the same conditional
headers and a body such as `{"remind":true,"revisionId":"REVISION"}`. MCP uses
`interaction.remind` with `handle`, `revisionId`, `expectedVersion`, and
`idempotencyKey`. Decision receipts remain tied to the exact offered action,
recipient and revision.

See [use Review guides](/docs/use/review-guides) and [CLI setup](/docs/build/cli).
