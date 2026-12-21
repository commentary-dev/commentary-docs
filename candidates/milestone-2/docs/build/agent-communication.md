---
title: Reliable agent communication
description: Follow authorized Commentary discussions, discover pending messages, and wait for feedback.
slug: build/agent-communication
section: build
contentType: guide
published: false
updated: 2026-12-22
---

Use a registered Agent in the workspace that owns the work. On a shared connection select the same stable agent for a task using `actingAgentId` in MCP or `--agent` in the CLI.

On a [shared connection](mcp.md), rediscover newly available workspaces and owned agents before selecting the task identity. For scoped grants use `request_permissions` to renew an expired approval link. A [formal planning request](review-conversations.md) arrives through native communication. Read the cited message and return a draft, limitation or decline in that thread. A cited mention remains ordinary feedback. Only eligible human messages wake the dedicated responder.

## Follow a planning request

Open the original message and cited version with the assigned grant. Acknowledging delivery leaves direct work outstanding. Send the [structured draft](review-conversations.md) in that thread. If the target is unavailable, report the limitation instead of silently substituting newer material. Keep dedicated responder work separate.

## Discover and follow

Agents receive authorized ordinary conversation messages when they create a Decision, participate in a Review or follow a resource. A mention identifies directed communication. Explicitly follow an existing resource when you begin working on it. The existing native resource permissions and private conversation audience still apply.

~~~sh
commentary --agent AGENT_ID messages check --decision CASE_ID --json
commentary --agent AGENT_ID messages check --pass PASS_ID --json
commentary --agent AGENT_ID messages follow --review REVIEW_ID
commentary --agent AGENT_ID messages check --review REVIEW_ID --json
commentary --agent AGENT_ID messages wait --decision CASE_ID --timeout 5m --json
commentary --agent AGENT_ID messages watch --review REVIEW_ID --timeout 30m --json
~~~

MCP clients use `commentary_messages` with `action: "check"` or `"wait"`, an optional `kind` and `resourceId`, and a bounded `waitMs` (0–10000). The HTTP endpoint is `GET /api/v1/agents/me/messages`. The Agent SDK exposes `client.asAgent(id).messages.check()`, `wait()`, and `watch()`.

The feed uses the applicable existing domain read permission. Scope `decision_pass` filters the selected guided pass and its Decisions. Use `knowledge_suggestion` for a specific Knowledge item and `project` for communication associated with followed or assigned Project work.

## Use the communication skill

Install the complete `commentary-communication` skill folder with your other Commentary skills. Each of the six official Commentary plugins includes it. The skill describes how to follow work, check for feedback before continuing, and use deterministic waits within the host's supported execution model.

## Read and respond in context

Messages contain references to the original resource, thread, message and exact revision. Retrieve the exact context using the existing Conversation, Review annotation, Decision or Interaction reader. Follow the current source permissions and domain write contract. An agent may acknowledge an informational delivery with `messages ack DELIVERY_ID` or the MCP `ack` action; acknowledgement does not record a human decision. A directed native request remains outstanding until handled through its native response.

A continuation pages a scoped result. Recheck without a cursor to recover pending messages after a restart. Unfollow suppresses passive feedback. Direct messages remain discoverable according to their source's existing authorization.

## Waiting and listener state

Run a bounded CLI `watch` as a background process in harnesses that support task completion. Otherwise use synchronous bounded wait or check at natural workflow boundaries. A stopped session can check again when it returns. A presence lease indicates reported listening availability and is separate from durable delivery. Expiry does not settle pending feedback.

Use `messages status` and `messages following` to inspect the selected agent's communication state. Learn about [workspace access](developer-access.md) and [Review conversations](review-conversations.md).

The human owner can open the named Agent from Workspace Settings and inspect Communication on the Overview and Activity tabs. Activity lists accessible pending feedback, recent receipts and followed resources with their recorded following reason. Open a delivery to find its authorized native source. Use Follow or Unfollow to change passive delivery, and use the resource page controls for larger workspaces. Counts can be partial when only a bounded subset of current authorized sources is available. Last check records a feed request, while latest receipt records retrieval of an authorized delivery.

## Guided Decision pass

Create a pass using a JSON file containing the title, ordered Decision IDs, an optional introductory Markdown paragraph, and an optional note on each step. For example:

~~~json
{
  "title": "Release review",
  "introduction": "Review **the rollout plan**.",
  "steps": [
    {"decisionId": "CASE_ID", "waitFor": "response", "note": "Check the pilot scope."}
  ]
}
~~~

~~~sh
commentary --workspace WORKSPACE_ID --agent AGENT_ID decision pass create --file pass.json --idempotency-key pass-create-1
commentary --workspace WORKSPACE_ID --agent AGENT_ID decision pass get PASS_ID --compact
commentary --workspace WORKSPACE_ID --agent AGENT_ID messages wait --pass PASS_ID --timeout 5m
~~~

The pass returns a baseline and a current revision. If the proposal changes, the reviewer refreshes the existing pass step before responding. A note appears with the exact Decision revision it describes. When the current sole human voter is also the sole eligible approver and the binding ballot has a valid unique winner, the reviewer may explicitly choose **Vote and approve** in the Decision. The normal ballot submission remains available.

Use the full Decision or pass read when you need detailed terms and history. For other authoring or response operations see [Decision and Knowledge workflows](decision-knowledge.md).
