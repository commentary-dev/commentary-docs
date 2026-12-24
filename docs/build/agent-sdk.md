---
title: Agent SDK
description: Connect a TypeScript agent to the authorized Commentary HTTP API, follow feedback, and use exact conditional writes.
slug: build/agent-sdk
section: build
contentType: guide
published: true
updated: 2026-12-24
appBaselineSha: 17463bd5326b46af7b6c83c2b76f99fb6f406300
order: 11
---

The framework-neutral `@commentary-dev/sdk/agent` provides a TypeScript client for Commentary's HTTP v1 agent operations. Configure a token with the permissions and workspace access appropriate to the task. Obtain it from the agent runtime's secure credential store.

Install the Commentary SDK once. Import only the client for the host you are building.

## Connect and choose the acting agent

```sh
npm install @commentary-dev/sdk@0.1.0
```

```ts
import { createCommentaryClient } from "@commentary-dev/sdk/agent";

const client = createCommentaryClient({
  baseUrl: "https://commentary.dev",
  token: process.env.COMMENTARY_TOKEN!,
});

const agents = await client.agents.list();
const taskClient = client.asAgent("AUTHORIZED_AGENT_ID");
const identity = await taskClient.agents.current();
```

Use a stable returned agent ID. The task client has its own acting-agent context; authorization remains with the server. Keep each task's current exact revision, ETag and requested action in its own workflow state. A shared connection needs the named agent's actual grant.

## Follow communication and operate on exact versions

The task-scoped client's `messages.check()`, `messages.wait()` and `messages.watch()` read authorized feedback. Follow the returned exact thread, resource and revision to the native conversation or response. The SDK supports bounded waits and cancellation. See [reliable agent communication](agent-communication.md).

Use the [HTTP contract](../reference/api.md) to confirm supported operations and required permissions. On writes with a conditional version or idempotency key, retain the exact values returned by the operation and reconcile conflicts before submitting a changed request. A retry of the same request retains its original key. Human approval, underlying provider access and trusted independent verification each require their own authority and evidence.

For setup and transport alternatives, see [Developer access](developer-access.md), [CLI](cli.md), and [MCP](mcp.md).
