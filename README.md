# Data Learning Library

**[Open the central hub](https://snowwulf96.github.io/data-learning-hub/)**

A connected learning library for data engineering, database administration, analytics, and platform work. Search topics, choose a route, or open a course directly. Each course has its own repository and Pages site.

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

Suggested routes: Starting from zero, Data engineer, Database administrator, Data analyst, Script and automate, Platform and DevOps. Prerequisites are recommendations, not locked gates.

## Build

The generated catalog.js is committed so this repository builds independently of sibling repositories. To refresh it in the full workspace, run node scripts/catalog.mjs. Then run npm test and npm run build. No npm dependencies are required.

## Verification

node scripts/check-library.mjs --strict checks all sibling courses. Use Python 3, or set PYODIDE_MODULE to a local pinned Pyodide module for browser-runtime checks; PowerShell checks require pwsh. The combined verification.json records actual results. External vendor labs are separately labelled and not claimed executed by these checks.

All progress is browser-local. Hub progress totals include only valid completed lesson IDs for each course.

The release passed 1,811 execution checks and 119 course/hub tests. All 431 published lesson routes and 168 deployed assets were checked. See [REVIEW.md](REVIEW.md) and [release-verification.json](release-verification.json) for findings, deployment records, reference-link results, and verification limits.
