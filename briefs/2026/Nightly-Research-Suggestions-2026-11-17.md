**November 17, 2026** — The strongest practical opportunity is to make shared BigQuery spending explainable by the projects consuming it, before building another cost dashboard.

**1. Find the workload behind the warehouse bill** · *FinOps / investigate an existing capability*

BigQuery’s **November 9** release introduced billed compute-cost attribution in Preview. It moves charges from the reservation administration project to consuming query projects. Existing informational slot attribution already reports project usage without changing invoice totals. This directly fits your interest in cloud spend against work performed. [Release notes](https://docs.cloud.google.com/bigquery/docs/release-notes) · [Attribution rules](https://docs.cloud.google.com/bigquery/docs/reservations-monitoring)

Start with one reservation and two query projects: identify pricing mode, billing account, attribution setting and existing billing-export rows. Determine whether informational attribution already answers the question. **Estimate: 60–90 minutes; no new service**, with normal query charges if needed. Success: explain the distinction between consumed capacity and unused capacity retained centrally. The billed option requires the same billing account and an authorized administrator; enabling it changes allocation, not efficiency. Project-level attribution also cannot distinguish apps sharing one query project.

**2. Preserve two meanings of “date” during consolidation** · *Analytics architecture / modeling experiment*

Microsoft’s guidance, updated **December 27, 2024**, recommends active relationships and separate role-playing dimensions when users need simultaneous filtering by different roles. One Date table plus an inactive relationship can serve selected measures, but does not provide two independent date slicers. This matters when consolidating Power BI models around conformed marts. [Microsoft guidance](https://learn.microsoft.com/en-us/power-bi/guidance/relationships-active-inactive)

In a dev model, represent three synthetic orders with different creation and completion dates. Ask: “Created in October and completed in November?” Compare one shared Date table with separately named Created Date and Completed Date roles sourced from the same calendar. **Estimate: one hour; existing Power BI access.** Success: independent slicers return the intended intersection, including an unfinished order’s behavior. Confirm the report requirement first; this does not call for separate warehouse calendars or blanket duplication.

**3. Separate measurement variation from part variation** · *Manufacturing quality / learn and plan an analysis*

NIST’s established, **undated** gauge-study guidance examines repeatability, reproducibility, bias and changes caused by operators or setup. Numerical measurements can vary even when the physical part does not. That is a different question from the earlier exercise about agreement on inspection labels. [Study purpose](https://www.itl.nist.gov/div898/handbook/mpc/section4/mpc41.htm) · [Design considerations](https://www.itl.nist.gov/div898/handbook/mpc/section4/mpc42.htm)

With a metrology partner, choose one nondestructive dimensional measurement and sketch a study in which multiple trained operators repeatedly measure the same stable artifacts. First confirm instrument resolution, artifact range and whether repeating the measurement changes the item. **Estimate: 90 minutes to plan; execution and equipment time require the owner’s estimate.** Success: a design that can distinguish within-operator spread from between-operator differences. A convenient handful of readings is not enough to certify the measurement system; this starts with learning and study design.

**4. Give the slide a conclusion before shortening it** · *Technical communication / workflow improvement; quick win*

A **2006 ASEE study** reported better recall with sentence headlines than topic headings, although some slide transformations also changed typography and visuals. Penn State’s practical guide pairs each sentence headline with visual evidence. This is useful for your “golf” idea: concision should preserve a claim, not merely reduce words. [Study abstract](https://pure.psu.edu/en/publications/testing-the-effect-of-sentence-headlines-in-teaching-slides-2/) · [Author’s guide](https://writing.engr.psu.edu/assertion_evidence_EA.html)

Take three slides from your FDE deck. Replace headings such as “Operating Model” with the specific conclusion each slide supports. Keep one relevant visual; move supporting detail into notes. Label proposed outcomes as proposals. **Estimate: 30 minutes; no purchase.** Success: a colleague can state each slide’s message after a brief viewing and identify the evidence supporting it. Classroom findings motivate the experiment; they do not guarantee workplace persuasion.

**5. Make a fast tunnel run collide reliably** · *Creative game engineering / configuration experiment*

Unity’s **6.0 manual** documents continuous collision detection for collisions occurring between physics steps. It supports Box, Sphere and Capsule colliders and costs more computation than discrete detection. The capability is established; the page provides only a relative update date. This is relevant to the Space Dragon tunnel work you resumed today. [Unity manual](https://docs.unity3d.com/6000.0/Documentation/Manual/ContinuousCollisionDetection.html)

First verify the current engine and movement implementation. If this is a Unity Rigidbody path, create a tiny reproduction with a fast player and a thin tunnel wall; compare supported collision modes at expected maximum speed. **Estimate: 1–2 hours**, existing development tools. Success: no missed impacts across repeated scripted passes, without unacceptable physics cost or false contacts. If movement uses direct transforms or a different engine, investigate its swept-collision equivalent instead. No current repository behavior has been verified.

**Diversity and limits:** Five domains; capability investigation, modeling, method learning, workflow improvement and configuration testing. All can start without a new app; zero agent-control suggestions. Reviewed proposal content in **24 available briefs, October 18–November 16**, after searching both filename families; **November 1–6 remain unavailable**. Twelve candidates were screened. Item 1 uses a recent release; the rest apply established guidance. Fresh searches covered 72 hours, seven days and 30 days, but some returned older material. No private systems inspected, experiments run or podcast listening claimed. Keep company inputs in approved environments.

---

## Source ledger

Access date: November17,2026. Dates below distinguish feature releases, documentation updates and undated established sources. No empirical local gains claimed.

| ID | Date | URL | Access |
|---|---|---|---|
| S1 | 2026-11-09 release | https://docs.cloud.google.com/bigquery/docs/release-notes | Official indexed full release excerpt; compute attribution Preview plus alternatives. |
| S2 | Updated 2026-11-17 | https://docs.cloud.google.com/bigquery/docs/reservations-monitoring | Read informational versus billed attribution, permissions, billing-account restriction, unused-capacity retention and allocation timing. |
| S3 | Updated 2024-12-27 | https://learn.microsoft.com/en-us/power-bi/guidance/relationships-active-inactive | Read simultaneous role filtering, active/inactive relationship recommendations and example; generic authorization banner did not block substantive content. |
| S4 | Undated established handbook | https://www.itl.nist.gov/div898/handbook/mpc/section4/mpc41.htm | Read study goals; no local measurements. |
| S5 | Undated established handbook | https://www.itl.nist.gov/div898/handbook/mpc/section4/mpc42.htm | Read artifact/operator/gauge selection. Study design proposed, not performed. |
| S6 | 2006, conference June18–21 | https://pure.psu.edu/en/publications/testing-the-effect-of-sentence-headlines-in-teaching-slides-2/ | Read institutional abstract/date and confounding slide changes, not full paper. |
| S7 | Undated author guide | https://writing.engr.psu.edu/assertion_evidence_EA.html | Read sentence message, visual evidence and notes workflow; no video watched. |
| S8 | Unity6.0 manual, relative update two months ago; exact date unavailable | https://docs.unity3d.com/6000.0/Documentation/Manual/ContinuousCollisionDetection.html | Redirected official English manual; read CCD support and performance caveats. No project inspection. |
| S9 | 2026-11-16 and17 | https://docs.cloud.google.com/gemini/data-agents/conversational-analytics-api/release-notes | Read search scopes and conversation logging GA entries. |
| S10 | 2026-11-10 and2026-10-21 | https://docs.cloud.google.com/billing/docs/release-notes | Read cost-estimator-agent Preview and SKU granular unit export Preview. |

## Candidate selection and diversity

Twelve plausible candidates: five selected structured records below and seven deferred. Selected applications are hypotheses. Compared problem, mechanism, inputs, recipient and result to the 24 available dated proposal bodies and the named overrepresented families. Sources were mostly official docs; scholarly evidence includes the Penn State institutional abstract. The manufacturing freshness search did not establish a stronger recent recommendation. No fabricated coverage of repositories, datasets or podcasts.

| Deferred candidate | Problem/user/mechanism/inputs/outcome | Reason |
|---|---|---|
| Conversation logging | API operator / record agent conversations in BQ / live conversation inputs / diagnosis | Nov17 GA; overlaps overrepresented observability family and API use unknown. S9 |
| Dataset/project search scopes | NL analytics user / dynamic table selection / dataset inventory / simpler source configuration | Nov16; concrete table-discovery need and permission layout unverified. S9 |
| Iceberg views | Multi-engine users / REST logical views / Spark-Trino Iceberg tables / shared SQL projections | Nov16 Preview; unverified engines and previously deferred, no new local need. S1 |
| Pipeline lineage | Catalog owner / native table-lineage capture / BQ pipelines / dependency visibility | Nov12 GA; existing OpenMetadata context, gap unknown. S1 |
| Reservation project caps | Platform owner / slot-concurrency ceiling / project workloads / isolation | Nov11 GA; another platform control with no demonstrated contention; weaker diversity than attribution. S1 |
| Agent cost estimator | Agent builder / reference-architecture cost estimate / proposed architecture / forecast spend | Nov10 Preview; product-specific architecture unknown and another agent-oriented suggestion. S10 |
| SKU unit export | FinOps analyst / native SKU attributes and granular units / pricing export / normalized unit rates | Oct21 Preview; potential later complement, but no pricing export gap established and redundant domain today. S10 |

## History and rotation

Both title families searched; no same-date brief found. Window October18–November16,24 available files, November1–6 missing. Legacy newest October12 outside window. Proposal content read (first65 lines or shorter available body), not all archival appendices. Prior top picks Nov10–16: production learning curve, closing balances, incremental MR review, FDE engagement exit, work-order history, viewer freshness, handoff usability. Today's FinOps top differs from yesterday's leadership. Five domains/five practical types, no required new app, no agent control. A sixth would add weaker repetition.

- Nightly-Research-Suggestions-2026-11-16.md
- Nightly-Research-Suggestions-2026-11-15.md
- Nightly-Research-Suggestions-2026-11-14.md
- Nightly-Research-Suggestions-2026-11-13.md
- Nightly-Research-Suggestions-2026-11-12.md
- Nightly-Research-Suggestions-2026-11-11.md
- Nightly-Research-Suggestions-2026-11-10.md
- Nightly-Research-Suggestions-2026-11-09.md
- Nightly-Research-Suggestions-2026-11-08.md
- Nightly-Research-Suggestions-2026-11-07.md
- Nightly-Research-Suggestions-2026-10-31.md
- Nightly-Research-Suggestions-2026-10-30.md
- Nightly-Research-Suggestions-2026-10-29.md
- Nightly-Research-Suggestions-2026-10-28.md
- Nightly-Research-Suggestions-2026-10-27.md
- Nightly-Research-Suggestions-2026-10-26.md
- Nightly-Research-Suggestions-2026-10-25.md
- Nightly-Research-Suggestions-2026-10-24.md
- Nightly-Research-Suggestions-2026-10-23.md
- Nightly-Research-Suggestions-2026-10-22.md
- Nightly-Research-Suggestions-2026-10-21.md
- Nightly-Research-Suggestions-2026-10-20.md
- Nightly-Research-Suggestions-2026-10-19.md
- Nightly-Research-Suggestions-2026-10-18.md

## Structured selected records

```json
[
  {
    "id": "bq-project-compute-cost-attribution",
    "category": "FinOps",
    "type": "investigate-existing-capability",
    "problem": "Shared reservation bill obscures consuming projects.",
    "mechanism": "Inspect native informational attribution and evaluate billed attribution eligibility.",
    "inputs": "Reservation configuration, two query projects, billing export",
    "user_outcome": "Platform/finance owner can explain consumption versus centrally retained capacity.",
    "sources": [
      "S1",
      "S2"
    ],
    "prior": "Distinct from Oct22 spend caps and Nov11 workload routing: allocation of actual charges, not limiting or directing workloads."
  },
  {
    "id": "powerbi-independent-date-roles",
    "category": "analytics-architecture",
    "type": "modeling-experiment",
    "problem": "Consolidation can remove ability to filter two date roles independently.",
    "mechanism": "Two role-playing date tables with active relationships compared on synthetic intersection query.",
    "inputs": "Three synthetic order rows, calendar, two date roles",
    "user_outcome": "Report author can select created period and completed period independently.",
    "sources": [
      "S3"
    ],
    "prior": "Distinct from Nov14 work-order history fact design and Nov11 closing balance: filter propagation across role-playing dimensions."
  },
  {
    "id": "continuous-measurement-rr-study-design",
    "category": "manufacturing-quality",
    "type": "learn-and-plan-analysis",
    "problem": "Measurement system variation may be confused with part variation.",
    "mechanism": "Design repeated same-artifact measurements across trained operators, checking resolution and stability.",
    "inputs": "Measurement method, artifacts, operators, gauge configuration",
    "user_outcome": "Metrology owner can separate within/between operator variation with an appropriate design.",
    "sources": [
      "S4",
      "S5"
    ],
    "prior": "Different from Nov11 categorical agreement, Oct26 process capability, Nov15 tolerance propagation."
  },
  {
    "id": "assertion-evidence-slide-rewrite",
    "category": "technical-communication",
    "type": "improve-workflow",
    "problem": "Short slides can still omit a clear point.",
    "mechanism": "Sentence conclusion supported by visual evidence, supporting detail in notes; reader recall check.",
    "inputs": "Three FDE slides",
    "user_outcome": "Paul and audience retain core message and supporting evidence.",
    "sources": [
      "S6",
      "S7"
    ],
    "prior": "Distinct from Oct26 progressive disclosure and Oct22 procedure ambiguity; explicitly responds to user's recent concision request, not an agent evaluation gate."
  },
  {
    "id": "tunnel-fast-motion-collision",
    "category": "creative-game-engineering",
    "type": "configure-and-experiment",
    "problem": "Fast body can pass through thin geometry between physics steps.",
    "mechanism": "Minimal wall reproduction comparing applicable CCD modes and costs.",
    "inputs": "Verified engine/movement mode, speed, collider shapes, physics settings",
    "user_outcome": "Player experiences reliable tunnel collisions with acceptable CPU/false-contact behavior.",
    "sources": [
      "S8"
    ],
    "prior": "Distinct from Nov9 input deadzone, Oct28 asset budget and Oct30 color pipeline."
  }
]
```

