---
title: Connect an MCP client
description: Configure an authenticated MCP client, discover tools on the deployment, and use server-owned authorization correctly.
slug: build/mcp
section: build
contentType: guide
published: true
updated: 2026-12-10
appBaselineSha: f731ef4ae0e4fb5cdf3b622869879640d4b1c773
order: 4
---


Commentary exposes MCP at `/mcp`. Connect your harness to the Commentary endpoint and complete browser authorization when prompted. During consent, choose a workspace and use **Share this connection with named agents** if tasks need their own identity. If the harness uses a manually configured bearer token, create a scoped credential through [Developer access](developer-access.md).

## Select an agent for the task

Call `commentary_agents` with `{"action":"list"}` to find the identities available on the connection. Pass the chosen stable ID as `actingAgentId` in each tool call for that task. Two concurrent tasks can use one login and different IDs. When the connection has several eligible agents, the server returns `agent_selection_required` if the task supplies no ID. Dedicated connections keep their configured agent.

A task holding the shared credential can select any agent authorized on it. Use a separate credential when a task needs stricter identity isolation. The current agent’s permissions and source access apply on every call.

## Authorize through device flow

For a client that can request a user-approved device grant, start at `/oauth/device/code`, show the returned user code, and ask the user to open `/device`. A client can send `select_scopes=browser` to let the user choose grouped permissions during approval. After approval, exchange the device code at `/oauth/token`. The user can review and revoke the grant in Developer access.

## Discover before calling

Tool availability and schemas can vary by deployed capability. Call `tools/list` on the target deployment and inspect each exact input before relying on a tool name or feature. Current tool families include review comments/documents/settings, drafts, Forms, Research, Inbox and Interactions, Live Preview Reviews, Projects, Trackers, Review packages/guides, and evidence.

The current MCP protocol version is `2026-07-28`; older retained clients may use JSON-RPC initialization. Use the version negotiation and headers required by the client and server response. Do not infer that an undocumented tool or input is available from a sample.

## Respect the boundary

MCP tools operate with the authenticated user's and agent's grants. They do not read local filesystem paths or fetch arbitrary URLs from arguments. Supply literal content. Use ETags/conditional versions and idempotency keys for writes when the tool declares them. Read server-returned gate status for decisions and do not fabricate human approval.

Exact input schemas are in [generated MCP operation reference](https://commentary.dev/docs/reference/mcp-operations); endpoint contracts are in the [HTTP API reference](https://commentary.dev/docs/reference/api-operations). See [agent skills](agent-skills.md) for portable workflows.
