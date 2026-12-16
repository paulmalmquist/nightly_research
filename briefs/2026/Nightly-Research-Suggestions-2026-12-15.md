# December 15, 2026 · Paul Malmquist’s research brief

Paul, the strongest opportunity is to translate an inspection model’s accuracy into the two numbers a quality lead can act on: how many flags someone must review and how many defects the screen misses.

## 1. Count the work an inspection model hands to a human — Manufacturing quality / workload analysis

A December 13 turbine-blade study reported 88% accuracy on a selected production sample of 100 components. The underlying counts tell a better story. Of ten components with scratches, the model flagged eight and missed two. It also flagged ten of the 90 sound components. A reviewer following the flags would receive **18 cases, ten of them false alarms**. The study covered a scratch-only production sample, so those rates belong to that sample. [Brown et al., deployment results and Table 8][S1]

Use those published counts in a 30-minute discussion with a quality lead. Ask how long it takes to adjudicate one flag and what existing inspection step could still catch a miss. At an illustrative two minutes per flag, the flags alone require 36 reviewer-minutes per 100 parts. **Estimated cost $0.** Success is a review-time estimate and an explicit account of the two missed scratches. That is enough to decide whether a local time study is worthwhile.

## 2. Replay a forecast using what the planner knew that day — Applied forecasting / retrospective experiment

A December 15 paper backtested forecasts using archived releases of agricultural statistics. When scored against the latest figures, six models had 28–47% higher mean absolute error with the inputs actually available at prediction time. When scored against first releases, the difference was inconsistent. The distinction matters whenever a planning field gets corrected after the weekly meeting. [Sadeeq et al., abstract and study design][S2]

Pick one existing forecast, one revisable input and three past decision dates. Hold the model, training fit and scoring target fixed. Change only the input between its as-known value and its latest revision. **Estimate 60–90 minutes, $0 with archived extracts.** Record both errors and whether any resulting decision would have changed. If only today’s values survive, call the historical comparison unavailable. Saving one dated extract for the next cycle is a useful outcome.

## 3. Check the capital letter in a telemetry unit — Data architecture / compatibility check

In the case-sensitive Unified Code for Units of Measure, `ms` means milliseconds and `mS` means millisiemens, a unit of electrical conductance. Lowercasing both yields a valid-looking field with two incompatible meanings. UCUM version 2.3 is dated December 8. The distinction is established behavior, relevant to any catalog or export that cleans labels on ingestion. [UCUM specification, prefixes and unit tables][S3]

Pass three synthetic measurements through one representative import: 1,000 ms, 1 s and 1 mS. Inspect the stored unit and any chart grouping. **Estimate 20–30 minutes, $0.** Success is that the first two can be compared as equal durations while the third remains a conductance measurement. Confirm the producer’s unit convention before mapping real tags. A missing convention is more useful to surface than a guessed conversion.

## 4. Count one bin before revealing the expected quantity — Inventory operations / workflow check

Microsoft’s cycle-counting guide, updated December 9, describes a workflow that hides the expected quantity and records unopened boxes and loose pieces separately. That gives a planner an independent observation against which to check the inventory record. The technique works on paper. [Microsoft Learn, cycle counting][S4]

At the next already-planned count, ask the warehouse owner to choose one bin with mixed packaging. Record the time, item, full boxes and loose pieces before revealing the book count. For example, two ten-piece boxes plus five loose pieces gives 25. **Estimate 15–20 extra minutes, $0**, assuming access to the count and the applicable pack size. Success is an agreement or a discrepancy in pieces that the owner can trace to pack size, intervening movement or an unresolved variance. Leave any stock adjustment to the normal process.

## 5. Let an unchanged file cost one small response — Engineering productivity / protocol check

If a recurring import fetches the same reference file every time, check what its publisher already supports. HTTP’s June 2022 standard defines conditional reads: a client can retain an entity tag (ETag), send it with its next request and receive a bodyless 304 when the representation is unchanged. This can spare both a download and a parsing pass. [RFC 9110, sections 13.1.2 and 15.4.5][S5]

Choose one repeatedly fetched, non-sensitive file. Make an ordinary read, retain the body and tag, then repeat with `If-None-Match` under the same request conditions. **Estimate 20 minutes, negligible transfer cost for a small file.** Look for a 304 with zero body bytes and verify that the importer can use the retained body. If the server supplies no validator or the importer already skips unchanged files, close the investigation there.

**Coverage and novelty.** Five options span quality, forecasting, measurement semantics, inventory and ingestion. They include a workload calculation, a historical replay, two compatibility checks and a counting practice. I checked 28 available briefs from November 15 through December 14, the conversation and the legacy Scout series. No November 19 or 20 brief surfaced. Two new papers supplied findings. The standards and product guidance support the proposed exercises. Internal systems, model outputs and podcast transcripts were outside this review.

## Source ledger

Access checked December 15, 2026. All actions and effort estimates are proposals. Portable examples use public or synthetic data. Keep workplace records in the approved environment.

| ID | Source | Date and access | URL |
|---|---|---|---|
| S1 | Brown et al., Surface Defect Screening and Classification of Aerospace Turbine Blades | 2026-12-13. Inspected abstract, deployment results and limitations. Counts scoped to the production sample. | [Open](https://www.mdpi.com/2076-3417/16/24/12365) |
| S2 | Sadeeq et al., Data-Vintage Leakage in Machine Learning | 2026-12-15. Inspected abstract, study framing and evaluation targets. No reproduction or claim of workplace effect. | [Open](https://www.mdpi.com/2078-2489/17/12/1295) |
| S3 | UCUM specification | Edition 2.3, 2026-12-08. Checked edition date and unit definitions. Case-sensitive representation assumed in the example. | [Open](https://ucum.org/ucum) |
| S4 | Microsoft Learn, Cycle counting | Updated 2026-12-09. Inspected spot counting, pack units, expected-quantity handling and variance review. No tenant access. | [Open](https://learn.microsoft.com/en-us/dynamics365/supply-chain/warehousing/cycle-counting) |
| S5 | IETF, HTTP Semantics | 2022-06. Read conditional GET and 304 semantics. No live endpoint tested. | [Open](https://www.rfc-editor.org/rfc/rfc9110.html#section-13.1.2) |

## Selected records

| Stable ID | Domain and type | Intended user and problem | Inputs and mechanism | Intended result | Sources | Relation to earlier work |
|---|---|---|---|---|---|---|
| 20261215-scratch-review-load | Manufacturing quality / workload analysis | Quality lead needs the review burden and missed-defect count | Published production confusion counts × assumed adjudication time | Review minutes per 100 and explicit residual inspection need | S1 | Dec 11 ablated model context. Nov 22 analyzed lot acceptance sampling. This uses deployed screening errors to size downstream review. |
| 20261215-as-known-replay | Applied forecasting / retrospective experiment | Planner evaluates a prediction with post-decision corrections | Archived feature releases and fixed forecast fit, origins and target → compare errors | Estimate effect of unavailable inputs on a specific decision | S2 | Nov 23 held out whole builds. Dec 4 compared original and revised supplier promises. Dec 9 tested a freight signal. None isolates forecast-time revisions in otherwise identical predictions. |
| 20261215-unit-dimensions | Data architecture / compatibility check | Telemetry consumer may compare incompatible quantities | Three synthetic values and declared unit convention → inspect dimensional conversion/grouping | Equivalent durations agree and conductance stays separate | S3 | Nov 27 normalized text for retrieval. Here numerical commensurability in the serving model is the result. Dec 13 handled missing-value markers. |
| 20261215-blind-bin-count | Inventory operations / workflow check | Warehouse owner needs independent evidence for one balance | Timestamped blind count, pack size and movements → compare to same-cutoff book balance | Verified bin quantity or explained variance | S4 | Dec 13 calculated how many complete assemblies could be made with available material. This independently measures a single input quantity. |
| 20261215-conditional-file | Engineering productivity / protocol check | Ingestion owner repeats transfer and parse of unchanged reference file | Cached body and ETag → conditional GET → check status, bytes and reuse | Confirm a redundant download can be removed or close the idea | S5 | Nov 22 handled conflicting edits. This is a read-side bandwidth and processing decision. Dec 10 examined resuming a failed batch. |

## Candidate selection

Thirteen candidates considered. Recent searches covered Dec 13–15, Dec 9–15 and Nov 16–Dec 15 across manufacturing, forecasting, official economic releases and cloud changes. Technical reference checks extended further back. Compared the 28 dated briefs in the 30-day history window with adjacent older matches and Scout content. The last seven leads were navigation, kits, survey interpretation, SQL linting, production rates, stream joins and Power BI settings. Quality review workload rotates the lead. No agent-control proposal selected. A sixth option had weaker incremental value.

| Deferred candidate | Inputs, user decision and exclusion |
|---|---|
| Git range-diff | Returning reviewer compares rebased patch series. Nov 12 already solved the review problem with push-to-push comparison and considered this command. |
| Reduced-motion graph replay | Viewer uses OS preference to avoid camera motion. Oct 15 already covered this specific behavior. |
| Snapshot balance | Analyst checks closing stock across dates with a semi-additive measure. Nov 11 already examined balance totals. |
| Git author aliases | Maintainer maps confirmed alternate emails for contributor credits. No current crediting problem established. |
| Carbon Footprint restatement | Export owner compares affected 2026 reporting boundaries to revised console data. Fresh Dec 15 notice but depends on two specific services and an existing export. |
| Industrial production vintage watch | Analyst compares Federal Reserve releases for sector context. Next release scheduled Dec 16, and a vintage comparison duplicates the forecast mechanism. |
| Restore BigQuery navigation instructions | Analyst updates wayfinding after Classic Explorer returned. Current but too small beside Dec 14 navigation work. |
| Producer-price release | Buyer updates an indexed quote from the Dec 15 release. Dec 12 already covered the exposed-share calculation. |

[S1]: https://www.mdpi.com/2076-3417/16/24/12365
[S2]: https://www.mdpi.com/2078-2489/17/12/1295
[S3]: https://ucum.org/ucum
[S4]: https://learn.microsoft.com/en-us/dynamics365/supply-chain/warehousing/cycle-counting
[S5]: https://www.rfc-editor.org/rfc/rfc9110.html#section-13.1.2
