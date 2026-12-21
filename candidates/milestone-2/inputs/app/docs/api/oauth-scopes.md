# OAuth scopes for MCP clients

The separate `/mcp/governance` resource accepts only explicitly registered
`commentary.governance.read` with current administrator consent for one stable
GitHub scope and owner. It requires exact audiences at exchange and refresh and
does not support device-code or ordinary bearer-token setup. See
`../engineering/github-governance-mcp.md` for its bounded read contract.

Commentary follows least privilege when an OAuth client omits `scope`. It never interprets an omitted scope as permission to access everything.

For account-level connections to the canonical Commentary `/mcp` or `/api` resource, an omitted scope is resolved on the signed-in consent page:

- **Read only** is preselected and grants `commentary.review.read` plus `commentary.comments.read`.
- **Review and comment** grants the read scopes plus `commentary.comments.write` and `commentary.comments.status`.
- **All permissions** grants the complete ordinary API and MCP permission catalog, including future additions, for account-level consent on the canonical resource. The signed-in owner may explicitly override the client's declared registration ceiling in this consent flow.
- **Choose permissions** supports selection by product area or individual permission.

Sensitive selections require a separate confirmation, including **Manage agents on this connection**, which permits creation through authorized identities on a shared connection.

Ordinary account-level device clients requesting the canonical `/api` or `/mcp` audience can choose permissions in the browser even when their client sends a default scope list. The requested list remains the initial selection within the registered ceiling. The signed-in user can explicitly approve the full catalog. Device API clients may send `workspace_id` and `agent` as consent-time hints; the user remains in control of the selected accessible workspace and Agent. The server advertises the ordinary permission groups in `commentary_scope_groups` and device selection support in `commentary_device_browser_permissions_supported`. See the [agent connection contract](../engineering/agent-profiles-and-connections.md) for acting as a named agent and authorizing delegation.

An explicit client registration scope determines the initial permissions the client can request. For ordinary account-level consent on the canonical `/mcp` or `/api` resource, an explicit choice by the signed-in owner can authorize additional ordinary permissions, including the full catalog. The initial requested selection still follows the registered ceiling, and sensitive additions require confirmation. Resource-constrained consent and the dedicated Governance resource continue to enforce their registered ceilings. Client names and software identifiers do not affect this policy.

Ordinary MCP publishes discovery metadata at `/.well-known/oauth-protected-resource/mcp` and also serves it from the legacy `?resource=<origin>/mcp` URL. The HTTP `401` Bearer challenge points to the path-based URL. Both the challenge and ordinary MCP resource metadata omit scopes so a client can try refreshing its existing grant or start OAuth with consent-time scope selection.

The shared authorization server publishes a catalog covering all its resources, including `commentary.governance.read`. Governance publishes its own metadata at `/.well-known/oauth-protected-resource/mcp/governance` and requires that scope for its separate OAuth audience.

For current MCP protocols (`2025-11-25` and `2026-07-28`), a tool call with insufficient permission returns HTTP `403`, the existing JSON-RPC error body, and a `WWW-Authenticate` challenge containing `error="insufficient_scope"`, protected-resource metadata, and the scope that failed the operation’s permission check. Older or missing MCP protocol versions retain the HTTP `200` JSON-RPC error for compatibility.

An insufficient permission on a shared agent binding returns `agent_insufficient_scope` with recovery action `review_agent_permissions`. The client can keep its current login while the connection owner reviews that agent’s access.

A scoped named Agent can request multiple permissions together with
`commentary_agents` action `request_permissions` and an explicit `scopes` list.
The approval response includes an expiry. Repeat the request to renew a link
without retrying the original write.

## Manage permissions on a named MCP connection

For an account-level OAuth or device connection on `/mcp`, choose your Agent access and select
**Approve future permissions in Commentary**. The initial permission selection
still applies. New permissions require approval of the exact requested scopes
from the owner of the same connection. Shared upgrades apply to the selected
Agent. The approval page checks current Agent, workspace, grant and policy constraints and records the permission change.
A client can retry immediately with the same access token. Governance uses
its dedicated audience and separate administrative consent.

MCP lists eligible named tools and action schemas even when a managed connection
has yet to grant a required scope. A permission failure returns a tool error
with a human-readable link and `_meta["com.commentary/scopeApproval"]`. Sources,
license and action-specific human approval are enforced independently on calls.
Standard connections retain the scope challenge and may approve a requested
scope in their saved ceiling through the same page.

## Token refresh

Authorization-code clients send their registered `client_id` with each refresh request. If the grant uses an explicit resource audience, any `resource` supplied during refresh must match it. Device-code clients can omit `client_id` for compatibility. When they supply it, it must match the issuing registration.

Store the new refresh token after a successful exchange and serialize refresh attempts for each grant. Each refresh token works once. Reusing a consumed token revokes the grant, including access issued by the successful rotation. Start authorization again when the grant expires or is revoked. OAuth grants expire 30 days after issuance. Refresh preserves the audience and approved access mode, including current catalog permissions for full-catalog grants. Existing snapshot grants retain their recorded consent until the owner authorizes continuous access.

## Temporary bearer-token setup

If a client cannot complete consent-time scope selection, create a scoped token from **Developer Access**, select only the permissions needed by that client, and configure it as the MCP Bearer token. Treat the token as a secret and revoke it when OAuth support is available.

The MCP surface remains licensed under the existing `mcp.review` free feature key; this scope negotiation does not change product tiers.

## Research agent scopes

- `commentary.research.read` permits capability discovery plus bounded reads of visible study, workflow health, pseudonymous participant/session state, task results, finalized Form responses, selected evidence, analysis proposals, and synchronization status.
- `commentary.research.write` permits only the controlled actions enabled in the study's external-agent capability policy, including visible clarification, pinned Form prompts, bounded notes, and proposed analysis artifacts.

Neither scope is human approval. External agents cannot use these scopes to launch a study, invite or issue participant access, change consent/recording policy, select a destination, approve or run legacy migration, purge originals, expand provider permissions, perform incentive or identity actions, override evidence sensitivity, accept findings, merge/publish reports, or write to a provider outside an already approved specific policy. Protocol/Form/report authoring composes the existing Draft Review, Forms, Review, and source-write scopes; requesting Research scopes does not silently acquire those companion permissions. See `notes/commentary-research-agent-workflow-v1.md` for the versioned composition contract and `docs/engineering/research-source-backed-rollout.md` for migration/operator boundaries.

## Interaction agent scopes

- `commentary.interactions.create` creates a durable request addressed only to the credential owner in their personal workspace.
- `commentary.interactions.read` reads and polls source-authorized requests addressed to that owner.
- `commentary.interactions.update` creates revisions, messages, and allowed non-decision lifecycle updates with `If-Match`.
- `commentary.interactions.cancel` cancels an Interaction with `If-Match`.
- `commentary.webhooks.read` lets a workspace owner or admin list scoped subscriptions and redacted delivery/dead-letter diagnostics; it never reveals signing secrets or Resource content.
- `commentary.webhooks.write` lets a workspace owner or admin create, conditionally update/disable, rotate a one-time signing secret, and explicitly replay one delivery. It never grants Decision or Fulfillment authority.

These scopes do not grant Resource access and do not expose approval, Decision,
Fulfillment, notification, team-routing, or autonomous-action capabilities.

## Registered Agent profiles

OAuth and device consent offer optional Agent selection or inline creation. Skip preserves unregistered behavior. Refresh retains the association. `commentary.agents.profile.write` explicitly authorizes editing only the authenticated Agent's profile, including its image. It is absent from default presets and existing grants; the registered client scopes determine the initial selection. See [profiles and connections](../engineering/agent-profiles-and-connections.md) for `/api/v1/agents/me`, image endpoints and the `commentary_agent_profile` MCP tool. Registration and profiles use free `agents.basic`.
