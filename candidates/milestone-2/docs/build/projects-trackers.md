---
title: Automate Projects and Trackers
description: Use scoped agent transports with typed workspace records, exact versions, and explicit recovery after conflicts.
slug: build/projects-trackers
section: build
contentType: guide
published: false
updated: 2026-12-22
order: 7
---


Projects, Trackers, Review packages, Project Review Sessions, source snapshots, and evidence are available through authenticated HTTP and grouped MCP tools. Discover deployed capabilities before sending writes; the server checks scopes, workspace grants, resource authorization, and versions independently.

## Separate plan progress from proof

Read execution under the Tracker’s current record permissions and completion policy. Archived, inaccessible and unmapped statuses cannot confirm completion. Keep the immutable [Review coverage pair](planning-inputs.md) separate from changing Tracker state. Use the native record writer for status changes.

### Read and save the mapping

Use `getReviewPlanTracking` (`GET /api/v1/reviews/{reviewId}/tracking?revision=v3`, MCP `plan_tracking`) with `commentary.reviews.read` and `commentary.trackers.read`. Read the mapping `version` separately from the exact Review publication and inspect only authorized rows.

```json
{"reviewId":"r","revision":"v3"}
```

To save, open the current editable plan. You also need `commentary.reviews.write`, `commentary.trackers.write`, enabled Tracker API access and permission for the native work. Use `saveReviewPlanTracking` (`POST /api/v1/reviews/{reviewId}/tracking`, MCP `plan_tracking_save`). These are full operation inputs. Move `reviewId` into the HTTP path and send `Idempotency-Key`, or use MCP `input` and a separate `idempotencyKey`.

Link one stable step to an existing record.

```json
{"reviewId":"r","revision":"v3","version":0,"mode":"link","steps":["send"],"trackerId":"t","recordId":"row"}
```

For a plan with additional steps named `verify` and `archive`, create a checklist only for those requested steps.

```json
{"reviewId":"r","revision":"v3","version":1,"mode":"create","steps":["verify","archive"]}
```

Remove a link without deleting the record.

```json
{"reviewId":"r","revision":"v3","version":2,"mode":"remove","steps":["send"]}
```

Replace example versions with the latest returned value. Use one to 60 distinct step IDs for create or remove. On a lost response retry exactly, including version and key. On stale state reread, compare and use a fresh key for revised intent. See [planning commands](/docs/reference/cli/planning) for equivalent CLI examples.

## Prepare the client

Use a token targeted to the correct account or workspace flow and include the exact scopes for the object family. Project read/write, Tracker read/write/writeback, package, Project Review Session, snapshot, and evidence scopes are distinct. Agent workspace binding and original source authority remain additional checks.

## Write with version context

1. Read the object and current ETag/version.
2. Send one typed action with the exact resource identity.
3. Include the required `If-Match` and stable idempotency key where declared.
4. On conflict, keep the intended change, reload current state, reconcile, and create a fresh write intent.
5. For bulk imports or portable contracts, preview first and retain diagnostics.

Tracker fields are typed and reference resolution is permission-checked; a record ID does not grant access. Use contract fixtures and preserve stable field IDs. Defaults apply to absent values at creation, not old records. Do not model trusted human acceptance or verification as agent-authored fields.

## What automation cannot infer

An Agent grant does not make the agent a human manager or reviewer. It cannot grant source access, manufacture human decisions, clear a human's blocker, or claim verified evidence. Git writes require independent provider write authority. Human Decisions and personal visits retain browser authority.

See [Project and Tracker usage](../use/projects.md), [the end-to-end acceptance workflow](../workflows/project-tracker-acceptance.md), and [generated operation contracts](https://commentary.dev/docs/reference/api-operations).
