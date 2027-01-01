# December 31, 2026 · Nightly research for Paul Malmquist

Paul, the strongest opportunity is to take one milestone with three incoming dependencies and find out which ones actually have to finish before the next team can start.

## 1. Ask what really holds up the milestone — Program planning / schedule review

Three teams each say they have a 90% chance of being ready Friday. If all three deliveries are required and their outcomes are independent, the chance of starting Friday is only 72.9%. GAO’s December 2015 schedule guide describes this risk where paths converge. It also points out that milestones sometimes collect links to activities that barely affect the start. [GAO guide, pp. 45–46][S1]

In the next initiative review, pick one milestone with several incoming tickets. Ask the receiving engineer what they could start if each ticket, in turn, were late. Mark genuine prerequisites, work with slack and links used only for reporting. **Estimate: 30 minutes, $0** with the schedule and a receiving engineer. Finish with a defensible set of blocking links. If two tasks share a person or facility, keep that dependence explicit and skip the independence calculation.

## 2. Separate a slow start from a slow answer — Applied AI / diagnostic analysis

A December 30 preprint compares ideal and realized speedups from speculative decoding across six mixture-of-experts and four dense models. Before pursuing faster token generation, check how much of the user's wait it could affect. NVIDIA’s April 2, 2025 guide explains that time to first token also includes queueing, prompt processing and network time. [Preprint][S2] · [NVIDIA metric definitions][S3]

For ten comparable completed streaming requests, record the start, first visible answer text, finish and output length from existing telemetry. If a six-second answer starts after five seconds, even halving the remaining second saves only half a second. **Estimate: 45 minutes, $0** if those timestamps exist. Finish by identifying which phase dominates the slow examples, or the missing timestamp. No paid inference is needed.

## 3. Give two “latest” rows the same timestamp — Data engineering / SQL quick check

A status view can pick the wrong revision even when its timestamp sort looks right. BigQuery’s numbering reference, updated December 10, says that rows tied on the ordering fields can receive row numbers in any order. This matters wherever a consumer keeps just the first row. [BigQuery reference][S4]

Pass two synthetic updates for one item through the existing selection logic. Give them the same timestamp, opposite statuses and source revisions 7 and 8. Ask the owner whether revision 8 supersedes 7. **Estimate: 20–30 minutes, negligible query cost** with an approved sandbox. Success is a selection rule that always returns 8 if revision is authoritative, or exposes the conflict if precedence is unknown. Seeing the same answer twice does not establish a rule.

## 4. Distinguish a retest from a new sample — Manufacturing quality / data-model walkthrough

A second passing result could come from measuring the same sample again or from collecting a different sample. Those observations support different investigations. FDA’s May 2022 pharmaceutical laboratory guidance distinguishes the two. Its vocabulary is useful for an aerospace data model without assuming its rules apply to a shop. [FDA, section IV.B][S5]

Ask a quality engineer to sketch one fictional failed measurement followed by each kind of follow-up. Carry the lot ID, sample ID, test attempt and reason through an existing report layout. **Estimate: 45 minutes, $0.** Finish when a reviewer can tell which result came from new material and retrieve the original failure in both cases. Leave actual disposition to the quality owner.

## 5. Put the uncertainty beside the inventory headline — Industrial analytics / public-data exercise

The Census Bureau’s December 28 advance report estimated November wholesale inventories rose 0.2% month over month, with a 90% margin of ±0.4 percentage points. That puts zero inside the interval. The year-over-year estimate, +8.5% ±1.1 points, supports a different conclusion. Both measure inventory value before adjustment for price changes. [November release, p. 1][S6]

Rewrite one planning-note caption with both time horizons. State that the monthly direction is unresolved and that inventory *value* was higher than a year earlier. **Estimate: 15 minutes, $0** with the public release. Success is a reader who can identify which comparison supports an increase and why neither one tells a buyer how many additional units are on the shelf.

## 6. Find one rollout switch that has finished its job — Engineering productivity / simplification

A completed rollout can leave two code paths for maintainers to understand. Unleash’s June 11, 2025 release distinguishes marking a flag for cleanup, removing its code references and archiving its configuration. That sequence is useful even for a team that keeps flags in plain configuration. [Unleash release notes][S7]

Pick one temporary rollout flag for a fully shipped feature. With its owner, check references, supported client versions, environment overrides and any remaining rollback use. **Estimate: 30–45 minutes, $0** with read access. Finish with one branch the maintainer can propose retiring, or name the consumer or recovery procedure that still needs it. A quiet usage graph alone cannot settle that decision.

**Coverage and novelty.** Reviewed December 1–30, all 30 dated briefs and all 17 legacy Scouts. Thirteen candidates yielded six suggestions across planning, applied AI, warehouse engineering, quality, industrial analytics and software maintenance. The preprint and Census release are recent. The remaining sources describe established practices. No podcasts, company systems or internal datasets were accessed. Use approved work environments for real records and synthetic examples for portable demonstrations.

## Source ledger

Accessed December 31, 2026. Proposed checks and effort estimates are local applications, not reported results.

| ID | Source, date and inspected material |
| --- | --- |
| S1 | [GAO Schedule Assessment Guide][S1], December 2015. Inspected path convergence, slack and superfluous milestone links. The 90% example assumes independent outcomes. |
| S2 | [arXiv preprint][S2], submitted December 30, 2026. Inspected abstract and comparison scope. No model benchmarks rerun. |
| S3 | [NVIDIA benchmarking guide][S3], April 2, 2025. Inspected definitions and caveats on time to first token. The exercise uses user-visible text as the explicit boundary. |
| S4 | [GoogleSQL numbering functions][S4], updated December 10, 2026. Inspected ROW_NUMBER peer ordering and revision date. Established semantics. |
| S5 | [FDA OOS guidance][S5], May 2022 revision. Inspected section IV.B on retesting original samples and resampling. Used as a conceptual reference. |
| S6 | [U.S. Census Bureau advance indicators PDF][S6], December 28, 2026. Inspected first-page November wholesale estimates, interval footnote and price-adjustment note. |
| S7 | [Unleash v7 release][S7], June 11, 2025. Inspected flag cleanup section. No product adoption or paid access needed. |

[S1]: https://www.gao.gov/assets/gao-16-89g.pdf#page=60
[S2]: https://arxiv.org/abs/2612.47734
[S3]: https://developer.nvidia.com/blog/llm-benchmarking-fundamental-concepts/
[S4]: https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/numbering_functions#row_number
[S5]: https://www.fda.gov/media/158416/download#page=10
[S6]: https://www.census.gov/econ/indicators/2026/advance_report2611.pdf
[S7]: https://docs.getunleash.io/release-notes/2025/6/11

## Candidate and history review

Searched late-December release notes and papers, prioritizing the December 28–31 window, then December 24–31 and December 1–31. Checked actual recommendations across both Library series using the current archive and compared the last seven leads. Yesterday led with missing relevance judgments. Today's lead examines joint readiness and dependency semantics.

| Other candidate | Reason for leaving out |
| --- | --- |
| Collect an Ableton session's external samples and reopen elsewhere | November 24 already covered the same missing-file mechanism and transfer. |
| Fold a stereo mix to mono | Related listening checks already appeared in November. Lower priority than the work decisions here. |
| Measure recurring operational toil before automating it | November 26 already used the same manual-effort definition and time estimate. |
| Teach a modeling concept through peer discussion and a transfer question | October 29 already used peer instruction. |
| Explore a new synthetic quality inspection dataset | Publisher describes generated gauge deviations. No clear need for a full dataset to answer the selected sample-identity question. |
| Try DuckDB’s SQLite extension for a local data handoff | No identified handoff that needs both engines. |
| Compare two speech synthesis systems on time to first audio and playback stalls | A recent preprint made this plausible, but it would duplicate the serving-latency experiment and need a separate audio stack. |

## Structured suggestion records

| Stable ID | Domain / type | Problem and user | Inputs and mechanism | Intended outcome | Sources | Relation to prior work |
| --- | --- | --- | --- | --- | --- | --- |
| NRS-20261231-MERGE | Program planning / review | Receiver may inherit a milestone whose incoming links exaggerate or hide risk | Schedule, linked tickets, receiver's minimum start conditions and shared resources | Separate true prerequisites from reporting links and understand joint readiness | S1 | Dec 17 perturbed one task's finish to find float. Here multiple parallel arrivals determine a common start. |
| NRS-20261231-FIRSTTEXT | Applied AI / diagnostic analysis | Product owner cannot tell whether faster decoding helps perceived wait | Existing stream timestamps and output sizes, split first visible text from remaining generation | Quantify the time a decode optimization could affect | S2, S3 | Dec 29 repriced delay-tolerant requests. This diagnoses interactive latency with no inference spend. |
| NRS-20261231-TIEDLATEST | Data engineering / quick check | Consumer needs a defined current status when timestamps tie | Synthetic equal-timestamp updates, source sequence and owner-confirmed precedence | Return correct revision or explicit unresolved tie | S4 | Dec 23 preserved array order and Dec 29 modeled retroactive corrections. Neither resolved peers in a latest-row selection. |
| NRS-20261231-RESAMPLE | Manufacturing quality / model walkthrough | Investigator cannot tell whether a follow-up sampled new material | Lot, sample, attempt and reason, trace two distinct follow-up paths | Preserve sample identity and original result | S5 | Dec 3 counted first-pass yield and Dec 27 preserved pre-adjustment calibration. Here the question is which physical specimen was measured. |
| NRS-20261231-INVENTORYCI | Industrial analytics / public data | Planner needs support for a directional inventory claim | Monthly and annual Census estimates and margins, interpret interval and price basis | Distinguish supported direction and unit of measure | S6 | Dec 25 decomposed orders by sector, Dec 28 read a diffusion index. This interprets uncertainty about a measured change. |
| NRS-20261231-ROLLOUT | Engineering productivity / simplification | Maintainer supports code paths after rollout | Flag references, deployment versions, overrides, fallback owners, trace remaining use | Identify one removable branch or justify keeping it | S7 | Dec 5 inspected a vendor deprecation, Dec 22 traced duplicate CI. Here retirement depends on the team's own supported clients and rollback use. |
