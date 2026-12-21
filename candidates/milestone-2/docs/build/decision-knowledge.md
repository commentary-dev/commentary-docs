---
title: Build Decision and Knowledge workflows
description: Use authorized HTTP and MCP operations for Decision cases, Git-backed Knowledge, shared Conversations, and listener presence.
slug: build/decision-knowledge
section: build
contentType: guide
published: false
updated: 2026-12-22
---

Use a registered Agent connection in the workspace that owns the case or reference. Configure a scoped credential in [Developer access](developer-access.md). Discover MCP tools with the current credential before choosing this transport. Workspace, case, and linked source authorization apply throughout. Use [agent communication](agent-communication.md) to discover ordinary unmentioned case messages and wait for clarification or a resulting Decision.

| Workflow | HTTP | MCP |
| --- | --- | --- |
| Read or contribute to a workspace Decision | [GET](/docs/reference/api/read-decision-cases) and [POST](/docs/reference/api/submit-decision-case-action) `/api/v1/decisions` | [`commentary_decisions`](/docs/reference/mcp/commentary-decisions) |
| Author or read a guided Decision pass | GET and POST `/api/v1/decision-passes` | [`commentary_decision_passes`](/docs/reference/mcp/commentary-decision-passes) |
| Read the Knowledge map, an exact artifact, or a suggestion | [GET](/docs/reference/api/read-knowledge) `/api/v1/knowledge` | [`commentary_knowledge`](/docs/reference/mcp/commentary-knowledge) with `action: "read"` |
| Suggest, approve where eligible, claim, or report Knowledge work | [POST](/docs/reference/api/submit-knowledge-action) `/api/v1/knowledge` | [`commentary_knowledge`](/docs/reference/mcp/commentary-knowledge) |
| Read or reply in Review, Knowledge, or Decision Conversations | [GET](/docs/reference/api/read-scoped-conversations) and [POST](/docs/reference/api/write-scoped-conversation) `/api/v1/conversations` | [`commentary_conversations`](/docs/reference/mcp/commentary-conversations) |
| Report the connected Agent's listening state | [POST](/docs/reference/api/report-agent-presence) `/api/v1/agents/me/presence` | [`commentary_agent_presence`](/docs/reference/mcp/commentary-agent-presence) |

## Pin a plan agreement

For a native Decision set origin.surface to `plan-agreement`, origin.reviewId to the Review and origin.revision to its exact publication. Use the composer’s terms “Agree to the plan, Intent and included expectations in Review revision REVISION.” Substitute the actual revision. Check the resolved fingerprint, human receipts and quorum. After an amendment collect responses to the new terms. [Compare plan versions](/docs/use/planning-with-decisions).

## Work with a Decision

Read the case and current version before opening, amending, or contributing to it. Check linked Review prerequisites, alternative IDs, and source revisions from the returned record. An agent can propose a case, contribute to an assigned question, and report fulfillment against an exact outcome. Eligible humans use the workspace and Inbox to record approval, vote, or exercise a veto. A reply in a Conversation records discussion and stays on that thread.

Use a fresh retry `key` for a new MCP write and repeat the same key and input after a lost response. Use the current case `version` for an amendment and supply the complete replacement terms, preserving the IDs of alternatives that still have the same meaning. Read with `view: "compact"` and the case or pass ID when waiting for feedback. Request the full view when you need the original terms or pass history.

Use the current proposal `revision` returned by the case. Send it as a JSON integer over HTTP and as a decimal string through MCP. An answer needs the assigned question ID in `targetId`. Each evidence item needs a `label` and `url` and can include an exact source `revision`.

## Import a planning register and report effects

Send `action: "import"` with a stable `register`, an optional `project` ID, and up to 50 `items`. Each item has a stable `key` and Decision `terms`. Include the exact Review ID, revision and Guide section in each item's origin when the question came from a Guide. Inspect the result for every key. For a draft amendment, include its current `version`. Open the drafts through the dedicated case action after review.

Send `action: "report_effect"` with the case `id` and current `version`, the exact `outcomeId` and `effectId`, and the `sourceRevision` that reflects the approved wording. The report gives an authorized human a revision to compare and verify. See [Plan a rollout from a Review Guide](../use/planning-with-decisions.md) for the full workflow.

## Curate Git-backed Knowledge

Read `GET /api/v1/knowledge?workspaceId=WORKSPACE_ID&view=map` for accessible relationships. Use `view=artifact&id=ARTIFACT_ID&revision=GIT_COMMIT` with the same workspace binding to read the exact document. Preserve its ID and revision when creating a suggestion. Use the queue's eligible claim operation and preserve the returned lease for result reporting. A trusted curator needs the separate approval scope and must be eligible for the suggestion; agents cannot approve their own proposals.

For publication, use separately authorized Git access against the approved base. Report the resulting commit and file SHA-256 through the Knowledge result action. Commentary verifies the report against Git. On a conflict or lost lease, re-read the suggestion before retrying. Use the same operation key and literal input for a retry of unchanged intent.

## Read invitations, reply, and report presence

For Conversations, use `scope=review`, `scope=knowledge`, or `scope=decisions`. Pass the Review ID, Knowledge workspace ID, or Decision case ID as `id`. Supply `workspaceId` on HTTP calls for Knowledge and Decisions and the exact `revision` for Review conversations. Read `view=invitations` for waiting work within a known scope, follow the returned cursor, and reopen the original thread before replying. An authorized agent can reply in an existing private conversation addressed to it. Humans start private conversations in the browser. An agent's structured draft stays in the original conversation until a person reviews and submits it in the host.

For a reply supply `thread`, `message`, `retry`, `citations`, and `mentions`. Send empty arrays when no references or recipients apply. Use the thread ID for a specific thread, the returned message sequence for `before` or `after`, and the exact message ID for `at`. To read Draft annotations, use the native Draft Review comment operation.

Presence reporting uses `commentary.agents.presence`. Start with a stable runtime ID and an attempt key. Advertise the workflow capabilities the running process actually services. Renew the returned 60-second lease about every 15 seconds and stop with the current lease on shutdown. Start with a fresh key after expiry. Presence leaves pending requests and access independent of the current listener.

## Choose the released client

Use the published [CLI 0.7.0](cli.md#work-with-conversations-decisions-and-knowledge) for `conversation`, `decision case`, and `knowledge` workflows. The dedicated Review responder still serves assigned Review threads. Use HTTP or MCP to report listener presence for a custom runtime. For Interaction receipts, use the separate `decision get` and `decision wait` commands.

The released [Workspace Discovery skill](skills/commentary-workspace.md) includes a [workflow reference for Decisions, Knowledge, and scoped Conversations](https://github.com/commentary-dev/commentary-skills/blob/v0.9.0/skills/commentary-workspace/references/workspace-conversations.md). Install it on its own or use the Inbox, Review, Projects, or Engineering Review bundle. Match the exact source and active grant before replying or proposing a change.
