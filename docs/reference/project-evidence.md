---
title: Review evidence and provenance
description: Read exact Review requirements, claims, supporting reports,
  independent observations, and human Decisions.
slug: reference/project-evidence
section: reference
contentType: reference
published: true
updated: 2026-12-07
appBaselineSha: c54f852298d28800e551a1ad9d2d39d8f86320b8
---

Open **Expectations & evidence** in the Review. It keeps the expected outcome, actor claims, evidence and any independent observation next to the exact Review version. Use the response record to confirm the human Decision for that material.

| Record | Meaning |
| --- | --- |
| Requirement | Expected outcome and acceptance scope |
| Claim | Authenticated actor's assertion tied to exact targets |
| Supplied report, screenshot, or log | Attributed content; inert and not independently verified |
| Provider reference | A reference only; attaching it does not retrieve the provider result |
| Observed receipt | Independent adapter retrieved the exact provider/run/commit outcome |
| Passing observation | Proves only the scoped run or result |
| Fulfillment | Agent's later report of work, separate from artifact, review, and acceptance |
| Human Decision | Eligible person accepted the exact target and action |

Independent verification requires a configured GitHub/Azure read adapter, exact source authority, and `commentary.evidence.verify` consent. The adapter checks repository/run/check/commit association, result, time, and available artifact digest. Unknown, failed, unavailable, mismatched, stale, and revoked remain explicit results.

Supplied JSON, HTML, XML, and logs are bounded and rendered inert. Remove secrets before upload; secret detection is diagnostic, not a guarantee. Evidence references grant no source access. Retention and export are controlled by the owning workspace and source authorization.

See [request exact human acceptance](../workflows/request-exact-acceptance.md), [Project workflow](../workflows/project-tracker-acceptance.md), and [generated evidence operations](https://commentary.dev/docs/reference/api-operations).
