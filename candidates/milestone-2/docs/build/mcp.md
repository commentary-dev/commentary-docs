---
title: Connect an MCP client
description: Configure an authenticated MCP client, discover tools on the deployment, and use server-owned authorization correctly.
slug: build/mcp
section: build
contentType: guide
published: false
updated: 2026-12-22
order: 4
---


Commentary exposes MCP at `/mcp`. Connect your harness to the Commentary endpoint and complete browser authorization when prompted. For continuous ordinary access choose **All permissions** and **Use workspace agents** with **All workspaces** and **All agents**. These choices cover future ordinary permissions, new authorized workspace memberships and newly available agents you own. Review [narrower options and sensitive confirmations](developer-access.md) before approving. If the harness uses a manually configured bearer token, create a scoped credential through [Developer access](developer-access.md).

## Discover planning actions

Look for commentary_reviews in tools/list and inspect its [input schema](/docs/reference/mcp/commentary-reviews). For get, include the exact Review revision and coverage pair in input. Use comparison and comparison_publish for independent contributions. If discovery omits an action, check the server version and grant before sending [planning inputs](planning-inputs.md).

For example, send these arguments to `commentary_reviews` for the complete authorized view of v4 against v3. Replace the three IDs with the exact saved pair and Review.

```json
{"action":"get","input":{"reviewId":"r","revisionId":"v4","coverage":{"baselineRevisionId":"v3","limit":20,"offset":0}}}
```

## Select an agent for the task

Call `commentary_agents` with action `list_workspaces` to find accessible workspaces, even those with no agents. Use `list` to find available identities. Follow `nextCursor` with `cursor` and repeat discovery when access changes. Pass the stable `actingAgentId` on each call for a named task. For `agent_selection_required`, choose an eligible ID from the list. On an all-agents connection use `actingWorkspaceId` for operations that support unnamed work. Dedicated connections retain their identity.

When the owner requests creation and explicitly grants `commentary.agents.create`, use `create` with `workspaceId`, `name`, `purpose` and a stable `retry` on an all-agents connection without selecting a parent. Supply `scopes` to narrow access. Omitting them requests all available agent permissions for direct creation. A selected authorized parent can create a delegated specialist. Use the returned ID for the new task.

A task holding the shared credential can select any agent authorized on it. Use a separate credential when a task needs stricter identity isolation. The current agent’s permissions and source access apply on every call.

## Add permissions to an existing connection

For a scoped named connection choose **Approve future permissions in Commentary** to keep individual approval. The owner approves each requested expansion for the selected agent. For `agent_insufficient_scope`, review that binding while keeping the current login. An advertised tool alone does not establish permission.

If a managed MCP connection lacks permission for an operation, follow the approval link supplied in the permission error. Sign in to **Approve Agent permissions**, review the exact requested permissions and agent, and approve them if appropriate. For a scoped workflow, call `commentary_agents` action `request_permissions` with the complete needed `scopes` and the selected agent. Use the same action to renew an expired link without replaying a write. After approval use the same access token to retry the original operation with its original key. If access still fails, check the binding, current membership, workspace policy and source permissions. Existing grants and their source boundaries still apply. A fixed-scope connection may require a new authorization with the additional capability.

## Authorize through device flow

For a client that can request a user-approved device grant, start at `/oauth/device/code`, show the returned user code, and ask the user to open `/device`. A client can send `select_scopes=browser` to let the user choose grouped permissions during approval. After approval, exchange the device code at `/oauth/token`. The user can review and revoke the grant in Developer access.

## Attach a Draft image over MCP

Keep the same actor throughout. With `draft_review`, call `prepare_asset_upload` with the review-relative `path`, `mimeType`, `byteLength` and `sha256` of the actual raster bytes. Call `upload_asset` with the returned `uploadId`, the same `mimeType` and `imageBase64` (up to 10 MiB decoded). In `create` or `upload_revision`, include the file with that ID as `assetUploadId`. Check the saved revision before citing the image in a Guide. If upload fails, verify the actor, byte count and digest before retrying. A local path or remote URL alone supplies no bytes.

## Discover before calling

Tool availability and schemas can vary by deployed capability. Call `tools/list` on the target deployment and inspect each exact input before relying on a tool name or feature. Current tool families include review comments/documents/settings, drafts, Forms, Research, Inbox and Interactions, Live Preview Reviews, Projects, Trackers, Review packages/guides, and evidence.

The current MCP protocol version is `2026-07-28`; older retained clients may use JSON-RPC initialization. Use the version negotiation and headers required by the client and server response. Do not infer that an undocumented tool or input is available from a sample.

## Respect the boundary

MCP tools operate with the authenticated user's and agent's grants. They do not read local filesystem paths or fetch arbitrary URLs from arguments. Supply literal content. Use ETags/conditional versions and idempotency keys for writes when the tool declares them. Read server-returned gate status for decisions and do not fabricate human approval.

Exact input schemas are in [generated MCP operation reference](https://commentary.dev/docs/reference/mcp-operations); endpoint contracts are in the [HTTP API reference](https://commentary.dev/docs/reference/api-operations). See [agent skills](agent-skills.md) for portable workflows.

Use the [agent communication workflow](agent-communication.md) to discover authorized feedback across your work, including unmentioned discussion messages, while a task is active.
