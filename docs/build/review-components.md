---
title: Publish and place an interactive component
description: Publish an isolated interactive explanation with a written fallback and exact Review or Decision reference.
slug: build/review-components
section: build
contentType: guide
published: true
updated: 2026-12-24
appBaselineSha: 17463bd5326b46af7b6c83c2b76f99fb6f406300
---

Use a component when a visualization or interactive explanation materially improves a proposal. Keep ordinary narrative, source links, evidence claims, Review Profiles and human decisions in the native Review. Every component includes a written Markdown summary available to readers without JavaScript or when the renderer cannot open.

## Publish the bundle

1. Publish a static Review package that contains the source explanation. Wait for its exact revision to be ready and retain the page ID.
2. Build a client-only HTML, CSS and JavaScript bundle. Include the Review Component SDK locally in that bundle. Keep dependencies relative and declared. The isolated content gateway denies cross-origin network access and unsupported files.
3. Transfer the bundle to the package's uploader with a stable retry key. Publish a hosted package renderer using the returned upload ID, exact package revision, entry file, declared page anchor and empty Tracker operations.

```sh
commentary --workspace example-workspace --json package renderers upload ./export-metrics --package package-id --idempotency-key export-bundle-1
commentary --json package renderers manage package-id --file renderer-action.json
commentary --json package renderers list package-id --revision-id package-revision-id
```

The action file uses the existing `managePackageRendererPublication` contract, with `action` set to `publish` and a `definition` such as the following. Replace all example IDs with actual authorized identifiers.

```json
{
  "action": "publish",
  "definition": {
    "key": "pilot-metrics",
    "name": "Export benchmark",
    "kind": "hosted",
    "protocol": "commentary-tracker-v1",
    "packageId": "package-id",
    "packageRevisionId": "package-revision-id",
    "uploadId": "completed-upload-id",
    "entry": "index.html",
    "anchors": [{ "id": "results", "pageId": "results" }],
    "operations": []
  }
}
```

## Attach it to the proposal

Use the returned publication ID and 64-character digest to construct the `ReviewComponentPlacement` JSON. Run `commentary reviews components declaration --file placement.json` or author the root-level fenced declaration directly. In an authored Guide insert it under the relevant named section, or in the overview. For a Decision include it in the alternative's Markdown terms. Save or publish with the native exact writer, ETag and stable retry key.

````markdown
```commentary-component
{
  "id": "pilot-metrics",
  "title": "Export benchmark",
  "publicationId": "publication-id",
  "digest": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
  "packageId": "package-id",
  "packageRevisionId": "package-revision-id",
  "anchorId": "results",
  "fallback": "Median time until work can resume fell from **68 seconds** to **1.8 seconds**.",
  "operations": ["readContext", "addContext", "openResource"]
}
```
````

The declaration references one immutable publication. Publishing a renderer update cannot silently replace it in older Guides or Decision terms. To adopt the update, publish a new native revision containing the new exact pin. A publication revocation disables interactive access while retaining the written summary and prior review history. Package access and Review or Decision access are checked independently.

## Connect to the native workspace

The `@commentary-dev/review-component-sdk` npm publication is pending. The following bridge example applies when you already have an authorized copy of the SDK locally. Bundle the framework-neutral SDK with the component. Keep the emitted module, for example `review-component-sdk.js`, beside the entry file so the isolated renderer can load it without external network access. Use the connection methods only when their declared operation is available.

```js
import { connectReviewComponent } from './review-component-sdk.js';
const client = await connectReviewComponent();
const context = await client.readContext();
document.querySelector('h1').textContent = context.component;
document.querySelector('#discuss').onclick = () => client.addContext();
document.querySelector('#source').onclick = () => client.openResource('source');
```

`readContext` returns the permitted title, exact revision label, component summary and named resources. `addContext` attaches the host's exact Guide section or Decision alternative to its native conversation. `openResource` accepts only `host` or `source`, and the application chooses the authorized native URL. The bridge rechecks access on each operation. Human approval, voting, evidence writes and messages remain native actions. The SDK has no API credential or independent permission grant.
