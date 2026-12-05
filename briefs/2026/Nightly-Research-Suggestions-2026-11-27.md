**November 27, 2026 — America/New_York.** The strongest practical opportunity is to check that exact decimal amounts stay exact from ingestion through a financial mart, before investigating tiny discrepancies as business-rule errors.

**1. Keep exact amounts exact — Data architecture / quick audit**

BigQuery documents that FLOAT64 is approximate and that floating-point SUM can depend on accumulation order. Decimal types offer a different contract. The reference was updated **November 26**, but this is established behavior, not a new feature. It matters wherever Paul's warehouse carries prices, charges or allocations that must reconcile. [Google reference](https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/data-types).

**Next:** Trace one amount from its original representation through ingestion, dbt expressions and the final measure. Use a synthetic fixture containing fractional cents, refunds and large-plus-small amounts. Look for an intermediate FLOAT64 conversion; casting back later cannot reliably restore lost precision. Agree the rounding stage and scale with the measure owner.

**Estimate:** 45–60 minutes; existing development SQL, small query charges. **Success:** Reproduce the expected decimal total and document intentional rounding. A NUMERIC column alone is insufficient if upstream calculations already approximated the values.

**2. Look for settings that work differently together — Manufacturing / exploratory analysis**

NIST's **undated engineering handbook** explains why changing one factor at a time misses interactions: one setting's effect can depend on another setting. This is useful preparation for discussing process data with manufacturing engineers. It differs from October 31's blocked experiment, which addressed nuisance variation. [NIST explanation](https://www.itl.nist.gov/div898/handbook/pri/section2/pri212.htm) · [Factorial example](https://www.itl.nist.gov/div898/handbook/pri/section3/pri3332.htm).

**Next:** Make a four-cell spreadsheet with two hypothetical settings, each low/high. Give setting A an effect of +2 when B is low and +10 when B is high; plot both lines. Then ask whether one proposed process study includes the combinations needed to detect that possibility.

**Estimate:** One hour, $0. **Success:** Explain the interaction without collapsing it into one average “A effect.” Real trials require an engineering-approved design, allowable settings, replication and randomization; four synthetic cells establish no production finding.

**3. Preserve technical meaning while cleaning search text — Knowledge retrieval / improve an existing workflow**

Unicode's **July 30, 2025** normalization specification distinguishes canonical normalization from compatibility normalization. It warns that NFKC can erase meaningful distinctions, including superscripts and subscripts. That matters for technical documents and identifiers entering Paul's retrieval systems. [Unicode specification](https://www.unicode.org/reports/tr15/tr15-57.html).

**Next:** Compare raw text, NFC and NFKC on 20 public or synthetic strings: composed/decomposed accents, full-width characters, units such as m², and identifiers. Preserve original text for display and citations; use any broader search representation as a separate field. Decide equivalence by field purpose rather than applying one cleanup rule everywhere.

**Estimate:** 60–90 minutes, existing language library, no API spend. **Success:** Intended equivalent searches match while meaningful originals remain recoverable and normalization collisions are visible. Discover the actual extractor/index behavior first. This addresses character representation, distinct from acronym disambiguation or PDF table extraction.

**4. Put a limit on migration lock waits — Platform reliability / configuration review**

PostgreSQL 16's **undated current manual** distinguishes lock_timeout, which applies to each lock-acquisition attempt, from statement_timeout, which limits the statement. SET LOCAL confines a setting to the transaction. These existing controls may help an internal product fail a blocked migration clearly. [Timeout reference](https://www.postgresql.org/docs/16/runtime-config-client.html) · [SET reference](https://www.postgresql.org/docs/16/sql-set.html).

**Next:** If a PostgreSQL migration path exists, inspect its transaction boundaries and current settings. Rehearse contention on a disposable table with two development sessions, using a short local lock timeout and a longer statement timeout. Check rollback and the migration runner's error reporting.

**Estimate:** 60–90 minutes; existing local/dev database. **Success:** A blocked change exits visibly, leaves no partial migration, and its timeout setting does not leak into later work. Confirm actual database version and runner behavior; some operations cannot run in a transaction. This is separate from November 24's connection-capacity review.

**5. Try a concrete route into RNA research — Citizen science / learning wildcard**

The **July 16, 2025 OpenASO paper** reports that community-designed molecules improved splicing in a studied pathogenic F8 variant. This supports a real research pathway, not a claim that playing cures disease. Eterna's undated FAQ says the game is free and beginners need no strong biology background. [Study abstract](https://pubmed.ncbi.nlm.nih.gov/40425312/) · [Eterna FAQ](https://wiki.eternagame.org/wiki/Frequently_Asked_Questions).

**Next:** Spend 45 minutes on the introductory puzzles, then inspect a lab's objective, submission status and feedback process. Start with learning the constraints rather than an autonomous design swarm.

**Estimate:** $0 software, browser access; an account may be needed to retain or submit work. **Success:** Complete three introductory puzzles and identify one currently accepting research task whose objective you can explain. I could inspect indexed lab listings, but direct lab pages were blocked; an open disease-focused round remains unverified.

**Diversity and limits:** Five domains; audits/configuration, analysis, workflow improvement and hands-on learning. No new app or agent-control layer. Twelve candidates screened. Reviewed proposal content in **22 available briefs, October 28–November 26**, across searches of both filename families; **November 1–6 and 19–20 were unavailable**. Top pick rotates from planning to data architecture. Searches prioritized 72 hours, seven days and 30 days; selected items synthesize established evidence. Relevant source sections and the OpenASO abstract were inspected, not full manuals, the full paper or podcasts. Internal capabilities and benefits remain unverified. Keep company data in approved environments and portable examples synthetic.


---

## Source ledger

Accessed 2026-11-27, America/New_York. Dates below distinguish publication, documentation refresh and undated living pages. No experiment, installation, production inspection or subscription purchase was performed.

| ID | Date | URL | Access and use |
|---|---|---|---|
| S1 | Reference updated 2026-11-26; behavior established | https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/data-types | Read decimal precision/scale and floating-point semantics, including nondeterministic accumulation and displayed-value rounding. |
| S2 | Undated handbook | https://www.itl.nist.gov/div898/handbook/pri/section2/pri212.htm | Read main-effects versus interaction models and OFAT limitation. |
| S3 | Undated handbook | https://www.itl.nist.gov/div898/handbook/pri/section3/pri3332.htm | Read full-factorial example, replication, randomization and center-point discussion. |
| S4 | Unicode 17.0 annex revision 57, 2025-07-30 | https://www.unicode.org/reports/tr15/tr15-57.html | Read canonical/compatibility distinctions, superscript examples and warning against blind NFKC/NFKD application. Pinned older specification, not claimed latest. |
| S5 | Undated PostgreSQL 16 manual, checked today | https://www.postgresql.org/docs/16/runtime-config-client.html | Read statement_timeout, lock_timeout and scope advice. Version compatibility must be discovered locally. |
| S6 | Undated PostgreSQL 16 manual | https://www.postgresql.org/docs/16/sql-set.html | Read SET LOCAL transaction lifetime, rollback/savepoint behavior. |
| S7 | Article 2025-07-16, RNA 31(8):1091–1102 | https://pubmed.ncbi.nlm.nih.gov/40425312/ | Publication metadata and indexed primary abstract inspected. Direct metadata page opened; later find returned no body. Linked full PMC article hit CAPTCHA. No full-paper or clinical-outcome claim. |
| S8 | Undated project wiki | https://wiki.eternagame.org/wiki/Frequently_Asked_Questions | Read free-to-play and beginner-background sections. Some other FAQ sections contain old technology references; those were not used as current implementation guidance. |
| S9 | Undated current listings | https://eternagame.org/labs | Indexed primary excerpt: a general Eterna Hard group accepts submissions; OpenASO RNA Rescue Round 1 has results posted. Direct open returned 403. No assertion that OpenASO is accepting submissions. |
| S10 | Undated project page | https://eternagame.org/challenges | Indexed descriptions of OpenASO and active OpenKnot/OpenReplicase; direct open returned 403. Project affiliation/status labels do not prove a particular lab round is open. |
| S11 | Undated current repository | https://github.com/eternagame/EternaJS | README inspected: RNA-design interface, local development setup and separately built energy models with licensing restrictions. No installation or contribution performed. |
| S12 | Release entries 2026-11-23 through 2026-11-25 | https://docs.cloud.google.com/bigquery/docs/release-notes | Primary search body inspected: cross-cloud connections GA, TabFM 1.1 preview, embedding and statistical functions. Discovery/screening only; not selected. No claimed implementation compatibility. |
| S13 | Undated Pint documentation | https://pint.readthedocs.io/en/develop/user/nonmult.html | Primary indexed excerpt on offset and delta temperature units; exploratory candidate only. Stable installed version not verified. |
| S14 | Undated living program page | https://www.nist.gov/ambench | Primary indexed overview: AM Bench 2025 publications finishing and 2028 planning, anticipated higher-TRL focus. No dataset downloaded or new measurement result verified. |
| S15 | 2026-07-16 | https://www.nist.gov/blogs/taking-measure/science-behind-ketchup-pouring-could-lead-ceramic-3d-printing | Primary discovery excerpt only. Ceramic rheology candidate deferred; full article not inspected. |
| S16 | Undated tutorial collection | https://eternagame.org/collections/11431896 | Indexed project instruction recommends new users complete home-page tutorials. Browser interaction/login not tested. |

Freshness search sequence: 72-hour BigQuery/cloud releases; seven-day NIST manufacturing coverage; 30-day Eterna/RNA participation coverage, then targeted primary documentation and older research. Recent discovery also surfaced CHIPS awards, which lacked a concrete near-term application for Paul and were not promoted to recommendations. No podcast audio or transcripts inspected.

## Candidate pool and selection

Twelve plausible candidates were compared by problem, user, mechanism, input and result. First five selected. Dates and access depth are in the ledger; rejection does not mean a tool is unsuitable in general.

| Candidate | Problem / intended user | Mechanism and inputs → intended result | Decision and relation to prior work |
|---|---|---|---|
| Exact monetary amounts | Architect/finance owner needs reproducible amounts | Trace types and rounding across a representative amount path plus synthetic decimals → explicit arithmetic contract | Selected. Nov26 bridge allocation changed relationship cardinality/weights; this concerns numeric representation, not reconciliation tooling or an approval gate. |
| Factor interaction | Manufacturing/data partners need to know whether settings combine nonadditively | Four synthetic low/high combinations and interaction plot → identify missing combinations in a proposed study | Selected. Oct31 blocking addressed nuisance variation; this addresses the response changing with combinations of deliberate factors. |
| Unicode search representation | Retrieval owner needs forgiving matches without losing technical meaning | Compare raw/NFC/NFKC strings; separate source and search fields → recoverable meaning and visible collisions | Selected. Nov11 acronym labels concern concept ambiguity; Nov23 table extraction concerns layout; neither concerns character normalization equivalence. |
| Bounded migration lock wait | Internal product maintainer needs clear migration failure under contention | Review transaction boundaries/settings; two-session disposable-table rehearsal → bounded waiting and visible rollback | Selected. Nov24 connection pools concern aggregate connection demand, not lock acquisition. Nov22 stale-save UX concerns optimistic updates, not schema migration. |
| Eterna participation | Paul wants a tangible adjacent research-learning activity | Introductory puzzles and research-task inspection using public RNA objectives → informed participation decision | Selected wildcard. No equivalent suggestion in accessible 30-day proposal bodies. Published study supports past contribution; open disease round remains unknown. |
| Absolute versus delta temperature | Test-data developer needs correct unit arithmetic | Pint offset/delta quantities and synthetic readings → separate temperature from temperature change | Deferred. Relevant and distinct from Nov18 dimensional metrology, but repeats today's representation theme and weakens diversity as a sixth item. |
| BigQuery cross-cloud connection GA | Data architect querying remote AWS/Azure/Salesforce sources | New Nov25 connection availability and remote sources → simpler query access | Deferred. No verified remote-source need or approved access. Recent Nov13 federation discussion and current data architecture pick make this less useful now. |
| TabFM 1.1 preview | ML practitioner facing larger tabular inputs | AI.PREDICT/AI.EVALUATE expanded limits on labeled data → assess workload fit | Deferred. No bounded prediction decision/labels; Nov23 grouped holdout already supplied a more useful ML next step. Preview latency claims not validated for Paul. |
| EmbeddingGemma in BigQuery | Retrieval owner considering model availability | Embedding functions over text → alternate vector representation | Deferred. Nov8 embedding migration and Nov18 reranking too recent; a model name change alone is insufficient novelty. |
| ML.TREND GA | Analyst interpreting direction in time series | New function applied to dated metrics → estimated trend | Deferred. Too close to Nov24 seasonal decomposition analysis; no new operational question. |
| AM Bench 2028 focus | Manufacturing researcher seeking external benchmarks | Public program roadmap and candidate process needs → identify future benchmark relevance | Deferred. Nov12 already used AM Bench measurements. Roadmap is less actionable than available data; no new dataset fit established. |
| Ceramic rheology investigation | Manufacturing learner exploring printable materials | NIST July2026 explainer and viscosity/process concepts → scope a learning question | Deferred. Older excerpt only, no established ceramic process interest, and weaker fit than factorial analysis. |

Final diversity: five domains (data architecture, manufacturing, knowledge retrieval, platform reliability, citizen science); four broad types (audit/configuration, exploratory analysis, workflow improvement, learning/participation). All start without a new application. Zero agent/swarm/governance/evaluation-control proposals. Five retained rather than filling a sixth with another numerical-semantics exercise. This is not a fixed five-slot template.

## History review

Window: 2026-10-28 through 2026-11-26 inclusive. Broad filename searches covered both Nightly-Research-Suggestions and PaulOS-Podcast-App; 54 files returned overall. Proposal sections were read for the 22 available briefs inside the window. Missing dates: November1–6,19–20. Most recent legacy filename found was October12, outside the window. The user's explicit overrepresented family list was also excluded.

No same-date file was found in the broad search or the exact-title check. Supplemental fuzzy matches were differently dated and were not treated as today's brief. This is one new dated deliverable; no earlier content was replaced. Novelty on missing dates cannot be guaranteed.

The preceding seven available leads were Nov26 planning/newsvendor, Nov25 manufacturing/exposure history, Nov24 analytics/seasonality, Nov23 operations/job shop, Nov22 quality/sampling, Nov21 planning/API spend, Nov18 retrieval/reranking. Today's data architecture lead avoids repeating the last top domain. Citizen-science participation adds a domain absent from those seven; the work-centered selections change mechanisms rather than relabel prior tools.

## Structured suggestion records

```json
[
  {
    "stable_id": "decimal-amount-end-to-end",
    "date": "2026-11-27",
    "category": "data_architecture",
    "suggestion_type": "audit_existing_configuration",
    "problem": "Exact amounts may become approximate in intermediate transformations.",
    "mechanism": "Trace numeric representations and rounding; compare a synthetic decimal fixture.",
    "inputs": ["amount lineage", "compiled expressions", "synthetic decimals"],
    "intended_user": "Paul and the financial measure owner",
    "intended_outcome": "Reproducible total with an explicit scale and rounding contract.",
    "sources": ["S1"],
    "relation_to_prior_work": "Distinct from Nov26 allocation weights and prior metric reconciliation; no new control layer.",
    "status": "proposed_unimplemented"
  },
  {
    "stable_id": "two-factor-interaction-learning",
    "date": "2026-11-27",
    "category": "manufacturing_quality",
    "suggestion_type": "explore_method",
    "problem": "One-factor comparisons can conceal dependence on another setting.",
    "mechanism": "Four-cell synthetic factorial and interaction plot; review study combinations.",
    "inputs": ["synthetic low/high settings", "proposed study design if available"],
    "intended_user": "Paul with manufacturing engineering",
    "intended_outcome": "Recognize interactions and missing experimental combinations.",
    "sources": ["S2", "S3"],
    "relation_to_prior_work": "Oct31 blocked DOE controlled nuisance variation; this asks about deliberate factor interactions.",
    "status": "proposed_unimplemented"
  },
  {
    "stable_id": "technical-text-normalization-separation",
    "date": "2026-11-27",
    "category": "knowledge_retrieval",
    "suggestion_type": "improve_existing_workflow",
    "problem": "Search cleanup can erase significant technical character distinctions.",
    "mechanism": "Compare NFC/NFKC and retain original text separately from matching representations.",
    "inputs": ["20 public or synthetic strings", "extractor/index configuration"],
    "intended_user": "Paul and retrieval maintainers",
    "intended_outcome": "Useful equivalence matches with recoverable originals and visible collisions.",
    "sources": ["S4"],
    "relation_to_prior_work": "Different from Nov11 acronym concepts, Nov23 table extraction, and ranking/embedding work.",
    "status": "proposed_unimplemented"
  },
  {
    "stable_id": "postgres-migration-lock-wait-budget",
    "date": "2026-11-27",
    "category": "platform_reliability",
    "suggestion_type": "configure_existing_tool",
    "problem": "A migration can wait on locks without a useful bound or clear runner response.",
    "mechanism": "Review transaction scope; rehearse local lock and statement timeouts under contention.",
    "inputs": ["migration runner settings", "database version", "disposable table and sessions"],
    "intended_user": "Internal product maintainer with Paul",
    "intended_outcome": "Visible rollback on blocked changes and no setting leakage.",
    "sources": ["S5", "S6"],
    "relation_to_prior_work": "Distinct from Nov24 connection capacity and Nov22 optimistic-save conflicts.",
    "status": "proposed_unimplemented"
  },
  {
    "stable_id": "eterna-rna-participation-trial",
    "date": "2026-11-27",
    "category": "citizen_science",
    "suggestion_type": "learn_and_investigate",
    "problem": "Interest in disease research needs a concrete, credible entry point.",
    "mechanism": "Complete beginner RNA puzzles and inspect a currently accepting lab's objective and feedback.",
    "inputs": ["public puzzles", "published OpenASO study", "current lab listings"],
    "intended_user": "Paul personally",
    "intended_outcome": "Three completed introductory puzzles and an informed participation decision.",
    "sources": ["S7", "S8", "S9", "S10", "S16"],
    "relation_to_prior_work": "No same mechanism found in available 30-day proposal bodies; one adjacent wildcard.",
    "status": "proposed_unimplemented",
    "uncertainty": "Disease-focused submission round not verified open; direct lab access blocked."
  }
]
```

## Boundaries

No software was built or configured, no production data was accessed, no accounts were created, no research submissions were made, and no messages were sent. Effort and success criteria are estimates/proposals. Tools named in Paul's context are not a verified inventory. Reuse approved systems when pursuing any item; use synthetic/public portable examples, do not move real company data/connectors outside approved environments, and do not assume subscriptions include API credits. No Supabase recommendation. Implementation prompts wait for Paul's selection.

### Read history manifest

- Nightly-Research-Suggestions-2026-11-26.md — libfile_fde3_f-29c2b9de1e088191b17791bed989ac3c_5ff32f4e702c8191b3bcd82fff15abdc
- Nightly-Research-Suggestions-2026-11-25.md — libfile_fde3_f-0aa560f9c5cc8191b6aac6a63f80cd5c_5ff32f4e702c8191b3bcd82fff15abdc
- Nightly-Research-Suggestions-2026-11-24.md — libfile_fde3_f-1c6d015fb3f08191a7d93aa896286c55_5ff32f4e702c8191b3bcd82fff15abdc
- Nightly-Research-Suggestions-2026-11-23.md — libfile_fde3_f-50d6e59dff588191b1dc8becec98273b_5ff32f4e702c8191b3bcd82fff15abdc
- Nightly-Research-Suggestions-2026-11-22.md — libfile_fde3_f-f0af7a76eff48191bb0a857cf8c2cd41_5ff32f4e702c8191b3bcd82fff15abdc
- Nightly-Research-Suggestions-2026-11-21.md — libfile_fde3_f-6b76073ebb388191aa343ea3d8fc1811_5ff32f4e702c8191b3bcd82fff15abdc
- Nightly-Research-Suggestions-2026-11-18.md — libfile_fde3_f-7791baf577b081919f293ad82e4daccb_5ff32f4e702c8191b3bcd82fff15abdc
- Nightly-Research-Suggestions-2026-11-17.md — libfile_fde3_f-d2e4219ae144819198278d19db68cf2c_5ff32f4e702c8191b3bcd82fff15abdc
- Nightly-Research-Suggestions-2026-11-16.md — libfile_fde3_f-aadf87a528608191b76c2b372f42296c_5ff32f4e702c8191b3bcd82fff15abdc
- Nightly-Research-Suggestions-2026-11-15.md — libfile_fde3_f-d1f15f039ecc8191b7bb95ff41ceece8_5ff32f4e702c8191b3bcd82fff15abdc
- Nightly-Research-Suggestions-2026-11-14.md — libfile_fde3_f-213add1d7c288191aa5a2d28d5fe119d_5ff32f4e702c8191b3bcd82fff15abdc
- Nightly-Research-Suggestions-2026-11-13.md — libfile_fde3_f-2dce238198c481919cdcee600ece3709_5ff32f4e702c8191b3bcd82fff15abdc
- Nightly-Research-Suggestions-2026-11-12.md — libfile_fde3_f-7bb162fdb6b481919d5b4e97dcc0c368_5ff32f4e702c8191b3bcd82fff15abdc
- Nightly-Research-Suggestions-2026-11-11.md — libfile_fde3_f-b0f91a8d8908819192a8c8a8cd2ec41a_5ff32f4e702c8191b3bcd82fff15abdc
- Nightly-Research-Suggestions-2026-11-10.md — libfile_fde3_f-1dc9661270388191b107f782b083580a_5ff32f4e702c8191b3bcd82fff15abdc
- Nightly-Research-Suggestions-2026-11-09.md — libfile_924939f2684c8191b9d64f26bb40e5c4
- Nightly-Research-Suggestions-2026-11-08.md — libfile_fc06f0b132508191a5ab519407e71a58
- Nightly-Research-Suggestions-2026-11-07.md — libfile_61eabaaabeb48191a30132fe23353360
- Nightly-Research-Suggestions-2026-10-31.md — libfile_000d31f80e7c8191a6802787733c2c92
- Nightly-Research-Suggestions-2026-10-30.md — libfile_83245ab35fdc819180398a7cd8961111
- Nightly-Research-Suggestions-2026-10-29.md — libfile_dd33545c57288191a512971c9835043f
- Nightly-Research-Suggestions-2026-10-28.md — libfile_1ff560b2de78819194c8aa405f88039a


