# Library release review

The library contains 15 courses and 431 lessons. The strict full-library run passed 1,811 execution checks and 116 course engine/metadata tests, plus three hub tests. Each lesson's example and solution executes, every unfinished starter is rejected, and standalone reference programs and authored wrong-answer regressions are checked. PowerShell uses native PowerShell 7; browser Python and SQLite activities use pinned Pyodide 0.27.7.

## Adversarial findings addressed

- SQL execution now shares a statement parser between browser and automated checks. It handles quoted/commented semicolons, trigger bodies, and retaining the last query result in multi-statement work.
- Transaction exercises inspect executed writes and transaction state. A no-op or writes followed by an unrelated empty transaction cannot satisfy the atomicity exercise.
- Transfer constraints reject a NULL recipient, and bound-parameter exercises include non-numeric literal values.
- Publication, audit protection, and incident evidence exercises reject missing flags, false flags, and misleading truthy strings.
- PowerShell practice is explicitly local. Its browser output comparison does not claim to execute or prove the learner's script. Native checks independently run every authored example and solution, including WhatIf and module-loading regressions.
- Shared UI checks cover saved progress validation, cancellation, stale worker messages, edited code invalidating a prior pass, quiz gating, and imported build assets. Answering a quiz preserves editor content and output.
- Hub search accepts common spelling variants such as PowerBI/Power BI, filters courses by category, lists prerequisites, and exposes six suggested learning paths. Mobile hub and course layouts were inspected without horizontal overflow.

## Core concept review

Coverage includes SQL and schema design; execution, concurrency, recovery and availability; Python, PowerShell, OS/networking and Git; access and governance; troubleshooting and delivery; ingestion, medallion layers, dimensional models and SCD; batch/streaming and orchestration; analytics, statistics, Power Query and DAX; Terraform, Kubernetes, Helm and Argo; Spark, Delta and Databricks; and HTTP, REST, SOAP and reliable API clients.

The courses distinguish a snowflake schema from the Snowflake platform, dimension grain from table size, replication from backup, RPO from RTO, time travel from an independent backup, row context from filter context, and Argo CD from Argo Workflows. Vendor-specific SQL and distributed guarantees are labelled rather than inferred from SQLite or a small Python model.

## Limits of verification

Automated checks establish the stated sample contracts, not correctness of every possible learner program. Explanations and linked official references were reviewed, but this is not a guarantee that every statement will remain current indefinitely.

External Power BI DAX/M, PostgreSQL administration/procedure, cloud, Terraform, Kubernetes, Helm, Argo, and Databricks labs were not executed against those services. Browser activities are bounded local models, with tool requirements and platform limits stated in each external lab. No cloud infrastructure was provisioned by these checks.

Progress is browser-local and does not sync between devices. Browser execution needs the pinned runtime download. Course repositories include their checks and recorded verification results so later content changes can be rechecked.

## Published-site verification

All 16 repositories' GitHub Actions checks and Pages deployments succeeded. All 168 deployed static assets matched the checked local builds, allowing only line-ending differences. Every one of the 431 live lesson routes was opened in the browser and checked for its heading, exercise editor, worked solution, quiz choices, and completion control. No route failed those checks. This does not imply that every possible UI interaction or learner program was tested.

The live hub displayed all 15 course links, six paths, valid local progress, working category filters, and PowerBI/Power BI search matching. It reported no browser console errors in the final check.

The link audit checked 274 distinct primary reference URLs. Two outdated Git and Docker links were corrected, leaving 273 successful HTTP 200 responses. The canonical GNU Bash manual returned HTTP 403 to automated requests and remains explicitly unverified by that check.

The recorded evidence is in [release-verification.json](release-verification.json). External vendor labs remain outside executed verification, as described above.
