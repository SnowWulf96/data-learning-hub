# Learning library

**[Open the learning hub](https://snowwulf96.github.io/data-learning-hub/)**

21 courses, 546 focused lessons, and 409 concept guides for data engineering, DBA, analysis, DevOps, platform work, and IT support. Definitions are linked from lessons rather than expanded into walls of text. Search covers guide and lesson titles.

| Course | Website | Repository |
| --- | --- | --- |
| Python Automation | [Learn](https://snowwulf96.github.io/python-basics/) | [Source](https://github.com/SnowWulf96/python-basics) |
| PowerShell | [Learn](https://snowwulf96.github.io/powershell-basics/) | [Source](https://github.com/SnowWulf96/powershell-basics) |
| SQL Foundations | [Learn](https://snowwulf96.github.io/sql-basics/) | [Source](https://github.com/SnowWulf96/sql-basics) |
| Database Design | [Learn](https://snowwulf96.github.io/database-design/) | [Source](https://github.com/SnowWulf96/database-design) |
| Systems & Tooling | [Learn](https://snowwulf96.github.io/systems-and-tooling/) | [Source](https://github.com/SnowWulf96/systems-and-tooling) |
| Data Engineering | [Learn](https://snowwulf96.github.io/data-engineering-basics/) | [Source](https://github.com/SnowWulf96/data-engineering-basics) |
| SQL Performance Tuning | [Learn](https://snowwulf96.github.io/sql-performance-tuning/) | [Source](https://github.com/SnowWulf96/sql-performance-tuning) |
| Database Internals & Operations | [Learn](https://snowwulf96.github.io/database-operations/) | [Source](https://github.com/SnowWulf96/database-operations) |
| Security & Governance | [Learn](https://snowwulf96.github.io/security-and-governance/) | [Source](https://github.com/SnowWulf96/security-and-governance) |
| Troubleshooting & Delivery | [Learn](https://snowwulf96.github.io/troubleshooting-and-delivery/) | [Source](https://github.com/SnowWulf96/troubleshooting-and-delivery) |
| Data Analysis | [Learn](https://snowwulf96.github.io/data-analysis-basics/) | [Source](https://github.com/SnowWulf96/data-analysis-basics) |
| Power BI | [Learn](https://snowwulf96.github.io/powerbi-basics/) | [Source](https://github.com/SnowWulf96/powerbi-basics) |
| DevOps & Platform Engineering | [Learn](https://snowwulf96.github.io/devops-platform-engineering/) | [Source](https://github.com/SnowWulf96/devops-platform-engineering) |
| Databricks & Lakehouse Engineering | [Learn](https://snowwulf96.github.io/databricks-engineering/) | [Source](https://github.com/SnowWulf96/databricks-engineering) |
| APIs & Integration | [Learn](https://snowwulf96.github.io/apis-and-integration/) | [Source](https://github.com/SnowWulf96/apis-and-integration) |
| Active Directory Administration | [Learn](https://snowwulf96.github.io/active-directory-administration/) | [Source](https://github.com/SnowWulf96/active-directory-administration) |
| Microsoft 365 Administration | [Learn](https://snowwulf96.github.io/microsoft-365-administration/) | [Source](https://github.com/SnowWulf96/microsoft-365-administration) |
| Windows CMD | [Learn](https://snowwulf96.github.io/windows-cmd-basics/) | [Source](https://github.com/SnowWulf96/windows-cmd-basics) |
| Networking Foundations | [Learn](https://snowwulf96.github.io/networking-basics/) | [Source](https://github.com/SnowWulf96/networking-basics) |
| Bash Scripting | [Learn](https://snowwulf96.github.io/bash-scripting/) | [Source](https://github.com/SnowWulf96/bash-scripting) |
| Git & Version Control | [Learn](https://snowwulf96.github.io/git-version-control/) | [Source](https://github.com/SnowWulf96/git-version-control) |

Learning paths: Starting from zero, Data engineer, Database administrator, Data analyst, Script and automate, Platform and DevOps, IT service desk. Prerequisites are recommendations. The hub has category filters and expandable paths; the old topic index and topic-chip list were removed.

## Review and limits

The recorded run passed 2182 curriculum checks and 211 course tests, plus the hub checks. See [REVIEW.md](REVIEW.md), [COVERAGE.md](COVERAGE.md), [verification.json](verification.json), and [release-verification.json](release-verification.json). No cloud or directory infrastructure was provisioned. External platform labs are documented separately from browser and native checks.

## Rebuild

The generated catalog.js is committed so this repository builds independently. In the full sibling workspace, run node scripts/catalog.mjs to refresh it and node scripts/check-library.mjs --strict to check the courses. Then run npm test and npm run build in this repository.

Progress stays in the browser and does not sync across devices. Clearing browser storage clears progress.
