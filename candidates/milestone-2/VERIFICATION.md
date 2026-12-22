# Combined candidate qualification, 2026-12-22

The source of record for this candidate is [candidate.json](candidate.json). The combined app tree is provisional and the final commit pin awaits integrated qualification. The CLI includes the device consent branch. Companion qualification reported 686 passing CLI tests and successful skills verification including continuous access. These are upstream results. The sibling CLI build changed during review. An isolated build from the exact locked CLI archive reproduced its original executable SHA-256. The documentation checks use local source comparisons, offline validation and isolated builds. They cannot establish deployment or publication.

## Previous candidate only

The local build source was `48f33cf8a5d41fb48aac5dfce9d65a7d08b95c6a`. The preview needed one staging fix after its initial missing-lockfile error. The successful run also copied package-lock.json and migration-ledger.csv. This note and that staging correction follow the content commit. No authored input changed between runs.

| Check | Local result |
| --- | --- |
| verify.mjs --sources | 33 authored pages, 33 schema examples, 17 example commands including skill examples. Matched the app tree and app, CLI and skills source bytes, seven screenshot originals and fourteen JSON help captures. |
| Served build and explicit check | 1,229 packaged pages and 4,469 checksums passed including links, anchors and metadata. |
| npm test | 10 passed including provisional overlay exclusion and release integrity. |
| Served npm run test:ui | 3 passed covering keyboard search and filters, mobile menu focus and Decisions accessibility in both themes. |
| Isolated native preview | 1,256 packaged pages and 4,574 checksums passed including links, anchors and metadata. |
| Candidate npm run test:ui | 5 passed covering responsive tutorial and comparison layouts, light and dark accessibility, Use navigation, loaded screenshots and Pagefind discovery of delivery verification. |

Counts above use the packaged manifest, excluding Astro’s standalone error page. These checks evaluate documentation, offline examples and the local browser preview only. They do not qualify the product, verify credentials, run authenticated commands, attest to a deployment or confirm package publication. Follow the [promotion gates](README.md) when the qualified app commit and approved release evidence are available.

## Simplicity revision

The provisional source lock now includes the local human-first Guide, Profile, plan-step and verification redesign, and the exact CLI correction and regenerated simpler-guide skills. Source checks passed for 36 articles, 75 schema examples, 27 CLI commands, the 240-operation catalog, and the exact CLI binary and help. The Security Profile image was recaptured from the current synthetic local preview with its Markdown toolbar and acceptance criteria visible on the routed page. The six remaining planning images were replaced with the captures from passing native Guide, comparison, agreement, delivery, acceptance and conversation journeys. The provisional site build validated 1,266 pages and 4,611 checksums, and its eight focused browser checks passed. The app release commit and deployment receipt remain unset.

The refreshed candidate site was rebuilt after all seven screenshot replacements. It validated 1,266 pages, internal links and anchors, metadata and 4,611 checksums. All eight focused site browser tests passed. The CLI's latest full verification reported 687 passing tests, and the exact integrated CLI workflow smoke passed all nine cases. The application source lock now points to the revised local candidate, including the transient mobile conversation context behavior, saved Profile version, Profile action priority and Guide completion control. Its app qualification and owner acceptance remain pending. No release or publication receipt has been added.
