# Nightly Research Suggestions — 2026-10-24

**Strongest practical opportunity:** calibrate BigQuery's new causal-impact function on synthetic data before using it to explain a real operational change.

## Brief

### 1. Make causal impact earn trust on a known answer
**Category/type:** Analytics & applied statistics — run an experiment (top pick)

Google's `AI.CAUSAL_EFFECT` is now documented as a Preview BigQuery function for estimating the absolute and relative effect of an intervention on one or many time series. It builds a univariate `ARIMA_PLUS` counterfactual and does not require a control series or external covariates. That convenience is exactly why a calibration drill matters: significance is not immunity from trend breaks, coincident changes, or a badly chosen intervention date.

**Smallest next step:** generate 18 months of synthetic daily data with seasonality, noise, and a known +12% step change. Run the function at the true date and three predeclared placebo dates; repeat across three random seeds. Keep this separate from production data.

**Estimate:** 2–3 hours; low BigQuery compute cost at this scale. **Dependency/uncertainty:** Preview approval and project billing; the model omits external covariates.

**Success:** median estimated effect is within 20% of the injected effect, the interval covers the known value, and none of the placebo dates crosses the predeclared significance threshold. Failure is useful—it defines where not to trust the shortcut.

Sources: [Google Cloud documentation, updated 2026-10-22](https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-causal-effect); [BigQuery release note, 2026-09-14](https://cloud.google.com/bigquery/docs/release-notes)

### 2. Prevent one repeatable mistake instead of predicting it
**Category/type:** Manufacturing & quality — improve a workflow / prototype a constraint

A September industrial case study validated a low-cost mechanical Poka-Yoke that prevented an incorrect CNC setup at the source, rather than detecting the resulting defect later. The transferable idea is not the fixture; it is the priority order: first ask whether an error can be made impossible through geometry, sequencing, permitted values, or a keyed interface. This can apply to shop-floor setup or to a brittle data-entry step.

**Smallest next step:** pick one recurring, well-understood error class and spend 30 minutes with the operator or user identifying the earliest irreversible choice. Sketch one passive constraint and one warning-based alternative; prototype only the simpler preventive option in an approved sandbox.

**Estimate:** 2–4 hours for analysis/prototype; implementation cost unknown. **Dependency/uncertainty:** access to the actual work and confirmation that the constraint does not create a safety or throughput problem.

**Success:** the known wrong path is impossible in five attempted trials, while first-pass task time degrades by no more than 5%. This is a hypothesis to test, not a claim about Relativity's current process.

Source: [Production / SciELO industrial study, published 2026-09-07](https://www.scielo.br/j/prod/a/FcsW5yk8Qp9TjRtmQ9zdnrL/?format=html&ilang=en&lang=en)

### 3. Turn “Principal” into an evidence map, not a project inventory
**Category/type:** Technical leadership — reflection and manager-alignment workflow

Princeton's 2026 RSE career-ladder case study is unusually relevant to senior technical ICs: it separates deep technical progression from people management and uses domain-agnostic competencies to recognize impact across heterogeneous work. The proposed application is personal, not an HR redesign.

**Smallest next step:** create a one-page map with four lanes—technical depth, reusable leverage, cross-team decision quality, and talent multiplication. Put one observed artifact from the last six months in each lane, then mark the lane where evidence is weakest. Use the map in one manager conversation to test whether expectations actually match.

**Estimate:** 60–90 minutes; no direct cost. **Dependency/uncertainty:** the four lanes are a proposed adaptation, not Relativity's leveling rubric.

**Success:** the conversation produces one agreed next-six-month outcome and one activity to stop. This differs from a skills inventory: it tests role clarity and evidence expectations.

Source: [Princeton RSE career-ladder case study, preprint 2026-02-22; journal issue 2026-10](https://arxiv.org/html/2602.19353v1)

### 4. Pay the review tax before spending the AI time dividend
**Category/type:** Engineering productivity / applied AI — two-week workflow experiment

The Linux Foundation's October 20 survey reports estimated GenAI time reductions of 19%–52% across OSS tasks, but also estimates that one quarter of incoming pull requests are low-quality; 21% of respondents said AI increased time on high-complexity tasks. The useful signal is not “use more AI.” It is to allocate claimed savings deliberately and include review before treating them as free capacity.

**Smallest next step:** for five bounded code or documentation tasks, reserve the first 25% of any perceived time saving for tests, simplification, and human review; allocate the remainder to one named debt item or learning block. Do not build a tracker—five lines in existing notes are enough.

**Estimate:** two weeks embedded in normal work; no new software cost. **Dependency/uncertainty:** self-estimated baselines are noisy, and OSS survey results may not generalize to an internal aerospace environment.

**Success:** all five outputs pass existing review without an extra correction round, and one debt item is retired or one learning artifact is reused. If review consumes the whole “dividend,” that is the finding.

Sources: [Linux Foundation announcement, 2026-10-20](https://www.linuxfoundation.org/press/new-lf-research-survey-shows-generative-ai-cuts-open-source-coding-time-in-half-but-25-of-incoming-pull-requests-are-considered-ai-slop); [LF Research report and open data, 2026-10](https://www.linuxfoundation.org/research/oss-development-gen-ai-era-2026)

### 5. Stress-test Google Vids continuity with one controlled story
**Category/type:** Creative technology — exploratory tool trial

Google Vids now supports extending an existing Veo clip, reference images, 3–10 second generations, and parallel generations; Google positions extension as the path to consistent characters and story continuity. That is promising but should be tested against a specific continuity rubric, not judged from a single attractive clip.

**Smallest next step:** with synthetic/non-confidential assets, create one 8–10 second establishing shot and extend it twice. Lock a seven-image-or-smaller reference pack and score subject identity, wardrobe, location, lighting, camera direction, object position, and audio continuity from 0–2 after each extension. Compare against regenerating the second shot from the same prompt.

**Estimate:** 45–75 minutes; up to six generations. **Dependency/uncertainty:** eligible plan and monthly quota; Google says most users receive up to 50 generations per month. Avoid sensitive prompts because feedback may be human-readable.

**Success:** extension beats regeneration on at least five of seven continuity dimensions, with no manual repair. If not, use Vids for narrated explainers or discrete scenes rather than continuity-heavy storytelling.

Sources: [Google Vids Help, accessed 2026-10-24](https://support.google.com/docs/answer/16143507); [Workspace update, 2026-06-17](https://workspaceupdates.googleblog.com/2026/06/create-longer-veo-videos-and-generate-multiple-at-once-in-Google-Vids.html)

## Diversity and novelty check

I reviewed all 28 accessible dated briefs from **2026-09-27 through 2026-10-23** (17 legacy `PaulOS-Podcast-App` files and 11 `Nightly-Research-Suggestions` files), covering 79 prior selected suggestions. Today's five span analytics/statistics, manufacturing quality, technical leadership, engineering productivity/applied AI, and creative technology. Types include experiment, workflow improvement, reflection/alignment, and tool trial; none requires a new app. There is one AI-control item (#4), within the one-item limit. The top pick rotates away from October 23's test/telemetry focus.

Mechanism checks: #1 is calibration against a known causal answer, not another confidence gate; #2 removes an error path rather than scoring or queuing it; #3 clarifies principal-IC evidence rather than inventorying skills; #4 allocates claimed savings and measures review load rather than adding an agent ledger; #5 compares clip extension with regeneration, unlike prior audio-arrangement tests. No selected item repeats a core problem/mechanism from the checked 30-day window.

## Research coverage and limits

Fresh findings include BigQuery documentation updated October 22 and the Linux Foundation study released October 20. The manufacturing paper is from September 7. The RSE and Google Vids items are older-source synthesis chosen because an October journal appearance and current product availability make them actionable now. I inspected official documentation, primary/peer-reviewed papers, research reports, release notes, and current help pages; podcasts were not needed for this brief. Public sources cannot verify Relativity's present processes, subscriptions, repositories, data, ownership, or approved-use policies, so every action begins with synthetic data or local discovery. Cost and effort are estimates.

## Compact source ledger

| Source | Date | Access/status | Use |
|---|---:|---|---|
| Google Cloud, `AI.CAUSAL_EFFECT` docs | Updated 2026-10-22 | Full HTML inspected; official; Preview | #1 capabilities, limitations, syntax |
| BigQuery release notes | 2026-09-14 | Search result inspected; official | #1 introduction date |
| Alcácer et al., *Production* | 2026-09-07 | Full open-access HTML inspected; peer reviewed | #2 source-level error prevention |
| Cosden et al., Princeton RSE ladder | 2026-02-22 preprint; 2026-10 journal issue | Full arXiv HTML inspected | #3 IC/managerial tracks, competency model |
| Linux Foundation press release | 2026-10-20 | Full official HTML inspected | #4 survey findings |
| LF Research report page/open-data link | 2026-10 | Full official page inspected; report metadata | #4 report scope and DOI |
| Google Vids Help | Accessed 2026-10-24 | Full official help page inspected | #5 references, duration, quotas, privacy caution |
| Google Workspace Updates | 2026-06-17 | Full official post inspected | #5 extension and continuity claim |

## Candidate selection notes

Fifteen evidence-backed candidates were screened for relevance, feasibility, novelty, usefulness, cost, and diversity:

1. BigQuery causal-effect synthetic calibration — **selected**; strong new capability and bounded test.
2. Mechanical/digital Poka-Yoke trial — **selected**; prevention instead of another quality monitor.
3. Principal-IC evidence map — **selected**; neglected leadership domain and no build.
4. AI review-tax/time-dividend pilot — **selected**; fresh evidence and explicit caveat.
5. Google Vids continuity A/B — **selected**; useful creative wildcard and current capability.
6. Artemis III integrated lander test article — rejected; too close to October 23 integrated-sequence top pick.
7. Aeroengine unit-combination analysis — rejected; weaker differentiation from recent genealogy/semantic-handoff work.
8. BigQuery incremental connector reconciliation — rejected; depends on unverified source systems and overlaps recent data-contract mechanics.
9. Dataform governance preservation option — rejected; tool mismatch with the stated dbt context and governance is overrepresented.
10. Power BI Desktop file-picker deprecation scan — rejected; useful maintenance but weaker value than selected items.
11. NASA COSMIC work-authorization/nonconformance chain — rejected; too close to the current Engineering Intelligence concept and handoff audits.
12. Longitudinal LLM test-generation evaluation — rejected; agent/evaluation control is overrepresented.
13. OpenMetadata/graph lineage extension — rejected; recent graph and metadata suggestions cover the same user/problem family.
14. Ableton Live 12.4.6 render fix verification — rejected; too close to October 22's stem null test and less broadly useful.
15. Manufacturing AI readiness assessment — rejected; repeated October 20's selected mechanism.

## Structured selected records

```yaml
- id: NRS-2026-10-24-01
  category: analytics-applied-statistics
  suggestion_type: run-experiment
  problem: convenient intervention estimates may be trusted without calibration
  mechanism: synthetic known-effect series plus true-date and placebo-date tests
  intended_user_outcome: Paul can define when BigQuery causal impact is fit for a pilot
  sources: [google-ai-causal-effect-docs, bigquery-release-notes]
  relation_to_prior_work: distinct from confidence gates; validates an estimator against known truth
- id: NRS-2026-10-24-02
  category: manufacturing-quality
  suggestion_type: improve-workflow
  problem: repeatable mistakes may be detected only after they create defects
  mechanism: passive physical/UI/sequence constraint at the earliest error point
  intended_user_outcome: operator or data-entry user cannot take one known wrong path
  sources: [alcacer-poka-yoke-2026]
  relation_to_prior_work: prevention rather than monitoring, classification, or evidence routing
- id: NRS-2026-10-24-03
  category: technical-leadership
  suggestion_type: learn-and-align
  problem: principal-IC expectations can remain implicit or project-centric
  mechanism: four-lane evidence map followed by one expectation-alignment conversation
  intended_user_outcome: one agreed six-month outcome and one activity to stop
  sources: [princeton-rse-career-ladder-2026]
  relation_to_prior_work: role-clarity exercise, not a skills inventory or stretch-assignment catalog
- id: NRS-2026-10-24-04
  category: engineering-productivity-applied-ai
  suggestion_type: workflow-experiment
  problem: claimed AI time savings can conceal review cost or evaporate into unplanned work
  mechanism: spend first quarter of perceived savings on review, then allocate the remainder deliberately
  intended_user_outcome: preserve quality while converting any real savings into debt reduction or learning
  sources: [lf-genai-oss-survey-2026]
  relation_to_prior_work: allocation policy and sampled tasks, not an impact ledger or agent gate
- id: NRS-2026-10-24-05
  category: creative-technology
  suggestion_type: explore-tool
  problem: marketing claims do not establish multi-shot continuity for a real workflow
  mechanism: controlled extension-versus-regeneration comparison scored on seven continuity dimensions
  intended_user_outcome: know which Google Vids story forms are reliable enough to pursue
  sources: [google-vids-help, google-workspace-update-2026-06-17]
  relation_to_prior_work: video continuity experiment, distinct from prior stem, mix, and motif tests
```
