# Nightly Research Suggestions — December 8, 2026

**Strongest practical opportunity:** verify tonight's Power BI Copilot tenant-default transition before it silently changes which experience people can see; inspect first, change nothing until the intended scope is explicit.

## 1. Read the Power BI switches before touching them

**Analytics access / configuration review — quick win; update**

Microsoft's transition schedule says that on **December 8** the new Microsoft Copilot experience in Power BI/Fabric defaults on, while standalone Power BI Copilot defaults off; prior explicit administrator choices are preserved. Separate settings, licensing and existing item permissions still apply. [Microsoft Learn, updated November 2026][S1]

**Next:** ask the Fabric administrator for a read-only capture of both Copilot settings, group scopes and the prerequisite Azure OpenAI setting. Write intended beside observed; do not toggle during discovery. **Estimate:** 20–30 minutes, $0. **Dependency:** administrator access and policy owner. **Success:** a three-row truth table has expected/actual/scope plus one owner. This updates a candidate rejected December 6: the scheduled change is now effective.

## 2. Cap noisy dbt checks without hiding failure

**Data engineering — bounded preview experiment**

dbt's v2.1 beta adds `--limit` to `dbt check`: the default prints up to 10 violation rows per check, while `--limit -1` prints all. The useful question is whether smaller console output improves triage while preserving failure semantics. [dbt Developer Hub, checked Dec. 8][S2]

**Next:** in a disposable v2 Preview-compatible repo, create one check with 12 synthetic violations. Run default, `--limit 3` and `--limit -1`; compare exit status, rows shown and artifacts. **Estimate:** 45–60 minutes, $0. **Dependency:** actual dbt generation/track is unknown. **Success:** all runs agree on pass/fail, bounded views show the intended sample, and `-1` exposes all 12. Otherwise wait; do not alter production CI.

## 3. Trace one CMM result back to probe points

**Manufacturing quality / metrology — public-data reproducibility analysis**

A **December 7** CC BY dataset publishes raw X–Z traces, response values and metadata for 24 aluminum roller-hemming runs. Its notes define profile height as a median from selected MAXD points; the May paper describes averaging multiple points. This may be a harmless documentation distinction, but it should be resolved before analysis. One specimen's raw file is unavailable. [Mendeley Data, Dec. 7][S3] [associated paper, May 2026][S4]

**Next:** for two coordinate-backed specimens, mark included points, calculate the documented median and a plain mean, then compare both with the published response. **Estimate:** 2–3 hours, $0. **Dependency:** file structure and selection rule. **Success:** reproduce the number with a defensible rule or document the difference as a question—not a “correction.” This is metric provenance, not another factorial lesson.

## 4. Model the energy chain before collecting more telemetry

**Aerospace operations / resource planning — exploratory method study**

A NASA-funded September paper models in-space recycling as separate shredding, granulation, preheat, extrusion, pelletization and cooling/spooling energy terms. A global energy-per-mass average can hide equipment, rheology and thermal drivers; hardware-specific calibration is essential. Supporting data are by request. [International Journal of Energy Research, Sept. 12][S5]

**Next:** reproduce the six-stage equation map with symbols or normalized units, then perturb one parameter at a time by ±20%. Never present normalized outputs as flight estimates. **Estimate:** 2–4 hours, $0. **Dependency:** equations and domain review; no public calibration data. **Success:** identify one or two uncertainty-reducing measurements—or show that ranking is unstable. This is older-source synthesis, not evidence about Relativity hardware.

## 5. Make one capability decision, not a capability inventory

**Technical leadership — simplify a planning practice**

NASA defines a capability as workforce talent plus facilities/infrastructure plus tools/techniques, then asks whether to build, advance, coordinate, transition or eliminate it. The model dates to **2014**; its current value is the explicit stop/transition option. [NASA Office of the Chief Engineer, checked Dec. 8][S6]

**Next:** for one bounded Data capability, fill a page: mission demand, people, infrastructure, tools/techniques, constraint, and one decision—invest, coordinate, transition or stop. **Estimate:** 45 minutes plus one owner review, $0. **Dependency:** mandate and ownership discovery. **Success:** one owner accepts a decision and next evidence date; no portfolio backlog is created.

## Diversity, novelty and access check

Five items beat a padded sixth. Domains are analytics access, data engineering, manufacturing quality, aerospace planning and technical leadership; types are configuration review, preview experiment, public-data reproduction, method study and planning simplification. All start without a new app; only item 1 is conservatively governance/control. I compared **28 available briefs from November 8–December 7** and all **17 legacy Scout files**; November 19–20 remain unavailable. Power BI is an effective-date update; CMM traces raw measurement rather than repeating factorial analysis.

Research covered the last 72 hours across Microsoft, dbt, Google Cloud, Grafana, OpenMetadata, NASA/FAA and public manufacturing data, then older primary material. Grafana NATS/role scoping, GitHub log scanning, BigQuery's fixed vulnerability, document AI, visual-defect data and FAA human factors were rejected for applicability or overlap. Public sources cannot verify versions, settings, licenses, repositories, schemas, ownership or need. Estimates are hypotheses; no internal data or paid service was used.

## Compact source ledger

| ID | Date | Source | Access and limits |
|---|---|---|---|
| S1 | Schedule effective 2026-12-08; page published/updated Nov. 2026 | [Microsoft Copilot in Power BI and Fabric](https://learn.microsoft.com/en-us/fabric/iq/connectors/copilot-power-bi-fabric) | Official transition schedule, prerequisites, scopes, licensing notes and limitations inspected. No tenant was accessed. |
| S2 | v2.1 beta page checked 2026-12-08; release track current | [dbt: upgrading to v2.1](https://docs.getdbt.com/docs/dbt-versions/dbt-upgrade/upgrading-to-v2.1) | Official beta documentation inspected. No installed dbt version or run was verified. |
| S3 | 2026-12-07 | [Mendeley: CMM roller-hemming dataset v1](https://data.mendeley.com/datasets/yhh2f8t578/1) | Landing page, license and reproduction steps inspected. Files were not downloaded or executed. |
| S4 | 2026-05 | [Associated roller-hemming paper](https://www.mdpi.com/2504-4494/10/5/160) | Methods and statistical-analysis sections inspected. The apparent median/mean distinction is a question, not a claimed error. |
| S5 | 2026-09-12 | [Energy Consumption Modeling for Closed-Loop In-Space Recycling Manufacturing Systems](https://onlinelibrary.wiley.com/doi/10.1155/er/3058440) | Full HTML and limitations/data-availability sections inspected. Supporting data are not public; no model was reproduced. |
| S6 | Capability model codified 2014; page checked 2026-12-08 | [NASA OCE Technical Authority and Capability Leadership](https://www.nasa.gov/technical-authority/) | Official definition and build/advance/coordinate/transition/eliminate intent inspected. Older-source synthesis. |
| D1 | 2026-12-08 | [Grafana What's New](https://grafana.com/whats-new/) | NATS preview and Cloud role-scope change screened; topology and Cloud use are unverified. |
| D2 | 2026-12-07 | [BigQuery release notes](https://docs.cloud.google.com/bigquery/docs/release-notes) | Security fix and migration translator preview screened; fixed issue requires no proposed customer action, and migration need is unverified. |
| D3 | 2026-11-25 | [OpenMetadata 2.0.10](https://open-metadata.org/product-updates) | Security/SSO maintenance release screened; installed version is unknown and catalog security was a recent lead domain. |

## Candidate selection notes

Fifteen plausible candidates were compared by problem, user, mechanism, inputs, outcome, evidence, feasibility and prior relation:

1. Power BI Copilot setting transition — **selected update**; effective tonight, read-only first.
2. dbt `check --limit` — **selected**; small synthetic preview experiment, not a migration.
3. CMM response trace — **selected**; raw-point provenance rather than repeating factorial effects.
4. In-space recycling energy chain — **selected**; stage sensitivity before instrumentation.
5. NASA capability decision memo — **selected**; one decision with a stop option, not an inventory.
6. Grafana NATS for HA — deferred; useful only after confirming HA topology and polling load.
7. Grafana local-scope role assignments — rejected; Cloud-only applicability unverified and a second access-control item would crowd the brief.
8. GitHub secret scanning in workflow logs — rejected; current work context points to GitLab, and GitHub Actions use is unverified.
9. BigQuery path-traversal fix — rejected; fixed by Google and no customer action identified.
10. BigQuery interactive SQL optimizer — deferred; preview and no migration workload established.
11. OpenMetadata 2.0.10 security/SSO maintenance — deferred; version unknown and recent catalog/security saturation.
12. BigQuery document intelligence/`AI.AGG` — rejected; repeats recent document extraction and semantic aggregation.
13. Power BI style presets — deferred; presentational benefit weaker than the time-sensitive setting check.
14. FAA maintenance human-factors exercise — rejected; November 30 already used a human premortem and October covered aviation reports.
15. KM-IAD visual anomaly dataset — rejected; 2.8 GB/noncommercial constraints and recent telemetry/ML benchmark work make it weaker tonight.

## Structured suggestion records

```yaml
- id: NRS-2026-12-08-01
  category: analytics-access
  type: configuration-review
  problem: A scheduled tenant-default transition can change visible Copilot experiences or be mistaken for an outage.
  mechanism: Read-only capture of three relevant settings, group scopes and intended state before any toggle.
  intended_user_outcome: Paul and the policy/admin owners know whether observed Power BI access matches intent.
  sources: [S1]
  relation_to_prior: Material effective-date update to a candidate rejected Dec. 6; configuration truth table, not another Q&A inventory or governance product.
- id: NRS-2026-12-08-02
  category: data-engineering
  type: bounded-preview-experiment
  problem: Check violations can flood CI output even when only a small diagnostic sample is needed.
  mechanism: Run one synthetic 12-violation check with default, capped and unlimited output and compare semantics.
  intended_user_outcome: A data engineer learns whether output can be reduced without hiding failure or full-detail recovery.
  sources: [S2]
  relation_to_prior: Distinct from Dec. 4 dbt selection repair and Dec. 5 cross-project lineage; console signal density in a disposable v2.1 beta test.
- id: NRS-2026-12-08-03
  category: manufacturing-quality-metrology
  type: public-data-reproducibility-analysis
  problem: The transformation from raw CMM probe points to the experimental response is not yet unambiguous to a new analyst.
  mechanism: Compute documented median and plain mean for two coordinate-backed specimens and compare with published response.
  intended_user_outcome: Paul can state the response rule and its provenance before interpreting factor effects.
  sources: [S3, S4]
  relation_to_prior: Uses new Dec. 7 raw data for measurement lineage, not Nov. 27 factorial interaction analysis, Nov. 17 gauge variation or a Metric Reconciliation app.
- id: NRS-2026-12-08-04
  category: aerospace-resource-planning
  type: exploratory-method-study
  problem: A global energy-per-mass average can hide which recycling stage and physical driver deserves measurement.
  mechanism: Recreate a six-stage symbolic/normalized energy map and perturb one parameter at a time.
  intended_user_outcome: Paul identifies the next highest-value measurement or learns that sensitivity ranking is unstable.
  sources: [S5]
  relation_to_prior: Distinct from Dec. 7 production scheduling and facility reversion; resource-model sensitivity for in-space closed-loop manufacturing.
- id: NRS-2026-12-08-05
  category: technical-leadership
  type: simplify-planning-practice
  problem: Capability planning can become an inventory without a decision or explicit stop path.
  mechanism: One-page assessment of demand, people, infrastructure and tools ending in one invest/coordinate/transition/stop choice.
  intended_user_outcome: A bounded Data capability gets an owner, decision and next evidence date without creating a portfolio backlog.
  sources: [S6]
  relation_to_prior: Distinct from Nov. 30 premortem and Dec. 7 AI review calibration; capability investment/retirement decision, not risk ideation or activity scoring.
```

[S1]: https://learn.microsoft.com/en-us/fabric/iq/connectors/copilot-power-bi-fabric
[S2]: https://docs.getdbt.com/docs/dbt-versions/dbt-upgrade/upgrading-to-v2.1
[S3]: https://data.mendeley.com/datasets/yhh2f8t578/1
[S4]: https://www.mdpi.com/2504-4494/10/5/160
[S5]: https://onlinelibrary.wiley.com/doi/10.1155/er/3058440
[S6]: https://www.nasa.gov/technical-authority/
