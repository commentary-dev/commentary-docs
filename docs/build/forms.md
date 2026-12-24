---
title: Build source-backed Forms
description: Author a Form Contract, validate answers, and integrate native, HTML, or custom Live Preview renderers.
slug: build/forms
section: build
contentType: guide
published: true
updated: 2026-12-24
appBaselineSha: 17463bd5326b46af7b6c83c2b76f99fb6f406300
order: 6
---


Commentary Forms use a source-authored Form Contract v1. A Form definition may live in Markdown/MDX, standalone `.form.yaml`/`.form.yml`/`.form.json`, sanitized static HTML bindings, a GitHub-backed file, or a Draft Review. The workspace discovers contracts and results; standalone Forms API create/update is not the authoring path.

## Contract and validation

Use the `commentaryForm: 1` marker and a bounded JSON Schema subset. Stable `id`, field IDs, required values, and explicit field types keep the contract understandable. Native-rendering metadata can use `ui.fields`, `ui.sections`, `ui.pages`, `ui.groups`, and `ui.reviewPage`; safe declarative logic supports conditional visibility and requirements.

The server is authoritative for final validation. Client-side validation improves correction but cannot bypass the server contract. API and MCP clients send literal contract JSON/YAML or objects; the service does not read agent-local paths or fetch arbitrary URLs.

## Choose a rendering path

- **Native renderer:** use Markdown/MDX form blocks or standalone contracts for Commentary's built-in renderer.
- **Static HTML binding:** mark supported fields with `data-commentary-field`; sanitized controls use the parent-frame bridge. Form actions and inline handlers are not trusted.
- **Custom renderer:** run inside an existing Live Preview Review and use `@commentary-dev/sdk/forms` or the [pinned Forms script](https://cdn.jsdelivr.net/npm/@commentary-dev/sdk@0.1.0/dist/forms/index.js). The nonce-bound, origin-aware bridge submits values to Commentary, which validates the current contract.

Install the Commentary SDK in the preview app. Load the Forms bridge inside the renderer before submitting values.

```bash
npm install @commentary-dev/sdk@0.1.0
```

For a bundled renderer, initialize the bridge with `await import("@commentary-dev/sdk/forms")`.

### Plain HTML

For a custom renderer without a bundler, load the [Forms script](https://cdn.jsdelivr.net/npm/@commentary-dev/sdk@0.1.0/dist/forms/index.js) before running the submit handler. Set the parent origin to the exact site hosting your review.

```html
<script>
  window.__COMMENTARY_PARENT_ORIGIN__ = "https://commentary.dev";
</script>
<script
  src="https://cdn.jsdelivr.net/npm/@commentary-dev/sdk@0.1.0/dist/forms/index.js"
  integrity="sha384-OCMsfit9bDbHvvKe3s3Zv0s40MnB1c5yTRko5zqVxt4agDL4C6AM+m1OciTHIg+/"
  crossorigin="anonymous"
></script>
```

Each URL is pinned to the npm release. When upgrading, update the version and checksum together. If the page enforces a script policy, allow the exact asset URL or serve the same bytes from your own origin.

### Submit values

After the bridge loads, submit from your form handler:

```js
await window.CommentaryForms.submitForm({
  formId: "customer-intake",
  formVersionHash: "fnv1a32:...",
  status: "final",
  values: { name: "reviewer-1", email: "reviewer-1@example.com" },
  rendererMetadata: { name: "customer-intake", mode: "interactive_experience" }
});
```

Source UI and renderer metadata are untrusted agent context. Structured values remain Form Contract data. Final validation failures return machine-readable diagnostics and may be retained as draft validation failures.

## Permissions and results

Use separate `commentary.forms.read`, `.write`, `.submit`, and `.writeback` scopes. Fill access does not imply result-list access. GitHub writeback is an opt-in Pro preview through a separate write-capable app; the default app remains read-only. Preview the canonical path and payload before a deliberate write.

See [the Forms workflow](../workflows/collect-form-responses.md), [Live Preview SDK](live-preview-sdk.md), and [generated API operations](https://commentary.dev/docs/reference/api-operations).
