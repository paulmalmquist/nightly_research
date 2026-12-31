# December 30, 2026 · Nightly research for Paul Malmquist

Paul, before changing an engineering search engine, check whether its apparent misses include useful documents that nobody ever graded.

## 1. Read the search results that scored zero by default — Knowledge retrieval / comparison study

A December 28 preprint found that one search method returned about 1.7 times as many unjudged passages in its top ten as a competing reranker across eight audited collections. The benchmark gave unjudged passages no credit. The finding calls for checking the missing judgments before picking a winner. [Iannelli and Ai][S1]

Take five recurring engineering questions and the top five hits from two existing search methods. Pool the unique hits, hide which method found each one, and ask a domain reader to mark which passages actually answer the question. Preserve the original “unjudged” flag. **Estimate: 60–90 minutes, $0** with approved results and a reader. Finish with the before-and-after count of useful top-five hits for each method. A stable ranking is as informative as a reversal on this small sample.

## 2. Find the part missing from a maintenance estimate — Aerospace maintainability / workflow review

A bill of materials tells you what belongs to an assembly. It can leave out a neighboring item someone must move to reach it. NASA’s July 14, 2026 human-systems standard explicitly considers removal or disabling of other components when assessing access to prioritized maintenance items. That distinction is useful for reading work records without assuming the standard governs a particular shop. [Revision F, §9.7.4.2][S2]

With a maintainer, trace one *completed* service task from estimate to closeout. Separate the target item, access panels and other components disturbed solely for access. **Estimate: 45 minutes, $0** with a work record and someone who knows the task. Finish when the estimator can identify one omitted labor step or confirm that access work was already included.

## 3. Try the Python package your colleague receives — Engineering productivity / release check

A data utility can pass its tests from a checkout while its distributed package lacks a SQL template. Python’s packaging guide explains how the working directory can supply imports during development. A wheel, specified in PEP 427 in 2012, contains the files distributed for installation. [Packaging guide][S3] · [Wheel specification][S4]

Take one existing wheel for a small utility. Install it normally in a clean local environment, switch to an empty directory and run one harmless command that loads a bundled template. **Estimate: 20–30 minutes, $0** with a compatible interpreter and approved dependencies. Success is the expected output with the package loaded from the clean environment, or the exact missing resource. Either result is enough for a release decision on that failure mode.

## 4. Check the supplier count after matching the names — Master data architecture / analysis

A December 25 preprint reports that 46 of 128 matching configurations with F1 scores of at least 0.90 still missed the true entity count by more than 5% on public benchmark files. That matters if a procurement report uses the count to describe supplier concentration. [Chaudhary and Khandelwal][S5]

Pick one small, fully reviewable supplier list. Agree whether two sites of one legal entity count once or twice. Group the records manually using approved identifiers, then compare the reference groups with the existing output. **Estimate: 60 minutes, $0** with a buyer and a bounded list. Report the count difference *and* the mistaken splits and merges. One split and one merge can cancel in the headline even though spend is still assigned to the wrong suppliers.

## 5. Check when the instrument was looking — Test telemetry / exploratory analysis

On December 16, NASA described how Aqua, which historically observed Punjab around 1:35 p.m. local time, captured a scene around 4 p.m. A later pass picked up fires earlier passes could miss. The same question applies to a periodically collected test signal: did the phenomenon change, or did the observation window move? [NASA Earth Observatory][S6]

Take two comparable periods of one intermittent signal. Group valid observations by local hour or operating phase. Compare the event rate within shared windows, retaining the observation count in each. **Estimate: one hour, $0** with timestamps and a record of opportunities to observe. Finish with the original and matched-window comparison. If the periods barely overlap, say which trend the data cannot establish.

## 6. Make a table cell explain its own number — Analytics design / accessibility quick win

In a report with “Planned” and “Actual” repeated under each week, hearing “Actual, 12” leaves the week ambiguous. W3C’s July 27, 2019 tutorial shows how an HTML table can associate a value with both levels of column headers. This can improve interpretation without adding explanatory copy. [W3C worked example][S7]

In a copy of one HTML report, group the weekly columns and mark the group and individual column headers. Navigate to three values with a screen reader. **Estimate: 20–30 minutes, $0** with editable HTML and an available reader. Finish when the tester can identify the row, week and measure at all three cells. If grouped headers remain confusing, try flat labels such as “Week 2 actual.”

**Diversity and access.** Reviewed the 30 nightly briefs from November 30 through December 29 and the 17 legacy Scouts. Fourteen candidates yielded six domains, with two analyses, a search comparison, a workflow review, a release check and an accessibility edit. Two December preprints and NASA’s December observation are recent evidence. The other items apply established guidance. No company systems, datasets or podcasts were accessed. Keep company examples in the approved environment and use synthetic records for portable demonstrations.

## Source ledger

Checked December 30, 2026. All internal applications, estimated effort and success checks are proposals.

| ID | Date | Source and access |
| --- | --- | --- |
| S1 | Submitted 2026-12-28 | [arXiv preprint][S1]. Abstract and reported benchmark findings inspected. Human review of pooled top-five hits is our proposed exercise. |
| S2 | 2026-07-14 | [NASA-STD-3001 Vol. 2 Rev. F][S2], active revision and date checked against the [NASA standards catalog](https://standards.nasa.gov/standard/NASA/NASA-STD-3001_VOL_2). Requirement V2 9045 inspected. |
| S3 | Undated living guide | [Python Packaging User Guide][S3], source-layout and import-path behavior inspected. |
| S4 | Created 2012-09-20 | [PEP 427][S4], specification metadata and wheel archive description inspected. |
| S5 | Submitted 2026-12-25 | [arXiv preprint][S5], abstract and benchmark counts inspected. Procurement example is a proposed local application. |
| S6 | Published 2026-12-16, observation 2026-11-08 | [NASA Earth Observatory][S6], instrument, local times and interpretation caveats inspected. No imagery analysis run. |
| S7 | Updated 2019-07-27 | [W3C WAI][S7], two-tier example and column-group markup inspected. Screen-reader behavior requires checking the actual report. |

[S1]: https://arxiv.org/abs/2612.45640
[S2]: https://www.nasa.gov/wp-content/uploads/2025/05/nasa-std-3001-vol-2.pdf#page=188
[S3]: https://packaging.python.org/en/latest/discussions/src-layout-vs-flat-layout/
[S4]: https://peps.python.org/pep-0427/
[S5]: https://arxiv.org/abs/2612.41778
[S6]: https://science.nasa.gov/earth/earth-observatory/aqua-satellite-eyes-punjab-fires/
[S7]: https://www.w3.org/WAI/tutorials/tables/irregular/

## Selection and history

Checked recent public results in the December 27–30, December 23–30 and November 30–December 30 windows. Searched both Library series, compared archive contents and reviewed the recent lead rotation. Yesterday led with a forecast-scoring decision for buyers. Today's lead concerns missing relevance judgments for engineering readers. No agent system proposed.

| Other candidate | Decision |
| --- | --- |
| Warehouse owner checks block-sample bias by comparing clustered samples | November 9 already used the same BigQuery behavior and population check. |
| Process engineer blocks treatment comparisons by material lot | October 31 covered the experiment design and December 20 reconsidered it. |
| Quality engineer calculates lot acceptance probabilities | November 22 already treated the same operating-characteristic curve. |
| Analyst totals inventory across days | November 11 reproduced the same semi-additive balance problem. |
| Report author distinguishes an undefined ratio from zero | Feasible but recent briefs covered related missing values and denominator choices. |
| Developer isolates test files with a unique temporary directory | No observed cross-test file collision. Installed-package exercise has a clearer end user. |
| Test analyst opens traces in PlotJuggler | No specific comparison the existing tools could not already support. |
| Earth science analyst records separate image observation and publication dates | Interesting provenance example but the collection-hour shift changes the interpretation more directly. |

## Selected records

| Stable ID | Category / type | Problem and intended user | Inputs and mechanism | Intended outcome | Sources | Closest precedent and difference |
| --- | --- | --- | --- | --- | --- | --- |
| NRS-20261230-UNJUDGED | Knowledge retrieval / comparison study | Search owner choosing between result lists with uneven judgment coverage | Two top-five sets and prior labels, blinded human review of pooled passages | Recompute useful-hit counts and check rank stability | S1 | Dec 23 diagnosed empty searches. This starts with nonempty results and missing benchmark judgments. |
| NRS-20261230-ACCESSWORK | Aerospace maintainability / workflow review | Estimator may overlook access labor | One closed service record, compare serviced item and components disturbed for access | Find missing work or confirm coverage | S2 | Oct 25 compared module replacement with repair. Here the decision is whether an existing estimate included collateral access work. |
| NRS-20261230-WHEEL | Engineering productivity / release check | Utility consumer may receive an incomplete distribution | Install built wheel outside checkout, invoke packaged template | Confirm consumer path or name missing file | S3, S4 | Dec 28 measured imports for startup time. Here the concern is what was actually shipped. |
| NRS-20261230-ENTITYCOUNT | Master data architecture / analysis | Buyer needs a trustworthy unique-supplier count | Complete bounded list, agreed legal-entity grain and manual groups versus resolved output | Quantify net error, splits and merges | S5 | Oct 12 Scout proposed a reviewed identity desk for individual matches. This measures an aggregate count using new Dec 25 evidence. |
| NRS-20261230-OBSHOUR | Test telemetry / exploratory analysis | Analyst compares detections across shifting observation hours | Two time-stamped periods and observed opportunities, condition rates on shared windows | Diagnose sensitivity to observation schedule | S6 | Dec 27 aligned simultaneous signals. Here there is one signal, a changed collection schedule and a longitudinal trend. |
| NRS-20261230-GROUPHEAD | Analytics design / accessibility edit | Reader loses week context in a grouped report table | Two-tier HTML headings, semantic column groups and reader navigation | Recover row, week and measure for three cells | S7 | Dec 17 tested color independence and Dec 27 sorted process stages. Here the mechanism is programmatic header association. |
