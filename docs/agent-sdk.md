# TypeScript Agent SDK

`@commentary-dev/agent-sdk` is the thin TypeScript transport client for Commentary's shipped HTTP v1 agent resources. The package is Core/free preview under `api.agent_sdk`; importing it never bypasses server licensing, scopes, workspace access, Resource checks, or human approval.

## Install and create a client

Install a reviewed SDK package artifact for the deployed app.

```bash
npm install ./commentary-dev-agent-sdk-0.4.0.tgz
```

```ts
import { createCommentaryClient } from "@commentary-dev/agent-sdk";

const commentary = createCommentaryClient({
  baseUrl: "https://commentary.dev",
  token: process.env.COMMENTARY_TOKEN,
});

const created = await commentary.interactions.create(
  {
    resource: { type: "draft_review", id: "draft-1" },
    content: { title: "Review the release note" },
    interactionType: "request",
  },
  { idempotencyKey: crypto.randomUUID(), correlationId: crypto.randomUUID() },
);
```

Replace `draft-1` with an existing authorized Draft review ID. The token needs `commentary.interactions.create` and access to that Resource.

## Use a shared connection

With the SDK 0.3.0 or newer, call `commentary.agents.list()` to discover allowed
agents, then `commentary.asAgent(agentId)` to create an independent task client.
Call `taskClient.agents.current()` to confirm the identity. Each task client
sends `X-Commentary-Agent-Id` without changing the original client or its
credential. A task client can use `agents.create` with an idempotency key when
its agent has explicit delegation permission.

The client covers Interaction list/create/get/update/cancel/revision and browser-session feedback, Decision read/wait, Fulfillment read/report, public review-participant agent registration, webhook subscriptions and authorized delivery diagnostics, health, and OpenAPI capability discovery. It adds transport mechanics only: bearer headers, base URLs, correlation and idempotency, ETags, cursor iteration, bounded polling and cancellation, stable errors, and shallow runtime response validation.

## Pagination, waits, and cancellation

The registered agent communication feed uses the same task-scoped client and credential.

```ts
const agent = commentary.asAgent("agt_release");
await agent.messages.follow({ kind: "decisions", resourceId: "case-id" });
const feedback = await agent.messages.wait({ kind: "decision_pass", resourceId: "pass-id" }, {
  timeoutMs: 60_000,
  signal: AbortSignal.timeout(60_000),
});
```

Each message points to its native resource and source context. Use the original workflow to respond, and acknowledge informational deliveries after processing. A fresh check recovers pending communication after a restart.

```ts
for await (const page of commentary.interactions.pages(
  { limit: 50 },
  { maxPages: 10 },
)) {
  for (const interaction of page.data) console.log(interaction);
}

const receipt = await commentary.decisions.wait(created.data.data.id, {}, {
  timeoutMs: 60_000,
  intervalMs: 1_000,
  signal: AbortSignal.timeout(60_000),
});
```

Decision server waits are capped at ten seconds per request; the SDK repeats them only inside the caller's total timeout and abort boundary. Pagination stops at `maxPages` (100 by default). `CommentaryError` exposes stable `code`, HTTP `status`, request/correlation ids, and a `retryable` hint. `CommentaryTimeoutError` identifies bounded timeouts.

## Operations and safe diagnostics

Use `client.operations.health()` for the existing shallow/deep health surface and `client.operations.capabilities()` to compare the SDK operation manifest with the deployed OpenAPI document. Webhook delivery inspection uses the existing owner/admin-authorized redacted diagnostics. Replay reports/requeues delivery state only; it cannot approve or execute an Interaction.

An optional `debug(event)` callback receives request method/path, status, bounded poll counters, and correlation ids. Authorization, cookies, credentials, tokens, secrets, bodies, payloads, and evidence are redacted. The SDK never persists credentials.

## Runtimes and browser safety

The dependency-free ESM package supports Node.js 20+ and current evergreen browsers with standards-compatible Fetch, Headers, AbortController, and Web Crypto APIs. Compatible edge runtimes are best effort. It has no Node-only runtime imports and declares `sideEffects: false` for tree-shaking.

Never put a long-lived bearer token in a public browser bundle. Human feedback uses a signed-in browser session with `credentials: "include"`, because the server intentionally keeps that operation human-only.

## Compatibility and deprecation

Stable HTTP endpoints use explicit major paths such as `/api/v1`. Within a major, Commentary permits additive optional fields and operations but does not remove operations, make optional fields required, narrow accepted schemas, or repurpose stable errors, tools, webhooks, cursors, idempotency, or ETag semantics.

Deprecated operations receive at least 12 months' public notice and at least two minor SDK releases, whichever is longer. Notice appears in OpenAPI, release notes, docs, and deprecation/sunset response headers where practical. Breaking changes require a new major path with an overlap window. Security or legal emergencies may shorten the window with a documented reason and migration path.

The package artifact is built and tested against the committed OpenAPI contract, inspected with `npm pack`, and installed by an isolated smoke consumer before the manual provenance-enabled publication step. Publication credentials remain a release responsibility.

## Projects domain groups in 0.2.0

The tested 0.2.0 candidate adds projects, trackers, reviewPackages, projectReviews, sourceSnapshots and evidence: 158 domain operations use canonical HTTP handlers. Each takes one typed input with path identities and transport options; writes declare exact ETag/retry requirements. Literal uploads and attachment bytes are supported; filesystem collection/watch stays CLI-only. Existing 0.1.0 methods remain additive-compatible. See [runnable example](projects-quickstarts.md), [operation matrix](api/agent-capability-matrix.md) and [capability/migration recovery](projects-compatibility.md). Registry publication remains separately owned; never embed bearer credentials in a renderer.
