**November 29, 2026 — America/New_York.** The strongest practical opportunity is to check whether material genealogy survives a lot being split, blended or partially consumed.

**1. Trace what a consumed lot became — Manufacturing data / modeling exercise**

GS1’s **June 2022 EPCIS 2.0 standard** represents transformations with explicit inputs and outputs, including quantities. Its relationship means an input *may have contributed* to an output; it does not establish an exact allocation. This older distinction is useful for Paul’s architecture discussions because a single parent-lot field cannot express every material flow. [GS1, section 7.4.5](https://ref.gs1.org/standards/epcis/2.0.0/).

**Next:** Sketch two synthetic transformations: A splits into B/C; B combines with D to produce E. Record consumed quantities and units separately from produced quantities. Ask a manufacturing partner which existing records could reconstruct those links.

**Estimate:** 90 minutes, spreadsheet, $0. **Success:** Trace E back to A and D while retaining C as another descendant of A. Keep unknown contributions unknown. Actual lot identifiers, process boundaries and loss accounting need discovery; this does not require adopting EPCIS or building a graph service.

**2. Separate “learn it” from “do it again” — Technical leadership / documentation improvement**

Diátaxis’s **undated living guide** distinguishes a tutorial that builds competence from a how-to guide that helps a competent user complete a task. That offers a concrete way to improve an internal product’s documentation without adding retrieval infrastructure. [Author’s explanation](https://diataxis.fr/tutorials-how-to/).

**Next:** Take one existing onboarding page that mixes setup, conceptual explanation and routine instructions. Extract a short repeat-use procedure with prerequisites and an observable finish; link back to the explanation instead of duplicating it. Preserve a guided first-use example for newcomers.

**Estimate:** 60–90 minutes, existing editor, $0. **Success:** One experienced colleague completes the routine task without searching through the lesson, while one newcomer can still finish the example. This is a usability hypothesis, not evidence of a current documentation defect.

**3. Check whether “80% likely” means what readers think — Applied ML / exploratory analysis**

Scikit-learn’s **undated current calibration guide** distinguishes probability reliability from prediction quality. A lower Brier score alone does not prove better calibration. This matters if Paul’s prototypes expose probabilities that people may use for planning or prioritization. [Official guide](https://scikit-learn.org/stable/modules/calibration.html).

**Next:** On a public classification example, plot average predicted probability against observed positive frequency, with sample counts per bin. Compare raw probabilities with a sigmoid-calibrated version, using separate model-training, calibration and final-test data. Preserve meaningful group/time separation.

**Estimate:** Half a day, local CPU, no API spend. **Success:** Explain whether predictions near 0.8 correspond approximately to an 80% event rate, and identify bins too sparse to interpret. Report Brier score alongside the diagram; improvement is not guaranteed. This examines probability meaning, distinct from November 23’s unseen-build generalization check.

**4. Compare stations without a tangled line chart — Analytics / configuration quick win**

Power BI’s small-multiples guidance, updated **December 1, 2025**, documents synchronized axes across repeated charts. This supports comparisons of the *same measure* across categories, useful when many overlapping lines conceal individual patterns. [Microsoft documentation](https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-small-multiples).

**Next:** In a development report, try four stations or product families in a 2×2 layout, keeping the measure, units, dates and filters identical. Include a missing-data case. Ask a colleague to identify the highest level and the largest change in both layouts.

**Estimate:** 30 minutes with existing authoring access. **Success:** Correct answers with fewer interpretation errors or less time. Confirm model compatibility; small multiples currently lack some standard-chart features, including axis zoom and high-density line sampling. This compares categories, whereas November 13 addressed misleading dual axes for different measures.

**5. Investigate a simpler static frontend package — Platform engineering / fresh-release investigation**

Cloud Run’s **November 23 Preview** introduces `static24`: prebuilt HTML/CSS/JavaScript served by configured Nginx without a custom Dockerfile. The **November 24 guide** also documents a no-build path. It cannot run server-side code, accept custom Nginx configuration or proxy backend requests inside the container. [Release](https://docs.cloud.google.com/run/docs/release-notes) · [Configuration and limits](https://docs.cloud.google.com/docs/buildpacks/static).

**Next:** Inspect one existing static frontend’s packaging. Identify whether its Dockerfile only serves files, and whether authentication, API routing or custom headers require its current server. Produce a short fit/no-fit decision before any deployment.

**Estimate:** 45 minutes, $0 for inspection; a later trial incurs metered cloud usage. **Success:** Identify removable maintenance work without losing required behavior—or document why the existing deployment should stay. Preview acceptance, actual hosting and access requirements are dependencies; savings remain untested.

**Diversity and limits:** Five domains; modeling, human documentation work, ML analysis, configuration and release investigation. Twelve candidates screened; five retained because the remaining options had weaker fit. No new app or agent-control layer. Reviewed proposal sections in **22 available briefs, October 30–November 28**, searching both filename families; **November 1–6 and 19–20 were unavailable**. The lead rotates from reliability to manufacturing data. Searches prioritized 72 hours, seven days and 30 days. Only item 5 is a new release; the others apply established evidence. Source sections, not whole manuals or podcasts, were inspected. Internal capabilities and benefits remain unverified; company data stays in approved environments and portable examples stay synthetic.

---

## Source ledger

Accessed November 29, 2026, America/New_York. Publication dates, release dates and page updates are distinguished. Undated pages are not presented as fresh developments.

| ID | Date | URL | Access and scope |
|---|---|---|---|
| S1 | 2022-06, ratified standard | https://ref.gs1.org/standards/epcis/2.0.0/ | Opened PDF text; read section 7.4.5, input/output fields and contribution semantics. Not the full 229 pages. |
| S2 | Undated living guide | https://diataxis.fr/tutorials-how-to/ | Read distinction and practical examples; original author guidance, no causal productivity study. |
| S3 | Undated living documentation, retrieved 1.9.1 | https://scikit-learn.org/stable/modules/calibration.html | Read reliability diagrams, bin counts, scoring-rule caveat, disjoint calibration data and sigmoid method. No benchmark run. |
| S4 | Updated 2025-12-01 | https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-small-multiples | Substantive body available despite authorization banner; read configuration, synchronized axes and limitations. |
| S5 | 2026-11-23 release; other entries Nov13/18/23 | https://docs.cloud.google.com/run/docs/release-notes | Read relevant November entries. Static24 Preview verified. Other runtime announcements used for candidate screening only. |
| S6 | Updated 2026-11-24 | https://docs.cloud.google.com/docs/buildpacks/static | Read supported stack, source directory, serving, no-build path and limitations. Initial guessed Run runtime URL failed; followed official release link successfully. |
| S7 | Undated current pricing | https://cloud.google.com/run/pricing | Read usage billing, region/billing-mode dependence and shared free tier. No zero-cost trial claim; build/storage/network costs depend on chosen path. |
| S8 | Updated 2026-11-27 in search excerpt | https://www.nist.gov/mep/mep-national-network-open-supplier-scouting-opportunities | Listing landing page opened; specific opportunity details not reviewed. Rejected as weak fit, not recommended supplier evidence. |
| S9 | Published 2026-11-09 | https://www.nist.gov/publications/us-manufacturing-trends-performance-and-competitiveness-annual-report-manufacturing | Read abstract and publication metadata only, not report. Rejected broad macro context. |

## Candidate selection and diversity

| ID | Candidate | Decision | Problem/mechanism, fit and novelty |
|---|---|---|---|
| C1 | Transformation genealogy | Selected | Manufacturing; explicit consumed/produced material graph; no same mechanism found; low-cost exercise. |
| C2 | Tutorial versus how-to | Selected | Leadership/documentation; manual information design, separate from recent review and teaching practices. |
| C3 | Probability calibration | Selected | Applied ML; probability-frequency agreement rather than group generalization or alert staffing. |
| C4 | Small multiples | Selected | Analytics; same-measure category facets rather than dual-measure axes or drillthrough. |
| C5 | Static24 packaging simplification | Selected | Platform; Nov23 Preview; inspect existing requirements before trial. |
| C6 | Fractional GPUs on Cloud Run | Deferred | Nov18 Preview [S5]; potential inference sizing experiment, but no verified GPU workload, usage or budget. Weaker cost/feasibility. |
| C7 | Worker-pool CPU autoscaling | Deferred | Nov18 Preview [S5]; useful for CPU-bound background processing, but no worker-pool use or scaling problem established. Would add another platform item. |
| C8 | Ambient networking / express links | Deferred | Nov13 Preview [S5]; potential service connectivity simplification; no verified multi-service topology. Infrastructure scope too broad. |
| C9 | Python 3.15 runtime investigation | Deferred | Nov23 GA [S5]; current language/runtime inventory unknown; an upgrade recommendation alone lacks a concrete outcome. |
| C10 | Node.js 26 runtime investigation | Deferred | Nov23 GA [S5]; same inventory limitation as C9 and too similar in mechanism to retain both. |
| C11 | MEP supplier scouting investigation | Rejected | Nov27 refreshed listing [S8]; specific matched supplier/capability evidence unavailable. No procurement need established. |
| C12 | Manufacturing economics reading assignment | Deferred | Nov9 NIST report [S9]; abstract inspected only. Broad macro learning weaker than the concrete selected exercises. |

Five retained across manufacturing/data architecture, technical documentation, applied ML, analytics, and platform engineering. Types: modeling exercise, workflow improvement, exploratory analysis, existing-tool configuration, release investigation. All five can begin without a new app. Zero agent/swarm/governance-control recommendations; probability calibration is a statistical analysis, conservatively one evaluation-related item if counted broadly. No creative wildcard forced.

The preceding seven available briefs led with reliability, data architecture, planning, manufacturing exposure, seasonal analysis, resource scheduling and inspection sampling. Today's lead is manufacturing material flow, different from the previous reliability lead and from chemical-exposure history. The mix omits the recently frequent audio/creative and telemetry-method slots. Final review compared problems, people, mechanisms, inputs and results, not names. Five were chosen because none of the remaining seven offered a similarly concrete, evidence-supported next step; no filler sixth.

## History review and limitations

Searches covered both Nightly-Research-Suggestions and PaulOS-Podcast-App title families. The combined search returned 56 files; no same-date November 29 brief was found. The requested preceding 30-day window was October 30–November 28, inclusive. Proposal sections in the following 22 available files were retrieved and inspected (not merely names). No brief was found for November 1–6 or November 19–20. The newest legacy-family file was October 12, outside this window; no legacy content within the window was available. The user-specified overrepresented agent-control family was excluded independently.

- Nightly-Research-Suggestions-2026-11-28.md — libfile_fde3_f-bdab607d629881918a4bda834e803f7f_5ff32f4e702c8191b3bcd82fff15abdc
- Nightly-Research-Suggestions-2026-11-27.md — libfile_fde3_f-a4babd94fa248191a67b577b2e2afb0c_5ff32f4e702c8191b3bcd82fff15abdc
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

Research began with recency-filtered 72-hour cloud-release, seven-day manufacturing and 30-day standards searches, then primary source verification and older methods. Recent NIST supplier and manufacturing-economy material was screened but not promoted on freshness alone. Cloud releases supplied several discovery candidates; detailed compatibility verification was limited to selected Static24. No podcast listening/transcript reading, full-standard reading, private repository inspection, production access or empirical experiment is claimed. No unsupported quantitative benefit estimates are supplied. Effort estimates describe a proposed small investigation, not implementation commitments.

User context is unverified inventory. Discover installed versions, entitlements, schemas, approved access and owners before implementation. Keep company inputs/connectors in approved work environments and portable examples synthetic. No Supabase, subscriptions, API-credit assumptions, purchases, external messages, deployments or repositories were created. Full implementation prompts await Paul's selection.

## Structured suggestion records

Source IDs resolve to dated URLs and access status in the ledger above.

```json
[
  {
    "stable_id": "manufacturing-transformation-lot-genealogy",
    "category": "manufacturing/data architecture",
    "suggestion_type": "modeling exercise",
    "problem": "Single-parent records cannot describe split and combined material flows",
    "mechanism": "Explicit transformation inputs and outputs with quantities and units; transitive ancestry",
    "inputs": "Synthetic A-to-B/C and B-plus-D-to-E transformations; later approved lot records",
    "intended_user": "Paul with manufacturing/material owner",
    "intended_outcome": "Recover possible ancestors and descendants without invented contribution allocations",
    "sources": [
      "S1"
    ],
    "relation_to_prior_work": "Distinct from Nov9 inspection-event identity (repeat observations), Nov25 chemical exposure history (substance contact), and Nov26 shared-cost allocation. This models consumed material becoming new lots.",
    "date": "2026-11-29",
    "status": "proposed; not executed",
    "novelty_status": "No same core problem/mechanism found in accessible 30-day history; unavailable dates remain unknown"
  },
  {
    "stable_id": "documentation-tutorial-howto-separation",
    "category": "technical leadership/documentation",
    "suggestion_type": "improve workflow",
    "problem": "Repeat users must navigate learning material to execute routine tasks",
    "mechanism": "Separate competence-building tutorial from concise task procedure and linked explanation",
    "inputs": "One existing onboarding page; experienced and newcomer task walkthroughs",
    "intended_user": "Internal product users and documentation owners",
    "intended_outcome": "Routine task and first-use example both completed with less confusion",
    "sources": [
      "S2"
    ],
    "relation_to_prior_work": "Distinct from Nov13 engagement ownership, Nov16 handoff completeness, Nov17 assertion slides and Nov24 retrieval practice. Manual information-design edit, not Workflow Crystallizer or automated process extraction.",
    "date": "2026-11-29",
    "status": "proposed; not executed",
    "novelty_status": "No same core problem/mechanism found in accessible 30-day history; unavailable dates remain unknown"
  },
  {
    "stable_id": "ml-probability-reliability-diagram",
    "category": "applied ML",
    "suggestion_type": "run exploratory analysis",
    "problem": "Model probability labels may not correspond to observed event frequencies",
    "mechanism": "Reliability diagram with bin counts; disjoint sigmoid calibration and final test; report Brier without treating it as pure calibration",
    "inputs": "Public classification data and held-out predictions",
    "intended_user": "Paul and model consumers",
    "intended_outcome": "Understand probability meaning and sparse evidence; compare calibrated probabilities",
    "sources": [
      "S3"
    ],
    "relation_to_prior_work": "Nov23 tested unseen-group generalization, Oct30 translated error rates into review volume, Nov10 scored interval bounds. This is binary probability calibration; no agent gate or execution control.",
    "date": "2026-11-29",
    "status": "proposed; not executed",
    "novelty_status": "No same core problem/mechanism found in accessible 30-day history; unavailable dates remain unknown"
  },
  {
    "stable_id": "analytics-synchronized-small-multiples",
    "category": "analytics/product design",
    "suggestion_type": "configure existing tool",
    "problem": "Overlapping category series hide individual levels and changes",
    "mechanism": "Facet the same measure across categories on synchronized axes",
    "inputs": "Four categories, common measure/time/filter context, missing-data example",
    "intended_user": "Operational report readers",
    "intended_outcome": "Faster or less error-prone category comparisons",
    "sources": [
      "S4"
    ],
    "relation_to_prior_work": "Nov13 separated different measures with incompatible units; this separates categories of the same measure with synchronized scales. Nov28 drillthrough is navigation to rows, not comparative display.",
    "date": "2026-11-29",
    "status": "proposed; not executed",
    "novelty_status": "No same core problem/mechanism found in accessible 30-day history; unavailable dates remain unknown"
  },
  {
    "stable_id": "cloudrun-static24-packaging-fit",
    "category": "platform engineering",
    "suggestion_type": "investigate new release",
    "problem": "Custom static-serving container packaging may create avoidable maintenance",
    "mechanism": "Compare existing server requirements with managed static24 buildpack capability and limitations",
    "inputs": "Existing frontend output, Dockerfile/server config, auth/API routing requirements",
    "intended_user": "Internal product maintainers",
    "intended_outcome": "Document fit/no-fit and potentially removable packaging; no automatic migration",
    "sources": [
      "S5",
      "S6",
      "S7"
    ],
    "relation_to_prior_work": "New Nov23 preview. Distinct from Nov24 aggregate connection capacity, Nov27 migration lock waits and Nov18 retry contention. No server-side workload assumption.",
    "date": "2026-11-29",
    "status": "proposed; not executed",
    "novelty_status": "No same core problem/mechanism found in accessible 30-day history; unavailable dates remain unknown"
  }
]
```

