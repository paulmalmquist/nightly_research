# December 19, 2026 · Nightly research for Paul Malmquist

**Before consolidating two Power BI measures with the same name, use the new browser-based model view to find out whether they count the same thing.** One difference in the denominator can settle the decision.

## 1. Compare the published definitions of one KPI — Semantic modeling / existing-tool trial

Microsoft’s December 15 update made the web TMDL view generally available. It lets an authorized modeler inspect and script published semantic-model objects in the browser. For consolidation, pick one measure that appears in two models, such as on-time completion. Script both definitions and follow their references far enough to answer one question: does a canceled order enter the denominator?

**Estimate:** 30–45 minutes, $0 incremental with existing model access. Use an approved workspace and leave both models untouched. **Finish when** the owners can name a case that should produce different answers, or agree on a common definition for that case. Matching names or DAX expressions alone cannot settle a difference caused by relationships or filters. [December feature summary](https://community.fabric.microsoft.com/blog/fbc_pbiupdatesblog/power-bi-december-2026-feature-summary/5452242) · [TMDL guide](https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-tmdl-view)

## 2. Check whether two teams need the same spare at the same time — Supply planning / historical replay

Gary Eppen’s May 1979 inventory study showed why the economics of sharing stock depend on how demand moves across locations. Try a smaller question first. Two teams each hold one interchangeable spare. If one needs two and the other needs none, a shared pool could fill both requests. If both need two simultaneously, the same two units still leave two requests unfilled.

Replay 8–12 aligned weeks for one part with separate and pooled stock, holding total starting inventory and receipt dates fixed. **Estimate:** 60–90 minutes, $0 in a spreadsheet. You need dated demand, including unfilled requests, and a credible transfer time. **Finish when** the planner can count shortages avoided before their need dates. Treat the replay as a test of whether sharing deserves further analysis. [Eppen’s original paper](https://doi.org/10.1287/mnsc.25.5.498)

## 3. Find the inspection labels two people use differently — Manufacturing quality / labeling exercise

A dashboard can give precise counts for categories inspectors interpret differently. Cohen’s April 1960 paper formalized agreement for nominal categories. Minitab’s worked example makes a useful distinction: agreement between people establishes consistency, while judging correctness requires a reference standard.

Give two reviewers the same 20 approved historical examples, with prior labels hidden. Have them assign one category independently. Cross-tabulate the answers and read the cases in the largest off-diagonal cell together. **Estimate:** 45–60 minutes, $0 with an existing rubric. **Finish when** the reviewers can add one example that distinguishes the disputed categories, or identify missing evidence that makes the distinction impossible. Twenty deliberately selected cases cannot estimate a factory-wide error rate. [Cohen](https://doi.org/10.1177/001316446002000104) · [Worked example](https://support.minitab.com/en-us/minitab/help-and-how-to/quality-and-process-improvement/measurement-system-analysis/how-to/attribute-agreement-analysis/attribute-agreement-analysis/before-you-start/example/)

## 4. Look for a restart hidden inside a smooth chart — Telemetry / query review

Prometheus recommends calculating a rate separately for each counter before aggregating. Suppose one worker’s counter goes from 100 to 5 after a restart while another rises from 20 to 140. The combined total edges up from 120 to 145, hiding the first worker’s reset.

If an existing panel uses Prometheus counters, inspect one throughput query for the shape `sum(rate(jobs_total[5m]))`. Compare its individual series over a known restart. **Estimate:** 20–30 minutes, $0 incremental with existing read access. **Finish when** you can show which worker reset and explain the panel’s behavior over that interval. Confirm the metric is a cumulative counter first. [Prometheus function reference](https://prometheus.io/docs/prometheus/latest/querying/functions/#rate) · [Prometheus 3.0 release, November 14, 2024](https://prometheus.io/blog/2024/11/14/prometheus-3-0/)

## 5. Decide what an empty edit should do — Internal products / API contract walkthrough

RFC 7396, published October 2014, gives JSON Merge Patch precise editing behavior. Leaving a property out preserves it, sending null removes it, and supplying an array replaces the whole array. That matters if a form edits one field on an object that also contains a list.

Use a synthetic project with a title, a note and two tags. Ask the interface owner to predict the result of renaming the title, clearing the note and submitting a one-tag list. Compare each prediction with the endpoint’s documented behavior. **Estimate:** 20–30 minutes, $0 on paper. **Finish when** the team can specify the payload for each intent, including whether it can store a literal null. Confirm the endpoint’s media type before applying the RFC. [JSON Merge Patch, sections 2–3](https://www.rfc-editor.org/rfc/rfc7396)

## 6. Give the backbeat two clap sounds with one MIDI note — Creative production / arrangement trial

Ableton Live 11’s Instrument Rack can route notes by velocity. Put a dry clap and a roomier clap on separate chains with adjacent velocity ranges. Duplicate four bars of an existing beat, keep every note at the same time, and push only the accents into the second range. That gives a sparse beat variation without adding another percussion part.

**Estimate:** 15 minutes, $0 with an existing Rack-capable edition and two owned samples. Level-match the two versions and listen with the bass in. **Keep it if** the accent is recognizable at the same playback level and the quieter hits leave the groove intact. This is an established feature of the Live 11 generation; Ableton released 11.3 on May 22, 2023. [Rack manual](https://www.ableton.com/en/live-manual/11/instrument-drum-and-effect-racks/) · [Release announcement](https://www.ableton.com/en/blog/live-113-is-out-now/)

**Diversity and coverage.** Six options span semantic models, supply planning, quality, telemetry, product editing and music. The review covered 28 available briefs from November 19–December 18 and 17 older Scouts. November 19 and 20 had no dated brief in the available archive. Yesterday’s lead was decision analysis. The Power BI announcement is this week’s development; the other five reuse established methods. No company data, permissions or implementations were inspected.

---

## Source ledger

All sources were checked December 19, 2026. The time budgets, examples and suggested checks are proposals. Keep company records in their approved environment and use synthetic data for portable demonstrations.

| ID | Publication date and access | URL |
|---|---|---|
| S1 | Microsoft, December 15, 2026. Web TMDL GA section inspected, plus current Microsoft Learn reference. Tenant licensing and eligibility unverified. | https://community.fabric.microsoft.com/blog/fbc_pbiupdatesblog/power-bi-december-2026-feature-summary/5452242 · https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-tmdl-view |
| S2 | Gary D. Eppen, May 1979, Management Science. Publisher PDF abstract and model assumptions inspected. Paper assumes normal demands and identical linear holding and penalty costs. Replay is our application. | https://doi.org/10.1287/mnsc.25.5.498 |
| S3 | Jacob Cohen, April 1960. Publisher record checked. Minitab worked example, undated, interpretation of between-appraiser agreement and correctness inspected. Proposed exercise needs no paid statistics software. | https://doi.org/10.1177/001316446002000104 · https://support.minitab.com/en-us/minitab/help-and-how-to/quality-and-process-improvement/measurement-system-analysis/how-to/attribute-agreement-analysis/attribute-agreement-analysis/before-you-start/example/ |
| S4 | Prometheus living function reference, rate and resets inspected. Project's November 14, 2024 release gives version context, not a feature introduction date. | https://prometheus.io/docs/prometheus/latest/querying/functions/#rate · https://prometheus.io/blog/2024/11/14/prometheus-3-0/ |
| S5 | IETF RFC 7396, October 2014. Object, null and array semantics inspected. | https://www.rfc-editor.org/rfc/rfc7396 |
| S6 | Ableton Live 11 manual, undated, velocity-zone section inspected. Live 11.3 release dated May 22, 2023. | https://www.ableton.com/en/live-manual/11/instrument-drum-and-effect-racks/ · https://www.ableton.com/en/blog/live-113-is-out-now/ |

## Selected suggestion records

| Stable ID | Domain and type | Intended user and problem | Inputs and mechanism | Intended outcome | Source | Closest prior work |
|---|---|---|---|---|---|---|
| NRS-20261219-TMDL | Semantic modeling / tool reuse | BI modeler deciding whether two published KPIs can be consolidated | Script both objects in web TMDL, follow dependencies, trace one cancellation | Document a meaningful difference or agree how to treat that case | S1 | Dec 3 preserved numeric formatting. Scout Metric Reconciliation Desk proposed a standing cross-product system. This is a one-off inspection using the newly GA service editor. |
| NRS-20261219-POOL | Supply planning / replay | Planner considering shared spare stock | Paired dated requests, receipts, inventories and transfer delays under fixed total stock | Count avoidable and unavoidable shortages | S2 | Dec 13 identified a limiting kit part for one date. Nov 26 selected an order quantity using asymmetric costs. This evaluates allocation across locations. |
| NRS-20261219-RATERS | Manufacturing quality / operational practice | Quality owner wants consistent defect categories | Independent labels for the same examples and off-diagonal case review | Clarify one category boundary or specify missing evidence | S3 | Dec 15 examined automated flags and human workload. Nov 17 separated variation in continuous measurements. This compares human categorical judgments. |
| NRS-20261219-RESET | Telemetry / query review | Operator needs trustworthy multiworker throughput | Per-worker counters, restart interval and rate-before-sum | Explain a hidden reset in a panel | S4 | Dec 11 examined duplicate event delivery across reconnects. Here aggregation hides a reset in already-collected time series. |
| NRS-20261219-PATCH | Internal products / contract walkthrough | Editor expects a small update to preserve other fields | Synthetic object plus three partial-update payloads | Align form intents with documented deletion and list semantics | S5 | Nov 22 addressed concurrent stale saves. Dec 16 preserved bounded observations on import. This concerns the semantics of one edit in isolation. |
| NRS-20261219-CLAP | Creative production / configure | Producer wants more backbeat variation with few notes | Two owned clap samples, MIDI velocity zones, unchanged timing | Audible articulation change without denser arrangement | S6 | Dec 2 borrowed timing and Dec 4 extracted drum hits. This switches timbre at fixed onsets. |

## Candidate and history notes

Both series were searched in Library. The 59 individual brief and 17 Scout names and byte counts matched the current archive entries. Reviewed in-window content, recent lead order, Scout problems and near matches in older briefs. No same-date file surfaced. Search windows covered three days, seven days and the past month before expanding to older primary material. The evidence mix included release notes, a research paper, an example analysis, protocol and tool references. No podcasts or transcripts used.

Thirteen candidates were considered. In addition to the six selected:

| Candidate | User, input and proposed result | Selection decision |
|---|---|---|
| Rework-hours Pareto | Quality lead re-ranks work by effort using closed cases | Nov 8 already proposed this calculation. |
| Reopened order snapshot | Data architect uses event history and snapshots to reconstruct work order transitions | Same mechanism and example as Nov 14. |
| Report CI/CD | BI team promotes report definitions from version control | December announcement is relevant, but environment, capacity and release ownership need discovery. TMDL has a smaller first step. |
| Pipeline lineage enablement | Catalog owner inspects settings for a missing edge | Selected yesterday. |
| dbt adapter release | Engineer checks installed version against Dec 14 DuckDB adapter update | No known deployment or matching issue. |
| Mixed materials dataset | Analyst aligns experimental chemistry modalities | Too close to yesterday’s specimen-to-trace exercise without a distinct decision. |
| JSON null extraction | Data engineer distinguishes absent and null at ingestion | Nearby recent ingestion semantics. Editing a project object presents a different decision with a concrete list-replacement consequence. |
