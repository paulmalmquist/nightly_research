# December 12, 2026 · Paul Malmquist’s research brief

Start with the heavy-user AI survey. Adding the eligible and responding counts to one chart can change which spending decisions the evidence supports.

## 1. Put the respondents behind the percentage — Analytics communication / quick edit

A chart labeled “60% use AI for review” leaves two questions open. Who qualified for the survey, and how many answered that question? AAPOR’s March 2022 guidance calls for reporting the population, recruitment method, question wording and sample size. That matters when the survey deliberately seeks out heavy users. [AAPOR][S1]

Take one slide and give it a count-based headline. A synthetic example is “6 of 10 respondents to this question used AI for review.” Add the eligibility rule, invited count if known, and skipped responses. For a multiple-choice item, say whether people could select several answers. **Estimate 30 minutes** with the questionnaire and an approved aggregate tally. Success is a reader correctly identifying whom the claim covers and how many supplied the evidence.

## 2. Catch a join that multiplies labor hours — Warehouse architecture / SQL exercise

Kimball’s 2013 modeling guide recommends summarizing each fact table separately before combining measures over shared dimensions. Consider a work order with two labor entries of two and three hours and three inspection records. Joining the raw rows by work order produces six rows and an apparent 15 hours. [Kimball Group][S2]

Try those five synthetic records in local SQL. Aggregate labor and inspections independently to one row per work order, then join the summaries. Add a second order with labor and no inspections to test which orders the consumer expects to see. **Estimate 30–45 minutes**, no warehouse spend required. Success is five hours and three inspections for the first order, plus an explicit choice of zero or unknown for the second.

## 3. Price the exposed share of a supplier quote — Procurement planning / sensitivity analysis

The BLS calendar updated December 7 schedules November’s Producer Price Index for December 15. Its December 2021 adjustment guide explains how to choose a series, base period and weights. That gives a buyer and an architect a concrete question before the release. Which portion of a unit price actually moves with the index? [BLS calendar][S3] · [Adjustment guide][S4]

Take a fictional $100 quote with a $40 indexed material component. A 5% index rise moves the modeled price to $102. Repeat with a second exposure share, then have a buyer identify which inputs a real quote establishes. **Estimate 45 minutes**, existing spreadsheet. Success is a reproducible dollar range with the assumed share, series and base month visible. An unknown exposure share is itself a useful finding.

## 4. Translate a clean test run into a reliability bound — Test reliability / method study

Under NIST’s constant-rate model, a fixed-duration test with zero failures gives a one-sided lower confidence bound on mean time between failures. At 95% confidence, divide total operating hours by about three. Thus 300 failure-free unit-hours support a lower bound of roughly 100 hours. [NIST handbook, originally published 2002][S5]

Try the arithmetic in reverse for a hypothetical 500-hour target. It takes about 1,498 failure-free unit-hours under the same assumptions. **Estimate 30 minutes** with a spreadsheet and a reliability engineer. Success is naming which hours can legitimately be pooled, what counts as a failure, and whether a constant rate fits the operating regime. A change in load or configuration can change the interpretation.

## 5. Give a recovery update two dates — Operations / incident-writing practice

NASA’s December 11 Perseverance update distinguishes three milestones. Science resumed on the backup radio December 1, a full relay test supported limited primary-radio use December 3, and normal use began December 9. A single “resolved” date would hide eight days when science could proceed with restrictions. [NASA mission update][S6]

Take one closed data-service incident and identify when a consumer could first complete the task and when normal service returned. Record the restriction between those times and the observation supporting each date. **Estimate 20 minutes**, using an existing timeline. Success is a handoff that tells the next shift what users could do during partial recovery. Mark a timestamp unknown when the record lacks evidence.

## 6. Find the transparent layer costing the most frame time — Creative technology / visual experiment

Unity’s 6.3 graphics guide identifies stacked transparent particles, sprites and interface elements as common sources of overdraw, where the GPU paints the same pixels repeatedly. For Space Dragon, this offers a way to preserve a dramatic shot while deciding which effects deserve the rendering budget. [Unity manual, undated, accessed December 12][S7]

If the shot exists in Unity, replay a fixed ten-second camera path. Inspect the overdraw view, then disable only the densest transparent effect in a copy. Compare frame time across repeated runs on the target device and inspect the same frame for lost visual detail. **Estimate one hour**, existing build and hardware. Success is finding one effect worth simplifying, or retaining it because its measured cost is small.

**Coverage and limits.** Six domains, including one creative wildcard. The work ranges from a slide edit and a handoff practice to SQL, price and reliability analyses and a rendering experiment. I checked the 28 accessible nightly briefs dated November 12–December 11 and searched the 17 legacy Scout files. November 19–20 were unavailable. NASA supplies the fresh development and BLS the upcoming release date. The other picks apply established methods. All efforts are estimates. No internal survey responses, contracts, incidents, installations or workloads were inspected.

---

## Source ledger

| ID | Publication or revision | Access and scope |
|---|---|---|
| S1 | March 2022 | AAPOR author-published reporting guide excerpt and current disclosure standards. Survey wording and numbers above are illustrative. |
| S2 | 2013 compilation | Original Kimball Group multipass SQL section and companion web guidance. |
| S3 | December 7, 2026 calendar update | BLS December release schedule inspected. November PPI pending as of this brief. |
| S4 | December 13, 2021 | Official guide, index choice, base period and weighting sections. |
| S5 | Handbook 2002, living section undated | NIST section 8.4.5.1, fixed-time design and zero-failure equation inspected. |
| S6 | December 11, 2026 | NASA mission update, dates and allowed activities inspected. |
| S7 | Undated Unity 6000.3 manual | Official GPU profiling section inspected. Target hardware and project version unverified. |

## Deduplication records

| Stable ID | Domain and type | Intended user and problem | Inputs and mechanism | Intended result | Source | Nearest earlier work and distinction |
|---|---|---|---|---|---|---|
| PM-20261212-01 | Analytics / editing | Survey reader could generalize beyond participants | Questionnaire, cohort, response counts per item | Clear population and denominator | S1 | Dec 7 sampled AI task outcomes. Here the unit is a survey respondent. |
| PM-20261212-02 | Architecture / SQL exercise | Mart author could double count hours | Two facts at different grains, pre-aggregate independently | Correct counts including unmatched orders | S2 | Nov 18 pooled rates addressed weighting. Here a join expands rows. |
| PM-20261212-03 | Procurement / sensitivity analysis | Planner lacks price exposure | Base quote, series, indexed share and date | Range of unit-price changes | S3–4 | Dec 9 freight leading indicator and Dec 10 sector financial baseline answered different questions. |
| PM-20261212-04 | Reliability / learning | Engineer needs strength of zero-failure evidence | Fixed exposure and model assumptions, invert confidence bound | Interpretable demonstration hours | S5 | Nov 28 estimated survival with censoring. Here a planned failure-free duration bounds constant rate. |
| PM-20261212-05 | Operations / writing practice | Shift lead needs usable-service history | Closed timeline, consumer milestone and full-restoration milestone | Explicit interval of restricted service | S6 | Dec 6 manufacturing restart involved release evidence. Here the task is reporting recovery duration from a closed incident. |
| PM-20261212-06 | Creative / profiling | Artist needs effect cost in a specific shot | Fixed camera, overdraw view and single-effect toggle | Frame-time and appearance decision | S7 | Nov 21 pooled objects to reduce allocation. Here the resource is pixel fill. |

Screened 13 candidates. Also considered DuckDB version support (installed version unknown), warehouse linter adoption (Dec 11), cross-fact distinct counting (same fixture as item 2), a headline inflation chart (weaker link to a quote), a response-weighting model (selection probabilities unknown), dynamic resolution (platform-dependent and broader visual impact), and redundant-path mapping (Dec 1). Checked problem, mechanism and user against dated entries and neighboring recommendations. Previous lead was developer tooling. Zero agent-control suggestions. Public-source discovery covered 3-, 7- and 30-day windows. Publisher sections and official reference excerpts inspected. No podcasts sampled. Keep any real inputs within the approved work environment.

[S1]: https://aapor.org/wp-content/uploads/2022/11/AAPOR-Standards-best-practices_March-2022.pdf
[S2]: https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/multipass-sql/
[S3]: https://www.bls.gov/schedule/2026/12_sched_list.htm
[S4]: https://www.bls.gov/ppi/publications/price-adjustment-guide-for-contracting-parties.htm
[S5]: https://www.itl.nist.gov/div898/handbook/apr/section4/apr451.htm
[S6]: https://science.nasa.gov/blogs/mars/2026/12/11/nasas-perseverance-returns-to-normal-radio-operations/
[S7]: https://docs.unity.com/en-us/engine/6000.3/manual/analysis/graphics-performance-profiling/optimizing-graphics-performance
