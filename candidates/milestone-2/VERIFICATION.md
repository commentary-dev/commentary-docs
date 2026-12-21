# Local verification, 2026-12-22

The local build source was `48f33cf8a5d41fb48aac5dfce9d65a7d08b95c6a`. The preview needed one staging fix after its initial missing-lockfile error. The successful run also copied package-lock.json and migration-ledger.csv. This note and that staging correction follow the content commit. No authored input changed between runs.

| Check | Local result |
| --- | --- |
| verify.mjs --sources | 33 authored pages, 33 schema examples, 17 example commands including skill examples. Matched the app tree and app, CLI and skills source bytes, seven screenshot originals and fourteen JSON help captures. |
| Served build and explicit check | 1,229 packaged pages and 4,469 checksums passed including links, anchors and metadata. |
| npm test | 10 passed including provisional overlay exclusion and release integrity. |
| Served npm run test:ui | 3 passed covering keyboard search and filters, mobile menu focus and Decisions accessibility in both themes. |
| Isolated native preview | 1,256 packaged pages and 4,574 checksums passed including links, anchors and metadata. |
| Candidate npm run test:ui | 5 passed covering responsive tutorial and comparison layouts, light and dark accessibility, Use navigation, loaded screenshots and Pagefind discovery of delivery verification. |

Counts above use the packaged manifest, excluding Astro’s standalone error page. These checks evaluate documentation, offline examples and the local browser preview only. They do not qualify the product, verify credentials, run authenticated commands, attest to a deployment or confirm package publication. Follow the [promotion gates](README.md) after the final Tracker contract and approved release evidence are available.
