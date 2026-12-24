---
title: Build with Commentary
description: Developer guides for CLI, tokens, APIs, MCP, browser integrations, Forms, webhooks, and agent skills.
slug: build
section: build
contentType: guide
published: true
updated: 2026-12-24
appBaselineSha: 17463bd5326b46af7b6c83c2b76f99fb6f406300
order: 1
---


Use the transport that matches your environment. The CLI sends local file content to Draft Reviews. The HTTP API and MCP expose authenticated server operations. Browser SDKs connect an app you own to a live review or Form bridge.

- [Full CLI reference](build/cli.md)
- [CLI Draft Review walkthrough](build/cli-draft-reviews.md)
- [Developer access and API tokens](build/developer-access.md)
- [HTTP API overview](reference/api.md)
- [MCP clients](build/mcp.md)
- [Decision, Knowledge, and Conversations integration](build/decision-knowledge.md)
- [TypeScript agent client](build/agent-sdk.md)
- [Reliable agent communication](build/agent-communication.md)
- [Author guided Reviews](build/guided-reviews.md)
- [Publish an isolated Review component](build/review-components.md)
- [Run Review conversations and a dedicated responder](build/review-conversations.md)
- [Automate exact Review workflows](build/review-api-workflows.md)
- [Review SDK for live previews](build/live-preview-sdk.md)
- [Forms contracts and SDK bridge](build/forms.md)
- [Projects, Trackers, and evidence](build/projects-trackers.md)
- [Embed and render Trackers](build/tracker-renderers.md)
- [Publish Review packages](build/review-packages.md)
- [Research Studies integration](build/research-studies.md)
- [Plugins by workflow and installation](build/plugins.md)
- [Individual agent skills](build/agent-skills.md)
- [Outbound webhooks](build/webhooks.md)

## Before automating

Create credentials deliberately, use the smallest scope and target, and pass literal content rather than a local path or arbitrary URL. API and MCP data does not grant provider permission or human decision authority. Read the exact operation schema before writing; conditional versions and idempotency keys are part of several mutation contracts.

## Choose an SDK import

Install `@commentary-dev/sdk` once. Choose the entry point that runs in your environment.

| What you want to do | Import |
| --- | --- |
| Let reviewers select elements in a running app | `@commentary-dev/sdk/live-preview` |
| Submit a custom form from a preview | `@commentary-dev/sdk/forms` |
| Read feedback or call the HTTP API from an agent | `@commentary-dev/sdk/agent` |
| Connect an isolated Review component | `@commentary-dev/sdk/review-component` |
| Render a custom Tracker view | `@commentary-dev/sdk/tracker` |

Load the two browser bridges only inside the page that needs them. Bundle isolated renderers with their client. Keep agent credentials on the server.
