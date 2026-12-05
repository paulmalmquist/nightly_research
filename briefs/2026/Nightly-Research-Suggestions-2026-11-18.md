**November 18, 2026** — The strongest practical opportunity is to test BigQuery’s newly available semantic reranking on a small retrieval sample before adding more search infrastructure.

**1. Try semantic reranking inside BigQuery — update**  
*Knowledge retrieval / exploratory experiment*

BigQuery made `AI.RANK` generally available on **November 17**. It scores candidate text against a question. This materially extends November 14’s Reciprocal Rank Fusion idea, which combined positions in existing result lists. [Release](https://docs.cloud.google.com/bigquery/docs/release-notes) · [Function](https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-ai-rank)

If the retrieval sample exists, take 20 questions and at most 50 authorized candidates per question; compare the current ordering with reranking. Limit the input, not merely the output count. **Estimate: half a day**, plus BigQuery and Ranking API charges. API list pricing is **$1 per 1,000 queries of up to 100 documents**; confirm billing and required `discoveryengine.rankingConfigs.rank` permission. Success: more questions with a relevant source in the top five, within an agreed latency budget. Gains remain untested; avoid creating a new vector store just to run this comparison.

**2. Make percentage totals survive regrouping — quick win**  
*Analytics architecture / improve an existing model*

Kimball’s **2013** modeling compilation recommends retaining additive components of non-additive measures. That matters when a Power BI total silently becomes an average of percentages. For a pooled success rate, synthetic batches of 1/2 and 9/10 produce **10/12 = 83.3%**, while their unweighted average is 70%. Neither answers every question; name the intended population. [Kimball guidance, p.4](https://www.kimballgroup.com/wp-content/uploads/2013/08/2013.09-Kimball-Dimensional-Modeling-Techniques11.pdf)

Choose one pooled rate and trace its numerator and denominator from fact grain to report total. Preserve both counts and divide after aggregation; include empty groups and zero denominators. **Estimate: 45–90 minutes; existing tools.** Success: regrouping the same non-overlapping observations leaves the pooled rate unchanged. Dependency: genuinely additive counts and a shared outcome definition. This is established-method synthesis for model consolidation, distinct from October’s changing-workload-mix analysis.

**3. Give a dimension its temperature context**  
*Manufacturing quality / learn and investigate*

NIST’s **November 10, 2016** paper explains the 20°C reference temperature for dimensional specifications. Its established, undated FAQ illustrates a roughly **3.5 µm** expansion for 100 mm of steel measured at 23°C using the example coefficient. That scale makes temperature metadata worth discussing before treating small dimensional differences as process changes. [Paper abstract](https://www.nist.gov/publications/2016-revision-iso-1-150-standard-reference-temperature-specification-geometrical-and) · [FAQ](https://emtoolbox.nist.gov/Faq/Faq.asp)

With a metrology partner, trace one measurement’s raw value, temperature, material coefficient, reference temperature and compensation status. Start with a synthetic example. **Estimate: one hour; no software purchase.** Success: explain whether two readings are directly comparable and whether compensation already occurred. Actual coefficients and instrument behavior require expert confirmation; do not apply a generic steel correction or correct twice. This investigates systematic thermal effects, extending the measurement context without repeating yesterday’s operator-variation study.

**4. Spread retries instead of synchronizing them**  
*Platform reliability / inspect and configure an existing client*

AWS’s **March 4, 2015** simulation shows that exponential backoff can still leave clusters of retries; randomized delay spreads them. Its **May 2023** update notes built-in support in many AWS SDKs. The mechanism is relevant to ingestion clients regardless of cloud, but support must be checked in the actual client. [Engineering article](https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/)

Inspect one client’s retry settings and identify which layer owns retries. In a local synthetic test, compare deterministic and jittered delays under the same attempt and elapsed-time limits, using safe read requests. Reuse supported SDK settings. **Estimate: 1–2 hours; negligible local compute.** Success: fewer simultaneous retry attempts without exceeding the recovery-time budget. This addresses retry contention; November 14’s outbox addressed lost notifications after a commit. Neither proves the other problem is solved.

**5. Remove one narrow audio artifact locally**  
*Creative technology / adopt an existing editing feature*

Audacity’s **undated, current manual** describes spectral editing confined to a selected time and frequency range, including a notch when both frequency bounds are selected. This offers a focused experiment for a short tonal whistle in an otherwise useful recording. [Spectral editing manual](https://manual.audacityteam.org/man/spectral_edit_multi_tool.html)

On a copy of an owned recording, inspect ten seconds in spectrogram view and try the smallest useful selection. Compare level-matched before/after clips for reduced whistle and preserved syllables or instrumental harmonics. **Estimate: 30–60 minutes; no purchase if compatible Audacity is already available.** Success: audible improvement without a new hole in the wanted sound. Overlapping signal cannot simply be recovered. I have not listened to a recording here; this is an exploratory option, separate from earlier dither, mono and stem-null suggestions.

**Diversity and limits:** Five domains; experimentation, model improvement, investigation, configuration and creative tool adoption. No new app or agent-control layer. Reviewed proposal content in **24 available briefs, October 19–November 17**, searching both filename families; **November 1–6 were unavailable**. Item 1 is an explicit update. Eleven candidates were screened. Recent searches covered cloud/data, manufacturing research and audio tooling; only the selected BigQuery development is new. Other selections apply older evidence, with undated manuals identified honestly. Source sections were inspected; no internal integrations, experiments or podcast listening were performed. Effort and proposed benefits are estimates. Keep company inputs in approved work environments.

---

## Source ledger

All sources accessed November 18, 2026. Fresh searches prioritized 72 hours, then 7 and 30 days; strongest verified new item is November17 BigQuery reranking. NIST and audio freshness searches did not yield a stronger practical recent selection. No podcast transcripts or recordings inspected. Search results and selected sections are not equivalent to full-paper or full-manual review.

|ID|Date|URL|Access|
|---|---|---|---|
|S1|2026-11-16–18 entries|https://docs.cloud.google.com/bigquery/docs/release-notes|Opened and inspected dated entries; current GA/Preview claims.|
|S2|Updated 2026-11-17|https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-ai-rank|Read input, permission, billing, model and truncation constraints.|
|S3|Undated pricing; checked 2026-11-18|https://cloud.google.com/generative-ai-app-builder/pricing|Read Ranking API price and 100-document billing increments; no subscription credits assumed.|
|S4|2013 compilation (2013.09 document filename)|https://www.kimballgroup.com/wp-content/uploads/2013/08/2013.09-Kimball-Dimensional-Modeling-Techniques11.pdf|Read additive/non-additive facts section p.4; not entire 24-page compilation.|
|S5|Published 2016-11-10; page updated 2018-11-10|https://www.nist.gov/publications/2016-revision-iso-1-150-standard-reference-temperature-specification-geometrical-and|Read abstract and metadata; not full paper; no claim to verify latest ISO edition.|
|S6|Undated|https://emtoolbox.nist.gov/Faq/Faq.asp|Read temperature, expansion example and coefficient uncertainty sections.|
|S7|2015-03-04; updated May 2023|https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/|Read simulation and jitter comparison; no simulated benefit transferred to internal systems.|
|S8|Undated; checked 2026-11-18|https://manual.audacityteam.org/man/spectral_edit_multi_tool.html|Read selection requirements and filter behavior; local installation/version not inspected.|

## Candidate selection and diversity

Eleven plausible candidates screened: five selected and six deferred below. This is below the aspirational 12–20 range; no weak extra recommendation was added to meet a count. Compared actual problem, intended user, mechanism, inputs and outcome against the 24 accessible proposal bodies and the user's named overrepresented families. Source evidence supports mechanisms, not empirical benefits at Relativity. All proposed implementation requires discovery of tools, schemas, owners and approved access. No Supabase; no assumed API credits. No implementation, purchase, publication or messages performed.

Top recommendation rotates from November17 FinOps to retrieval. Retrieval appeared November14, but November17 GA provides material new evidence and item is explicitly labeled update. Manufacturing and analytics recur as domains but mechanisms differ from prior days as recorded below. Selected five cover five domains and four or more types, all can begin without a new app; zero agent/swarm/governance-control recommendations. No redundant sixth.

|Deferred candidate|Problem/user/mechanism/inputs/outcome|Reason|
|---|---|---|
|Studio Git integration|Notebook/SQL author; folder-based remote Git; existing scripts; versioned collaboration|Nov18 GA (S1). Useful but actual Studio use unknown; recent worktree/rerere/developer-workflow coverage reduces novelty.|
|Row access policy metadata|Data administrator; inspect INFORMATION_SCHEMA policy predicates; active policies; policy inventory|Nov18 GA (S1). Governance family already overrepresented and no demonstrated inventory gap.|
|Iceberg security policies|Multi-engine administrator; row filters and masking; runtime catalog tables; restricted data exposure|Nov18 GA (S1). Catalog adoption and credential-vending pattern unverified; no need to recommend a migration.|
|Optimized AI classification|Data/ML engineer; managed optimized AI.IF/AI.CLASSIFY; large text batches; lower consumption and latency|Nov17 GA (S1). No identified classification workload; quality tradeoff requires problem-specific evidence; reranking has clearer prior thread.|
|Replication API configuration|Platform operator; declarative datasets API configuration; replica topology; reproducible disaster-recovery settings|Nov17 GA (S1). Replica/failover ownership and actual configuration burden unknown.|
|Iceberg logical views|Multi-engine analyst; REST-catalog views; shared tables and engines; reusable SQL projections|Nov16 Preview (S1). Already deferred Nov17 and no material new need; implementation assumptions too large.|

## Structured selected records

```json
[
  {
    "id": "retrieval-bq-semantic-rerank-20261118",
    "category": "knowledge retrieval",
    "type": "run experiment",
    "problem": "Relevant candidate text may be ranked below less useful matches",
    "mechanism": "AI.RANK semantic scoring of a bounded candidate list",
    "inputs": "20 questions, at most 50 authorized text candidates each",
    "intended_user_outcome": "Engineering search users find relevant sources in top five within latency budget",
    "sources": [
      "S1",
      "S2",
      "S3"
    ],
    "prior_relation": "UPDATE to 2026-11-14 RRF: new November17 GA text scoring mechanism; reuse comparison questions, no claim prior experiment ran"
  },
  {
    "id": "analytics-pooled-ratio-components-20261118",
    "category": "analytics architecture",
    "type": "improve model workflow",
    "problem": "Averaged group percentages misrepresent a pooled population",
    "mechanism": "Aggregate additive numerator and denominator before division",
    "inputs": "Non-overlapping outcome counts at declared fact grain",
    "intended_user_outcome": "Report consumers see correct pooled totals under regrouping",
    "sources": [
      "S4"
    ],
    "prior_relation": "Distinct from Oct28 workload-mix standardization and Nov11 snapshot closing balance; this is ratio representation and arithmetic"
  },
  {
    "id": "manufacturing-thermal-dimension-context-20261118",
    "category": "manufacturing quality",
    "type": "learn and investigate",
    "problem": "Dimensional readings may differ because temperature/reference/compensation differ",
    "mechanism": "Trace reference temperature and coefficient plus compensation status with metrology",
    "inputs": "Synthetic dimension example then approved measurement metadata if useful",
    "intended_user_outcome": "Quality/data partners can judge comparability without double compensation",
    "sources": [
      "S5",
      "S6"
    ],
    "prior_relation": "Adjacent to Nov17 gauge repeatability/reproducibility but different systematic mechanism and metadata; not a repeated gauge study"
  },
  {
    "id": "reliability-client-retry-jitter-20261118",
    "category": "platform reliability",
    "type": "inspect/configure existing tool",
    "problem": "Synchronized retries amplify request contention",
    "mechanism": "Supported randomized bounded retry delays in one client layer",
    "inputs": "SDK settings, synthetic safe reads, retry timestamps",
    "intended_user_outcome": "Platform engineers reduce retry concurrency within recovery budget",
    "sources": [
      "S7"
    ],
    "prior_relation": "Different from Nov14 outbox durable commit/publication and Nov8 browser pending-save semantics; no governance or evidence queue"
  },
  {
    "id": "creative-local-spectral-repair-20261118",
    "category": "creative technology",
    "type": "adopt existing feature",
    "problem": "Short narrow-band tonal artifact obscures otherwise usable audio",
    "mechanism": "Time/frequency-local spectral edit with level-matched listening",
    "inputs": "Copy of owned audio; installation compatibility to discover",
    "intended_user_outcome": "Paul retains desired recording with less whistle and preserved wanted harmonics",
    "sources": [
      "S8"
    ],
    "prior_relation": "Distinct from Nov15 dither, Nov13 mono, Oct22 stem-null verification, Oct25 groove and Oct27 bass treatment"
  }
]
```

## Durable history review

Requested window: October19–November17 inclusive. Searched Nightly-Research-Suggestions and legacy PaulOS-Podcast-App; newest legacy result was October12, outside this window. Read proposal content for24 available new-format files; November1–6 unavailable. Same-date November18 search found no existing brief before creation. No claim of complete comparison for inaccessible days. The last seven available briefs were November11–17; their top domains were analytics snapshots, development review, leadership, modeling, analytics freshness, workflow handoffs and FinOps.

```json
[
  {
    "name": "Nightly-Research-Suggestions-2026-11-17.md",
    "library_file_id": "libfile_fde3_f-d2e4219ae144819198278d19db68cf2c_5ff32f4e702c8191b3bcd82fff15abdc",
    "access": "Proposal body inspected; selected source/selection notes when within returned lines. Not every appendix read."
  },
  {
    "name": "Nightly-Research-Suggestions-2026-11-16.md",
    "library_file_id": "libfile_fde3_f-aadf87a528608191b76c2b372f42296c_5ff32f4e702c8191b3bcd82fff15abdc",
    "access": "Proposal body inspected; selected source/selection notes when within returned lines. Not every appendix read."
  },
  {
    "name": "Nightly-Research-Suggestions-2026-11-15.md",
    "library_file_id": "libfile_fde3_f-d1f15f039ecc8191b7bb95ff41ceece8_5ff32f4e702c8191b3bcd82fff15abdc",
    "access": "Proposal body inspected; selected source/selection notes when within returned lines. Not every appendix read."
  },
  {
    "name": "Nightly-Research-Suggestions-2026-11-14.md",
    "library_file_id": "libfile_fde3_f-213add1d7c288191aa5a2d28d5fe119d_5ff32f4e702c8191b3bcd82fff15abdc",
    "access": "Proposal body inspected; selected source/selection notes when within returned lines. Not every appendix read."
  },
  {
    "name": "Nightly-Research-Suggestions-2026-11-13.md",
    "library_file_id": "libfile_fde3_f-2dce238198c481919cdcee600ece3709_5ff32f4e702c8191b3bcd82fff15abdc",
    "access": "Proposal body inspected; selected source/selection notes when within returned lines. Not every appendix read."
  },
  {
    "name": "Nightly-Research-Suggestions-2026-11-12.md",
    "library_file_id": "libfile_fde3_f-7bb162fdb6b481919d5b4e97dcc0c368_5ff32f4e702c8191b3bcd82fff15abdc",
    "access": "Proposal body inspected; selected source/selection notes when within returned lines. Not every appendix read."
  },
  {
    "name": "Nightly-Research-Suggestions-2026-11-11.md",
    "library_file_id": "libfile_fde3_f-b0f91a8d8908819192a8c8a8cd2ec41a_5ff32f4e702c8191b3bcd82fff15abdc",
    "access": "Proposal body inspected; selected source/selection notes when within returned lines. Not every appendix read."
  },
  {
    "name": "Nightly-Research-Suggestions-2026-11-10.md",
    "library_file_id": "libfile_fde3_f-1dc9661270388191b107f782b083580a_5ff32f4e702c8191b3bcd82fff15abdc",
    "access": "Proposal body inspected; selected source/selection notes when within returned lines. Not every appendix read."
  },
  {
    "name": "Nightly-Research-Suggestions-2026-11-09.md",
    "library_file_id": "libfile_924939f2684c8191b9d64f26bb40e5c4",
    "access": "Proposal body inspected; selected source/selection notes when within returned lines. Not every appendix read."
  },
  {
    "name": "Nightly-Research-Suggestions-2026-11-08.md",
    "library_file_id": "libfile_fc06f0b132508191a5ab519407e71a58",
    "access": "Proposal body inspected; selected source/selection notes when within returned lines. Not every appendix read."
  },
  {
    "name": "Nightly-Research-Suggestions-2026-11-07.md",
    "library_file_id": "libfile_61eabaaabeb48191a30132fe23353360",
    "access": "Proposal body inspected; selected source/selection notes when within returned lines. Not every appendix read."
  },
  {
    "name": "Nightly-Research-Suggestions-2026-10-31.md",
    "library_file_id": "libfile_000d31f80e7c8191a6802787733c2c92",
    "access": "Proposal body inspected; selected source/selection notes when within returned lines. Not every appendix read."
  },
  {
    "name": "Nightly-Research-Suggestions-2026-10-30.md",
    "library_file_id": "libfile_83245ab35fdc819180398a7cd8961111",
    "access": "Proposal body inspected; selected source/selection notes when within returned lines. Not every appendix read."
  },
  {
    "name": "Nightly-Research-Suggestions-2026-10-29.md",
    "library_file_id": "libfile_dd33545c57288191a512971c9835043f",
    "access": "Proposal body inspected; selected source/selection notes when within returned lines. Not every appendix read."
  },
  {
    "name": "Nightly-Research-Suggestions-2026-10-28.md",
    "library_file_id": "libfile_1ff560b2de78819194c8aa405f88039a",
    "access": "Proposal body inspected; selected source/selection notes when within returned lines. Not every appendix read."
  },
  {
    "name": "Nightly-Research-Suggestions-2026-10-27.md",
    "library_file_id": "libfile_574614f3d7188191a33e43b8e48ed2ce",
    "access": "Proposal body inspected; selected source/selection notes when within returned lines. Not every appendix read."
  },
  {
    "name": "Nightly-Research-Suggestions-2026-10-26.md",
    "library_file_id": "libfile_0274856488488191accbc6ba3fd387fb",
    "access": "Proposal body inspected; selected source/selection notes when within returned lines. Not every appendix read."
  },
  {
    "name": "Nightly-Research-Suggestions-2026-10-25.md",
    "library_file_id": "libfile_5d22ddf0f56081919e5fba5f7ca2c862",
    "access": "Proposal body inspected; selected source/selection notes when within returned lines. Not every appendix read."
  },
  {
    "name": "Nightly-Research-Suggestions-2026-10-24.md",
    "library_file_id": "libfile_e3afd02e179c8191bed6e6555dba848a",
    "access": "Proposal body inspected; selected source/selection notes when within returned lines. Not every appendix read."
  },
  {
    "name": "Nightly-Research-Suggestions-2026-10-23.md",
    "library_file_id": "libfile_b39f85bb30588191ac2a5d4afef64636",
    "access": "Proposal body inspected; selected source/selection notes when within returned lines. Not every appendix read."
  },
  {
    "name": "Nightly-Research-Suggestions-2026-10-22.md",
    "library_file_id": "libfile_9da4f285ebc48191a2d5e7c63a9090c5",
    "access": "Proposal body inspected; selected source/selection notes when within returned lines. Not every appendix read."
  },
  {
    "name": "Nightly-Research-Suggestions-2026-10-21.md",
    "library_file_id": "libfile_8999a31cfdfc819194cb7cbde48f053d",
    "access": "Proposal body inspected; selected source/selection notes when within returned lines. Not every appendix read."
  },
  {
    "name": "Nightly-Research-Suggestions-2026-10-20.md",
    "library_file_id": "libfile_ef9a3fb444cc8191a4cd97f838a7de06",
    "access": "Proposal body inspected; selected source/selection notes when within returned lines. Not every appendix read."
  },
  {
    "name": "Nightly-Research-Suggestions-2026-10-19.md",
    "library_file_id": "libfile_56ce103559b48191afa75e4bcc0a089a",
    "access": "Proposal body inspected; selected source/selection notes when within returned lines. Not every appendix read."
  }
]
```

