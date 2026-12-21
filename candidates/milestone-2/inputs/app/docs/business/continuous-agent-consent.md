# BD-006 · Continuous full-access agent consent

The product owner approved continuous full access in the December 20, 2026
MCP and CLI experience request. The approved customer outcome is a single
ordinary account-level connection capable of preparing a complete guided
review without repeated permission requests.

- Choosing the full permission catalog authorizes current and future ordinary
  permissions within the connection's authorized resource. A catalog addition
  must become usable on the existing grant and its full-access Agent bindings,
  including after refresh. Scoped connections retain the individual permission
  approval flow.
- All workspaces includes future authorized workspace memberships. All agents
  includes subsequently available owned Agents. A connection can create an
  authorized Agent directly, choose an available Agent per task, or perform
  operations that support unnamed attribution.
- Ordinary account-level MCP/API consent exposes the permission catalog. The
  product owner explicitly confirmed that the signed-in user can override a
  client-declared registration ceiling through explicit browser consent.
  Initial requested scopes still follow the client registration. Provider and
  source authorization, membership, independent verification, workspace policy
  and human decision authority are enforced by their owners. The separate
  Governance resource retains its own registered scope and audience rules.
- An MCP-only workflow can upload a raster image and use it in a Draft Review,
  create a review guide, attach evidence, prepare a Decision, and create a
  guided Decision pass and screenshot review package. The same connection
  exposes approved product feedback.
- Device login can suggest the workspace and Agent the client needs.
  The CLI verifies the requested scopes and target before saving a successful
  login and reports the actual connection. Scoped agents may request the
  full scope set for a workflow or renew a permission request without retrying
  the underlying mutation.

Acceptance includes real OAuth and device routes, exhaustive catalog rendering,
grant reuse after an added scope and a new workspace or Agent, explicitly
revoked bindings, and a PostgreSQL-backed MCP workflow with a raster upload.
See API-005, API-006, API-007, AGENT-001 and DRAFT-001.
