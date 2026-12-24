---
title: "CLI: Guided Reviews, assessments, and evidence"
description: "Released command help for Reviews, reading paths, conversations, profiles, assessments, and evidence."
slug: reference/cli/review-sessions-evidence
section: reference
contentType: reference
published: true
appBaselineSha: 17463bd5326b46af7b6c83c2b76f99fb6f406300
updated: 2026-12-24
---

Released command help for Reviews, reading paths, conversations, profiles, assessments, and evidence.

Every block is the exact output of the released `commentary <command> --help` invocation. Use these snapshots to confirm command paths and accepted flags; use the [task-oriented CLI guide](/docs/build/cli) for workflows and request semantics.

## `commentary reviews --help`

```text
Usage: commentary reviews [options] [command]

Exact Reviews, authored guides, Expectations & evidence, conversations and
response requests.

Options:
  -h, --help                    display help for command

Commands:
  comparison
  tracking
  capabilities [options]        getAssuranceCapabilities; Scopes:
                                commentary.reviews.read.
  final
  list [options]                listReviews; Scopes: commentary.reviews.read.
  native
  create [options]              createReview; Start a planning Draft with
                                --markdown and --title, or supply saved
                                material. Scopes: commentary.reviews.read,
                                commentary.reviews.write.
  get [options] <reviewId>      getReview; Use --revision-id with --include-plan
                                true, --include-intent true or --coverage JSON.
                                Scopes: commentary.reviews.read.
  update [options] <reviewId>   updateReview; Scopes: commentary.reviews.read,
                                commentary.reviews.write.
  publish [options] <reviewId>  reviseReview; Publish exact targets with intent,
                                plan, selection, Guide paths or
                                deliveryBaselineRevisionId. Scopes:
                                commentary.reviews.read,
                                commentary.reviews.write.
  versions
  contents
  archive [options] <reviewId>  archiveReview; Scopes: commentary.reviews.read,
                                commentary.reviews.write.
  restore [options] <reviewId>  restoreReview; Scopes: commentary.reviews.read,
                                commentary.reviews.write.
  people
  materials
  expectations
  request [options] <reviewId>  requestReviewResponse; Request a native response
                                on the selected Review. Scopes:
                                commentary.reviews.read,
                                commentary.reviews.write,
                                commentary.interactions.create.
  responses
  work [options] <reviewId>     listReviewWorkLinks; Scopes:
                                commentary.reviews.read,
                                commentary.interactions.read,
                                commentary.trackers.read.
  recipients
  subject
  selection
  profiles
  assessment
  room
  responder
  plan                          Read immutable Review publications and compare
                                stable step IDs.
  components                    Prepare exact hosted components for a Review
                                Guide or Decision alternative.
  help [command]                display help for command
```

### `commentary reviews archive --help`

```text
Usage: commentary reviews archive [options] <reviewId>

archiveReview; Scopes: commentary.reviews.read, commentary.reviews.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the prior read.
  --idempotency-key <key>  Reuse for an exact retry only.
  -h, --help               display help for command
```

### `commentary reviews assessment --help`

```text
Usage: commentary reviews assessment [options] [command]

Options:
  -h, --help            display help for command

Commands:
  candidates [options]  listReviewSubjectAssessmentCandidates; Scopes:
                        commentary.reviews.read, commentary.assessments.read,
                        commentary.reviews.write.
  help [command]        display help for command
```

#### `commentary reviews assessment candidates --help`

```text
Usage: commentary reviews assessment candidates [options]

listReviewSubjectAssessmentCandidates; Scopes: commentary.reviews.read,
commentary.assessments.read, commentary.reviews.write.

Options:
  --correlation-id <id>  Request correlation ID.
  --file <path>          JSON/core YAML request.
  --stdin                Read request from standard input.
  -h, --help             display help for command
```

### `commentary reviews capabilities --help`

```text
Usage: commentary reviews capabilities [options]

getAssuranceCapabilities; Scopes: commentary.reviews.read.

Options:
  --correlation-id <id>  Request correlation ID.
  -h, --help             display help for command
```

### `commentary reviews comparison --help`

```text
Usage: commentary reviews comparison [options] [command]

Options:
  -h, --help                    display help for command

Commands:
  list [options] <reviewId>     getReviewComparison; Read exact --revision-ids
                                as a JSON array, or page with --history-id and
                                --after. Scopes: commentary.reviews.read.
  publish [options] <reviewId>  publishReviewComparison; Publish alternative
                                (inputs for synthesis), dimension, evaluation or
                                withdrawal. Revise with previous and reason.
                                Scopes: commentary.reviews.read,
                                commentary.reviews.write.
  help [command]                display help for command
```

#### `commentary reviews comparison list --help`

```text
Usage: commentary reviews comparison list [options] <reviewId>

getReviewComparison; Read exact --revision-ids as a JSON array, or page with
--history-id and --after. Scopes: commentary.reviews.read.

Options:
  --correlation-id <id>   Request correlation ID.
  --revision-ids <value>  Server revisionIds query.
  --history-id <value>    Server historyId query.
  --after <value>         Server after query.
  --limit <value>         Server limit query. (default: "20")
  -h, --help              display help for command
```

#### `commentary reviews comparison publish --help`

```text
Usage: commentary reviews comparison publish [options] <reviewId>

publishReviewComparison; Publish alternative (inputs for synthesis), dimension,
evaluation or withdrawal. Revise with previous and reason. Scopes:
commentary.reviews.read, commentary.reviews.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --idempotency-key <key>  Reuse for an exact retry only.
  --file <path>            JSON/core YAML request.
  --stdin                  Read request from standard input.
  --markdown <file>        Alternative narrative Markdown. Supply content.title
                           and summary in the payload.
  -h, --help               display help for command
```

### `commentary reviews components --help`

```text
Usage: commentary reviews components [options] [command]

Prepare exact hosted components for a Review Guide or Decision alternative.

Options:
  -h, --help             display help for command

Commands:
  declaration [options]  Validate the component pin and emit its portable
                         Markdown declaration.
  help [command]         display help for command
```

#### `commentary reviews components declaration --help`

```text
Usage: commentary reviews components declaration [options]

Validate the component pin and emit its portable Markdown declaration.

Options:
  --file <path>  Read a component placement JSON file.
  --stdin        Read a component placement JSON object from standard input.
  -h, --help     display help for command
```

### `commentary reviews contents --help`

```text
Usage: commentary reviews contents [options] [command]

Options:
  -h, --help                 display help for command

Commands:
  list [options] <reviewId>  listReviewContents; Scopes:
                             commentary.reviews.read.
  help [command]             display help for command
```

#### `commentary reviews contents list --help`

```text
Usage: commentary reviews contents list [options] <reviewId>

listReviewContents; Scopes: commentary.reviews.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --cursor <value>       Server cursor query.
  --limit <value>        Server limit query. (default: "25")
  -h, --help             display help for command
```

### `commentary reviews create --help`

```text
Usage: commentary reviews create [options]

createReview; Start a planning Draft with --markdown and --title, or supply
saved material. Scopes: commentary.reviews.read, commentary.reviews.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --idempotency-key <key>  Reuse for an exact retry only.
  --file <path>            JSON/core YAML request.
  --stdin                  Read request from standard input.
  --markdown <file>        Planning Draft Markdown.
  --title <title>          Planning Draft title.
  --guide <file>           Guide Markdown including optional ReviewPath blocks.
  --intent <file>          Intent narrative Markdown.
  --plan <file>            Plan narrative Markdown. Supply plan.title in the
                           payload.
  -h, --help               display help for command
```

### `commentary reviews expectations --help`

```text
Usage: commentary reviews expectations [options] [command]

Options:
  -h, --help                     display help for command

Commands:
  get [options] <reviewId>       getReviewExpectations; Scopes:
                                 commentary.reviews.read.
  save [options] <reviewId>      saveReviewExpectations; Scopes:
                                 commentary.reviews.read,
                                 commentary.reviews.write.
  preview [options] <reviewId>   previewReviewExpectations; Scopes:
                                 commentary.reviews.read,
                                 commentary.review_profiles.read.
  profiles [options] <reviewId>  listReviewExpectationProfiles; Scopes:
                                 commentary.reviews.read,
                                 commentary.review_profiles.read.
  subject
  legacy [options]               getLegacyReviewExpectations; Scopes:
                                 commentary.reviews.read,
                                 commentary.review_profiles.read.
  support [options] <reviewId>   getReviewExpectationSupport; Scopes:
                                 commentary.reviews.read,
                                 commentary.evidence.read.
  help [command]                 display help for command
```

#### `commentary reviews expectations get --help`

```text
Usage: commentary reviews expectations get [options] <reviewId>

getReviewExpectations; Scopes: commentary.reviews.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --revision-id <value>  Server revisionId query.
  -h, --help             display help for command
```

#### `commentary reviews expectations legacy --help`

```text
Usage: commentary reviews expectations legacy [options]

getLegacyReviewExpectations; Scopes: commentary.reviews.read,
commentary.review_profiles.read.

Options:
  --correlation-id <id>         Request correlation ID.
  --subject <value>             Server subject query.
  --native-revision-id <value>  Server nativeRevisionId query.
  -h, --help                    display help for command
```

#### `commentary reviews expectations preview --help`

```text
Usage: commentary reviews expectations preview [options] <reviewId>

previewReviewExpectations; Scopes: commentary.reviews.read,
commentary.review_profiles.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --file <path>          JSON/core YAML request.
  --stdin                Read request from standard input.
  -h, --help             display help for command
```

#### `commentary reviews expectations profiles --help`

```text
Usage: commentary reviews expectations profiles [options] <reviewId>

listReviewExpectationProfiles; Scopes: commentary.reviews.read,
commentary.review_profiles.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --revision-id <value>  Server revisionId query.
  --search <value>       Server search query.
  --cursor <value>       Server cursor query.
  --limit <value>        Server limit query. (default: "25")
  -h, --help             display help for command
```

#### `commentary reviews expectations save --help`

```text
Usage: commentary reviews expectations save [options] <reviewId>

saveReviewExpectations; Scopes: commentary.reviews.read,
commentary.reviews.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the prior read.
  --idempotency-key <key>  Reuse for an exact retry only.
  --file <path>            JSON/core YAML request.
  --stdin                  Read request from standard input.
  -h, --help               display help for command
```

#### `commentary reviews expectations subject --help`

```text
Usage: commentary reviews expectations subject [options] [command]

Options:
  -h, --help          display help for command

Commands:
  preview [options]   previewReviewSubjectExpectations; Scopes:
                      commentary.reviews.read, commentary.review_profiles.read.
  profiles [options]  listReviewSubjectExpectationProfiles; Scopes:
                      commentary.reviews.read, commentary.review_profiles.read.
  help [command]      display help for command
```

#### `commentary reviews expectations subject preview --help`

```text
Usage: commentary reviews expectations subject preview [options]

previewReviewSubjectExpectations; Scopes: commentary.reviews.read,
commentary.review_profiles.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --file <path>          JSON/core YAML request.
  --stdin                Read request from standard input.
  -h, --help             display help for command
```

#### `commentary reviews expectations subject profiles --help`

```text
Usage: commentary reviews expectations subject profiles [options]

listReviewSubjectExpectationProfiles; Scopes: commentary.reviews.read,
commentary.review_profiles.read.

Options:
  --correlation-id <id>         Request correlation ID.
  --subject <value>             Server subject query.
  --targets <value>             Server targets query.
  --native-revision-id <value>  Server nativeRevisionId query.
  --search <value>              Server search query.
  --cursor <value>              Server cursor query.
  --limit <value>               Server limit query. (default: "25")
  -h, --help                    display help for command
```

#### `commentary reviews expectations support --help`

```text
Usage: commentary reviews expectations support [options] <reviewId>

getReviewExpectationSupport; Scopes: commentary.reviews.read,
commentary.evidence.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --revision-id <value>  Server revisionId query.
  -h, --help             display help for command
```

### `commentary reviews final --help`

```text
Usage: commentary reviews final [options] [command]

Options:
  -h, --help         display help for command

Commands:
  choices [options]  listFinalReviewChoices; Scopes: commentary.reviews.read.
  save [options]     saveFinalReview; Scopes: commentary.reviews.read,
                     commentary.reviews.write.
  help [command]     display help for command
```

#### `commentary reviews final choices --help`

```text
Usage: commentary reviews final choices [options]

listFinalReviewChoices; Scopes: commentary.reviews.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --review-id <value>    Server reviewId query.
  --revision-id <value>  Server revisionId query.
  --search <value>       Server search query.
  --after <value>        Server after query.
  -h, --help             display help for command
```

#### `commentary reviews final save --help`

```text
Usage: commentary reviews final save [options]

saveFinalReview; Scopes: commentary.reviews.read, commentary.reviews.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --idempotency-key <key>  Reuse for an exact retry only.
  --file <path>            JSON/core YAML request.
  --stdin                  Read request from standard input.
  -h, --help               display help for command
```

### `commentary reviews get --help`

```text
Usage: commentary reviews get [options] <reviewId>

getReview; Use --revision-id with --include-plan true, --include-intent true or
--coverage JSON. Scopes: commentary.reviews.read.

Options:
  --correlation-id <id>         Request correlation ID.
  --coverage <value>            Server coverage query.
  --include-plan <value>        Server includePlan query.
  --include-intent <value>      Server includeIntent query.
  --revision-id <value>         Server revisionId query.
  --native-revision-id <value>  Server nativeRevisionId query.
  --targets <value>             Server targets query.
  -h, --help                    display help for command
```

### `commentary reviews list --help`

```text
Usage: commentary reviews list [options]

listReviews; Scopes: commentary.reviews.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --cursor <value>       Server cursor query.
  --limit <value>        Server limit query. (default: "25")
  -h, --help             display help for command
```

### `commentary reviews materials --help`

```text
Usage: commentary reviews materials [options] [command]

Options:
  -h, --help      display help for command

Commands:
  list [options]  listReviewMaterials; Scopes: commentary.reviews.read.
  help [command]  display help for command
```

#### `commentary reviews materials list --help`

```text
Usage: commentary reviews materials list [options]

listReviewMaterials; Scopes: commentary.reviews.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --cursor <value>       Server cursor query.
  --limit <value>        Server limit query. (default: "25")
  -h, --help             display help for command
```

### `commentary reviews native --help`

```text
Usage: commentary reviews native [options] [command]

Options:
  -h, --help         display help for command

Commands:
  context [options]  getNativeReviewContext; Scopes: commentary.reviews.read.
  resolve [options]  resolveNativeReviewContext; Scopes:
                     commentary.reviews.read.
  choices [options]  listNativeReviewContexts; Scopes: commentary.reviews.read.
  help [command]     display help for command
```

#### `commentary reviews native choices --help`

```text
Usage: commentary reviews native choices [options]

listNativeReviewContexts; Scopes: commentary.reviews.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --file <path>          JSON/core YAML request.
  --stdin                Read request from standard input.
  -h, --help             display help for command
```

#### `commentary reviews native context --help`

```text
Usage: commentary reviews native context [options]

getNativeReviewContext; Scopes: commentary.reviews.read.

Options:
  --correlation-id <id>         Request correlation ID.
  --subject <value>             Server subject query.
  --native-revision-id <value>  Server nativeRevisionId query.
  --targets <value>             Server targets query.
  -h, --help                    display help for command
```

#### `commentary reviews native resolve --help`

```text
Usage: commentary reviews native resolve [options]

resolveNativeReviewContext; Scopes: commentary.reviews.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --file <path>          JSON/core YAML request.
  --stdin                Read request from standard input.
  -h, --help             display help for command
```

### `commentary reviews people --help`

```text
Usage: commentary reviews people [options] [command]

Options:
  -h, --help                   display help for command

Commands:
  set [options] <reviewId>     setReviewParticipant; Scopes:
                               commentary.reviews.read,
                               commentary.reviews.write.
  remove [options] <reviewId>  removeReviewParticipant; Scopes:
                               commentary.reviews.read,
                               commentary.reviews.write.
  help [command]               display help for command
```

#### `commentary reviews people remove --help`

```text
Usage: commentary reviews people remove [options] <reviewId>

removeReviewParticipant; Scopes: commentary.reviews.read,
commentary.reviews.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the prior read.
  --idempotency-key <key>  Reuse for an exact retry only.
  --file <path>            JSON/core YAML request.
  --stdin                  Read request from standard input.
  -h, --help               display help for command
```

#### `commentary reviews people set --help`

```text
Usage: commentary reviews people set [options] <reviewId>

setReviewParticipant; Scopes: commentary.reviews.read, commentary.reviews.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the prior read.
  --idempotency-key <key>  Reuse for an exact retry only.
  --file <path>            JSON/core YAML request.
  --stdin                  Read request from standard input.
  -h, --help               display help for command
```

### `commentary reviews plan --help`

```text
Usage: commentary reviews plan [options] [command]

Read immutable Review publications and compare stable step IDs.

Options:
  -h, --help                     display help for command

Commands:
  check [options]                Check HTTP v1 Review and comparison
                                 capabilities for this caller.
  progress [options] <reviewId>  Read native execution progress and the current
                                 mapping revision for an exact plan.
  map [options] <reviewId>       Link one plan step to an authorized native
                                 Tracker record.
  track [options] <reviewId>     Create a checklist Tracker for the selected
                                 plan steps.
  unmap [options] <reviewId>     Remove the native Tracker mapping from the
                                 selected plan steps.
  compare [options] <reviewId>   Compare two exact publications, preserving both
                                 native records.
  step [options] <reviewId>      Read one exact step.
  baseline [options] <reviewId>  Read the baseline, Intent and plan for an exact
                                 publication.
  coverage [options] <reviewId>  Read verification facts for an exact delivery
                                 and baseline.
  help [command]                 display help for command
```

#### `commentary reviews plan baseline --help`

```text
Usage: commentary reviews plan baseline [options] <reviewId>

Read the baseline, Intent and plan for an exact publication.

Options:
  --revision-id <id>  Exact Review publication.
  -h, --help          display help for command
```

#### `commentary reviews plan check --help`

```text
Usage: commentary reviews plan check [options]

Check HTTP v1 Review and comparison capabilities for this caller.

Options:
  --write     Require create, publish and comparison writes too.
  -h, --help  display help for command
```

#### `commentary reviews plan compare --help`

```text
Usage: commentary reviews plan compare [options] <reviewId>

Compare two exact publications, preserving both native records.

Options:
  --revision-id <id>  Exact Review publication.
  --from <id>         Earlier publication.
  -h, --help          display help for command
```

#### `commentary reviews plan coverage --help`

```text
Usage: commentary reviews plan coverage [options] <reviewId>

Read verification facts for an exact delivery and baseline.

Options:
  --revision-id <id>      Exact Review publication.
  --baseline <id>         Baseline Review revision.
  --profile-version <id>
  --fact <fact>
  --limit <count>         1 to 20. (default: "20")
  --offset <offset>       0 to 200. (default: "0")
  -h, --help              display help for command
```

#### `commentary reviews plan map --help`

```text
Usage: commentary reviews plan map [options] <reviewId>

Link one plan step to an authorized native Tracker record.

Options:
  --revision-id <id>          Exact Review publication.
  --mapping-version <number>  Current mapping revision from plan progress.
  --step <ids...>             Stable step IDs.
  --idempotency-key <key>     Reuse only for the same mapping intent.
  --tracker <id>              Tracker ID.
  --record <id>               Tracker record ID.
  -h, --help                  display help for command
```

#### `commentary reviews plan progress --help`

```text
Usage: commentary reviews plan progress [options] <reviewId>

Read native execution progress and the current mapping revision for an exact
plan.

Options:
  --revision-id <id>  Exact Review publication.
  -h, --help          display help for command
```

#### `commentary reviews plan step --help`

```text
Usage: commentary reviews plan step [options] <reviewId>

Read one exact step.

Options:
  --revision-id <id>  Exact Review publication.
  --step <id>         Stable step ID.
  -h, --help          display help for command
```

#### `commentary reviews plan track --help`

```text
Usage: commentary reviews plan track [options] <reviewId>

Create a checklist Tracker for the selected plan steps.

Options:
  --revision-id <id>          Exact Review publication.
  --mapping-version <number>  Current mapping revision from plan progress.
  --step <ids...>             Stable step IDs.
  --idempotency-key <key>     Reuse only for the same mapping intent.
  -h, --help                  display help for command
```

#### `commentary reviews plan unmap --help`

```text
Usage: commentary reviews plan unmap [options] <reviewId>

Remove the native Tracker mapping from the selected plan steps.

Options:
  --revision-id <id>          Exact Review publication.
  --mapping-version <number>  Current mapping revision from plan progress.
  --step <ids...>             Stable step IDs.
  --idempotency-key <key>     Reuse only for the same mapping intent.
  -h, --help                  display help for command
```

### `commentary reviews profiles --help`

```text
Usage: commentary reviews profiles [options] [command]

Options:
  -h, --help         display help for command

Commands:
  resolve [options]  resolveReviewSubjectProfiles; Scopes:
                     commentary.reviews.read, commentary.review_profiles.read.
  help [command]     display help for command
```

#### `commentary reviews profiles resolve --help`

```text
Usage: commentary reviews profiles resolve [options]

resolveReviewSubjectProfiles; Scopes: commentary.reviews.read,
commentary.review_profiles.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --file <path>          JSON/core YAML request.
  --stdin                Read request from standard input.
  -h, --help             display help for command
```

### `commentary reviews publish --help`

```text
Usage: commentary reviews publish [options] <reviewId>

reviseReview; Publish exact targets with intent, plan, selection, Guide paths or
deliveryBaselineRevisionId. Scopes: commentary.reviews.read,
commentary.reviews.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the prior read.
  --idempotency-key <key>  Reuse for an exact retry only.
  --file <path>            JSON/core YAML request.
  --stdin                  Read request from standard input.
  --guide <file>           Guide Markdown including optional ReviewPath blocks.
  --intent <file>          Intent narrative Markdown.
  --plan <file>            Plan narrative Markdown. Supply plan.title in the
                           payload.
  -h, --help               display help for command
```

### `commentary reviews recipients --help`

```text
Usage: commentary reviews recipients [options] [command]

Options:
  -h, --help                 display help for command

Commands:
  list [options] <reviewId>  listReviewResponseRecipients; Scopes:
                             commentary.reviews.read, commentary.reviews.write.
  resolve [options]          resolveReviewSubjectRecipients; Scopes:
                             commentary.reviews.read.
  help [command]             display help for command
```

#### `commentary reviews recipients list --help`

```text
Usage: commentary reviews recipients list [options] <reviewId>

listReviewResponseRecipients; Scopes: commentary.reviews.read,
commentary.reviews.write.

Options:
  --correlation-id <id>         Request correlation ID.
  --search <value>              Server search query.
  --cursor <value>              Server cursor query.
  --limit <value>               Server limit query. (default: "25")
  --profile-version-id <value>  Server profileVersionId query.
  -h, --help                    display help for command
```

#### `commentary reviews recipients resolve --help`

```text
Usage: commentary reviews recipients resolve [options]

resolveReviewSubjectRecipients; Scopes: commentary.reviews.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --file <path>          JSON/core YAML request.
  --stdin                Read request from standard input.
  -h, --help             display help for command
```

### `commentary reviews request --help`

```text
Usage: commentary reviews request [options] <reviewId>

requestReviewResponse; Request a native response on the selected Review. Scopes:
commentary.reviews.read, commentary.reviews.write,
commentary.interactions.create.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the prior read.
  --idempotency-key <key>  Reuse for an exact retry only.
  --file <path>            JSON/core YAML request.
  --stdin                  Read request from standard input.
  -h, --help               display help for command
```

### `commentary reviews responder --help`

```text
Usage: commentary reviews responder [options] [command]

Options:
  -h, --help      display help for command

Commands:
  work [options]  processReviewResponderWork; Scopes: commentary.reviews.read,
                  commentary.reviews.write.
  run [options]   Answer assigned Review conversations with adaptive polling and
                  optional signed webhook wake-ups.
  help [command]  display help for command
```

#### `commentary reviews responder run --help`

```text
Usage: commentary reviews responder run [options]

Answer assigned Review conversations with adaptive polling and optional signed
webhook wake-ups.

Options:
  --poll-min-seconds <seconds>  Starting poll interval in seconds (5–60).
                                (default: "5")
  --poll-max-seconds <seconds>  Maximum idle and error backoff in seconds
                                (5–600). (default: "60")
  --fallback-seconds <seconds>  Idle poll interval when using webhooks (60–600).
                                (default: "120")
  --webhook-port <port>         Listen for signed POST requests at
                                /review-responder/wakeup.
  --listen-address <address>    Webhook listener address behind an HTTPS proxy.
                                (default: "127.0.0.1")
  --once                        Check for one job and exit.
  -h, --help                    display help for command
```

#### `commentary reviews responder work --help`

```text
Usage: commentary reviews responder work [options]

processReviewResponderWork; Scopes: commentary.reviews.read,
commentary.reviews.write.

Options:
  --correlation-id <id>  Request correlation ID.
  --file <path>          JSON/core YAML request.
  --stdin                Read request from standard input.
  -h, --help             display help for command
```

### `commentary reviews responses --help`

```text
Usage: commentary reviews responses [options] [command]

Options:
  -h, --help                 display help for command

Commands:
  list [options] <reviewId>  listReviewResponses; Scopes:
                             commentary.reviews.read,
                             commentary.interactions.read.
  help [command]             display help for command
```

#### `commentary reviews responses list --help`

```text
Usage: commentary reviews responses list [options] <reviewId>

listReviewResponses; Scopes: commentary.reviews.read,
commentary.interactions.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --after <value>        Server after query.
  --revision-id <value>  Server revisionId query.
  -h, --help             display help for command
```

### `commentary reviews restore --help`

```text
Usage: commentary reviews restore [options] <reviewId>

restoreReview; Scopes: commentary.reviews.read, commentary.reviews.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the prior read.
  --idempotency-key <key>  Reuse for an exact retry only.
  -h, --help               display help for command
```

### `commentary reviews room --help`

```text
Usage: commentary reviews room [options] [command]

Options:
  -h, --help                    display help for command

Commands:
  request [options] <reviewId>  requestReviewPlanningWork; Request focused
                                contribution, challenge, investigation or
                                synthesis with an exact target, thread and
                                recipient. Explicit Interaction creation consent
                                is required. Scopes: commentary.reviews.read,
                                commentary.reviews.write,
                                commentary.interactions.create.
  read [options] <reviewId>     readReviewRoom; Read a conversation,
                                Expectations & evidence, invitations, or an
                                authorized source passage at an exact Review
                                revision. Scopes: commentary.reviews.read.
  write [options] <reviewId>    writeReviewRoom; Send, propose, or apply a
                                change at an exact Review revision. Include
                                revision and an exact-intent retry ID in the
                                payload. Scopes: commentary.reviews.read,
                                commentary.reviews.write.
  help [command]                display help for command
```

#### `commentary reviews room read --help`

```text
Usage: commentary reviews room read [options] <reviewId>

readReviewRoom; Read a conversation, Expectations & evidence, invitations, or an
authorized source passage at an exact Review revision. Scopes:
commentary.reviews.read.

Options:
  --correlation-id <id>        Request correlation ID.
  --revision <value>           Server revision query.
  --view <value>               Server view query.
  --thread <value>             Server thread query.
  --before <value>             Server before query.
  --after <value>              Server after query.
  --at <value>                 Server at query.
  --pinned <value>             Server pinned query.
  --entry <value>              Server entry query.
  --evidence-revision <value>  Server evidenceRevision query.
  --q <value>                  Server q query.
  --target <value>             Server target query.
  --file <value>               Server file query.
  --first <value>              Server first query.
  -h, --help                   display help for command
```

#### `commentary reviews room request --help`

```text
Usage: commentary reviews room request [options] <reviewId>

requestReviewPlanningWork; Request focused contribution, challenge,
investigation or synthesis with an exact target, thread and recipient. Explicit
Interaction creation consent is required. Scopes: commentary.reviews.read,
commentary.reviews.write, commentary.interactions.create.

Options:
  --correlation-id <id>    Request correlation ID.
  --idempotency-key <key>  Reuse for an exact retry only.
  --file <path>            JSON/core YAML request.
  --stdin                  Read request from standard input.
  -h, --help               display help for command
```

#### `commentary reviews room write --help`

```text
Usage: commentary reviews room write [options] <reviewId>

writeReviewRoom; Send, propose, or apply a change at an exact Review revision.
Include revision and an exact-intent retry ID in the payload. Scopes:
commentary.reviews.read, commentary.reviews.write.

Options:
  --correlation-id <id>  Request correlation ID.
  --file <path>          JSON/core YAML request.
  --stdin                Read request from standard input.
  --cite <json>          Exact ReviewRoomCitation JSON object.
  --request-agent <id>   Mention one agent on a cited work message.
  --reply-to <id>        Return a draft against the original work request.
  --work-kind <kind>     contribute, challenge, investigate or synthesize.
  -h, --help             display help for command
```

### `commentary reviews selection --help`

```text
Usage: commentary reviews selection [options] [command]

Options:
  -h, --help                    display help for command

Commands:
  resolve [options] <reviewId>  resolveReviewSelection; Scopes:
                                commentary.reviews.read.
  help [command]                display help for command
```

#### `commentary reviews selection resolve --help`

```text
Usage: commentary reviews selection resolve [options] <reviewId>

resolveReviewSelection; Scopes: commentary.reviews.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --file <path>          JSON/core YAML request.
  --stdin                Read request from standard input.
  -h, --help             display help for command
```

### `commentary reviews subject --help`

```text
Usage: commentary reviews subject [options] [command]

Options:
  -h, --help            display help for command

Commands:
  recipients [options]  listReviewSubjectRecipients; Scopes:
                        commentary.reviews.read.
  help [command]        display help for command
```

#### `commentary reviews subject recipients --help`

```text
Usage: commentary reviews subject recipients [options]

listReviewSubjectRecipients; Scopes: commentary.reviews.read.

Options:
  --correlation-id <id>         Request correlation ID.
  --subject <value>             Server subject query.
  --native-revision-id <value>  Server nativeRevisionId query.
  --targets <value>             Server targets query.
  --search <value>              Server search query.
  --cursor <value>              Server cursor query.
  --limit <value>               Server limit query. (default: "25")
  -h, --help                    display help for command
```

### `commentary reviews tracking --help`

```text
Usage: commentary reviews tracking [options] [command]

Options:
  -h, --help                 display help for command

Commands:
  get [options] <reviewId>   getReviewPlanTracking; Scopes:
                             commentary.reviews.read, commentary.trackers.read.
  save [options] <reviewId>  saveReviewPlanTracking; Scopes:
                             commentary.reviews.read, commentary.reviews.write,
                             commentary.trackers.read,
                             commentary.trackers.write.
  help [command]             display help for command
```

#### `commentary reviews tracking get --help`

```text
Usage: commentary reviews tracking get [options] <reviewId>

getReviewPlanTracking; Scopes: commentary.reviews.read,
commentary.trackers.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --revision <value>     Server revision query.
  -h, --help             display help for command
```

#### `commentary reviews tracking save --help`

```text
Usage: commentary reviews tracking save [options] <reviewId>

saveReviewPlanTracking; Scopes: commentary.reviews.read,
commentary.reviews.write, commentary.trackers.read, commentary.trackers.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --idempotency-key <key>  Reuse for an exact retry only.
  --file <path>            JSON/core YAML request.
  --stdin                  Read request from standard input.
  -h, --help               display help for command
```

### `commentary reviews update --help`

```text
Usage: commentary reviews update [options] <reviewId>

updateReview; Scopes: commentary.reviews.read, commentary.reviews.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the prior read.
  --idempotency-key <key>  Reuse for an exact retry only.
  --file <path>            JSON/core YAML request.
  --stdin                  Read request from standard input.
  -h, --help               display help for command
```

### `commentary reviews versions --help`

```text
Usage: commentary reviews versions [options] [command]

Options:
  -h, --help                 display help for command

Commands:
  list [options] <reviewId>  listReviewVersions; Scopes:
                             commentary.reviews.read.
  help [command]             display help for command
```

#### `commentary reviews versions list --help`

```text
Usage: commentary reviews versions list [options] <reviewId>

listReviewVersions; Scopes: commentary.reviews.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --cursor <value>       Server cursor query.
  --limit <value>        Server limit query. (default: "25")
  -h, --help             display help for command
```

### `commentary reviews work --help`

```text
Usage: commentary reviews work [options] [command] <reviewId>

listReviewWorkLinks; Scopes: commentary.reviews.read,
commentary.interactions.read, commentary.trackers.read.

Options:
  --correlation-id <id>                 Request correlation ID.
  --action-id <value>                   Server actionId query.
  --finding-id <value>                  Server findingId query.
  -h, --help                            display help for command

Commands:
  link [options] <reviewId>             linkReviewWork; Scopes:
                                        commentary.reviews.read,
                                        commentary.reviews.write,
                                        commentary.interactions.read,
                                        commentary.trackers.read,
                                        commentary.trackers.write.
  return [options] <reviewId> <linkId>  returnReviewWork; Scopes:
                                        commentary.reviews.read,
                                        commentary.reviews.write,
                                        commentary.interactions.read,
                                        commentary.trackers.read,
                                        commentary.trackers.write.
```

#### `commentary reviews work link --help`

```text
Usage: commentary reviews work link [options] <reviewId>

linkReviewWork; Scopes: commentary.reviews.read, commentary.reviews.write,
commentary.interactions.read, commentary.trackers.read,
commentary.trackers.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the prior read.
  --idempotency-key <key>  Reuse for an exact retry only.
  --file <path>            JSON/core YAML request.
  --stdin                  Read request from standard input.
  -h, --help               display help for command
```

#### `commentary reviews work return --help`

```text
Usage: commentary reviews work return [options] <reviewId> <linkId>

returnReviewWork; Scopes: commentary.reviews.read, commentary.reviews.write,
commentary.interactions.read, commentary.trackers.read,
commentary.trackers.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the prior read.
  --idempotency-key <key>  Reuse for an exact retry only.
  --file <path>            JSON/core YAML request.
  --stdin                  Read request from standard input.
  -h, --help               display help for command
```

## `commentary review-session --help`

```text
Usage: commentary review-session [options] [command]

Compose immutable review manifests and request exact human Decisions.

Options:
  -h, --help                                   display help for command

Commands:
  create [options]                             createProjectReviewSession; Scopes: commentary.project_reviews.write.
  list [options]                               listProjectReviewSessions; Scopes: commentary.project_reviews.read.
  candidates [options]                         listProjectReviewCandidates; Scopes: commentary.project_reviews.read.
  get|status [options] <sessionId>             getProjectReviewSession; Scopes: commentary.project_reviews.read.
  revision [options] <sessionId>               reviseProjectReviewSession; Scopes: commentary.project_reviews.write.
  manifest [options] <sessionId> <revisionId>  getProjectReviewManifest; Scopes: commentary.project_reviews.read.
  update [options] <sessionId>                 updateProjectReviewSession; Scopes: commentary.project_reviews.write.
  archive [options] <sessionId>                archiveProjectReviewSession; Scopes: commentary.project_reviews.write.
  restore [options] <sessionId>                restoreProjectReviewSession; Scopes: commentary.project_reviews.write.
  revisions [options] <sessionId>              listProjectReviewRevisions; Scopes: commentary.project_reviews.read.
  resources
  participants
  discussion
  request
  request-review [options] <sessionId>         requestProjectAcceptance; Scopes: commentary.project_reviews.write, commentary.interactions.create.
  acceptance
  impact
  activity [options] <sessionId>               listProjectReviewActivity; Scopes: commentary.project_reviews.read.
  feedback [options] <sessionId>               listProjectReviewFeedback; Scopes: commentary.project_reviews.read, commentary.comments.read.
  help [command]                               display help for command
```

### `commentary review-session acceptance --help`

```text
Usage: commentary review-session acceptance [options] [command]

Options:
  -h, --help                 display help for command

Commands:
  get [options] <sessionId>  getProjectAcceptance; Scopes:
                             commentary.project_reviews.read,
                             commentary.interactions.read.
  help [command]             display help for command
```

#### `commentary review-session acceptance get --help`

```text
Usage: commentary review-session acceptance get [options] <sessionId>

getProjectAcceptance; Scopes: commentary.project_reviews.read,
commentary.interactions.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --after <value>        Server after query.
  -h, --help             display help for command
```

### `commentary review-session activity --help`

```text
Usage: commentary review-session activity [options] <sessionId>

listProjectReviewActivity; Scopes: commentary.project_reviews.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --cursor <value>       Server cursor query.
  --limit <value>        Server limit query. (default: "25")
  --wait-ms <value>      Server waitMs query.
  --timeout <seconds>    Bounded wait (1 to 3600 seconds); durable cursor is
                         returned.
  -h, --help             display help for command
```

### `commentary review-session archive --help`

```text
Usage: commentary review-session archive [options] <sessionId>

archiveProjectReviewSession; Scopes: commentary.project_reviews.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the prior read.
  --idempotency-key <key>  Reuse for an exact retry only.
  -h, --help               display help for command
```

### `commentary review-session candidates --help`

```text
Usage: commentary review-session candidates [options]

listProjectReviewCandidates; Scopes: commentary.project_reviews.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --cursor <value>       Server cursor query.
  --limit <value>        Server limit query. (default: "25")
  -h, --help             display help for command
```

### `commentary review-session create --help`

```text
Usage: commentary review-session create [options]

createProjectReviewSession; Scopes: commentary.project_reviews.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --idempotency-key <key>  Reuse for an exact retry only.
  --file <path>            JSON/core YAML request.
  --stdin                  Read request from standard input.
  -h, --help               display help for command
```

### `commentary review-session discussion --help`

```text
Usage: commentary review-session discussion [options] [command]

Options:
  -h, --help                                 display help for command

Commands:
  list [options] <sessionId>                 listProjectReviewDiscussion; Scopes: commentary.project_reviews.read, commentary.comments.read.
  create [options] <sessionId>               createProjectReviewDiscussion; Scopes: commentary.project_reviews.write, commentary.comments.write.
  comments [options] <sessionId> <threadId>  listProjectReviewDiscussionComments; Scopes: commentary.project_reviews.read, commentary.comments.read.
  reply [options] <sessionId> <threadId>     replyProjectReviewDiscussion; Scopes: commentary.project_reviews.write, commentary.comments.write.
  help [command]                             display help for command
```

#### `commentary review-session discussion comments --help`

```text
Usage: commentary review-session discussion comments [options] <sessionId> <threadId>

listProjectReviewDiscussionComments; Scopes: commentary.project_reviews.read,
commentary.comments.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --cursor <value>       Server cursor query.
  --limit <value>        Server limit query. (default: "25")
  -h, --help             display help for command
```

#### `commentary review-session discussion create --help`

```text
Usage: commentary review-session discussion create [options] <sessionId>

createProjectReviewDiscussion; Scopes: commentary.project_reviews.write,
commentary.comments.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the prior read.
  --idempotency-key <key>  Reuse for an exact retry only.
  --file <path>            JSON/core YAML request.
  --stdin                  Read request from standard input.
  -h, --help               display help for command
```

#### `commentary review-session discussion list --help`

```text
Usage: commentary review-session discussion list [options] <sessionId>

listProjectReviewDiscussion; Scopes: commentary.project_reviews.read,
commentary.comments.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --cursor <value>       Server cursor query.
  --limit <value>        Server limit query. (default: "25")
  -h, --help             display help for command
```

#### `commentary review-session discussion reply --help`

```text
Usage: commentary review-session discussion reply [options] <sessionId> <threadId>

replyProjectReviewDiscussion; Scopes: commentary.project_reviews.write,
commentary.comments.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the prior read.
  --idempotency-key <key>  Reuse for an exact retry only.
  --file <path>            JSON/core YAML request.
  --stdin                  Read request from standard input.
  -h, --help               display help for command
```

### `commentary review-session feedback --help`

```text
Usage: commentary review-session feedback [options] <sessionId>

listProjectReviewFeedback; Scopes: commentary.project_reviews.read,
commentary.comments.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --cursor <value>       Server cursor query.
  --limit <value>        Server limit query. (default: "25")
  --wait-ms <value>      Server waitMs query.
  --timeout <seconds>    Bounded wait (1 to 3600 seconds); durable cursor is
                         returned.
  -h, --help             display help for command
```

### `commentary review-session get --help`

```text
Usage: commentary review-session get|status [options] <sessionId>

getProjectReviewSession; Scopes: commentary.project_reviews.read.

Options:
  --correlation-id <id>  Request correlation ID.
  -h, --help             display help for command
```

### `commentary review-session impact --help`

```text
Usage: commentary review-session impact [options] [command]

Options:
  -h, --help                     display help for command

Commands:
  compare [options] <sessionId>  compareProjectReviewRevisions; Scopes:
                                 commentary.project_reviews.read.
  help [command]                 display help for command
```

#### `commentary review-session impact compare --help`

```text
Usage: commentary review-session impact compare [options] <sessionId>

compareProjectReviewRevisions; Scopes: commentary.project_reviews.read.

Options:
  --correlation-id <id>       Request correlation ID.
  --from-revision-id <value>  Server fromRevisionId query.
  --to-revision-id <value>    Server toRevisionId query.
  --offset <value>            Server offset query.
  -h, --help                  display help for command
```

### `commentary review-session list --help`

```text
Usage: commentary review-session list [options]

listProjectReviewSessions; Scopes: commentary.project_reviews.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --cursor <value>       Server cursor query.
  --limit <value>        Server limit query. (default: "25")
  -h, --help             display help for command
```

### `commentary review-session manifest --help`

```text
Usage: commentary review-session manifest [options] <sessionId> <revisionId>

getProjectReviewManifest; Scopes: commentary.project_reviews.read.

Options:
  --correlation-id <id>  Request correlation ID.
  -h, --help             display help for command
```

### `commentary review-session participants --help`

```text
Usage: commentary review-session participants [options] [command]

Options:
  -h, --help                    display help for command

Commands:
  set [options] <sessionId>     setProjectReviewParticipant; Scopes:
                                commentary.project_reviews.write.
  remove [options] <sessionId>  removeProjectReviewParticipant; Scopes:
                                commentary.project_reviews.write.
  help [command]                display help for command
```

#### `commentary review-session participants remove --help`

```text
Usage: commentary review-session participants remove [options] <sessionId>

removeProjectReviewParticipant; Scopes: commentary.project_reviews.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the prior read.
  --idempotency-key <key>  Reuse for an exact retry only.
  --file <path>            JSON/core YAML request.
  --stdin                  Read request from standard input.
  -h, --help               display help for command
```

#### `commentary review-session participants set --help`

```text
Usage: commentary review-session participants set [options] <sessionId>

setProjectReviewParticipant; Scopes: commentary.project_reviews.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the prior read.
  --idempotency-key <key>  Reuse for an exact retry only.
  --file <path>            JSON/core YAML request.
  --stdin                  Read request from standard input.
  -h, --help               display help for command
```

### `commentary review-session request --help`

```text
Usage: commentary review-session request [options] [command]

Options:
  -h, --help                    display help for command

Commands:
  review [options] <sessionId>  requestProjectReview; Scopes:
                                commentary.project_reviews.write,
                                commentary.interactions.create.
  help [command]                display help for command
```

#### `commentary review-session request review --help`

```text
Usage: commentary review-session request review [options] <sessionId>

requestProjectReview; Scopes: commentary.project_reviews.write,
commentary.interactions.create.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the prior read.
  --idempotency-key <key>  Reuse for an exact retry only.
  --file <path>            JSON/core YAML request.
  --stdin                  Read request from standard input.
  -h, --help               display help for command
```

### `commentary review-session request-review --help`

```text
Usage: commentary review-session request-review [options] <sessionId>

requestProjectAcceptance; Scopes: commentary.project_reviews.write,
commentary.interactions.create.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the prior read.
  --idempotency-key <key>  Reuse for an exact retry only.
  --file <path>            JSON/core YAML request.
  --stdin                  Read request from standard input.
  -h, --help               display help for command
```

### `commentary review-session resources --help`

```text
Usage: commentary review-session resources [options] [command]

Options:
  -h, --help                    display help for command

Commands:
  list [options] <sessionId>    listProjectReviewTargets; Scopes:
                                commentary.project_reviews.read.
  link [options] <sessionId>    Create an immutable manifest revision from one
                                exact target; no source access is granted.
  unlink [options] <sessionId>  Create an immutable manifest revision from one
                                exact target; no source access is granted.
  help [command]                display help for command
```

#### `commentary review-session resources link --help`

```text
Usage: commentary review-session resources link [options] <sessionId>

Create an immutable manifest revision from one exact target; no source access is
granted.

Options:
  --file <path>            Object containing exactly one exact target.
  --stdin                  Read target object from standard input.
  --etag <etag>            Exact Session ETag.
  --idempotency-key <key>  Exact retry identity.
  --correlation-id <id>    Request correlation ID.
  -h, --help               display help for command
```

#### `commentary review-session resources list --help`

```text
Usage: commentary review-session resources list [options] <sessionId>

listProjectReviewTargets; Scopes: commentary.project_reviews.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --cursor <value>       Server cursor query.
  --limit <value>        Server limit query. (default: "25")
  -h, --help             display help for command
```

#### `commentary review-session resources unlink --help`

```text
Usage: commentary review-session resources unlink [options] <sessionId>

Create an immutable manifest revision from one exact target; no source access is
granted.

Options:
  --file <path>            Object containing exactly one exact target.
  --stdin                  Read target object from standard input.
  --etag <etag>            Exact Session ETag.
  --idempotency-key <key>  Exact retry identity.
  --correlation-id <id>    Request correlation ID.
  -h, --help               display help for command
```

### `commentary review-session restore --help`

```text
Usage: commentary review-session restore [options] <sessionId>

restoreProjectReviewSession; Scopes: commentary.project_reviews.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the prior read.
  --idempotency-key <key>  Reuse for an exact retry only.
  -h, --help               display help for command
```

### `commentary review-session revision --help`

```text
Usage: commentary review-session revision [options] <sessionId>

reviseProjectReviewSession; Scopes: commentary.project_reviews.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the prior read.
  --idempotency-key <key>  Reuse for an exact retry only.
  --file <path>            JSON/core YAML request.
  --stdin                  Read request from standard input.
  -h, --help               display help for command
```

### `commentary review-session revisions --help`

```text
Usage: commentary review-session revisions [options] <sessionId>

listProjectReviewRevisions; Scopes: commentary.project_reviews.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --cursor <value>       Server cursor query.
  --limit <value>        Server limit query. (default: "25")
  -h, --help             display help for command
```

### `commentary review-session status --help`

```text
Usage: commentary review-session get|status [options] <sessionId>

getProjectReviewSession; Scopes: commentary.project_reviews.read.

Options:
  --correlation-id <id>  Request correlation ID.
  -h, --help             display help for command
```

### `commentary review-session update --help`

```text
Usage: commentary review-session update [options] <sessionId>

updateProjectReviewSession; Scopes: commentary.project_reviews.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the prior read.
  --idempotency-key <key>  Reuse for an exact retry only.
  --file <path>            JSON/core YAML request.
  --stdin                  Read request from standard input.
  -h, --help               display help for command
```

## `commentary source-snapshot --help`

```text
Usage: commentary source-snapshot [options] [command]

Publish and inspect authorized exact source provenance.

Options:
  -h, --help                               display help for command

Commands:
  publish|reference [options]              publishSourceSnapshot; Scopes: commentary.source_snapshots.write.
  get [options] <snapshotId>               getSourceSnapshot; Scopes: commentary.source_snapshots.read.
  tree [options] <snapshotId>              getSourceTree; Scopes: commentary.source_snapshots.read.
  file [options] <snapshotId>              getSourceFile; Scopes: commentary.source_snapshots.read.
  capture
  purge [options] <snapshotId>             purgeSourceSnapshot; Scopes: commentary.source_snapshots.write.
  export [options] <snapshotId>            exportSourceSnapshot; Scopes: commentary.source_snapshots.read.
  search [options] <snapshotId>            searchSourceSnapshot; Scopes: commentary.source_snapshots.read.
  threads
  publish-directory [options] <directory>  Freeze bounded local source bytes, resume their transfer, and publish an uploaded-provenance snapshot.
  help [command]                           display help for command
```

### `commentary source-snapshot capture --help`

```text
Usage: commentary source-snapshot capture [options] [command]

Options:
  -h, --help                     display help for command

Commands:
  status [options] <snapshotId>  getSourceCapture; Scopes:
                                 commentary.source_snapshots.read.
  retry [options] <snapshotId>   retrySourceCapture; Scopes:
                                 commentary.source_snapshots.write.
  cancel [options] <snapshotId>  cancelSourceCapture; Scopes:
                                 commentary.source_snapshots.write.
  help [command]                 display help for command
```

#### `commentary source-snapshot capture cancel --help`

```text
Usage: commentary source-snapshot capture cancel [options] <snapshotId>

cancelSourceCapture; Scopes: commentary.source_snapshots.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the prior read.
  --idempotency-key <key>  Reuse for an exact retry only.
  -h, --help               display help for command
```

#### `commentary source-snapshot capture retry --help`

```text
Usage: commentary source-snapshot capture retry [options] <snapshotId>

retrySourceCapture; Scopes: commentary.source_snapshots.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the prior read.
  --idempotency-key <key>  Reuse for an exact retry only.
  -h, --help               display help for command
```

#### `commentary source-snapshot capture status --help`

```text
Usage: commentary source-snapshot capture status [options] <snapshotId>

getSourceCapture; Scopes: commentary.source_snapshots.read.

Options:
  --correlation-id <id>  Request correlation ID.
  -h, --help             display help for command
```

### `commentary source-snapshot export --help`

```text
Usage: commentary source-snapshot export [options] <snapshotId>

exportSourceSnapshot; Scopes: commentary.source_snapshots.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --cursor <value>       Server cursor query.
  --limit <value>        Server limit query. (default: "25")
  -h, --help             display help for command
```

### `commentary source-snapshot file --help`

```text
Usage: commentary source-snapshot file [options] <snapshotId>

getSourceFile; Scopes: commentary.source_snapshots.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --path <value>         Server path query.
  --start-line <value>   Server startLine query.
  --line-count <value>   Server lineCount query.
  -h, --help             display help for command
```

### `commentary source-snapshot get --help`

```text
Usage: commentary source-snapshot get [options] <snapshotId>

getSourceSnapshot; Scopes: commentary.source_snapshots.read.

Options:
  --correlation-id <id>  Request correlation ID.
  -h, --help             display help for command
```

### `commentary source-snapshot publish --help`

```text
Usage: commentary source-snapshot publish|reference [options]

publishSourceSnapshot; Scopes: commentary.source_snapshots.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --idempotency-key <key>  Reuse for an exact retry only.
  --file <path>            JSON/core YAML request.
  --stdin                  Read request from standard input.
  -h, --help               display help for command
```

### `commentary source-snapshot publish-directory --help`

```text
Usage: commentary source-snapshot publish-directory [options] <directory>

Freeze bounded local source bytes, resume their transfer, and publish an
uploaded-provenance snapshot.

Options:
  --file <path>            Source request JSON/YAML with uploaded reference and
                           repository Resource.
  --stdin                  Read the source request object.
  --idempotency-key <key>  Reuse for exact retries only.
  --correlation-id <id>    Request correlation ID.
  --dry-run                Collect and validate without upload or local metadata
                           writes.
  --no-open                Keep publication non-interactive.
  -h, --help               display help for command
```

### `commentary source-snapshot purge --help`

```text
Usage: commentary source-snapshot purge [options] <snapshotId>

purgeSourceSnapshot; Scopes: commentary.source_snapshots.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the prior read.
  --idempotency-key <key>  Reuse for an exact retry only.
  -h, --help               display help for command
```

### `commentary source-snapshot reference --help`

```text
Usage: commentary source-snapshot publish|reference [options]

publishSourceSnapshot; Scopes: commentary.source_snapshots.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --idempotency-key <key>  Reuse for an exact retry only.
  --file <path>            JSON/core YAML request.
  --stdin                  Read request from standard input.
  -h, --help               display help for command
```

### `commentary source-snapshot search --help`

```text
Usage: commentary source-snapshot search [options] <snapshotId>

searchSourceSnapshot; Scopes: commentary.source_snapshots.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --file <path>          JSON/core YAML request.
  --stdin                Read request from standard input.
  -h, --help             display help for command
```

### `commentary source-snapshot threads --help`

```text
Usage: commentary source-snapshot threads [options] [command]

Options:
  -h, --help                     display help for command

Commands:
  list [options] <snapshotId>    listSourceReviewThreads; Scopes:
                                 commentary.source_snapshots.read.
  mutate [options] <snapshotId>  mutateSourceReviewThread; Scopes:
                                 commentary.comments.write,
                                 commentary.source_snapshots.read.
  repair [options] <snapshotId>  repairSourceReviewThreads; Scopes:
                                 commentary.comments.write,
                                 commentary.source_snapshots.read.
  help [command]                 display help for command
```

#### `commentary source-snapshot threads list --help`

```text
Usage: commentary source-snapshot threads list [options] <snapshotId>

listSourceReviewThreads; Scopes: commentary.source_snapshots.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --path <value>         Server path query.
  --cursor <value>       Server cursor query.
  -h, --help             display help for command
```

#### `commentary source-snapshot threads mutate --help`

```text
Usage: commentary source-snapshot threads mutate [options] <snapshotId>

mutateSourceReviewThread; Scopes: commentary.comments.write,
commentary.source_snapshots.read.

Options:
  --correlation-id <id>    Request correlation ID.
  --idempotency-key <key>  Reuse for an exact retry only.
  --file <path>            JSON/core YAML request.
  --stdin                  Read request from standard input.
  -h, --help               display help for command
```

#### `commentary source-snapshot threads repair --help`

```text
Usage: commentary source-snapshot threads repair [options] <snapshotId>

repairSourceReviewThreads; Scopes: commentary.comments.write,
commentary.source_snapshots.read.

Options:
  --correlation-id <id>    Request correlation ID.
  --idempotency-key <key>  Reuse for an exact retry only.
  --file <path>            JSON/core YAML request.
  --stdin                  Read request from standard input.
  -h, --help               display help for command
```

### `commentary source-snapshot tree --help`

```text
Usage: commentary source-snapshot tree [options] <snapshotId>

getSourceTree; Scopes: commentary.source_snapshots.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --cursor <value>       Server cursor query.
  --limit <value>        Server limit query. (default: "25")
  --path <value>         Server path query.
  -h, --help             display help for command
```

## `commentary evidence --help`

```text
Usage: commentary evidence [options] [command]

Caller reports and independent verification receipts remain distinct.

Options:
  -h, --help                                            display help for command

Commands:
  attach [options]                                      attachProjectEvidence; Scopes: commentary.evidence.write.
  requirements
  claims
  get [options] <evidenceId>                            getProjectEvidence; Scopes: commentary.evidence.read.
  list [options]                                        listProjectEvidence; Scopes: commentary.evidence.read.
  reconcile [options] <evidenceId>                      updateProjectEvidence; Scopes: commentary.evidence.write.
  archive [options] <evidenceId>                        archiveProjectEvidence; Scopes: commentary.evidence.write.
  history [options] <evidenceId>                        listProjectEvidenceHistory; Scopes: commentary.evidence.read.
  link [options] <evidenceId>                           linkProjectEvidence; Scopes: commentary.evidence.write.
  report [options] <evidenceId>                         readProjectEvidenceReport; Scopes: commentary.evidence.read.
  export [options]                                      exportProjectEvidence; Scopes: commentary.evidence.read.
  import [options]                                      importProjectEvidence; Scopes: commentary.evidence.write.
  request-verification [options] <evidenceId>           requestProjectVerification; Scopes: commentary.evidence.verify.
  read-results [options] <evidenceId> <verificationId>  getProjectVerification; Scopes: commentary.evidence.read.
  verification
  help [command]                                        display help for command
```

### `commentary evidence archive --help`

```text
Usage: commentary evidence archive [options] <evidenceId>

archiveProjectEvidence; Scopes: commentary.evidence.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the prior read.
  --idempotency-key <key>  Reuse for an exact retry only.
  --file <path>            JSON/core YAML request.
  --stdin                  Read request from standard input.
  -h, --help               display help for command
```

### `commentary evidence attach --help`

```text
Usage: commentary evidence attach [options]

attachProjectEvidence; Scopes: commentary.evidence.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --idempotency-key <key>  Reuse for an exact retry only.
  --file <path>            JSON/core YAML request.
  --stdin                  Read request from standard input.
  -h, --help               display help for command
```

### `commentary evidence claims --help`

```text
Usage: commentary evidence claims [options] [command]

Options:
  -h, --help                   display help for command

Commands:
  create [options]             createProjectClaim; Scopes:
                               commentary.evidence.write.
  get [options] <claimId>      getProjectClaim; Scopes:
                               commentary.evidence.read.
  list [options]               listProjectClaims; Scopes:
                               commentary.evidence.read.
  update [options] <claimId>   updateProjectClaim; Scopes:
                               commentary.evidence.write.
  archive [options] <claimId>  archiveProjectClaim; Scopes:
                               commentary.evidence.write.
  help [command]               display help for command
```

#### `commentary evidence claims archive --help`

```text
Usage: commentary evidence claims archive [options] <claimId>

archiveProjectClaim; Scopes: commentary.evidence.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the prior read.
  --idempotency-key <key>  Reuse for an exact retry only.
  --file <path>            JSON/core YAML request.
  --stdin                  Read request from standard input.
  -h, --help               display help for command
```

#### `commentary evidence claims create --help`

```text
Usage: commentary evidence claims create [options]

createProjectClaim; Scopes: commentary.evidence.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --idempotency-key <key>  Reuse for an exact retry only.
  --file <path>            JSON/core YAML request.
  --stdin                  Read request from standard input.
  -h, --help               display help for command
```

#### `commentary evidence claims get --help`

```text
Usage: commentary evidence claims get [options] <claimId>

getProjectClaim; Scopes: commentary.evidence.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --revision-id <value>  Server revisionId query.
  -h, --help             display help for command
```

#### `commentary evidence claims list --help`

```text
Usage: commentary evidence claims list [options]

listProjectClaims; Scopes: commentary.evidence.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --context <value>      Server context query as a JSON object.
  --cursor <value>       Server cursor query.
  --limit <value>        Server limit query. (default: "25")
  --archived <value>     Server archived query.
  --search <value>       Server search query.
  -h, --help             display help for command
```

#### `commentary evidence claims update --help`

```text
Usage: commentary evidence claims update [options] <claimId>

updateProjectClaim; Scopes: commentary.evidence.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the prior read.
  --idempotency-key <key>  Reuse for an exact retry only.
  --file <path>            JSON/core YAML request.
  --stdin                  Read request from standard input.
  -h, --help               display help for command
```

### `commentary evidence export --help`

```text
Usage: commentary evidence export [options]

exportProjectEvidence; Scopes: commentary.evidence.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --context <value>      Server context query as a JSON object.
  -h, --help             display help for command
```

### `commentary evidence get --help`

```text
Usage: commentary evidence get [options] <evidenceId>

getProjectEvidence; Scopes: commentary.evidence.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --revision-id <value>  Server revisionId query.
  -h, --help             display help for command
```

### `commentary evidence history --help`

```text
Usage: commentary evidence history [options] <evidenceId>

listProjectEvidenceHistory; Scopes: commentary.evidence.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --cursor <value>       Server cursor query.
  --limit <value>        Server limit query. (default: "25")
  -h, --help             display help for command
```

### `commentary evidence import --help`

```text
Usage: commentary evidence import [options]

importProjectEvidence; Scopes: commentary.evidence.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --idempotency-key <key>  Reuse for an exact retry only.
  --file <path>            JSON/core YAML request.
  --stdin                  Read request from standard input.
  -h, --help               display help for command
```

### `commentary evidence link --help`

```text
Usage: commentary evidence link [options] <evidenceId>

linkProjectEvidence; Scopes: commentary.evidence.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the prior read.
  --idempotency-key <key>  Reuse for an exact retry only.
  --file <path>            JSON/core YAML request.
  --stdin                  Read request from standard input.
  -h, --help               display help for command
```

### `commentary evidence list --help`

```text
Usage: commentary evidence list [options]

listProjectEvidence; Scopes: commentary.evidence.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --context <value>      Server context query as a JSON object.
  --cursor <value>       Server cursor query.
  --limit <value>        Server limit query. (default: "25")
  --archived <value>     Server archived query.
  --search <value>       Server search query.
  -h, --help             display help for command
```

### `commentary evidence read-results --help`

```text
Usage: commentary evidence read-results [options] <evidenceId> <verificationId>

getProjectVerification; Scopes: commentary.evidence.read.

Options:
  --correlation-id <id>  Request correlation ID.
  -h, --help             display help for command
```

### `commentary evidence reconcile --help`

```text
Usage: commentary evidence reconcile [options] <evidenceId>

updateProjectEvidence; Scopes: commentary.evidence.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the prior read.
  --idempotency-key <key>  Reuse for an exact retry only.
  --file <path>            JSON/core YAML request.
  --stdin                  Read request from standard input.
  -h, --help               display help for command
```

### `commentary evidence report --help`

```text
Usage: commentary evidence report [options] <evidenceId>

readProjectEvidenceReport; Scopes: commentary.evidence.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --revision-id <value>  Server revisionId query.
  -h, --help             display help for command
```

### `commentary evidence request-verification --help`

```text
Usage: commentary evidence request-verification [options] <evidenceId>

requestProjectVerification; Scopes: commentary.evidence.verify.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the prior read.
  --idempotency-key <key>  Reuse for an exact retry only.
  --file <path>            JSON/core YAML request.
  --stdin                  Read request from standard input.
  -h, --help               display help for command
```

### `commentary evidence requirements --help`

```text
Usage: commentary evidence requirements [options] [command]

Options:
  -h, --help                         display help for command

Commands:
  create [options]                   createProjectRequirement; Scopes:
                                     commentary.evidence.write.
  get [options] <requirementId>      getProjectRequirement; Scopes:
                                     commentary.evidence.read.
  list [options]                     listProjectRequirements; Scopes:
                                     commentary.evidence.read.
  update [options] <requirementId>   updateProjectRequirement; Scopes:
                                     commentary.evidence.write.
  archive [options] <requirementId>  archiveProjectRequirement; Scopes:
                                     commentary.evidence.write.
  help [command]                     display help for command
```

#### `commentary evidence requirements archive --help`

```text
Usage: commentary evidence requirements archive [options] <requirementId>

archiveProjectRequirement; Scopes: commentary.evidence.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the prior read.
  --idempotency-key <key>  Reuse for an exact retry only.
  --file <path>            JSON/core YAML request.
  --stdin                  Read request from standard input.
  -h, --help               display help for command
```

#### `commentary evidence requirements create --help`

```text
Usage: commentary evidence requirements create [options]

createProjectRequirement; Scopes: commentary.evidence.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --idempotency-key <key>  Reuse for an exact retry only.
  --file <path>            JSON/core YAML request.
  --stdin                  Read request from standard input.
  -h, --help               display help for command
```

#### `commentary evidence requirements get --help`

```text
Usage: commentary evidence requirements get [options] <requirementId>

getProjectRequirement; Scopes: commentary.evidence.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --revision-id <value>  Server revisionId query.
  -h, --help             display help for command
```

#### `commentary evidence requirements list --help`

```text
Usage: commentary evidence requirements list [options]

listProjectRequirements; Scopes: commentary.evidence.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --context <value>      Server context query as a JSON object.
  --cursor <value>       Server cursor query.
  --limit <value>        Server limit query. (default: "25")
  --archived <value>     Server archived query.
  --search <value>       Server search query.
  -h, --help             display help for command
```

#### `commentary evidence requirements update --help`

```text
Usage: commentary evidence requirements update [options] <requirementId>

updateProjectRequirement; Scopes: commentary.evidence.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the prior read.
  --idempotency-key <key>  Reuse for an exact retry only.
  --file <path>            JSON/core YAML request.
  --stdin                  Read request from standard input.
  -h, --help               display help for command
```

### `commentary evidence verification --help`

```text
Usage: commentary evidence verification [options] [command]

Options:
  -h, --help                                                    display help for command

Commands:
  cancel [options] <evidenceId> <verificationId>                cancelProjectVerification; Scopes: commentary.evidence.verify.
  retry [options] <evidenceId> <verificationId>                 retryProjectVerification; Scopes: commentary.evidence.verify.
  artifact [options] <evidenceId> <verificationId> <contentId>  downloadProjectVerificationArtifact; Scopes: commentary.evidence.read.
  help [command]                                                display help for command
```

#### `commentary evidence verification artifact --help`

```text
Usage: commentary evidence verification artifact [options] <evidenceId> <verificationId> <contentId>

downloadProjectVerificationArtifact; Scopes: commentary.evidence.read.

Options:
  --correlation-id <id>  Request correlation ID.
  -h, --help             display help for command
```

#### `commentary evidence verification cancel --help`

```text
Usage: commentary evidence verification cancel [options] <evidenceId> <verificationId>

cancelProjectVerification; Scopes: commentary.evidence.verify.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the prior read.
  --idempotency-key <key>  Reuse for an exact retry only.
  -h, --help               display help for command
```

#### `commentary evidence verification retry --help`

```text
Usage: commentary evidence verification retry [options] <evidenceId> <verificationId>

retryProjectVerification; Scopes: commentary.evidence.verify.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the prior read.
  --idempotency-key <key>  Reuse for an exact retry only.
  -h, --help               display help for command
```

## `commentary expectations --help`

```text
Usage: commentary expectations [options] [command]

Reusable Review Profiles and their published versions.

Options:
  -h, --help                                 display help for command

Commands:
  create [options]                           createReviewProfile; scopes: commentary.review_profiles.write.
  list [options]                             listReviewProfiles; scopes: commentary.review_profiles.read.
  groups [options]                           listReviewProfileGroups; scopes: commentary.review_profiles.read.
  get [options] <profileId>                  getReviewProfile; scopes: commentary.review_profiles.read.
  version [options] <profileId> <versionId>  getReviewProfileVersion; scopes: commentary.review_profiles.read.
  update [options] <profileId>               updateReviewProfile; scopes: commentary.review_profiles.write.
  publish [options] <profileId>              publishReviewProfile; scopes: commentary.review_profiles.write.
  history [options] <profileId>              listReviewProfileHistory; scopes: commentary.review_profiles.read.
  bindings [options] <profileId>             listReviewProfileBindings; scopes: commentary.review_profiles.read.
  bind [options] <profileId>                 bindReviewProfile; scopes: commentary.review_profiles.write.
  unbind [options] <profileId> <bindingId>   unbindReviewProfile; scopes: commentary.review_profiles.write.
  round [options] <draftId> <revisionId>     getDraftRoundProfiles; scopes: commentary.review_profiles.read, commentary.review.read.
  help [command]                             display help for command
```

### `commentary expectations bind --help`

```text
Usage: commentary expectations bind [options] <profileId>

bindReviewProfile; scopes: commentary.review_profiles.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the previous read.
  --idempotency-key <key>  Reuse only for an exact retry.
  --file <path>            JSON/YAML request object.
  --stdin                  Read the request object from standard input.
  -h, --help               display help for command
```

### `commentary expectations bindings --help`

```text
Usage: commentary expectations bindings [options] <profileId>

listReviewProfileBindings; scopes: commentary.review_profiles.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --limit <value>        Server limit query. (default: "25")
  --cursor <value>       Server cursor query.
  -h, --help             display help for command
```

### `commentary expectations create --help`

```text
Usage: commentary expectations create [options]

createReviewProfile; scopes: commentary.review_profiles.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --idempotency-key <key>  Reuse only for an exact retry.
  --file <path>            JSON/YAML request object.
  --stdin                  Read the request object from standard input.
  -h, --help               display help for command
```

### `commentary expectations get --help`

```text
Usage: commentary expectations get [options] <profileId>

getReviewProfile; scopes: commentary.review_profiles.read.

Options:
  --correlation-id <id>  Request correlation ID.
  -h, --help             display help for command
```

### `commentary expectations groups --help`

```text
Usage: commentary expectations groups [options]

listReviewProfileGroups; scopes: commentary.review_profiles.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --search <value>       Server search query.
  --limit <value>        Server limit query. (default: "25")
  --cursor <value>       Server cursor query.
  -h, --help             display help for command
```

### `commentary expectations history --help`

```text
Usage: commentary expectations history [options] <profileId>

listReviewProfileHistory; scopes: commentary.review_profiles.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --limit <value>        Server limit query. (default: "25")
  --cursor <value>       Server cursor query.
  -h, --help             display help for command
```

### `commentary expectations list --help`

```text
Usage: commentary expectations list [options]

listReviewProfiles; scopes: commentary.review_profiles.read.

Options:
  --correlation-id <id>          Request correlation ID.
  --scope <value>                Server scope query.
  --search <value>               Server search query.
  --lifecycle <value>            Server lifecycle query.
  --include-scope-label <value>  Server includeScopeLabel query.
  --limit <value>                Server limit query. (default: "25")
  --cursor <value>               Server cursor query.
  -h, --help                     display help for command
```

### `commentary expectations publish --help`

```text
Usage: commentary expectations publish [options] <profileId>

publishReviewProfile; scopes: commentary.review_profiles.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the previous read.
  --idempotency-key <key>  Reuse only for an exact retry.
  -h, --help               display help for command
```

### `commentary expectations round --help`

```text
Usage: commentary expectations round [options] [command] <draftId> <revisionId>

getDraftRoundProfiles; scopes: commentary.review_profiles.read,
commentary.review.read.

Options:
  --correlation-id <id>                     Request correlation ID.
  -h, --help                                display help for command

Commands:
  catalog [options] <draftId> <revisionId>  listDraftRoundProfileCatalog; scopes: commentary.review_profiles.read, commentary.review.read.
  preview [options] <draftId> <revisionId>  previewDraftRoundProfile; scopes: commentary.review_profiles.read, commentary.review.read.
  apply [options] <draftId> <revisionId>    applyDraftRoundProfile; scopes: commentary.review_profiles.write, commentary.review.read.
```

#### `commentary expectations round apply --help`

```text
Usage: commentary expectations round apply [options] <draftId> <revisionId>

applyDraftRoundProfile; scopes: commentary.review_profiles.write,
commentary.review.read.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the previous read.
  --idempotency-key <key>  Reuse only for an exact retry.
  --file <path>            JSON/YAML request object.
  --stdin                  Read the request object from standard input.
  -h, --help               display help for command
```

#### `commentary expectations round catalog --help`

```text
Usage: commentary expectations round catalog [options] <draftId> <revisionId>

listDraftRoundProfileCatalog; scopes: commentary.review_profiles.read,
commentary.review.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --search <value>       Server search query.
  --limit <value>        Server limit query. (default: "25")
  --cursor <value>       Server cursor query.
  -h, --help             display help for command
```

#### `commentary expectations round preview --help`

```text
Usage: commentary expectations round preview [options] <draftId> <revisionId>

previewDraftRoundProfile; scopes: commentary.review_profiles.read,
commentary.review.read.

Options:
  --correlation-id <id>         Request correlation ID.
  --profile-id <value>          Server profileId query.
  --profile-version-id <value>  Server profileVersionId query.
  -h, --help                    display help for command
```

### `commentary expectations unbind --help`

```text
Usage: commentary expectations unbind [options] <profileId> <bindingId>

unbindReviewProfile; scopes: commentary.review_profiles.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the previous read.
  --idempotency-key <key>  Reuse only for an exact retry.
  -h, --help               display help for command
```

### `commentary expectations update --help`

```text
Usage: commentary expectations update [options] <profileId>

updateReviewProfile; scopes: commentary.review_profiles.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the previous read.
  --idempotency-key <key>  Reuse only for an exact retry.
  --file <path>            JSON/YAML request object.
  --stdin                  Read the request object from standard input.
  -h, --help               display help for command
```

### `commentary expectations version --help`

```text
Usage: commentary expectations version [options] <profileId> <versionId>

getReviewProfileVersion; scopes: commentary.review_profiles.read.

Options:
  --correlation-id <id>  Request correlation ID.
  -h, --help             display help for command
```

## `commentary assessments --help`

```text
Usage: commentary assessments [options] [command]

Exact human requests, finite agent assessments and native finding responses.

Options:
  -h, --help      display help for command

Commands:
  review
  help [command]  display help for command
```

### `commentary assessments review --help`

```text
Usage: commentary assessments review [options] [command]

Options:
  -h, --help                               display help for command

Commands:
  agent
  work [options]                           listReviewAgentAssessments; scopes: commentary.assessments.read, commentary.reviews.read.
  status [options] <requestId>             getReviewAgentAssessment; scopes: commentary.assessments.read, commentary.reviews.read.
  run [options] <requestId> <runId>        getReviewAssessmentRun; scopes: commentary.assessments.read, commentary.reviews.read.
  runs [options] <requestId>               listReviewAssessmentRuns; scopes: commentary.assessments.read, commentary.reviews.read.
  claim [options] <requestId>              claimReviewAssessment; scopes: commentary.assessments.execute, commentary.reviews.read.
  heartbeat [options] <requestId> <runId>  heartbeatReviewAssessment; scopes: commentary.assessments.execute, commentary.reviews.read.
  result [options] <requestId>             completeReviewAssessment; scopes: commentary.assessments.execute, commentary.reviews.read.
  fail [options] <requestId> <runId>       failReviewAssessment; scopes: commentary.assessments.execute, commentary.reviews.read.
  cancel [options] <requestId>             cancelReviewAssessment; scopes: commentary.assessments.request, commentary.reviews.read, commentary.reviews.write.
  retry [options] <requestId>              retryReviewAssessment; scopes: commentary.assessments.request, commentary.reviews.read, commentary.reviews.write.
  candidates [options]                     listReviewAssessmentCandidates; scopes: commentary.assessments.request, commentary.reviews.read, commentary.reviews.write.
  findings [options]                       listReviewAssessmentFindings; scopes: commentary.assessments.read, commentary.reviews.read.
  finding
  remediation
  help [command]                           display help for command
```

#### `commentary assessments review agent --help`

```text
Usage: commentary assessments review agent [options] [command]

Options:
  -h, --help         display help for command

Commands:
  request [options]  requestReviewAgentAssessment; scopes:
                     commentary.assessments.request, commentary.reviews.read,
                     commentary.reviews.write.
  help [command]     display help for command
```

#### `commentary assessments review agent request --help`

```text
Usage: commentary assessments review agent request [options]

requestReviewAgentAssessment; scopes: commentary.assessments.request,
commentary.reviews.read, commentary.reviews.write.

Options:
  --baseline <revision>    Exact assessment baseline.
  --criterion <id...>      Agreed criterion IDs.
  --profile-version <id>   Original Profile version.
  --binding <id>           Original Profile binding.
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the previous read.
  --idempotency-key <key>  Reuse only for an exact retry.
  --file <path>            JSON/YAML request object.
  --stdin                  Read the request object from standard input.
  -h, --help               display help for command
```

#### `commentary assessments review cancel --help`

```text
Usage: commentary assessments review cancel [options] <requestId>

cancelReviewAssessment; scopes: commentary.assessments.request,
commentary.reviews.read, commentary.reviews.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the previous read.
  --idempotency-key <key>  Reuse only for an exact retry.
  -h, --help               display help for command
```

#### `commentary assessments review candidates --help`

```text
Usage: commentary assessments review candidates [options]

listReviewAssessmentCandidates; scopes: commentary.assessments.request,
commentary.reviews.read, commentary.reviews.write.

Options:
  --correlation-id <id>  Request correlation ID.
  --review-id <value>    Server reviewId query.
  --revision-id <value>  Server revisionId query.
  --cursor <value>       Server cursor query.
  -h, --help             display help for command
```

#### `commentary assessments review claim --help`

```text
Usage: commentary assessments review claim [options] <requestId>

claimReviewAssessment; scopes: commentary.assessments.execute,
commentary.reviews.read.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the previous read.
  --idempotency-key <key>  Reuse only for an exact retry.
  -h, --help               display help for command
```

#### `commentary assessments review fail --help`

```text
Usage: commentary assessments review fail [options] <requestId> <runId>

failReviewAssessment; scopes: commentary.assessments.execute,
commentary.reviews.read.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the previous read.
  --idempotency-key <key>  Reuse only for an exact retry.
  --file <path>            JSON/YAML request object.
  --stdin                  Read the request object from standard input.
  -h, --help               display help for command
```

#### `commentary assessments review finding --help`

```text
Usage: commentary assessments review finding [options] [command]

Options:
  -h, --help                        display help for command

Commands:
  get [options] <findingId>         getReviewAssessmentFinding; scopes:
                                    commentary.assessments.read,
                                    commentary.reviews.read.
  reply [options] <findingId>       replyReviewAssessmentFinding; scopes:
                                    commentary.assessments.request,
                                    commentary.assessments.read,
                                    commentary.reviews.read.
  reassess [options] <findingId>    reassessReviewAssessmentFinding; scopes:
                                    commentary.assessments.request,
                                    commentary.assessments.read,
                                    commentary.reviews.read.
  contradict [options] <findingId>  contradictReviewAssessmentFinding; scopes:
                                    commentary.assessments.request,
                                    commentary.assessments.read,
                                    commentary.reviews.read.
  help [command]                    display help for command
```

#### `commentary assessments review finding contradict --help`

```text
Usage: commentary assessments review finding contradict [options] <findingId>

contradictReviewAssessmentFinding; scopes: commentary.assessments.request,
commentary.assessments.read, commentary.reviews.read.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the previous read.
  --idempotency-key <key>  Reuse only for an exact retry.
  --file <path>            JSON/YAML request object.
  --stdin                  Read the request object from standard input.
  -h, --help               display help for command
```

#### `commentary assessments review finding get --help`

```text
Usage: commentary assessments review finding get [options] <findingId>

getReviewAssessmentFinding; scopes: commentary.assessments.read,
commentary.reviews.read.

Options:
  --correlation-id <id>     Request correlation ID.
  --before <value>          Server before query.
  --limit <value>           Server limit query. (default: "25")
  --comment-cursor <value>  Server commentCursor query.
  -h, --help                display help for command
```

#### `commentary assessments review finding reassess --help`

```text
Usage: commentary assessments review finding reassess [options] <findingId>

reassessReviewAssessmentFinding; scopes: commentary.assessments.request,
commentary.assessments.read, commentary.reviews.read.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the previous read.
  --idempotency-key <key>  Reuse only for an exact retry.
  --file <path>            JSON/YAML request object.
  --stdin                  Read the request object from standard input.
  -h, --help               display help for command
```

#### `commentary assessments review finding reply --help`

```text
Usage: commentary assessments review finding reply [options] <findingId>

replyReviewAssessmentFinding; scopes: commentary.assessments.request,
commentary.assessments.read, commentary.reviews.read.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the previous read.
  --idempotency-key <key>  Reuse only for an exact retry.
  --file <path>            JSON/YAML request object.
  --stdin                  Read the request object from standard input.
  -h, --help               display help for command
```

#### `commentary assessments review findings --help`

```text
Usage: commentary assessments review findings [options]

listReviewAssessmentFindings; scopes: commentary.assessments.read,
commentary.reviews.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --review-id <value>    Server reviewId query.
  --cursor <value>       Server cursor query.
  --limit <value>        Server limit query. (default: "25")
  -h, --help             display help for command
```

#### `commentary assessments review heartbeat --help`

```text
Usage: commentary assessments review heartbeat [options] <requestId> <runId>

heartbeatReviewAssessment; scopes: commentary.assessments.execute,
commentary.reviews.read.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the previous read.
  --idempotency-key <key>  Reuse only for an exact retry.
  --file <path>            JSON/YAML request object.
  --stdin                  Read the request object from standard input.
  -h, --help               display help for command
```

#### `commentary assessments review remediation --help`

```text
Usage: commentary assessments review remediation [options] [command]

Options:
  -h, --help                    display help for command

Commands:
  report [options] <findingId>  respondReviewAssessmentFinding; scopes:
                                commentary.assessments.request,
                                commentary.assessments.read,
                                commentary.reviews.read.
  help [command]                display help for command
```

#### `commentary assessments review remediation report --help`

```text
Usage: commentary assessments review remediation report [options] <findingId>

respondReviewAssessmentFinding; scopes: commentary.assessments.request,
commentary.assessments.read, commentary.reviews.read.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the previous read.
  --idempotency-key <key>  Reuse only for an exact retry.
  --file <path>            JSON/YAML request object.
  --stdin                  Read the request object from standard input.
  -h, --help               display help for command
```

#### `commentary assessments review result --help`

```text
Usage: commentary assessments review result [options] <requestId>

completeReviewAssessment; scopes: commentary.assessments.execute,
commentary.reviews.read.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the previous read.
  --idempotency-key <key>  Reuse only for an exact retry.
  --file <path>            JSON/YAML request object.
  --stdin                  Read the request object from standard input.
  -h, --help               display help for command
```

#### `commentary assessments review retry --help`

```text
Usage: commentary assessments review retry [options] <requestId>

retryReviewAssessment; scopes: commentary.assessments.request,
commentary.reviews.read, commentary.reviews.write.

Options:
  --correlation-id <id>    Request correlation ID.
  --etag <etag>            Exact strong ETag from the previous read.
  --idempotency-key <key>  Reuse only for an exact retry.
  --file <path>            JSON/YAML request object.
  --stdin                  Read the request object from standard input.
  -h, --help               display help for command
```

#### `commentary assessments review run --help`

```text
Usage: commentary assessments review run [options] <requestId> <runId>

getReviewAssessmentRun; scopes: commentary.assessments.read,
commentary.reviews.read.

Options:
  --correlation-id <id>  Request correlation ID.
  -h, --help             display help for command
```

#### `commentary assessments review runs --help`

```text
Usage: commentary assessments review runs [options] <requestId>

listReviewAssessmentRuns; scopes: commentary.assessments.read,
commentary.reviews.read.

Options:
  --correlation-id <id>        Request correlation ID.
  --limit <value>              Server limit query. (default: "25")
  --before-generation <value>  Server beforeGeneration query.
  -h, --help                   display help for command
```

#### `commentary assessments review status --help`

```text
Usage: commentary assessments review status [options] <requestId>

getReviewAgentAssessment; scopes: commentary.assessments.read,
commentary.reviews.read.

Options:
  --correlation-id <id>  Request correlation ID.
  -h, --help             display help for command
```

#### `commentary assessments review work --help`

```text
Usage: commentary assessments review work [options]

listReviewAgentAssessments; scopes: commentary.assessments.read,
commentary.reviews.read.

Options:
  --correlation-id <id>  Request correlation ID.
  --review-id <value>    Server reviewId query.
  --cursor <value>       Server cursor query.
  --limit <value>        Server limit query. (default: "25")
  -h, --help             display help for command
```

## `commentary assurance --help`

```text
Usage: commentary assurance [options] [command]

Resumable Review and independent assessment workflows. Receipts contain
protected context; keep them private.

Options:
  -h, --help               display help for command

Commands:
  review [options]         Run exact canonical Review steps. Eligible humans
                           record Decisions in the browser.
  assess-review [options]  Run exact canonical Review steps. Eligible humans
                           record Decisions in the browser.
  help [command]           display help for command
```

### `commentary assurance assess-review --help`

```text
Usage: commentary assurance assess-review [options]

Run exact canonical Review steps. Eligible humans record Decisions in the
browser.

Options:
  --file <path>      Exact JSON steps, including ETags and retry identities.
  --stdin            Read the same plan from standard input.
  --receipt <path>   Private durable retry receipt; resume with identical
                     intent.
  --timeout-ms <ms>  Total workflow budget. (default: "60000")
  -h, --help         display help for command
```

### `commentary assurance review --help`

```text
Usage: commentary assurance review [options]

Run exact canonical Review steps. Eligible humans record Decisions in the
browser.

Options:
  --file <path>      Exact JSON steps, including ETags and retry identities.
  --stdin            Read the same plan from standard input.
  --receipt <path>   Private durable retry receipt; resume with identical
                     intent.
  --timeout-ms <ms>  Total workflow budget. (default: "60000")
  -h, --help         display help for command
```
