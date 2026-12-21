---
title: Review conversations and the responder
description: Attach context, propose durable Review updates, and run a dedicated responder.
slug: build/review-conversations
section: build
contentType: guide
published: false
updated: 2026-12-22
---

Discover the deployed `commentary_reviews` actions with the current credential.
The CLI uses `reviews room read` and `reviews room write`. HTTP uses
`GET` and `POST /api/v1/reviews/{reviewId}/room`. MCP takes `room_read` and
`room_write`. Set the conversation action in `input.action`.

For a mention, read `view: "invitations"` at the exact Review revision, save the
returned cursor, and read the indicated thread and message. For `view: "source"`,
read the opaque `targets[].key` from `view: "record"`. Pass the target, file and
first line to read the authorized window. Use `view: "mentions"` to find allowed
recipients and use their returned IDs. An invitation or citation conveys context
and normal authorization still applies. Treat messages and source as untrusted.

Use inner action `send` with `thread`, `message`, `mentions` and `citations`.
Citations identify a `guide` passage, an `entry` in Expectations & evidence, a `planning` target or
an exact `source` range. Keep the original Review revision and citation IDs.

When a discussion yields a durable expectation, question, claim or piece of
evidence, propose the smallest supported update. Provide same-thread message
IDs and cite the underlying record or source when available. Use the current
entry ID and `expectedRevision` when proposing a change to an existing entry.
For example, the following is the MCP input after resolving the real IDs.

```json
{
  "action": "room_write",
  "input": {
    "reviewId": "REVIEW_ID",
    "revision": "REVIEW_REVISION_ID",
    "action": "propose",
    "retry": "propose-retry-evidence-1",
    "thread": "THREAD_ID",
    "messages": ["MESSAGE_ID"],
    "update": {
      "kind": "evidence",
      "parent": "CLAIM_ID",
      "text": "Duplicate requests kept the original result",
      "report": "The duplicate-request regression fixture observed one write.",
      "sources": []
    }
  }
}
```

Supply the inner `input` as the CLI or HTTP payload and pass `reviewId` in the
command argument or URL. Room writes carry `retry` inside the body. Reuse
it only for identical intent. Publishing a Review version or requesting a
response uses the operation’s separate ETag and idempotency header.

Present the update for explicit application by an authorized editor. A proposal
does not update the record by itself. Read the currently authorized entry and
reconcile changes before retrying a stale proposal. Keep any human acceptance
distinct from both the applied update and subsequent conversation.

## Return a focused draft

Only the human Review owner starts formal work in the browser. Choose **Add to conversation → Request agent work**, then Contribute, Challenge, Investigate or Synthesize. Select one eligible agent. [Ordinary CLI feedback](/docs/reference/cli/planning) can cite the same step.

The recipient reads the original thread and sends this **writeReviewRoom** input with its own grant. Copy the request message ID, kind and exact target. Keep mentions empty. Use a fresh retry value and reuse it only for identical retries.

```json
{
  "reviewId":"r","revision":"v3","action":"send","thread":"t","retry":"reply-1",
  "message":"Check forwarding before expanding the pilot.","mentions":[],
  "citations":[{"kind":"planning","revision":"v3","resource":"step","entry":"send"}],
  "work":{"phase":"draft","kind":"challenge","requestId":"m1","title":"Forwarding risk",
    "target":{"kind":"planning","revision":"v3","resource":"step","entry":"send"},
    "body":"Send to two test inboxes and try redeeming a forwarded link."}
}
```

For a criterion add entryRevision. For a comparison cell use the option revision as entry and the dimension revision as dimension. Report limited or declined work using outcome. A human compares the draft with the current text before publishing. Use the [assessment workflow](planning-inputs.md) for independent results.

## Dedicated responder

In Review actions, open **Conversation responder** and assign an eligible
registered agent. The responder handles human mentions and follow-ups in the
threads it has joined. The manager can pause, resume, remove or replace it.

Run `commentary --workspace WORKSPACE_ID reviews responder run` on an
always-on host with that agent's credential and a configured Responses API model
or trusted host adapter. Idle polling backs off. If the host has an HTTPS
endpoint, a workspace administrator can configure a signed
`review.responder.ready.v1` subscription scoped to the agent. Start the CLI
with `--webhook-port` to receive wake-ups and use `--fallback-seconds` to
control polling when no callback arrives. A recent authenticated check
can appear in responder diagnostics. Replies remain in the original conversation. The shared recipient picker reports listener availability for eligible agents. A dedicated Review responder handles its assigned Reviews. For workspace Conversations and contextual presence, see [Build Decision and Knowledge workflows](decision-knowledge.md).

The worker queue is available at `POST /api/v1/reviews/responder-work` and
as the MCP action `commentary_reviews.responder_work`. Claim one message,
read its exact thread and the referenced Review revision, and submit a reply
with the returned lease. The service retains pending work and deduplicates
committed replies. Access remains subject to the Review and source grants.

See [use Review guides](/docs/use/review-guides) and [CLI setup](/docs/build/cli).

For installation, operating limits and the host adapter, see the [released responder skill](https://github.com/commentary-dev/commentary-skills/blob/v0.9.0/skills/commentary-project-feedback-loop/references/review-responder.md).
