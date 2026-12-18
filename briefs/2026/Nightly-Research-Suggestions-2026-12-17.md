# December 17, 2026 · Nightly research for Paul Malmquist

**The strongest opportunity is to time one operator–machine cycle before choosing what to automate.** Two tasks can both be expensive in seconds while only one determines when the next part is ready.

## 1. Find the seconds that actually delay the next part — Manufacturing / field observation

The Lean Enterprise Institute’s worked example, dated April 16, 2007, puts hand work, walking and automatic machine time on one timeline. Adding the columns together hides overlap. In a synthetic example, a machine runs for 40 seconds while an operator prepares the next item for 25. Shortening preparation by five seconds frees five seconds of labor, while the next item still waits for the machine. That distinction matters when someone asks a data team to justify automation.

Pick one repeatable operation with its owner. Sketch three consecutive cycles on paper and mark the instant the next item can start. **Estimate:** 45–60 minutes for a short-cycle operation, $0 new software. **Success:** the owner can point to one interval where a shorter task would advance the next start, or explain why the benefit would be labor capacity alone. Three cycles are enough to choose what to measure next. [Worked example, p. 2](https://www.lean.org/wp-content/uploads/2021/01/Standardized-Work-Combination-Table.pdf#page=2)

## 2. Replace one stale BigQuery runbook link — Data engineering / existing-tool reuse

Google’s December 17 update reports general availability of **Pipelines & Connections** in BigQuery Studio. The console guide says the page replaces separate navigation entries for transfers, scheduling and scheduled queries, and exposes run histories. That creates a small opportunity to simplify an on-call handoff before anyone builds another monitoring view.

Choose one existing scheduled query or transfer. With the permissions its responder normally has, try to find the last completed run, its status and its time from the new page. Compare that path with the current runbook. **Estimate:** 15–20 minutes, $0 incremental for a read-only walkthrough. **Success:** a second reader can locate the same run in under two minutes from one link. If their access differs, record precisely where the path ends. [Google announcement](https://cloud.google.com/blog/products/data-analytics/whats-new-with-google-data-cloud) · [Console guide](https://docs.cloud.google.com/bigquery/docs/pipeline-connection-page)

## 3. Delay a task on paper and see what moves — Program planning / schedule experiment

GAO’s December 22, 2015 schedule guide explains a subtle failure: a task can have arrows on both sides while its **finish** drives nothing downstream. An initiative map can therefore look connected even when a milestone silently ignores late work.

Copy a short dependency chain into a spreadsheet. Suppose review can start when fabrication starts, but release requires fabrication to finish. Extend fabrication by two days and follow the dates. **Estimate:** 30–45 minutes, $0, with a planner who knows the handoff and any available slack. **Success:** either the release moves as expected, real slack accounts for the delay, or the planner identifies a missing finish dependency. Keep the exercise on the copy until the owner confirms the relationship. [GAO guide, p. 46](https://www.gao.gov/assets/690/687052.pdf#page=46)

## 4. Make the exception recognizable with color switched off — Analytics design / quick usability check

WCAG 2.2, published October 5, 2023, calls for a second visual cue when color carries meaning. That gives a minimal-text spend dashboard a practical design constraint. On one chart, try a labeled limit line and a distinct marker on the first point above it. A reader then has a location and a shape to follow even in a monochrome screenshot.

**Estimate:** 20 minutes, $0 with a duplicate chart and synthetic values. Show it in grayscale at phone width and ask two readers which series crossed the limit and when. **Success:** both identify the series and first crossing without a verbal hint, including when another series comes close but stays below. [W3C recommendation](https://www.w3.org/TR/2023/REC-WCAG22-20231005/) · [Use of Color guidance](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)

## 5. Save the reason for one architecture choice — Technical leadership / documentation practice

Michael Nygard’s November 15, 2011 architecture decision record addresses a familiar handoff problem: a successor can see what shipped and still have no idea which constraint made it sensible. Choose a decision people have asked you to explain twice, such as why a calculation belongs in a shared mart or in one consumer. Add a short note beside the model or design it affects. Name the constraint, the choice and the downside the team accepted.

**Estimate:** 25–35 minutes, $0, with someone who remembers the original tradeoff. **Success:** a colleague can explain the choice and name one changed condition that would justify reopening it. If existing documentation already answers both, link to it and stop. [Nygard’s original article](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions.html)

**Diversity and coverage.** Five domains and five actions: observe a cycle, reuse a console, perturb a schedule, test a visual and preserve a decision. The history check covered November 17–December 16, with 28 available dated briefs and 17 older Scouts. No November 19 or 20 brief surfaced. Yesterday’s lead was FinOps. BigQuery is the fresh release. The other four are new applications of established work. No company configurations, schedules or operating data were inspected.

---

## Source ledger

All sources were inspected on December 17, 2026. The trials and success thresholds are proposals. No empirical company benefit is claimed.

| ID | Date and access | Primary source |
|---|---|---|
| S1 | Worked sheet dated April 16, 2007. Original publication date unstated. Blank form and filled example inspected. | https://www.lean.org/wp-content/uploads/2021/01/Standardized-Work-Combination-Table.pdf |
| S2 | Google Data Cloud weekly update dated December 17, 2026. GA announcement and scope inspected. | https://cloud.google.com/blog/products/data-analytics/whats-new-with-google-data-cloud |
| S3 | Living documentation, no original publication date established. Navigation, monitoring and run-history sections inspected. | https://docs.cloud.google.com/bigquery/docs/pipeline-connection-page |
| S4 | GAO-16-89G, December 22, 2015. Publication record and dangling-logic discussion inspected. | https://www.gao.gov/products/gao-16-89g · https://www.gao.gov/assets/690/687052.pdf#page=46 |
| S5 | W3C Recommendation, October 5, 2023. Criterion 1.4.1 and companion explanation inspected. | https://www.w3.org/TR/2023/REC-WCAG22-20231005/ · https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html |
| S6 | November 15, 2011. Author’s original discussion of rationale, status and consequences inspected. | https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions.html |

## Selected records

| Stable ID | Domain / type | Problem and intended user | Inputs and mechanism | Decision or outcome | Evidence | Closest prior and distinction |
|---|---|---|---|---|---|---|
| NRS-20261217-OVERLAP | Manufacturing / observe | Process owner cannot tell which seconds extend the cycle | Three starts and hand, walk and automatic intervals plotted together | Distinguish a throughput intervention from labor relief | S1 | Nov 30 used aggregate WIP and throughput. Dec 10 sought representative scale. This isolates concurrency within one cycle. |
| NRS-20261217-RUNLINK | Data engineering / tool reuse | Responder follows obsolete navigation | One approved asset, ordinary permissions, native run history | One usable runbook link or a specific visibility gap | S2–S3 | Dec 10 filtered public release noise. This applies a newly GA console path to an existing operational handoff. |
| NRS-20261217-FINISH | Program planning / experiment | Planner cannot tell if a necessary finish drives release | Copied chain, two-day perturbation, float and link inspection | Identify the missing dependency or account for delay | S4 | Nov 23 explored resource conflicts. Dec 14 studied finding a blocker in a UI. This examines whether finish dates propagate. |
| NRS-20261217-COLOR | Analytics design / usability check | Report reader cannot identify an exception without hue | Grayscale phone-width chart, threshold and exception marker | Two readers identify first crossing | S5 | Nov 21 addressed keyboard navigation, Dec 4 target size and Dec 12 survey denominators. |
| NRS-20261217-RATIONALE | Technical leadership / writing practice | Successor sees implementation but lacks decision rationale | One repeatedly questioned choice, original constraint and consequence | Colleague explains choice and reconsideration condition | S6 | Nov 29 separated tutorials from repeat-task instructions. This retains a particular architectural tradeoff. |

## Candidate selection and history notes

Searches began with 72-hour and seven-day release windows and expanded to the preceding month and dated primary references. Sources included cloud and open-source releases, manufacturing guidance, a public scheduling guide, accessibility standards and an engineering essay. No podcasts or transcripts were used. Library filename searches returned 57 briefs and 17 Scouts. The content comparison used the current Library archive, recent conversation and targeted checks of nearby mechanisms.

Thirteen candidates were screened. Beyond the five selected:

| Candidate | User, input and intended result | Selection decision |
|---|---|---|
| NIST Dec 16 traceability reference implementation | Supplier analyst maps one exchange into a public reference model | New code, but the proposed event-sharing decision closely repeats Dec 11. |
| Correlated-feature permutation importance | ML engineer perturbs a predictor using labeled data to diagnose apparent irrelevance | Substantially matches Nov 15 and adds little after Dec 11's context experiment. |
| Power BI drillthrough | Report reader moves from aggregate to selected detail | Same practical mechanism as Nov 28. |
| Git worktree lock | Developer protects metadata for a temporarily disconnected portable worktree | Sound feature, insufficient evidence of that workflow. |
| DuckDB LTS inventory | Platform owner checks local versions against support dates | Depends on an unverified installation and gives little immediate leverage. |
| Reference check standard | Metrology owner repeats a stable reference reading to detect drift | Plausible, but recent instrument-comparison and ordered-residual work already gives the team several measurement investigations. |
| Negative schedule float | Planner examines constrained dates and negative float to locate infeasibility | Too close to the selected schedule exercise for a separate slot. |
| sqlite-utils foreign-key batching | Tool maintainer uses an iterator of definitions for a batch schema change | Narrow release change without a demonstrated migration need. |

Additional discovery sources: [NIST, Dec 16, 2026](https://www.nist.gov/news-events/news/2026/12/nist-open-source-reference-implementation-supply-chain-traceability-meta), [DuckDB release calendar](https://duckdb.org/release_calendar), [Datasette project releases](https://datasette.io/), [Git worktree](https://git-scm.com/docs/git-worktree), [NIST check standards](https://www.itl.nist.gov/div898/handbook/mpc/section1/mpc12.htm), [scikit-learn permutation importance](https://scikit-learn.org/stable/modules/permutation_importance), [Power BI drillthrough](https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-drillthrough).
