---
title: MCP reference overview
description: Understand MCP version negotiation, deployed tool discovery, authentication, and the exact generated tool schemas.
slug: reference/mcp
section: reference
contentType: reference
published: false
updated: 2026-12-22
order: 3
---


Commentary's MCP endpoint is `/mcp`. All tool listing and calls require bearer authentication, including discovery. Current deployments support MCP `2026-07-28`; retained clients can use JSON-RPC initialization where supported. Follow the server's negotiated protocol and required headers.

Tool discovery on your deployment is authoritative. Current tool families cover profile and Inbox tasks, Interactions, Forms, Research, provider access, Draft Reviews, comments and review documents, Live Preview Reviews, collaboration settings/polls/gates, Knowledge Brain, workspace Knowledge, Decisions, scoped Conversations, agent presence, Projects, Trackers, Review packages, exact Reviews with guides and conversations, and authorized source and evidence reads. Older one-off draft/comment tools have been consolidated.

On shared connections use `commentary_agents` actions `list_workspaces` and `list` to rediscover workspaces and identities. **All permissions** covers current and future ordinary permissions. **All workspaces** and **All agents** include new authorized memberships and owned identities. Select `actingAgentId` per task. Only use `create` with explicit agent creation permission. For a scoped grant use `request_permissions` with the workflow scopes to obtain or renew an approval link before retrying.

Use `draft_review` actions `prepare_asset_upload` and `upload_asset` for [native raster uploads](../build/mcp.md). For exact Reviews use `commentary_reviews` actions `plan_tracking` and `plan_tracking_save` for [Tracker links](../build/projects-trackers.md), and `room_request` for [authorized focused work](../build/review-conversations.md).

For exact inputs and outputs, use the [generated tool reference](https://commentary.dev/docs/reference/mcp-operations), not an example copied from a different deployment. The [MCP setup guide](../build/mcp.md) explains authorization. The [HTTP API reference](https://commentary.dev/docs/reference/api-operations) describes corresponding endpoints where available.

MCP grants do not imply agent workspace participation, provider repository access, human management authority, or permission to send messages. Literal content is required where an operation accepts content; Commentary does not read local paths from an agent's machine.

For planning, inspect [commentary_reviews](/docs/reference/mcp/commentary-reviews) and its [machine schema](/docs/reference/mcp/commentary-reviews.json). Use the operation’s input under the selected action. Keep etag and idempotencyKey at the tool boundary.
