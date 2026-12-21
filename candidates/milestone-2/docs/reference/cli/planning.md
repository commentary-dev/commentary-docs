---
title: Planning commands
description: Inspect planning capabilities, compare two versions and read scoped coverage with the candidate CLI.
slug: reference/cli/planning
section: reference
contentType: reference
published: false
updated: 2026-12-22
---

CLI 0.8.0 candidate requires Node 22 or newer. Use an authorized local build and a compatible test workspace. From the candidate source checkout install its locked dependencies with `npm ci` and run `npm run build`. Keep [released CLI installation](/docs/build/cli) separate. These examples assume an authenticated workspace and a file named planning.md containing the pilot Intent.

## Verify the connection

Choose the first login for browser selection or the second to request all advertised ordinary scopes for an intended workspace and agent. Substitute your IDs. Confirm the actual choices in the browser. Check the saved profile with `agents list` and select an ID per task with `--agent`. Append `--profile team` to subsequent commands to use this profile.

```sh
node dist/index.js login --profile team --choose-permissions
node dist/index.js login --profile team --workspace ws_example --agent agt_example --all-scopes
node dist/index.js agents list --profile team
```

Missing permissions or an unavailable target leave the previous credential in place. Check the [verified login summary](/docs/build/cli) before continuing. The remaining examples assume your active credential already has access.

Only when the owner requests a new agent and grants **Manage agents on this connection**, an all-agents connection can create one directly. This example limits the new identity to Review reads. Keep the same retry key for identical attempts. Select the returned ID for the task.

```sh
node dist/index.js agents create Reviewer --profile team --workspace ws_example --purpose Reading --scope commentary.reviews.read --retry-key reviewer-1
```

## Check access and create a Draft

```sh
node dist/index.js --json reviews plan --help
node dist/index.js --json reviews plan check --write
node dist/index.js reviews create --title Invitations --markdown planning.md --idempotency-key draft-1
```

Confirm v1 and the advertised operations. Reads require commentary.reviews.read and these writes also need commentary.reviews.write. If unsupported, stop and select a compatible host. Replace r, v2, v3, v4, send and pv below with returned IDs. Use a new key for a different Draft.

## Trace the agreement and delivery

```sh
node dist/index.js reviews get r --revision-id v3 --include-intent true --include-plan true
node dist/index.js reviews plan compare r --from v2 --revision-id v3
node dist/index.js reviews plan step r --revision-id v3 --step send
node dist/index.js reviews plan baseline r --revision-id v3
node dist/index.js reviews plan coverage r --revision-id v4 --baseline v3 --profile-version pv --limit 20
node dist/index.js reviews plan coverage r --revision-id v4 --baseline v3 --limit 20
```

Check the receipt and exact material before trusting an agreement. Use the returned nextOffset as --offset with the same filters. A partial page cannot prove completion.

## Save Tracker links

Read progress first. The examples assume successive mapping versions 0, 1 and 2. Substitute the version you actually read before each change. The checklist example assumes the plan also has `verify` and `archive` steps. Use `map` for one existing authorized record, `track` for a new checklist of selected steps and `unmap` to remove a link while retaining the record.

```sh
node dist/index.js reviews plan progress r --revision-id v3
node dist/index.js reviews plan map r --revision-id v3 --mapping-version 0 --step send --tracker t --record row --idempotency-key link-send
node dist/index.js reviews plan track r --revision-id v3 --mapping-version 1 --step verify archive --idempotency-key checklist-1
node dist/index.js reviews plan unmap r --revision-id v3 --mapping-version 2 --step send --idempotency-key unlink-send
```

After a lost response repeat the identical command, including mapping version and key. After a conflict read progress again, reconcile the links and use a new key for changed input. Check [Review and Tracker scopes](/docs/build/projects-trackers). Edit status on the native record. A new plan contribution starts untracked.

## Contribute and follow up

Save the first alternative’s [comparison input](/docs/build/planning-inputs) without reviewId as option.json. Read the exact returned revisions (a1 and b1 here). For ordinary feedback save the following send body as feedback.json using a thread you can access and a fresh retry ID.

```json
{"action":"send","revision":"v3","thread":"t","message":"Check both inboxes before sending the rest.","retry":"note-1","mentions":[],"citations":[{"kind":"planning","revision":"v3","resource":"step","entry":"send"}]}
```

```sh
node dist/index.js reviews comparison publish r --file option.json --idempotency-key option-1
node dist/index.js reviews comparison list r --revision-ids '["a1","b1"]'
node dist/index.js reviews room write r --file feedback.json
node dist/index.js messages check --json
```

Adding `--request-agent agt_critic --work-kind challenge` and a planning citation to an ordinary send creates a cited mention. To request formal work, first confirm the owner’s instruction and Interaction creation consent, current Review edit rights and one eligible recipient. Save the [focused request input](/docs/build/review-conversations) without `reviewId` as request.json. The recipient saves the draft or decline without `reviewId` as reply.json and uses its own authorized connection.

```sh
node dist/index.js reviews room request r --file request.json --idempotency-key ask-1
node dist/index.js reviews room write r --file reply.json
```

Read the original message before retrying. Agent messages reach native communication only and never wake the dedicated responder.
