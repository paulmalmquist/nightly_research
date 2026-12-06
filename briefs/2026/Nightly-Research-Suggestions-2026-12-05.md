# December 5, 2026 · Paul Malmquist’s research brief

**Strongest practical opportunity:** verify the installed OpenMetadata version and authentication path before adding more catalog capability. A bounded readiness check can uncover an immediate security or login issue without creating another product.

### 1. Check whether OpenMetadata’s maintenance release applies — Catalog security / upgrade-readiness check

OpenMetadata 2.0.10, released November 25, added interactive test login for SAML, OIDC, LDAP and basic authentication, encrypted several connection-secret types that had been stored in plain text, and rebuilt ingestion images with patched runtimes. The internal version and affected connectors are unknown, so begin with discovery. **Action:** record the deployed version, authentication mode and relevant connector types. If the release applies, rehearse backup, migration and one test login in a non-production environment. **Estimate:** 60–90 minutes to determine applicability; upgrade effort unknown. **Success:** a dated decision of “not affected,” “already fixed,” or an owned upgrade plan with rollback evidence. [OpenMetadata 2.0.10 release, Nov. 25](https://github.com/open-metadata/OpenMetadata/releases)

### 2. Find Power BI reports that still depend on Q&A — Analytics / deprecation audit

Microsoft says the legacy Power BI Q&A feature will be deprecated in December 2026. That creates a narrow migration risk for reports using Q&A visuals or natural-language entry points. **Action:** inventory published reports for Q&A usage, identify the owner and actual usage of each instance, then retire unused ones. For a used instance, capture the three questions people ask before evaluating any replacement. Do not assume Copilot licensing or suitability. **Estimate:** 1–2 hours for a workspace-level scan if metadata is accessible; no new spend. **Success:** every Q&A dependency has an owner and disposition, with zero unexplained usage after the deprecation window. [Microsoft Power BI update archive, 2026 notice](https://learn.microsoft.com/en-us/power-bi/fundamentals/desktop-latest-update-archive)

### 3. Look for one supplier shared by multiple critical paths — Space supply chain / retrospective analysis

A November 17 GAO report found that space-program bottlenecks can arise from manufacturing capacity, long-lead components and suppliers serving several programs at once. The useful internal application is a small common-dependency check, not a new risk platform. **Action:** take one milestone’s critical or near-critical parts, join their approved supplier and current lead-time records, and rank suppliers appearing on more than one path. Review the top three with procurement or planning. **Estimate:** half a day if BOM, supplier and schedule identifiers can be joined; ownership is the main uncertainty. **Success:** one previously hidden shared dependency is confirmed or the analysis demonstrates that the selected slice has none. [GAO-27-108683, Nov. 17](https://files.gao.gov/reports/GAO-27-108683/index.html)

### 4. Test whether dbt can expose the missing edge without exposing the model — Data engineering / existing-feature investigation

dbt’s December release notes say Catalog lineage can now show public models from projects a viewer cannot access, including the project name and access-request route. If Relativity uses the applicable dbt platform tier and model access settings, this could reduce blind lineage gaps while preserving project boundaries. **Action:** choose one known cross-project dependency and check whether a read-only user can see the public upstream node, its connection and a usable request-access path. **Estimate:** 30–60 minutes; dependency is the current dbt deployment and licensing. **Success:** the user can explain the dependency and reach the correct owner without broader project access. [dbt release notes, Dec. 2026](https://docs.getdbt.com/docs/dbt-versions/release-notes) · [Catalog lineage documentation](https://docs.getdbt.com/docs/explore/explore-projects)

### 5. Borrow NASA’s language for one external data handoff — Digital engineering / learning and contract review

NASA published Revision A of its Digital Engineering Acquisition Framework Handbook on October 20. It includes guidance and starter language for statements of work, data requirements, interoperability and exchange. This is older-source synthesis that matters when a vendor or partner delivers models or engineering data that must remain usable later. **Action:** select one upcoming or existing external data handoff and compare its requirements with the handbook’s sections on deliverables, formats, validation, update cadence, access and reuse. Produce only a one-page gap list for the responsible owner. **Estimate:** 90 minutes; contracting and legal interpretation stay with the appropriate teams. **Success:** the owner resolves one ambiguous deliverable before acceptance or confirms that the agreement already covers it. [NASA-HDBK-1004A, Oct. 20](https://ntrs.nasa.gov/citations/20260009863)

## Diversity and novelty check

The five selections cover catalog security, analytics lifecycle, space supply chain, data engineering lineage and digital-engineering leadership. Types include two read-only audits, one retrospective analysis, one existing-feature test and one learning-driven workflow review. None requires a new app, and none is an agent, swarm or evaluation-control proposal. I checked 26 saved nightly briefs from November 7 through December 4 plus all 15 available legacy App Scout files. The previous seven top picks covered manufacturing handoff, FinOps, Git reuse, supply-chain promise dates, field observation and query work. OpenMetadata security therefore leads tonight. Power BI Q&A, supplier commonality, dbt inaccessible-project lineage and NASA acquisition language were absent as prior mechanisms. The candidate pool contained 15 items. I rejected recent BigQuery translator, Drive ObjectRef, Grafana shared-variable/undo, stem-separation, temporal-history and AM Bench ideas because they repeated recent briefs or required a weak internal fit.

Research coverage reached official OpenMetadata, Microsoft, dbt, Google, Grafana, PostgreSQL, NASA, NIST and GAO material. Freshest selected source is dbt’s December 2026 release note. OpenMetadata and GAO are 10–18 days old. NASA is older and explicitly presented as synthesis. Public research cannot verify installed versions, licenses, schemas, access, owners or internal data quality. Effort figures are estimates.

## Compact source ledger

| ID | Date | Source | Access and use |
|---|---|---|---|
| S1 | 2026-11-25 | [OpenMetadata releases](https://github.com/open-metadata/OpenMetadata/releases) | Official release page inspected; 2.0.10 authentication, secret-encryption and runtime fixes. |
| S2 | 2026 notice; checked 2026-12-05 | [Power BI update archive](https://learn.microsoft.com/en-us/power-bi/fundamentals/desktop-latest-update-archive) | Official Microsoft page inspected; Q&A deprecation month. Exact tenant usage and replacement entitlement unverified. |
| S3 | 2026-11-17 | [GAO-27-108683](https://files.gao.gov/reports/GAO-27-108683/index.html) | Full public HTML report inspected; capacity, long-lead and shared-supplier risks. |
| S4 | 2026-12 | [dbt release notes](https://docs.getdbt.com/docs/dbt-versions/release-notes) | Official notes inspected; public cross-project lineage behavior. |
| S5 | Living docs; checked 2026-12-05 | [dbt Catalog lineage](https://docs.getdbt.com/docs/explore/explore-projects) | Official documentation inspected; applied-state lineage and access metadata. |
| S6 | 2026-10-20 | [NASA-HDBK-1004A](https://ntrs.nasa.gov/citations/20260009863) | Official NTRS record inspected; handbook scope and download availability. Full handbook not exhaustively reviewed. |

## Candidate selection notes

Selected from 15 candidates after comparing problem, user, mechanism, inputs and result against the saved history.

1. OpenMetadata 2.0.10 applicability — selected; security and login readiness, distinct from October’s catalog-status edge tests.
2. Power BI Q&A dependency inventory — selected; time-bounded deprecation, absent from prior briefs.
3. Common supplier on critical paths — selected; common-capacity exposure differs from promise-date revision and lot genealogy.
4. dbt public cross-project lineage — selected; access-boundary discovery differs from macro-selection and model-build checks.
5. NASA digital-engineering handoff review — selected; procurement/data-deliverable mechanism absent from the 30-day window.
6. BigQuery SQL translator optimization — rejected; selected on December 3.
7. BigQuery Drive ObjectRef — rejected; assessed on December 1 and allowlisting limits applicability.
8. Grafana cross-dashboard variables GA — rejected; same mechanism was proposed October 21 despite the new GA status.
9. Grafana undo/redo — rejected; substantially repeats November 30’s reversible dashboard editing.
10. OpenMetadata 2.1 business definitions — rejected; overlaps the active metric/context-graph direction and adds less immediate value than 2.0.10 readiness.
11. PostgreSQL 19 temporal constraints — rejected; repeats temporal-history themes and current managed-version support is unverified.
12. AM Bench validation exercise — rejected; public benchmark reconstruction appeared November 12.
13. Ableton beta auto-warp fix — rejected; tempo drift and stem editing appeared November 25 and December 4.
14. Cloud Run static runtime — rejected; no current problem justified a migration.
15. Artemis anomaly-resolution index — rejected; mechanism overlapped recent anomaly and evidence-retrieval exercises.

## Structured selected records

```yaml
- id: NRS-2026-12-05-01
  category: catalog-security
  type: adopt-configure-existing-tool
  problem: Deployed catalog authentication or stored connector secrets may predate relevant maintenance fixes.
  mechanism: Version-and-exposure inventory followed by a non-production login and rollback rehearsal if applicable.
  intended_user_outcome: Catalog owner gets an evidence-backed upgrade decision without expanding scope.
  sources: [S1]
  relation_to_prior: Distinct from 2026-10-20 catalog status/ingestion edge-case reproduction.
- id: NRS-2026-12-05-02
  category: analytics-product-lifecycle
  type: workflow-audit
  problem: Legacy Power BI Q&A dependencies may fail or lose support during the announced deprecation window.
  mechanism: Inventory usage, owner and actual questions before choosing retirement or migration.
  intended_user_outcome: Report owners have a disposition for every Q&A dependency.
  sources: [S2]
  relation_to_prior: No matching Q&A deprecation mechanism in the checked history.
- id: NRS-2026-12-05-03
  category: planning-supply-chain
  type: run-analysis
  problem: One constrained supplier can sit behind several apparently separate milestone paths.
  mechanism: Join critical parts to suppliers and lead times, then rank repeated suppliers.
  intended_user_outcome: Planning and procurement see a shared bottleneck early enough to act.
  sources: [S3]
  relation_to_prior: Complements promise-date and lot-trace analyses; does not reuse their mechanism.
- id: NRS-2026-12-05-04
  category: data-engineering-lineage
  type: investigate-existing-feature
  problem: Project access boundaries can hide dependencies and owners from read-only users.
  mechanism: Test one public cross-project lineage edge and its access-request route.
  intended_user_outcome: A user can understand and route a dependency without broad access.
  sources: [S4, S5]
  relation_to_prior: New December dbt capability; distinct from recent macro-selection and build checks.
- id: NRS-2026-12-05-05
  category: digital-engineering-leadership
  type: learn-and-improve-workflow
  problem: External engineering-data deliverables can be technically usable at acceptance yet difficult to validate, exchange or reuse later.
  mechanism: Compare one handoff with NASA guidance and return a one-page gap list.
  intended_user_outcome: The accountable owner resolves one concrete data-deliverable ambiguity.
  sources: [S6]
  relation_to_prior: No acquisition-language or external-data-handoff review in the checked 30-day window.
```
