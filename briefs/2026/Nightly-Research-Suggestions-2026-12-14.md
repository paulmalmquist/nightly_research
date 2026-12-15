# December 14, 2026 · Paul Malmquist’s research brief

Paul, before spending another hour on the review desk’s layout, check whether someone can find the ticket blocking an initiative using only the labels in its navigation.

## 1. Test the path to a blocker before redrawing the desk — Internal product design / usability study

A beautiful dependency map can still send a reviewer down the wrong branch. Nielsen Norman Group’s tree-testing guide (August 6, 2023, reviewed August 19, 2026) describes how to isolate the hierarchy by giving people a task and showing only the navigation labels. This fits the distinction you’ve been working through between an initiative, its tickets and the steps inside a ticket. [Tree-testing guide][S1]

Put one synthetic initiative, three tickets and their steps in a collapsible outline. Give three colleagues the same task independently: “The next build is waiting on a sign-off. Where would you look to find who can unblock it?” Record each first wrong turn and final destination. **Estimate 45–60 minutes total, $0.** You need an agreed correct destination. If two people take the same wrong turn, change that label or grouping and retest. If everyone goes straight there, keep the hierarchy and spend design time elsewhere. Three sessions can expose a specific problem; they cannot establish a population-wide success rate.

## 2. Try one graph question against tables you already have — Knowledge architecture / preview investigation

On December 14, Google put **pipeline property graphs** in Preview. A graph definition can map relational tables or views to nodes and connect them through key columns. Referencing a pipeline task with `source.ref` also adds an upstream execution dependency. That gives you two different relationships to inspect: what the business records mean and what must run first. [Release notes][S2] · [Configuration guide][S3]

Use synthetic report, dataset and owner tables. Ask “Who owns the dataset this report reads?” Write down the expected owner, then compare the ordinary join with the graph definition and its compiled dependencies. **Estimate 60–90 minutes.** Reading and sketching cost $0. Running it needs an approved BigQuery pipeline environment and may incur normal charges. Proceed only if both routes agree and the graph can reuse a relationship the team would otherwise maintain twice.

## 3. Look at test errors in the order the measurements happened — Test analytics / exploratory analysis

A fit can look convincing even when the instrument or environment changes during a run. The NIST/SEMATECH handbook, substantially updated in April 2012, recommends plotting each residual (observed minus predicted) against collection order. Its caveat matters: if the input setting also rose throughout the run, the data may be unable to distinguish a setting effect from drift. [NIST example][S4] · [Handbook history][S5]

Take one approved historical sweep with its original acquisition order, or use NIST’s pressure/temperature example. Put the residual plot beside a plot of the input setting against the same run index. **Estimate 30–45 minutes, $0 in a spreadsheet.** Success is a defensible answer about what that run can establish. If order and setting moved together, document the ambiguity before anyone spends time tuning a more elaborate model.

## 4. Swap two columns in a harmless SQL example — Data engineering / quick compatibility check

Suppose two extracts both contain string-valued `station` and `shift` columns, but one lists them in reverse order. A positional union can quietly put “night” in the station field while returning the expected row count. BigQuery made name-based set operations generally available on February 3, 2025. [Release entry][S6] · [GoogleSQL syntax][S7]

Use two literal rows with deliberately different values and reverse the second projection. Compare `UNION ALL` with `UNION ALL BY NAME`. Then inspect one union that depends on upstream column order. **Estimate 15–20 minutes**, with no source-table scan for the literal example. Success is two correct station/shift pairs and a decision about that one query. An existing explicit, consistently ordered projection can already solve it.

## 5. Finish one chorus from the takes you already like — Creative production / existing-tool workflow

Ableton Live 11 introduced comping in February 2021. You can drag existing WAVs onto take lanes, audition them and copy a selected phrase to the main lane while preserving the originals. That gives a collection of good takes a concrete finish line. [Live 11 launch][S8] · [Comping manual][S9]

Choose two takes of the same chorus with compatible key, phrasing and timing. Use the strongest complete take as the base. Give the other take one audition for one phrase, then listen across both edit boundaries in the full mix. **Estimate 20–30 minutes, $0 with existing Live 11 access.** Keep the edit only if you can name what it improves and both transitions sound continuous. Keeping the base take intact counts as finishing the decision.

**Diversity and coverage.** Five picks span product design, knowledge architecture, test analytics, data engineering and music. The methods are a user study, a preview investigation, a diagnostic plot, a SQL check and a listening edit. I compared 28 available briefs from November 14 through December 13 and checked the earlier Scout series. No November 19 or 20 brief surfaced. The graph preview is today’s news; the other four apply established methods. No internal implementation or podcast material was inspected.

## Source ledger

All sources are public. Access checked December 14, 2026. Times, costs and pilot outcomes above are estimates or proposals.

| ID | Source | Date and access | Link |
|---|---|---|---|
| S1 | NN/g, Tree Testing | 2023-08-06, reviewed 2026-08-19. Method and setup inspected. | [Source](https://www.nngroup.com/articles/tree-testing/) |
| S2 | BigQuery release notes | 2026-12-14. Read the separate GA navigation and Preview graph announcements. | [Source](https://docs.cloud.google.com/bigquery/docs/release-notes#December_14_2026) |
| S3 | Create pipeline property graphs | Living documentation checked 2026-12-14. Read entity, relationship and source.ref semantics, compilation fields and sample. Preview availability for a specific project unverified. | [Source](https://docs.cloud.google.com/bigquery/docs/pipeline-property-graphs) |
| S4 | NIST/SEMATECH run-order residuals | Undated section. Read example, confounding caveat and simulated drift contrast. | [Source](https://itl.nist.gov/div898/handbook/pmd/section4/pmd443.htm) |
| S5 | NIST/SEMATECH handbook | Substantial handbook update 2012-04, not a claimed revision date for the individual section. Publication history checked. | [Source](https://itl.nist.gov/div898/handbook/index2.htm) |
| S6 | BigQuery GA announcement | 2025-02-03. Read dated entry for BY NAME and CORRESPONDING. | [Source](https://docs.cloud.google.com/bigquery/docs/release-notes#February_03_2025) |
| S7 | GoogleSQL query syntax | Living reference checked 2026-12-14. Read name-based set-operation semantics. | [Source](https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/query-syntax) |
| S8 | Ableton Live 11 launch announcement | Release date 2021-02-23. Launch announcement identifies comping. | [Source](https://www.ableton.com/en/blog/live-11-coming-february-23-2021/) |
| S9 | Ableton Live 11 manual, chapter 18 | Version 11, section undated. Read import, audition, selection and independent main-lane copy behavior. | [Source](https://www.ableton.com/en/live-manual/11/comping/) |

## Selected records

| Stable ID | Domain and type | Intended user and problem | Inputs and mechanism | Intended result | Source | Prior relation |
|---|---|---|---|---|---|---|
| 20261214-blocker-tree | Internal product design / study | Reviewer cannot locate the actionable blocker | Initiative hierarchy and one task → labels-only navigation paths | Identify a specific grouping error or retain hierarchy | S1 | Oct 13 examined app discovery. Here the destination is a blocker within a ticket hierarchy and the study isolates labels. Dec 4 addressed target size. |
| 20261214-table-graph | Knowledge architecture / preview | Architect wants relationships without maintaining a second representation of the data | Synthetic report, dataset and owner rows → declarative graph plus upstream references → comparison to SQL | Determine whether a relationship definition can be reused economically | S2, S3 | Nov 24 reduced redundant displayed edges. Dec 5 surfaced cross-project lineage. This investigates a new physical implementation option for existing relations. |
| 20261214-residual-order | Test analytics / analysis | Test analyst may attribute order effects to an input | Ordered sweep and predictions → residuals and settings plotted against acquisition order | Determine identifiability or flag confounding | S4, S5 | Nov 27 explored factor interactions. Dec 4 studied agreement between instruments. Neither inspects confounding between setting and acquisition order. |
| 20261214-union-order | Data engineering / SQL check | Analyst silently swaps same-type fields across extracts | Two reversed projections → compare positional and named union → inspect output values | Decide whether an existing union depends on order | S6, S7 | Dec 12 checked join multiplicity. Dec 13 checked CSV missing markers. Here cardinality is preserved and values move to a different field. |
| 20261214-chorus-comp | Creative production / workflow | Producer has several performances and no finished chorus decision | Two aligned WAVs → audition one alternate phrase on a take lane → check transitions in context | Select a playable chorus or retain the base take | S8, S9 | Nov 25 and Dec 7 addressed tempo alignment and tempo-map export. Here the takes already align and the decision concerns performance. |

## Selection notes

Fourteen candidates considered. The five above survived the comparison. Recent searches covered cloud releases, analytics tools, manufacturing research, NASA public data and forecasting. No live workplace data, paid content or transcript was needed. Use synthetic data for portable examples. The seven previous leads concerned kit availability, survey interpretation, SQL linting, production-rate evidence, stream joins, Power BI settings and factory scheduling. A navigation study rotates the lead toward a current design decision.

| Other candidate | User, input, mechanism, outcome and decision |
|---|---|
| Near-critical path | Planner uses dependency durations to find eroding float. Same GAO method as Nov 12. |
| Defect Pareto by cost | Quality lead re-ranks rework cases by hours. Nov 8 already gave this exercise. |
| Intermittent demand forecast | Planner separates occurrence and quantity from demand history. Dec 1 survey surfaced, but Nov 15 addressed the mechanism. |
| New BigQuery navigation | Analyst locates an existing schedule via the newly consolidated page. Fresh but shallow next to the graph option. |
| BigQuery custom constraints | Platform owner restricts resource configurations using organization policy. Unverified need and heavy prior control coverage. |
| Warehouse storage billing | FinOps analyst compares logical and physical bytes including retained history. Credible but needs regional rates and representative usage, and adds a third BigQuery item. |
| National manufacturing benchmark | Analyst compares sector aggregates with internal trends. Dec 10 already used a public industry financial baseline. |
| Power BI Copilot transition | Admin checks tenant switches against announced default. Dec 8 covered this transition. |
| NASA Data to Discovery challenge | Analyst identifies a reusable public study from OSDR. Challenge announcement found; no focused question or comparable study pair established this run. |

[S1]: https://www.nngroup.com/articles/tree-testing/
[S2]: https://docs.cloud.google.com/bigquery/docs/release-notes#December_14_2026
[S3]: https://docs.cloud.google.com/bigquery/docs/pipeline-property-graphs
[S4]: https://itl.nist.gov/div898/handbook/pmd/section4/pmd443.htm
[S5]: https://itl.nist.gov/div898/handbook/index2.htm
[S6]: https://docs.cloud.google.com/bigquery/docs/release-notes#February_03_2025
[S7]: https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/query-syntax
[S8]: https://www.ableton.com/en/blog/live-11-coming-february-23-2021/
[S9]: https://www.ableton.com/en/live-manual/11/comping/
