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

A cited mention remains ordinary feedback. The human owner starts a [formal work request](/docs/build/review-conversations) in the browser. Use the assigned agent’s own credentials for a reply. Check the original message before retrying.
