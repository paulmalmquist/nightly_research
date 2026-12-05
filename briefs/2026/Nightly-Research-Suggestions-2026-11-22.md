**November 22, 2026** — The strongest practical opportunity is to make an inspection sampling rule’s tradeoffs visible before treating “the sample passed” as evidence about an entire lot.

**1. Draw the acceptance curve behind a sampling rule**  
*Manufacturing quality / learn through an analysis*

NIST’s established, **undated** handbook defines an operating-characteristic curve: the probability of accepting a lot at each underlying defective fraction. It separates rejecting acceptable lots from accepting poor ones. This gives you a useful language for quality analytics without pretending a pass/fail flag captures the whole decision. [NIST definitions](https://www.itl.nist.gov/div898/handbook/pmc/section2/pmc22.htm) · [Calculation](https://www.itl.nist.gov/div898/handbook/pmc/section2/pmc222.htm)

In a spreadsheet, plot a synthetic rule: inspect 20 randomly selected items and accept only with zero defectives. Under the binomial approximation, acceptance probability is **81.8% at 1% defective**, but still **12.2% at 10% defective**—calculated examples, not proposed quality thresholds. **Estimate: 60–90 minutes; no purchase.** Success: explain both error risks and how changing sample size changes the curve. A quality owner must determine applicability; small finite lots need the appropriate finite-population model. This is distinct from October’s confidence bound after observing zero defects.

**2. Keep parent records when their arrays are empty**  
*Data engineering / configuration check; quick win*

Google’s arrays guide, updated **November 10, 2026**, documents that an inner join to `UNNEST` excludes empty or null arrays; a left join can preserve the parent. This established behavior matters when “no attachments,” “no defects recorded” or “no child operations yet” should remain visible in a mart. [Google guide](https://docs.cloud.google.com/bigquery/docs/arrays)

Create three synthetic parents: two children, an empty array and a null array. Compare the existing flattening pattern with a left-correlated unnest. Verify parent counts and count a non-null child identifier rather than counting the placeholder row as a child. **Estimate: 30–45 minutes**, existing dev SQL and minimal query charges. Success: all intended parents survive and child counts remain 2, 0 and 0. Dependency: the business must decide whether empty and unknown have different meanings; preserve that distinction upstream when needed.

**3. Collect estimates before the first confident voice speaks**  
*Technical leadership / improve a meeting workflow*

A **May 31, 2011 PNAS study** involving 144 participants found that seeing others’ numerical estimates could narrow disagreement and increase confidence without improving accuracy. These were factual estimation tasks, not engineering planning; using the finding in FDE discussions is a hypothesis. [Author-hosted paper](https://www.sg.ethz.ch/publications/2011/lorenz2011how-social-influence/PNAS-2011-Lorenz-9020-5.pdf)

For one bounded task, give everyone the same scope, then collect a private effort estimate and its biggest assumption before discussion. Reveal the estimates together; discuss assumptions before revising. Keep the original and revised numbers in existing notes. **Estimate: ten additional minutes; $0.** Success: every participant supplies an independent first estimate and the discussion exposes at least one meaningful scope difference—or establishes agreement without anchoring. Later compare estimates with actual effort. This is a human meeting practice, not another swarm voting system.

**4. Make a stale save understandable to the person editing**  
*Internal product reliability / investigate an existing feature*

**RFC 9110, June 2022**, describes strong entity tags and `If-Match` conditions to prevent one client overwriting another’s update. Your shared-storage work makes the browser’s response to a conflict worth checking even if the backend already handles it correctly. [HTTP standard, §13.1.1](https://www.rfc-editor.org/rfc/rfc9110.html#section-13.1.1)

Using an approved synthetic record, open two editing sessions. Save A, then attempt B’s older edit. First discover the existing version-token contract; reuse it. Check that B retains its unsaved text and offers reload or deliberate reconciliation after a conflict, rather than silently retrying against the newest version. **Estimate: one hour to investigate; implementation depends on the client.** Success: A’s committed edit survives and B can recover its work. I have not inspected the current repository; this does not assert a missing backend guarantee.

**5. Turn the nine-panel transformation into a timing test**  
*Creative production / reuse an existing editor*

Blender’s established image-strip feature holds a still for a chosen duration; an image sequence instead treats images as successive frames. The **4.4 manual is undated**; its indexed excerpt was accessible, but the full page failed to load. That is enough to suggest a simple animatic for today’s dragon-growth or spider-to-submarine concept. [Manual](https://docs.blender.org/manual/en/4.4/video_editing/edit/montage/strips/image.html)

With available panels or rough sketches, make a 15–20-second cut in an editor you already use. Compare equal holds with extra time before and after the major transformation. Keep sound and imagery unchanged. **Estimate: 30–45 minutes; no new service.** Success: a viewer can describe the transformation sequence after one viewing and identify any confusing jump. This tests pacing before animation work; I have not inspected or edited today’s images.

**Diversity and limits:** Five domains and four action types: quality analysis, SQL configuration, meeting practice, product investigation and creative tool reuse. No new app or agent-control framework. Reviewed proposal content in **22 available briefs within October 23–November 21**, searching both filename families; **November 1–6 and 19–20 remain unavailable**. Twelve candidates were screened. Searches prioritized 72-hour cloud updates, seven-day manufacturing coverage and 30-day research; these five selections apply established evidence rather than report new breakthroughs. Source sections, not entire manuals, were inspected. Keep company data in approved environments; proposed benefits and effort remain estimates.

---

## Source ledger
All accessed2026-11-22. Freshness search windows72hours,7days,30days used across cloud, manufacturing and social-estimation research. No podcasts listened to or transcripts read. Sources support mechanisms, not internal outcomes. No implementation, deployments, purchases, messages or image edits performed.

|ID|Date|URL|Access|
|---|---|---|---|
|S1|Undated|https://www.itl.nist.gov/div898/handbook/pmc/section2/pmc22.htm|Read definitions, OC curve and risk distinctions.|
|S2|Undated|https://www.itl.nist.gov/div898/handbook/pmc/section2/pmc222.htm|Read binomial approximation assumptions; numerical examples computed locally.|
|S3|Updated 2026-11-10|https://docs.cloud.google.com/bigquery/docs/arrays|Read inner vs left unnest and empty/null example.|
|S4|Issue date 2011-05-31|https://www.sg.ethz.ch/publications/2011/lorenz2011how-social-influence/PNAS-2011-Lorenz-9020-5.pdf|Read abstract/introduction and experiment scope; not entire paper. PubMed body inaccessible.|
|S5|June2022|https://www.rfc-editor.org/rfc/rfc9110.html#section-13.1.1|Read conditional requests, strong comparisons and failed preconditions; not full RFC.|
|S6|Undated Blender4.4 manual|https://docs.blender.org/manual/en/4.4/video_editing/edit/montage/strips/image.html|Primary indexed excerpt only; direct open failed402. Current development manual excerpt corroborates still vs sequence behavior. Installed version unknown.|
|S7|2026-11-19 entries|https://docs.cloud.google.com/bigquery/docs/release-notes|Opened current release entries; no selected release recommendation.|
|S8|2024|https://www.nist.gov/publications/towards-reproducible-machine-learning-based-process-monitoring-and-quality-prediction|Primary indexed abstract/metadata discovery only; not full conference paper.|
|S9|2024|https://www.nist.gov/publications/engineering-guided-deep-learning-melt-pool-dynamics-additive-manufacturing-quality|Primary indexed metadata discovery only.|
|S10|2021-10-01|https://www.nist.gov/publications/situ-observation-selection-quality-management-metal-additive-manufacturing|Primary indexed metadata discovery only.|

## Candidate selection
12 candidates: five selected above and seven deferred below. Compared problem, user, mechanism, inputs and intended result against available dated proposal bodies and named overrepresented families. Top rotates from Nov21FinOps to manufacturing learning. Five domains, four-plus types, all begin without a new app; zero agent/swarm/governance-control recommendations. HTTP optimistic concurrency is ordinary application correctness, not an agent gate. Human independent estimation is a meeting practice, not swarm voting. Five selected because sixth would be weaker. No claim novelty checked for missing dates.

|Candidate|Problem/user/mechanism/inputs/outcome|Source|Disposition|
|---|---|---|---|
|BQ AI index|Retrieval owner; managed embeddings; text table; easier indexing|S7|Nov19 Preview, weak novelty after Nov14RRF/Nov18reranking; cost/use unknown.|
|BQ migration validation|Migration engineer; schema/aggregate/row checks; source-target tables; parity|S7|Nov19 Preview; no warehouse migration identified.|
|BQ agent observability|Agent operator; Monitoring/Trace; agent executions; diagnosis|S7|Nov19 GA; overrepresented control/observability family.|
|BQ new model support|SQL AI user; new supported model; prompts; task quality|S7|Nov19 support entry; no verified task-specific gain.|
|AM reproducibility study|Manufacturing ML researcher; reproducible monitoring workflow; process data; reliable comparisons|S8|Discovery only; existing data-readiness and ML validation coverage, internal dataset unknown.|
|Engineering-guided melt-pool model|AM engineer; physics-informed/deep model; melt-pool observations; monitoring|S9|Discovery only; equipment and sensor compatibility unverified; too large a proposed leap.|
|In-situ observation selection|AM quality engineer; choose observations; process/sensor evidence; better quality information|S10|Relevant older paper but only metadata inspected; not enough verified detail for selection.|

## Structured records
```json
[
  {
    "id": "quality-oc-acceptance-curve",
    "category": "manufacturing quality",
    "type": "learn through analysis",
    "problem": "Sample pass hides acceptance risk",
    "mechanism": "Plot binomial acceptance probability across defect fractions",
    "inputs": "Synthetic n20,c0 and hypothetical defect fractions",
    "intended_user_outcome": "Paul/quality partners understand both error risks",
    "sources": "S1,S2",
    "relation_to_prior_work": "Different from Oct29 zero-defect post-observation confidence bound; prospective decision-rule probabilities instead."
  },
  {
    "id": "data-empty-array-parent-preservation",
    "category": "data engineering",
    "type": "configure/check existing SQL",
    "problem": "Flattening excludes parent rows without children",
    "mechanism": "Compare left-correlated unnest and non-null child counting",
    "inputs": "Synthetic populated,empty,null arrays",
    "intended_user_outcome": "Analytics engineers retain intended population",
    "sources": "S3",
    "relation_to_prior_work": "Different from Oct23 empty ingestion behavior and Nov10 graph fact overcounting; precise nested-row population loss."
  },
  {
    "id": "leadership-independent-first-estimate",
    "category": "technical leadership",
    "type": "improve workflow",
    "problem": "Discussion anchors estimates before independent judgment",
    "mechanism": "Private estimate and assumption before simultaneous reveal",
    "inputs": "Common task scope and individual human estimates",
    "intended_user_outcome": "FDE participants expose scope differences before revising estimates",
    "sources": "S4",
    "relation_to_prior_work": "Not Oct29 peer-instruction learning task or swarm convergence/Confidence Gate. No automated evaluation or ledger."
  },
  {
    "id": "product-stale-save-recovery",
    "category": "internal product reliability",
    "type": "investigate existing feature",
    "problem": "Conflict can discard user's work or trigger unsafe retry",
    "mechanism": "Two-session edit with version-token conflict and draft preservation",
    "inputs": "Approved synthetic record and existing API contract",
    "intended_user_outcome": "App user keeps unsaved edits while prior committed update survives",
    "sources": "S5",
    "relation_to_prior_work": "Different from Nov8 browser-close pending-save and Nov14 outbox; relates to current Strongbox work without assuming feature absent."
  },
  {
    "id": "creative-nine-panel-animatic-timing",
    "category": "creative production",
    "type": "reuse existing tool",
    "problem": "Storyboard spatial sequence may obscure timing and comprehension",
    "mechanism": "Compare equal and unequal still-image holds",
    "inputs": "Existing panels or rough sketches",
    "intended_user_outcome": "Paul validates transformation pacing before animation",
    "sources": "S6",
    "relation_to_prior_work": "Different from Nov11 J-cut audio lead and Oct24 generated-video continuity; controlled still-frame timing for Nov22 concepts."
  }
]
```

## History coverage
Requested window October23–November21 inclusive. Both filename families searched;22 matching dated new-format files read (up to60lines per file, proposal content rather than all appendices). Legacy files found outside window. Missing November1–6,19–20. No existing Nov22 brief appeared in 100-result title search across both families. Accessible conversation history supplemented comparison. No ephemeral state used as substitute for dated history.
```json
[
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
  },
  {
    "name": "Nightly-Research-Suggestions-2026-10-23.md",
    "library_file_id": "libfile_b39f85bb30588191ac2a5d4afef64636"
  }
]
```

