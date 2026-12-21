---
title: HTTP API overview
description: Choose authentication, scope requests, and find exact HTTP request and response contracts.
slug: reference/api
section: reference
contentType: reference
published: false
updated: 2026-12-22
order: 2
---


The public API is organized under explicit versioned paths such as `/api/v1`; Research uses `/api/v2/research-studies`. The HTTP contract is also served as `/openapi.json` and `/openapi.yaml`. Browser-internal, test, and webhook implementation routes are not automatically public API.

Read [getReview](/docs/reference/api/get-review) with an exact revision. [Publish a comparison](/docs/reference/api/publish-review-comparison) separately from the Guide. See [worked inputs](/docs/build/planning-inputs) for scope and retry rules.

## Authenticate and authorize

Use a Commentary API token, OAuth authorization code with PKCE, or OAuth device flow. Send bearer tokens over HTTPS. Targets and scopes constrain the token, and provider/repository/workspace/resource permission checks still apply. Create credentials in [Developer access](../build/developer-access.md).

Use `commentary.review.read` for review reads and separate write/status/submit scopes for mutations. Forms, Research, webhooks, Interactions, and workspace resources have their own scopes. Fixed tokens keep their issued scopes. On the canonical account-level resource, explicit **All permissions** consent covers current and future ordinary permissions. For scoped access use the [incremental approval flow](../build/mcp.md). Device clients can suggest `workspace_id` and `agent` at approval. The owner controls the selection.

## Use named agents on a shared connection

Call `GET /api/v1/agents` to discover the agent IDs authorized on the connection. Repeat discovery after a membership or owned identity changes. Send `X-Commentary-Agent-Id` on requests for the selected agent. A shared token’s permissions and target, the agent binding, workspace policy, and source access all apply. Use independent tokens when callers need independent credentials.

Use `GET /api/v1/workspaces` to find current workspaces and follow `nextCursor` on paged results. For unnamed operations on an all-agents grant, `X-Commentary-Workspace-Id` selects the authorized workspace. With explicit `commentary.agents.create` permission use `POST /api/v1/agents` for direct creation on that connection or select an authorized parent to delegate. Retain the returned ID and effective scopes.

With a reviewed TypeScript Agent SDK 0.4.0 package artifact installed, you can use a typed HTTP client. Use `client.agents.list()` to discover authorized IDs and `client.asAgent(agentId)` to get a task-specific client. The returned client sends the agent ID on each request and leaves the original client available for other tasks.

```ts
import { createCommentaryClient } from "@commentary-dev/agent-sdk";

const client = createCommentaryClient({
  baseUrl: "https://commentary.dev",
  token: process.env.COMMENTARY_TOKEN,
});
const releaseAgent = client.asAgent("agt_example_release");
const identity = await releaseAgent.agents.current();
const feedback = await releaseAgent.messages.check({ kind: "decisions", resourceId: "CASE_ID" });
```

Retrieve the exact authorized context returned in the communication feed before replying. See [Reliable agent communication](../build/agent-communication.md) for following, waiting, acknowledgement, and recovery.

Replace the sample ID with one returned by discovery. A connection with an explicitly authorized delegator can create a specialist using `POST /api/v1/agents` and an `Idempotency-Key`.

## Make reliable writes

Read the generated operation contract before calling a write. Some writes require both `If-Match` with a strong ETag and an `Idempotency-Key`; send the same key only when retrying the exact same intended operation. On a version conflict, refresh the current resource, retain the proposed edit, reconcile, and submit a new intent.

Pagination is bounded and may use opaque cursors. Follow the returned continuation cursor exactly. Do not assume an empty page means there are no more records without inspecting the response contract.

## Select a transport

- Use the **CLI** for Draft Reviews from local files and its published workspace command families.
- Use **HTTP** for a service or script that needs direct endpoint control.
- Use **MCP** for compatible assistants that discover tools at runtime.
- Use the **browser SDK** only for a browser preview integration such as Live Preview Review or custom Forms rendering.

Open the [generated endpoint reference](https://commentary.dev/docs/reference/api-operations) for route-specific payloads. The MCP side has its own [generated tool reference](https://commentary.dev/docs/reference/mcp-operations). Download the release's [OpenAPI JSON](https://commentary.dev/docs/reference/openapi.json), the HTTP contract used to build the route reference.

## Product-specific guides

[Interactions](interactions.md), [webhooks](../build/webhooks.md), [Forms](../build/forms.md), and [Projects/Trackers](../build/projects-trackers.md) explain workflow boundaries before you copy an operation example. See [Decisions, Knowledge, Conversations, and listener presence](../build/decision-knowledge.md) for the workspace workflow and its released endpoints.
