**November 14, 2026** — The strongest opportunity is to make the Kimball design answer both “Where is this work order now?” and “Where was it last Friday?” without confusing those two grains.

**1. Give work-order progress a deliberate history model — update**  
*Data architecture / modeling experiment*

Following your renewed Kimball/dbt work, Kimball’s **May 1, 2012** design tip offers a precise choice: a transaction fact records each state change; an accumulating snapshot summarizes one process occurrence. Add effective-dated snapshot versions only when historical pipeline views justify them. This extends October’s rework and promise-history ideas into a concrete fact-table design. [Source](https://www.kimballgroup.com/2012/05/design-tip-145-time-stamping-accumulating-snapshot-fact-tables/)

Choose one work-order flow and document the grain of each proposed table before writing SQL. Include a reopened order and two transitions on the same day. Compare event-derived history with a current-state snapshot; add timespan versions only if an owner needs the as-of view. **Estimate: one day**, existing dev BigQuery/dbt plus bounded query charges. Success: reproduce current status and a past cutoff without counting snapshot versions as extra work orders. Source event completeness and milestone definitions are the dependencies.

**2. Combine keyword and semantic search by rank**  
*Knowledge retrieval / exploratory experiment*

Cormack and colleagues’ **July 2009** Reciprocal Rank Fusion paper combines ranked lists without requiring their raw scores to be comparable. That is useful when engineering terminology favors lexical matching while paraphrased questions favor embeddings. The paper’s benchmark gains are not a prediction for your corpus. [Author-hosted paper](https://cormack.uwaterloo.ca/cormack/cormacksigir09-rrf.pdf)

Using existing retrieval outputs, compare lexical-only, vector-only and fused results for 20 representative questions. Start with the paper’s rank formula and fixed constant of 60; preserve exact-ID routing separately. Apply the same authorization boundary to both inputs and deduplicate by stable document identity. **Estimate: half a day** if both result lists exist; otherwise first inventory the missing retrieval path. No new vector store or model training. Success: more questions with a relevant source in the top five, with regressions listed and latency measured.

**3. Check the gap between saving a record and publishing its event**  
*Platform reliability / architecture investigation*

AWS’s established, **undated** transactional-outbox guidance addresses a specific failure: the database commits, but the process dies before notifying downstream systems. Writing the business change and an outbox entry in one transaction preserves the intent to notify; delivery still needs retries and duplicate-safe consumers. The pattern is portable—the recommendation does not require AWS. [Source](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html)

Inspect one Strongbox or Dreamcatcher route **only if it both changes state and emits an event**. Identify whether an existing outbox or CDC mechanism already covers it. Sketch failure after commit and failure after publish but before acknowledgement. **Estimate: 60–90 minutes to investigate**, then roughly a day for a synthetic proof if needed; implementation and operating costs depend on the existing stack. Success: every committed change remains eligible for eventual delivery, rollback emits nothing, and duplicate delivery produces no duplicate effect.

**4. Attach a test environment to a readiness claim**  
*Aerospace/test engineering / learn and improve a review workflow*

NASA’s **June 30, 2020** Technology Readiness Assessment guide defines readiness in the context of a specific application, implementation and environment. A relevant environment stresses the critical aspects of the intended operation; it is more specific than “tested successfully.” This matters when your Engineering Intelligence work connects evidence to proposed uses. [Guide](https://ntrs.nasa.gov/citations/20205003605)

With a test engineer, take one public example from the guide and summarize the demonstrated function, hardware scale, integration level, environment and remaining extrapolation. Then try the format on one approved internal evidence summary if useful. **Estimate: 90 minutes**, free public material and an existing document. Success: another engineer can explain which proposed use the evidence supports and what remains untested. This is a reading and documentation exercise, not a new readiness rating or qualification decision.

**5. Keep a review checkout beside unfinished work**  
*Engineering productivity / adopt an existing tool; quick win*

Git worktrees let one repository have multiple working directories with separate indexes and checked-out revisions. The manual was last updated **September 28, 2026**; the capability is established. This suits switching between implementation and MR review without repeatedly stashing work. [Manual](https://git-scm.com/docs/git-worktree)

Try a detached review worktree at a known commit in one personal or approved repository. Keep the implementation checkout untouched, and use separate build-output directories and ports. **Estimate: 20–30 minutes; no subscription cost**, but additional dependency/build disk space may be needed. Success: run the reviewed revision and return to the original uncommitted work unchanged. Check tool support first, especially for submodules. Worktrees share repository metadata and are not security isolation.

**Diversity and coverage:** Five suggestions across data modeling, retrieval, platform reliability, aerospace evidence and development workflow; experimentation, investigation, learning and tool adoption. No new app or agent-control layer. Reviewed 24 available briefs covering **October 15–November 13**, searching both filename families; November 1–6 remain unavailable. Item 1 is an explicitly labeled follow-up. Twelve candidates were screened. Recent releases were checked, but today’s selected ideas are older-source applications. Selected source sections were read; no internal systems or experiments were run. Benefits and effort are estimates; keep company inputs in approved environments.


---

## Source ledger

All accessed November14,2026. Current searches prioritized last72hours, then7days and30days across cloud/data tooling, GitLab/dbt and NASA; older primary references selected for practical fit. No podcasts or full manuals claimed read.

|ID|Date|URL|Access|
|---|---|---|---|
|S1|2012-05-01|https://www.kimballgroup.com/2012/05/design-tip-145-time-stamping-accumulating-snapshot-fact-tables/|Read short article; optional history overhead explicitly retained.|
|S2|SIGIR July19–23 2009|https://cormack.uwaterloo.ca/cormack/cormacksigir09-rrf.pdf|Read formula and experiment description from two-page paper; no claim benchmark gains transfer.|
|S3|Undated; checked2026-11-14|https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html|Read intent, duplicate considerations and relational outbox sequence; did not run AWS sample.|
|S4|Published2020-06-30; acquired2020-06-17 is not publication date|https://ntrs.nasa.gov/citations/20205003605|Opened PDF; read environmental definitions and TRL5/6 examples/criteria, not all41pages.|
|S5|Manual updated2026-09-28|https://git-scm.com/docs/git-worktree|Read checkout, shared metadata, detach, cleanup and submodule limitations. Local version unverified.|
|S6|Nov9–13 2026 entries|https://docs.cloud.google.com/bigquery/docs/release-notes|Current primary search excerpts: federation, model support and caps; deferred below.|
|S7|2026-11-13|https://cloud.google.com/blog/products/data-analytics/enterprise-ai-agent-observability-with-bigquery-and-looker|Publisher excerpt only; rejected overlap.|
|S8|2026-11-12|https://docs.gitlab.com/releases/patches/patch-release-gitlab-19-5-5-released/|Official excerpt: Orbit optional Kubernetes service, off by default; not security patch; deferred.|
|S9|2026-11-09|https://science.nasa.gov/science-research/heliophysics/nasas-escapade-completes-powered-earth-flybys-now-en-route-to-mars/|Publisher headline/date excerpt only; not enough practical evidence to select.|
|S10|2026-11-14|https://itbrief.asia/story/google-cloud-lets-bigquery-query-databricks-iceberg|Secondary headline/excerpt only; not technically verified, rejected.|
|S11|Undated|https://esto.nasa.gov/trl/|Opened supporting TRL table; selected recommendation relies on detailed2020guide to avoid table wording ambiguity.|

## Selection and diversity

12 candidates: five selected below plus seven rejected/deferred. Comparison considered problem, user, mechanism, inputs, intended outcome, feasible next step, cost and prior history. Selected five rather than pad a sixth. Top rotates from yesterday's leadership engagement to data architecture. No app build required, no agent/swarm/control recommendation. Worktree recommendation is manual developer productivity, not a coordination framework. Outbox is a data-delivery primitive, not an evidence/governance queue.

|Candidate|Problem/mechanism|Decision|
|---|---|---|
|BigQuery federation|Discovery delay; remote SQL aggregate|Nov13 exact repeat; reject S6.|
|Agent observability|Agent cost/trace visibility; instrument executions|Control-family saturation; reject S7.|
|GitLab Orbit|Development workspace capability; install Kubernetes service|No established unmet need or installed-version evidence; defer S8.|
|Databricks Iceberg access|Cross-platform duplicate data; query remote catalog|No verified current Databricks requirement, secondary evidence, related yesterday federation; reject S10.|
|New BigQuery model support|In-warehouse inference; swap model|No defined task needing it or cost evidence; defer S6.|
|BigQuery project caps|Resource contention; project concurrency constraints|Too close to Nov11 identity routing; no observed contention; defer S6.|
|ESCAPADE mission update|Aerospace learning; examine flyby operations|Headline interesting but no inspected methods/dataset suitable for useful next action; defer S9.|

## History review

Searched both legacy and new filename families and exact same-date filename; no Nov14 existing brief. Retrieved and read proposal sections of24 briefs for Oct15–Nov13. Nov1–6 absent; legacy newest returned was Oct12, outside window. Accessible conversation history and explicit saturated families also considered. Last7 available briefs Nov7–13. Prior artifacts preserved. No guarantee of novelty during missing dates.

- Nightly-Research-Suggestions-2026-11-13.md (libfile_fde3_f-2dce238198c481919cdcee600ece3709_5ff32f4e702c8191b3bcd82fff15abdc)
- Nightly-Research-Suggestions-2026-11-12.md (libfile_fde3_f-7bb162fdb6b481919d5b4e97dcc0c368_5ff32f4e702c8191b3bcd82fff15abdc)
- Nightly-Research-Suggestions-2026-11-11.md (libfile_fde3_f-b0f91a8d8908819192a8c8a8cd2ec41a_5ff32f4e702c8191b3bcd82fff15abdc)
- Nightly-Research-Suggestions-2026-11-10.md (libfile_fde3_f-1dc9661270388191b107f782b083580a_5ff32f4e702c8191b3bcd82fff15abdc)
- Nightly-Research-Suggestions-2026-11-09.md (libfile_924939f2684c8191b9d64f26bb40e5c4)
- Nightly-Research-Suggestions-2026-11-08.md (libfile_fc06f0b132508191a5ab519407e71a58)
- Nightly-Research-Suggestions-2026-11-07.md (libfile_61eabaaabeb48191a30132fe23353360)
- Nightly-Research-Suggestions-2026-10-31.md (libfile_000d31f80e7c8191a6802787733c2c92)
- Nightly-Research-Suggestions-2026-10-30.md (libfile_83245ab35fdc819180398a7cd8961111)
- Nightly-Research-Suggestions-2026-10-29.md (libfile_dd33545c57288191a512971c9835043f)
- Nightly-Research-Suggestions-2026-10-28.md (libfile_1ff560b2de78819194c8aa405f88039a)
- Nightly-Research-Suggestions-2026-10-27.md (libfile_574614f3d7188191a33e43b8e48ed2ce)
- Nightly-Research-Suggestions-2026-10-26.md (libfile_0274856488488191accbc6ba3fd387fb)
- Nightly-Research-Suggestions-2026-10-25.md (libfile_5d22ddf0f56081919e5fba5f7ca2c862)
- Nightly-Research-Suggestions-2026-10-24.md (libfile_e3afd02e179c8191bed6e6555dba848a)
- Nightly-Research-Suggestions-2026-10-23.md (libfile_b39f85bb30588191ac2a5d4afef64636)
- Nightly-Research-Suggestions-2026-10-22.md (libfile_9da4f285ebc48191a2d5e7c63a9090c5)
- Nightly-Research-Suggestions-2026-10-21.md (libfile_8999a31cfdfc819194cb7cbde48f053d)
- Nightly-Research-Suggestions-2026-10-20.md (libfile_ef9a3fb444cc8191a4cd97f838a7de06)
- Nightly-Research-Suggestions-2026-10-19.md (libfile_56ce103559b48191afa75e4bcc0a089a)
- Nightly-Research-Suggestions-2026-10-18.md (libfile_f77bdbafc04881919071fd675edf919f)
- Nightly-Research-Suggestions-2026-10-17.md (libfile_b5400a8801ec819183bdbda1792170d5)
- Nightly-Research-Suggestions-2026-10-16.md (libfile_e1b8fe6855b8819191387ce6463d3a8a)
- Nightly-Research-Suggestions-2026-10-15.md (libfile_ff0f1526418081918d25bcc2e636af5f)

## Stable structured records

Sources are keys in ledger. Proposed outcomes are hypotheses. Discover versions, permissions, owners and inputs before implementation. No company data was accessed or exported; no code was deployed, service purchased, or message sent. No Supabase recommended.

```json
[
  {
    "id": "work-order-timespan-fact-design",
    "category": "data architecture",
    "type": "modeling experiment",
    "problem": "Current work-order progress overwrites historical pipeline state",
    "mechanism": "Event facts plus current accumulating snapshot; optional effective-dated snapshot",
    "inputs": "State transitions, order IDs, cutoff and milestone semantics",
    "intended_user": "Analytics engineers and process owners",
    "outcome": "Correct current and historical counts",
    "sources": "S1",
    "relation_to_prior": "Update requested by current Kimball/dbt work; extends Oct16 loop analysis and Oct19 promise history with explicit physical fact grains. Distinct from Nov12 source deletion snapshots."
  },
  {
    "id": "retrieval-reciprocal-rank-fusion",
    "category": "knowledge retrieval",
    "type": "experiment",
    "problem": "Lexical and semantic searches rank different useful sources",
    "mechanism": "Combine ranks rather than incomparable raw scores",
    "inputs": "Authorized lexical/vector lists, stable document IDs, relevance judgments",
    "intended_user": "Engineering search users",
    "outcome": "Improved top-five source coverage with measured regressions",
    "sources": "S2",
    "relation_to_prior": "Distinct from Oct14 exact identifiers, Oct28 filtered ANN and Nov11 acronym disambiguation; neither ingestion nor alias resolution."
  },
  {
    "id": "state-event-transactional-outbox",
    "category": "platform reliability",
    "type": "architecture investigation",
    "problem": "Committed record change may lose downstream notification",
    "mechanism": "Atomic state and outbox write plus retry and idempotent consumer",
    "inputs": "A route with dual writes, transaction boundary and consumer semantics",
    "intended_user": "Service owners and downstream consumers",
    "outcome": "Eventual delivery intent survives crash; no duplicate effect",
    "sources": "S3",
    "relation_to_prior": "Different from Nov8 interrupted browser save and Nov12 PostgreSQL filtered-view upsert; server-to-downstream atomicity rather than client acknowledgement or row access."
  },
  {
    "id": "readiness-evidence-environment-scope",
    "category": "aerospace/test engineering",
    "type": "learning/workflow",
    "problem": "Readiness label omits application and demonstrated environment",
    "mechanism": "Describe function, scale, integration and environmental scope of a public example",
    "inputs": "NASA example and engineer interpretation",
    "intended_user": "Test engineers and evidence consumers",
    "outcome": "Explain supported use and remaining extrapolation",
    "sources": "S4",
    "relation_to_prior": "Different from Oct20 verification-versus-validation and Oct31 outgassing material matching; technology maturity context and integration scale, not a new qualification gate."
  },
  {
    "id": "git-detached-review-worktree",
    "category": "engineering productivity",
    "type": "adopt existing tool",
    "problem": "Review context switch disturbs unfinished implementation",
    "mechanism": "Separate linked checkout at known revision",
    "inputs": "Git repo, review commit, independent build paths",
    "intended_user": "Paul and code reviewers",
    "outcome": "Run review revision without altering original edits",
    "sources": "S5",
    "relation_to_prior": "Different from Nov12 push-to-push diff selection, Oct30 conflict reuse and Oct26 bisect; checkout management, not review automation or swarm orchestration."
  }
]
```

