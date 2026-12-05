**November 23, 2026 — America/New_York.** The strongest practical opportunity is to check whether a dependency-based plan can actually fit through its shared equipment or people.

**1. Add resource conflicts to one planning example**  
*Operations planning / learn through an analysis*

Google’s OR-Tools job-shop guide, updated **August 28, 2024**, models task order and exclusive machine use as separate constraints. A dependency graph can permit two tasks to start together even when both need the same station. This established distinction is useful for connecting engineering dependencies to an executable plan. [Google guide](https://developers.google.com/optimization/scheduling/job_shop)

Take three synthetic jobs, each with two operations. Record duration, predecessor and required station; sketch the earliest starts using dependencies alone, then resolve station conflicts. Start in a spreadsheet; use the existing OR-Tools example only if useful. **Estimate: 90 minutes; no purchase**, optional local compute. Success: every operation respects its predecessors, no station is double-booked, and you can explain the additional completion time caused by contention. A planning owner must supply calendars, setup times and interruptibility before real use. This differs from November 12’s near-critical-path exercise: shared capacity creates the constraint here.

**2. See past a formatting commit — quick win**  
*Engineering productivity / use an existing tool*

Git’s documented `blame --ignore-rev` option can attribute lines through a specified revision; `--ignore-revs-file` makes the choice reusable. The **2.52.0 manual dated November 17, 2025** documents this established feature. It can make maintenance easier after broad formatting changes without rewriting repository history. [Git manual](https://git-scm.com/docs/git-blame/2.52.0.html)

Find one demonstrably formatting-only commit in an approved repository. Compare ordinary blame with that revision ignored on ten changed lines, then inspect the earlier commits it identifies. Keep ambiguous attribution visible using Git’s ignored/unblamable-line markers. **Estimate: 20–30 minutes; $0.** Success: recover useful behavioral context for those lines with fewer manual history hops. Confirm local Git/editor support before sharing a configuration. Do not ignore a mixed behavior-and-formatting commit; attribution is a navigation aid, not proof of authorship or correctness.

**3. Ask whether the model works on a genuinely new build**  
*Applied ML / exploratory experiment*

Scikit-learn’s **undated current guide** explains why dependent samples should be split by group: a model can recognize a previously seen subject while failing on unseen subjects. For manufacturing, the corresponding group might be a part, build or machine—but a domain owner must decide. [Group-wise validation](https://scikit-learn.org/stable/modules/cross_validation.html#cross-validation-iterators-for-grouped-data)

For one small supervised prototype, compare a random-row split with holding out entire relevant groups. Fit preprocessing only on training folds; keep the model and scoring rule fixed. Start with public or synthetic grouped data if approved labels are unavailable. **Estimate: half a day; local CPU, no paid inference.** Success: zero group overlap and a documented difference in held-out error, including variability across groups. A lower score can be the useful result. If the intended deployment predicts future builds, also preserve time order; group separation alone does not test temporal drift.

**4. Let routine alerts wait for working hours**  
*Operational reliability / improve an existing workflow*

Grafana Cloud IRM made **team-hours routing generally available November 16, 2026**. It can pause an escalation until working hours or route an after-hours critical alert elsewhere. This could reduce unnecessary interruptions if your actual incident workflow uses IRM. [Release and behavior](https://grafana.com/whats-new/2026-11-16-hold-or-reroute-alerts-outside-team-hours-in-grafana-irm/)

First classify one alert family with its owner: immediate response required, or safe to defer. If IRM is already approved, rehearse both cases in a test integration. Routing uses the integration’s team, and template preview does **not** evaluate the team-hours variable; send test alerts. **Estimate: 60–90 minutes; no purchase proposed.** Success: the nonurgent test resumes at the intended time while the critical test reaches its designated responder immediately. Confirm timezone, coverage and existing entitlement. If IRM is absent, reuse equivalent scheduling in the current tool rather than introducing another service.

**5. Preserve the table before improving retrieval**  
*Knowledge retrieval / reuse a document-conversion tool*

Docling’s technical report, first published **August 19, 2024**, describes layout analysis and table-structure recognition. Its current repository confirms local execution and structured exports. This is older-method synthesis: better embeddings cannot recover a value that extraction attached to the wrong column. [Report, December 9 revision](https://arxiv.org/html/2408.09869v5) · [Current repository](https://github.com/docling-project/docling)

Choose five public technical PDF pages with merged headers, units or footnotes. Compare your available extraction path with Docling; manually check 20 value–row–column relationships against the originals. Preserve page references and qualifications alongside extracted values. **Estimate: 2–3 hours**, local compute and model downloads; no hosted API required for the local pipeline. Current installation requires Python 3.10+, and model licenses need separate checking. Success: fewer misplaced values and no lost units or essential qualifications in the inspected sample. Keep the simpler extractor if it performs equally well; this does not justify a new retrieval app.

**Diversity and limits:** Five domains; planning analysis, tool adoption, ML experimentation, workflow configuration and document extraction. No new app or agent framework. Reviewed proposal sections in **22 available briefs within October 24–November 22**, searching both filename families; **November 1–6 and 19–20 were unavailable**. Thirteen candidates were screened. Searches prioritized 72 hours, seven days and 30 days across releases, repositories, research and datasets. Grafana is the selected recent development; other selections apply established evidence. Relevant source sections were inspected, not entire manuals or podcasts. Internal availability and benefits remain unverified. Keep company inputs in approved environments; use public or synthetic material for portable trials.

---

## Source ledger
Access date: 2026-11-23, America/New_York. Source dates below are publication, version or documentation-update dates, not evidence that established mechanisms were newly introduced. All selected sources are primary. Relevant sections were read; no full-manual, listening, private-repository inspection, installation or experimental-results claims.

| ID | Date | URL | Access and use |
|---|---|---|---|
| S1 | Updated 2024-08-28 | https://developers.google.com/optimization/scheduling/job_shop | Read job-shop definition, precedence, exclusive-machine use, nonpreemption and example. Page also supplies solver code; no code executed. |
| S2 | Git2.52.0 version dated 2025-11-17 | https://git-scm.com/docs/git-blame/2.52.0.html | Read ignore-rev, ignore-revs-file and ignored/unblamable markers. Established capability; no local repo inspected. |
| S3 | Undated living guide; checked 2026-11-23 | https://scikit-learn.org/stable/modules/cross_validation.html | Read grouped-data and time-series sections. GroupKFold API also checked at https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html . |
| S4 | Release 2026-11-16 | https://grafana.com/whats-new/2026-11-16-hold-or-reroute-alerts-outside-team-hours-in-grafana-irm/ | Read GA status, team-timezone behavior, pause/resume, critical routing, integration-team scope and preview limitation. |
| S5 | Undated current pricing | https://grafana.com/pricing/ | Read IRM pricing section: free up to3 active IRM users/month; Pro platform fee19USD/month includes3, listed additional rate20USD/active IRM user, volume terms apply. Not a quote for Paul's environment; no purchase recommended or entitlement assumed. |
| S6 | First 2024-08-19; inspected revision 2024-12-09 | https://arxiv.org/html/2408.09869v5 | Read abstract, introduction and getting-started sections for local layout/table conversion, OCR and initial model downloads. Date also verified from primary abstract https://arxiv.org/abs/2408.09869 . No performance claim transferred to Paul's inputs. |
| S7 | Undated current repository | https://github.com/docling-project/docling | Read README features, local execution, exports, Python3.10+ requirement, supported platforms and MIT code/model-license distinction. No installation or internal-source inspection. |
| S8 | Updated 2026-11-10 | https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/conversion_functions | Read datetime-to-timestamp ambiguity rules; deferred candidate. Related data-type indexed excerpts were inconsistent about ambiguity wording, so no general rule recommended. |
| S9 | Release 2026-11-20 | https://www.duckdb.org/2026/11/20/announcing-duckdb-201 | Read SECRET scope correction, merge behavior change, extension repository settings, Sirius GPU requirements and1.4 EOL. Deferred without established local usage. |
| S10 | Entries 2026-11-17 and19 | https://grafana.com/whats-new/ | Read Auto fit public Preview/self-managed13.4.0 and IRM Terraform/provider4.55.0 entries. Deferred. |
| S11 | Published 2026-11-09 | https://www.nist.gov/publications/us-manufacturing-trends-performance-and-competitiveness-annual-report-manufacturing | Official abstract/metadata and indexed PDF front matter only. Macro report not analyzed in full; deferred. |
| S12 | Published 2026-11-13 | https://deepmind.google/blog/opening-the-datasets-behind-our-ai-weather-models/ | Read announcement introduction: SatWeave/PARDIG historical archives and live feeds. Dataset bytes, licenses, resolution and delivery costs not inspected; deferred. |
| S13 | Changelog 2026-11-23 | https://github.com/docling-project/docling-mcp/blob/main/CHANGELOG.md | Official indexed changelog excerpt only: nested-list fix and example updates; not the basis for a table-conversion novelty claim. |

## Candidate selection and diversity notes
Thirteen plausible candidates were screened; five selected above, eight deferred below. Screening considered problem, user, mechanism, inputs, outcome, applicability, evidence, cost and relation to available dated proposal bodies. Fresh searches began with72-hour general data/platform developments, seven-day aerospace/manufacturing and open-source releases, then30-day research. Some queries returned older material. No podcast scan or listening was performed. No raw dataset was downloaded. Neither recent publication nor availability alone established usefulness.

| Deferred candidate | User/problem, mechanism, inputs, intended outcome | Selection reason |
|---|---|---|
| Civil-time ambiguity check | Data engineer; reconstruct absolute instants from repeated local-clock strings and timezone/offset metadata; preserve correct event order. S8 | Useful but another clock/data-edge exercise is less novel than selected domains. Oct29 history explicitly references an older civil-time exercise. Also conflicting general-doc wording warrants narrowly scoped future investigation. |
| DuckDB SECRET scope update | Local analytics maintainer; inspect host/bucket credential scopes and update affected runtime; prevent prefix-based unintended credential scope. S9 | Fresh and substantive, but DuckDB deployment/use of these secrets is unverified. Discovery-only action weaker than top choices. |
| Sirius GPU SQL trial | SQL analyst; compare supported Linux/NVIDIA GPU execution with CPU on a suitable workload; reduce runtime. S9 | Hardware and actual analytic bottleneck unverified; no defensible near-term benefit or cost case. |
| Grafana Auto fit | Report reader; let text/table panel heights follow contents in auto-grid layouts; reduce empty space/scrolling. S10 | Public Preview; modest gain and recent briefs already cover several report-layout refinements. |
| IRM Terraform resources | Incident administrator; declare roles/severities/custom fields in provider4.55+; repeatable configuration. S10 | Actual IRM/IaC use unknown; redundant incident-domain slot beside stronger response-time workflow. |
| Manufacturing competitiveness report | Technical leader; compare national manufacturing indicators and investment priorities using NIST report; contextualize strategy. S11 | Only abstract/front matter inspected; macro findings have weak immediate connection to a team decision. |
| SatWeave/PARDIG exploration | Geospatial/operations analyst; inspect new imagery and precipitation data for downstream applications; discover a possible environmental-data use. S12 | Fresh public data, but no concrete user question, license/cost inspection or validated aerospace application. Avoid treating it as launch decision support. |
| Docling MCP list-generation fix | Existing MCP consumer; upgrade/retest nested lists from conversion output; preserve list nesting. S13 | Same-day patch but no verified use; narrow maintenance change. Does not make established PDF table reconstruction new. |

Final diversity: five domains (operations planning, engineering productivity, applied ML, operational reliability, knowledge retrieval); at least four suggestion types. All five start without a new app. Zero agent/swarm/governance-framework items; one model-evaluation method, within the conservative evaluation-control limit. Top rotates from Nov22 manufacturing sampling and Nov21 spend forecasting to resource-feasible scheduling. Last seven available briefs were Nov14,15,16,17,18,21,22; five recent briefs used creative wildcards, so this run intentionally has none. No exact problem-plus-mechanism repeat found in accessible30-day proposal content. Gaps prevent an unconditional novelty guarantee. Effort, relevance and expected benefit are proposals, not empirical internal findings.

## Structured selected-suggestion records
```json
[
  {
    "id": "resource-constrained-job-sequencing",
    "category": "operations planning",
    "suggestion_type": "learn through analysis",
    "problem": "A precedence-feasible plan may double-book shared resources.",
    "mechanism": "Schedule the same operations with precedence and no-overlap resource constraints.",
    "inputs": [
      "synthetic jobs",
      "operation durations",
      "predecessors",
      "station requirements"
    ],
    "intended_user": "Paul and an operations planner",
    "intended_outcome": "Explain contention-driven elapsed time and construct a feasible illustrative schedule.",
    "sources": [
      "S1"
    ],
    "relation_to_prior_work": "Nov12 near-critical paths concerned prerequisite duration and float; this changes resource exclusivity. Nov13 stock cutting allocates material lengths, not time on shared stations. No exact match in available 30-day history.",
    "dependencies": [
      "calendars",
      "setup times",
      "interruptibility",
      "owner validation"
    ],
    "success_check": "Zero resource overlaps and precedence violations; explain difference from precedence-only schedule."
  },
  {
    "id": "git-blame-formatting-revision-navigation",
    "category": "engineering productivity",
    "suggestion_type": "adopt existing tool",
    "problem": "Mechanical formatting obscures useful behavioral line history.",
    "mechanism": "Ignore a verified formatting-only revision during blame attribution; inspect prior commits and mark ambiguity.",
    "inputs": [
      "repository history",
      "verified formatting-only commit",
      "ten affected lines"
    ],
    "intended_user": "Maintainer or reviewer",
    "intended_outcome": "Find behavioral context with fewer history hops without rewriting commits.",
    "sources": [
      "S2"
    ],
    "relation_to_prior_work": "Oct26 bisect finds a failure-inducing commit; Oct30 rerere reuses conflict resolutions; Nov12 diff versions compares pushes. This navigates attribution through mechanical change.",
    "dependencies": [
      "Git and editor support",
      "proof commit contains no behavior changes"
    ],
    "success_check": "Earlier behavioral context recovered for ten sampled lines; ambiguous mappings remain explicit."
  },
  {
    "id": "group-held-out-manufacturing-ml",
    "category": "applied ML",
    "suggestion_type": "run exploratory experiment",
    "problem": "Random rows from dependent groups can overstate generalization to unseen builds or parts.",
    "mechanism": "Compare fixed-model random-row and domain-group-held-out validation, fitting preprocessing inside training folds.",
    "inputs": [
      "public, synthetic or approved labeled grouped samples",
      "deployment question",
      "group identity"
    ],
    "intended_user": "ML practitioner and manufacturing domain owner",
    "intended_outcome": "A credible estimate of performance on unseen groups, including variability.",
    "sources": [
      "S3"
    ],
    "relation_to_prior_work": "Nov15 correlated-feature importance concerns substitute predictors; Oct31 experimental blocking concerns treatment assignment; neither isolates unseen sample groups at evaluation. This is the only evaluation-method suggestion; no agent framework.",
    "dependencies": [
      "meaningful grouping",
      "sufficient groups and labels",
      "time ordering if future deployment"
    ],
    "success_check": "Zero group overlap; error and group variation reported without requiring higher score."
  },
  {
    "id": "team-hours-nonurgent-escalation",
    "category": "operational reliability",
    "suggestion_type": "improve workflow/configure existing tool",
    "problem": "Nonurgent alerts can interrupt people outside their working hours.",
    "mechanism": "Owner-approved severity distinction plus native team-hours pause/routing in existing incident system.",
    "inputs": [
      "one alert family",
      "response urgency",
      "timezone",
      "coverage",
      "test integration"
    ],
    "intended_user": "On-call owner and responders",
    "intended_outcome": "Defer routine interruptions while preserving immediate critical response.",
    "sources": [
      "S4",
      "S5"
    ],
    "relation_to_prior_work": "Oct30 rare-alert base rates concerns classifier precision; Nov18 jitter spreads machine retries. This changes human notification timing. Ordinary incident routing, not agent governance.",
    "dependencies": [
      "actual IRM deployment or equivalent",
      "entitlement",
      "integration team",
      "coverage owner"
    ],
    "success_check": "Nonurgent test resumes at intended working time; critical test routes immediately."
  },
  {
    "id": "pdf-table-relationship-preservation",
    "category": "knowledge retrieval",
    "suggestion_type": "reuse existing tool with bounded comparison",
    "problem": "Flattened PDF extraction can detach values from headers, units and qualifications before retrieval.",
    "mechanism": "Compare current extraction and Docling structured output against original page-cell relationships.",
    "inputs": [
      "five public PDF pages",
      "20 manually checked row-column-value relationships",
      "headers units footnotes page references"
    ],
    "intended_user": "Retrieval/data-ingestion engineer",
    "intended_outcome": "Fewer extraction association errors before embedding or indexing.",
    "sources": [
      "S6",
      "S7"
    ],
    "relation_to_prior_work": "Nov18 reranking and Nov14 RRF reorder already available candidates; Nov8 embedding migration preserves vector-model compatibility; this addresses upstream table reconstruction.",
    "dependencies": [
      "Python3.10+",
      "model downloads and licenses",
      "current extractor available",
      "representative pages"
    ],
    "success_check": "Fewer wrong associations and no lost essential units/qualifications in inspected sample; retain simpler tool if tied."
  }
]
```

## History review and durable references
Requested window:2026-10-24 through2026-11-22 inclusive. Both filename families searched;50 matching history files were returned without pagination. Twenty-two were dated within the window and their proposal sections were read (first55–60lines, with relevant overlap paragraphs inspected). Latest legacy file found was Oct12, outside the window. No Nov1–6 or Nov19–20 briefs were found. Exact same-date search returned no Nov23brief; fuzzy results were other dates and were not mistaken for a match. This file is a new brief, not an overwrite.

Known overrepresented family excluded: Swarm Parallelism Lab, Regression Forge, Mission Context Compiler, Workflow Crystallizer, Confidence Gate, Tool Path Observatory, Counterfactual Workbench, Evidence Invalidation Queue, Convergence Governor, Metric Reconciliation Desk, Change Collision Radar, Assumption Trial Ledger, Disclosure Preview, Context Robustness Gate, Impact Receipt.

```json
[
  {
    "name": "Nightly-Research-Suggestions-2026-11-22.md",
    "library_file_id": "libfile_fde3_f-f0af7a76eff48191bb0a857cf8c2cd41_5ff32f4e702c8191b3bcd82fff15abdc"
  },
  {
    "name": "Nightly-Research-Suggestions-2026-11-21.md",
    "library_file_id": "libfile_fde3_f-6b76073ebb388191aa343ea3d8fc1811_5ff32f4e702c8191b3bcd82fff15abdc"
  },
  {
    "name": "Nightly-Research-Suggestions-2026-11-18.md",
    "library_file_id": "libfile_fde3_f-7791baf577b081919f293ad82e4daccb_5ff32f4e702c8191b3bcd82fff15abdc"
  },
  {
    "name": "Nightly-Research-Suggestions-2026-11-17.md",
    "library_file_id": "libfile_fde3_f-d2e4219ae144819198278d19db68cf2c_5ff32f4e702c8191b3bcd82fff15abdc"
  },
  {
    "name": "Nightly-Research-Suggestions-2026-11-16.md",
    "library_file_id": "libfile_fde3_f-aadf87a528608191b76c2b372f42296c_5ff32f4e702c8191b3bcd82fff15abdc"
  },
  {
    "name": "Nightly-Research-Suggestions-2026-11-15.md",
    "library_file_id": "libfile_fde3_f-d1f15f039ecc8191b7bb95ff41ceece8_5ff32f4e702c8191b3bcd82fff15abdc"
  },
  {
    "name": "Nightly-Research-Suggestions-2026-11-14.md",
    "library_file_id": "libfile_fde3_f-213add1d7c288191aa5a2d28d5fe119d_5ff32f4e702c8191b3bcd82fff15abdc"
  },
  {
    "name": "Nightly-Research-Suggestions-2026-11-13.md",
    "library_file_id": "libfile_fde3_f-2dce238198c481919cdcee600ece3709_5ff32f4e702c8191b3bcd82fff15abdc"
  },
  {
    "name": "Nightly-Research-Suggestions-2026-11-12.md",
    "library_file_id": "libfile_fde3_f-7bb162fdb6b481919d5b4e97dcc0c368_5ff32f4e702c8191b3bcd82fff15abdc"
  },
  {
    "name": "Nightly-Research-Suggestions-2026-11-11.md",
    "library_file_id": "libfile_fde3_f-b0f91a8d8908819192a8c8a8cd2ec41a_5ff32f4e702c8191b3bcd82fff15abdc"
  },
  {
    "name": "Nightly-Research-Suggestions-2026-11-10.md",
    "library_file_id": "libfile_fde3_f-1dc9661270388191b107f782b083580a_5ff32f4e702c8191b3bcd82fff15abdc"
  },
  {
    "name": "Nightly-Research-Suggestions-2026-11-09.md",
    "library_file_id": "libfile_924939f2684c8191b9d64f26bb40e5c4"
  },
  {
    "name": "Nightly-Research-Suggestions-2026-11-08.md",
    "library_file_id": "libfile_fc06f0b132508191a5ab519407e71a58"
  },
  {
    "name": "Nightly-Research-Suggestions-2026-11-07.md",
    "library_file_id": "libfile_61eabaaabeb48191a30132fe23353360"
  },
  {
    "name": "Nightly-Research-Suggestions-2026-10-31.md",
    "library_file_id": "libfile_000d31f80e7c8191a6802787733c2c92"
  },
  {
    "name": "Nightly-Research-Suggestions-2026-10-30.md",
    "library_file_id": "libfile_83245ab35fdc819180398a7cd8961111"
  },
  {
    "name": "Nightly-Research-Suggestions-2026-10-29.md",
    "library_file_id": "libfile_dd33545c57288191a512971c9835043f"
  },
  {
    "name": "Nightly-Research-Suggestions-2026-10-28.md",
    "library_file_id": "libfile_1ff560b2de78819194c8aa405f88039a"
  },
  {
    "name": "Nightly-Research-Suggestions-2026-10-27.md",
    "library_file_id": "libfile_574614f3d7188191a33e43b8e48ed2ce"
  },
  {
    "name": "Nightly-Research-Suggestions-2026-10-26.md",
    "library_file_id": "libfile_0274856488488191accbc6ba3fd387fb"
  },
  {
    "name": "Nightly-Research-Suggestions-2026-10-25.md",
    "library_file_id": "libfile_5d22ddf0f56081919e5fba5f7ca2c862"
  },
  {
    "name": "Nightly-Research-Suggestions-2026-10-24.md",
    "library_file_id": "libfile_e3afd02e179c8191bed6e6555dba848a"
  }
]
```

## Boundaries
Research and recommendations only. No implementation prompts, builds, deployments, repositories, purchases, external messages or work-system changes. No new service is assumed necessary. No subscription/API-credit assumptions. Use approved environments for company inputs, public or synthetic data for portable demonstrations, and preserve the no-Supabase preference.


