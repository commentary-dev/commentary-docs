# Agent capability matrix

The [canonical agent catalog](../../contracts/projects-agent-v1.json) identifies
the HTTP method and path, MCP family and action, required scopes and features,
request and response schemas, and conditional headers for each of the 235
implemented operations. The [MCP reference](mcp-tools.md) and
[HTTP reference](reference.md) are generated from the app. The
[Agent SDK operation map](../../packages/agent-sdk/src/project-operations.js)
captures the exact SDK group and method. Use deployed capability discovery to
determine what the current grant and server support.

| MCP family | Implemented operations |
| --- | ---: |
| `commentary_projects` | 30 |
| `commentary_trackers` | 52 |
| `review_package` | 19 |
| `project_review_session` | 23 |
| `codebase_review` | 13 |
| `project_evidence` | 25 |
| `commentary_reviews` | 40 |
| `commentary_review_profiles` | 15 |
| `commentary_assessments` | 18 |

## Review integration entry points

Registered agents can use the standalone `commentary_messages` MCP tool, the HTTP messages resource and the SDK messages group to discover their pending feedback through current domain read scopes. See [Agent communication](../engineering/agent-communication.md).

| Workflow | HTTP | MCP action in `commentary_reviews` | CLI |
| --- | --- | --- | --- |
| Discover | GET /api/v1/reviews/capabilities | capabilities | reviews capabilities |
| Publish first version | POST /api/v1/reviews | create | reviews create |
| Publish next version | POST /api/v1/reviews/{reviewId}/versions | publish | reviews publish |
| View record, threads or authorized source | GET /api/v1/reviews/{reviewId}/room | room_read | reviews room read |
| Post a message or propose a record update | POST /api/v1/reviews/{reviewId}/room | room_write | reviews room write |
| Send a response request | POST /api/v1/reviews/{reviewId}/response-requests | request | reviews request |

The CLI verifies installed command coverage against its copy of the catalog.
The canonical HTTP handler authorizes each transport independently of package
versions. Human Decisions stay in the authenticated browser, with the original
response scope and exact Review revision. Source permissions are rechecked on
every read, and a link or conversation invitation conveys no additional access.
