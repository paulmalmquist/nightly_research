# December 3, 2026 · Paul Malmquist’s research brief

Paul, the strongest next step is to watch someone answer one recurring operations question from start to finish before your forward-deployed team commits to building anything.

### 1. Watch the last mile of one routine request — Technical leadership / field observation

Choose a request such as “Which revision should I use for this work order?” Sit with a willing planner or analyst during the next ordinary occurrence. Let them drive. Note the first screen they trust, every detour, and the point at which they have enough confidence to act. Ask about the most surprising step afterward. The UK Government Digital Service describes this method as a way to uncover how people use documents, devices and services in their everyday environment. [GDS, September 1, 2017][S1]

**Estimate: 30 minutes, $0.** Use the approved work environment. Success is a one-sentence problem statement the participant recognizes, backed by an observed action. If a missing revision label explains the detour, the team has a smaller option than building another lookup tool. One observation merits a second look before generalizing.

### 2. See whether BigQuery can improve a query you already write — Data engineering / preview experiment

Google’s December 3 preview adds optimization suggestions to the interactive SQL translator. It accepts GoogleSQL as input, so you can try it without migrating databases. One documented suggestion materializes a repeatedly referenced common table expression into a temporary table. That makes a familiar design tradeoff visible before anyone changes a dbt model. [Release notes, December 3][S2] · [Google’s walkthrough, December 3, 2026][S3]

Try one deterministic query over synthetic development tables. Inspect the proposed diff. If there is a suggestion, compare result rows including duplicates, then compare total slot-milliseconds across all statements with cached results disabled. **Estimate: 45–60 minutes.** The translator is free; query execution and storage can incur charges. Keep a rewrite only if results match and repeated runs show lower resource use. The preview may return no suggestion.

### 3. Count the parts that passed on the first try — Manufacturing quality / cohort analysis

Ten units enter a station. Eight pass immediately and two pass after rework. Final acceptance is 100%, but first-pass yield is 80%. Both numbers answer useful questions. Only the second exposes how often the station had to do the work again. ASQ defines first-pass yield using units entering the process and excludes units needing rework or retesting. [ASQ quality glossary, undated][S4]

Take one completed cohort at one operation. Reconstruct the first disposition for each distinct unit, then compare it with final disposition. Ask the process owner how to distinguish a required second inspection from a retest after failure. **Estimate: one hour, $0 incremental** with an approved extract. Success is accounting for every entrant once and tracing the gap to specific units. If only final status survives, that missing history is the finding.

### 4. Check how far a vocabulary match should travel — Knowledge retrieval / graph modeling exercise

Suppose three catalogs use the labels “released,” “available,” and “in stock.” A planner might accept either neighboring pair in a narrowly defined lookup. Automatically chaining those judgments could make a search for released drawings return inventory records. The W3C SKOS standard gives this distinction a name: exact matches are transitive, while close matches carry no such inference. [W3C Recommendation, August 18, 2009][S5]

Draw three concepts with their local definitions and two proposed mappings. Ask a vocabulary owner to judge the end-to-end substitution for one real search intent. **Estimate: 30 minutes, $0.** Success is a worked example where a legitimate direct match remains useful and the unsupported two-hop expansion stays out. Paper is enough to settle the semantics before choosing a graph engine.

### 5. Keep a formatted Power BI measure usable in a chart — Analytics / configuration quick win

A measure that builds a display label with DAX `FORMAT()` returns text. Microsoft’s dynamic format strings let an editable model measure retain its numeric type while changing its presentation. This matters when a KPI that looks right on a card also needs to appear on a numeric axis. [Microsoft Learn, updated May 16, 2026][S6]

In a local model copy, pick one measure that switches between count and percentage. Return the numeric value from the measure and move its display choice into the format expression. **Estimate: 20–30 minutes, $0 incremental.** Confirm that 0.125 displays as 12.5% in rate mode and that counts of 2, 10 and 100 plot at the correct magnitudes in count mode. This requires model-edit access; a report-only measure in a live connection is ineligible.

**Diversity and coverage.** Five picks span leadership, warehouse engineering, manufacturing, retrieval and analytics. The BigQuery preview is new today; the other four apply established methods to current design choices. I compared 24 available nightly briefs in the November 3–December 2 window and searched both series. No Scout entry fell inside it, and no dated brief surfaced for November 3–6 or 19–20. Yesterday’s lead was FinOps. I inspected public documentation and release notes; team workflows, access and potential gains remain unverified.

---

## Source ledger

Checked December 3, 2026. Dates below refer to publication or the displayed update date. Estimates and success criteria are proposals.

| ID | Date | Primary source and scope inspected |
|---|---|---|
| S1 | 2017-09-01 | [Government Digital Service][S1], contextual visits, purpose and observation method. |
| S2 | 2026-12-03 | [Google Cloud release notes][S2], dated launch entry and preview status. |
| S3 | 2026-12-03 update | [Interactive SQL translator][S3], optimization steps, example rule, limitations and pricing. Console access untested. |
| S4 | Undated | [ASQ glossary, letter F][S4], unit-level FPY definition. Cohort is synthetic. |
| S5 | 2009-08-18 | [W3C SKOS Reference][S5], §10 mapping properties and compound inference. Definitions and search scenario are hypothetical. |
| S6 | 2026-05-16 update | [Microsoft Learn][S6], numeric types, dynamic display and model restrictions. |

## Selection and history

Twelve options screened. The other seven were event-time versus observation-time logging (close to recent freshness and time-role work), SAP BDC unpublishing (no confirmed SAP sharing problem), direct Drive access (December 1 already), continuous-query UDF reuse (no repeated real-time transform identified), a draft semiconductor manufacturing profile (sector and ownership mismatch), model-card comparisons (no model selection decision), and a standalone ML practice dataset (less immediate utility than the selected experiments). Looked across recent cloud, NIST and learning-resource results, then verified selected claims in primary documents. No podcast or private system was needed. Kept five after screening. No new application or agent-control proposal.

Reviewed accessible conversation and dated archive content across November 3–December 2. Available dates were November 7–18, November 21–30 and December 1–2. The previous seven leads were shortage cost, decimal precision, censored lifetimes, lot genealogy, throughput arithmetic, Git resolution reuse and AI cost mix. Both the nightly and legacy title families were searched, and the supplied legacy family was screened.

## Selected records

| Stable ID | Category / type | User and problem | Inputs and mechanism | Intended outcome | Sources | Relation to earlier work |
|---|---|---|---|---|---|---|
| PM-20261203-01 | Leadership / field observation | FDE lead deciding which user problem merits time | Consenting participant performs a routine lookup in context; observe detours and clarify afterward | Participant-confirmed problem and smallest plausible intervention | S1 | Nov 10 elicited a remembered expert decision. Nov 16 measured handoff completeness. Here the input is live routine behavior and the output is discovery before scoping. |
| PM-20261203-02 | Data engineering / tool experiment | SQL author considering a resource-intensive repeated calculation | Existing GoogleSQL, synthetic tables, preview diff, uncached job statistics | Decide whether an equivalent rewrite consumes fewer resources | S2–3 | Nov 16 studied incremental merge completeness. Today's new preview proposes specific query transformations. Dec 1 Drive preview addressed document access. |
| PM-20261203-03 | Manufacturing / cohort analysis | Process owner loses rework in final-pass status | Distinct unit-operation entrants, ordered dispositions and rework reason; reconstruct first attempt | Explain first-versus-final yield for a closed cohort | S4 | Nov 8 ranked rework categories by hours. Here the mechanism is first-attempt reconstruction and the result is a station-level yield denominator. |
| PM-20261203-04 | Knowledge retrieval / modeling exercise | Vocabulary owner risks broadening a search through chained mappings | Three schemes, definitions, two direct matches and a substitution question | Decide where a cross-scheme match may propagate | S5 | Nov 11 disambiguated acronyms within a vocabulary; Nov 24 removed redundant display edges from a dependency graph. Neither tested equivalence propagation across schemes. |
| PM-20261203-05 | Analytics / configure existing tool | Report author needs the same measure on a card and numeric axis | Editable model, selector and measure; separate numeric expression from dynamic formatting | Correct labels and numeric plotting from one measure | S6 | Nov 27 audited stored decimal precision. Nov 11 checked balance aggregation. This fixes a display expression that changes a measure's type. |

[S1]: https://www.gov.uk/service-manual/user-research/contextual-research-and-observation
[S2]: https://docs.cloud.google.com/bigquery/docs/release-notes#December_03_2026
[S3]: https://docs.cloud.google.com/bigquery/docs/interactive-sql-translator
[S4]: https://asq.org/quality-resources/quality-glossary/f
[S5]: https://www.w3.org/TR/2009/REC-skos-reference-20090818/#mapping
[S6]: https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-dynamic-format-strings
