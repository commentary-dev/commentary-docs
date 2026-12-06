# Guided Reviews integration candidate

This candidate documents the Review flows in the app branch after staged app
commit `3969535b69a0d9dc4cc13b6ec150e06fe2f7ad18` and the local companion
alignment. It is outside the published docs tree. Public installation guidance
still uses CLI `0.3.1` and skills `v0.6.2` until the aligned releases are available.

- [Guide authoring](guide-authoring.md) covers purpose-led sections, stakeholder paths and exact links.
- [Review conversations](review-conversations.md) covers thread reads, citations, mentions, and proposals to Expectations & evidence.
- [API workflows](api-workflows.md) covers publishing, requesting a response, and reading the Review record from REST, MCP, and CLI.
- [HTTP OpenAPI](api/openapi.json), [MCP actions](api/mcp-tools.md), and [agent operation catalog](api/projects-agent-v1.json) are generated from the same app.

Promote this material after the target app deployment and released CLI and skills
versions are verified. Synchronize the generated references from that exact app
revision and verify the docs release baseline before publishing.
