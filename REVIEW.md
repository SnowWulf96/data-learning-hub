# Library review

The reviewed library contains **21 courses, 546 lessons, and 409 optional concept guides**. The full run passed 2,182 curriculum execution/case checks, 211 course engine/metadata tests, and three hub tests. Builds passed for all courses and the hub. [Recorded evidence](release-verification.json) · [Role coverage matrix](COVERAGE.md).

## Clarity and practical value

Related methods and commands stay grouped around useful tasks. Python method-call mechanics are one practical lesson; individual methods do not each become lessons. Main explanations are at most 202 words, excluding code, optional labs, guides, and checks. Lessons link unfamiliar terms to our own focused guides with a concrete course example and primary documentation. Guides link back to their originating lesson.

The hub has Learning paths and Categories. Its old topic-index section and topic chips were removed. Paths and practice-environment notices are collapsed until needed. Search finds lessons and concept guides. Every course page has a Learning hub link.

## Findings fixed during adversarial review

- Beginner arithmetic and string terminology now explains floor division, remainders, f-strings, quotes, indexes, slices, arguments, method receivers, chaining, returned values, and mutation. Input display separates the prompt, supplied value, and result; kilometer/meter examples use the requested spelling.
- Guide navigation preserves edited code, input, exercise mode, and output. Acronym linking uses word boundaries and avoids linking arbitrary pieces of words. Definitions remain optional; long formula text wraps on mobile. A grid minimum-size issue and an overflowing spreadsheet formula were found and fixed by the page sweep.
- Active Directory, Microsoft 365, CMD, networking, Bash, and Git are six independent courses. Their browser exercises check fictional cases; they do not pretend to execute platform commands. Changing a checked choice invalidates completion. Invalid and stale saved progress is rejected.
- Only five genuine core gaps were added: UNION ALL duplicate semantics; views versus materialized results; spreadsheet relative/absolute/mixed references; cloud shared responsibility; and surviving capacity after a failure-domain loss. Existing Excel SUMIFS, lookup, and PivotTable coverage gained focused guides rather than duplicate lessons.
- Native command checks exposed unhelpful help-only CMD batch examples and Windows path handling. CALL and delayed expansion now use actual small batch examples with explicit file/tool requirements.
- Broken PowerShell, CDC, incident-response, OneDrive, and mailbox links were replaced with primary documentation. The Bash manual uses its maintainer’s published primary mirror.
- Existing SQL parser, transaction, policy-evidence, worker cancellation, stale-message, storage-validation, edited-code, quiz-gating, and local PowerShell scope regressions remain covered.

## Verification performed

All 546 lesson routes and 409 guide routes were opened in the local browser at 390px width. Their headings, practice controls or documentation/return links, hub links, and absence of page-level horizontal overflow passed. Another 84 home/course/reference/progress pages passed navigation/layout checks. This verifies rendering and controls, not every possible interaction.

Representative interaction checks passed for Python execution, correct challenge acceptance, prompt/input/result ordering, preservation of code/input/output across guide visits, new-case wrong/correct choices, invalidation after a changed answer, completion, reload persistence, and direct concept search from the hub.

All 517 distinct primary-documentation URLs returned HTTP 200. All lessons have linked guides. The prose scan found no entries from the codespell typo dictionary; technical names and command syntax also received manual review. The source checks establish reachability, not future availability or every fragment identifier.

39 portable command examples passed isolated native checks: 17 Bash scripts, 10 CMD examples, and 12 read-only Git example sets. Browser Python/SQLite examples, solutions, unfinished starters, reference programs, and authored wrong-answer regressions run under pinned Pyodide 0.27.7. PowerShell curriculum checks execute separately in PowerShell 7. New case courses accept each correct choice and reject every alternative.

## Core role coverage

The [coverage matrix](COVERAGE.md) maps actual lesson links to DBA, data analyst, data engineer, DevOps, platform engineering, and IT support foundations. Coverage includes SQL/design; internals, concurrency, backup, recovery, availability, maintenance and capacity; ETL/ELT, CDC, orchestration, medallion, warehouse modelling and SCD; quality, batch/streaming, cloud formats/storage and cost; statistics, spreadsheets, Power BI, DAX and Power Query; networking, scripting and Git; governance, secrets, access and incident handling; Terraform, Kubernetes, Helm, Argo and delivery; Databricks, Spark, Delta and catalog governance; REST, SOAP and reliable API integration.

## Publication

All 22 GitHub Actions check/Pages deployment runs succeeded. All 263 deployed static assets matched the checked builds, allowing only line-ending differences. The exact deployment revisions and run links are recorded in release-verification.json. A later documentation-only hub commit may follow this recorded release without changing the deployed site assets.

The final live-browser sweep opened all 546 lesson routes and 409 concept-guide routes successfully. Headings, practice controls or documentation/return links, hub links, and desktop layout passed on every route. All routes also passed locally at the default desktop viewport and at 390px mobile width. The live hub's category filter and PowerBI/Power BI search variants passed.

## Limits

The exercise contracts and deliberately wrong examples are finite teaching checks. They do not prove arbitrary learner programs correct. Browser models do not establish real distributed guarantees or production performance.

AD domains, Microsoft 365 tenants, Power BI DAX/M, cloud accounts, database clusters, Terraform, Kubernetes, Helm, Argo, Spark and Databricks external labs were not provisioned or executed against those services. Their requirements and vendor/tool boundaries are labelled in the lessons. No real accounts or infrastructure were administered by this review. PowerShell pasted-output matching is not proof of the learner’s script.

Progress is browser-local and does not sync between devices. The pinned browser runtime needs an initial internet download. Documentation and vendor behaviour can change; repeat the included checks after edits.
