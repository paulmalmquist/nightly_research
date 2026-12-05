# December 4, 2026 · Paul Malmquist’s research brief

Paul, start with ten purchase-order lines and see how often “on time” changes when you compare receipt against the supplier’s first promise instead of its latest one.

### 1. Find the deliveries a revised promise makes look on time — Supply chain / retrospective analysis

A part promised Tuesday, rescheduled to Friday by the supplier, and received Friday kept the revised promise. A planner counting on Tuesday still lost three days. The Supply Chain Council’s 2012 SCOR model measures delivery against the original commitment and allows an agreed, customer-initiated timing change to establish a new baseline. That distinction gives procurement and production a fair way to discuss the same receipt. [SCOR v11, RL.2.2][S1]

Pick ten fully received, unsplit lines. Collect first promise, last promise, actual receipt and who requested each change. Agree on the acceptable delivery window with a buyer. **Estimate: 60–90 minutes, $0 incremental** with approved records. Success is a count of lines whose classification flips, with buyer-requested changes and missing histories identified separately. If the original promise is routinely overwritten, that is the first finding.

### 2. Check which models dbt selects after a shared macro changes — Engineering productivity / release check

On December 3, dbt v2.0.15 fixed a case where changing only the adapter-specific implementation behind a macro could leave a consuming model out of state-based selection. For a team running selective CI, the practical question is whether a model whose compiled SQL changes appears in the proposed build list. [dbt v2.0.15 release notes][S2]

If the installed engine uses this release line and the project uses dispatched macros, save a baseline manifest outside the target directory. In a scratch copy, change only the implementation and list models selected by `state:modified.macros` against that baseline. Include one caller and one unrelated model. **Estimate: 30–45 minutes, no warehouse build required.** Success is seeing the caller selected and the control excluded. An unaffected engine or unused feature ends the investigation.

### 3. See how far apart two instruments read — Test metrology / exploratory analysis

Two instruments can track one another perfectly while disagreeing on every measurement. A channel that always reads two degrees higher is a simple example. Bland and Altman’s February 8, 1986 paper gives a useful diagnostic: plot each paired difference against the pair’s mean. It shows offset, spread and whether the disagreement grows across the operating range. [Authors’ paper][S3]

Try the plot on simultaneous readings in the same units from two channels measuring the same quantity. Start with synthetic pairs if alignment or access is uncertain. Ask the measurement owner what discrepancy would change a decision before looking at the plot. **Estimate: 45 minutes, $0 locally.** Success is identifying a fixed offset or range-dependent pattern, or showing where the sample is too thin to judge interchangeability.

### 4. Keep “unknown station” separate from “all stations” — Analytics engineering / SQL quick win

A BigQuery rollup can produce two rows with a null station. One contains records whose station is unknown. The other totals every station. Label both with a simple fallback and a report can give them the same name. GoogleSQL’s established `GROUPING(station)` identifies the total placeholder. [Google reference, updated December 3, 2026][S4]

Try three synthetic rows worth 4, 6 and 3 hours, with the last station missing. Group by station and by the empty grouping set. **Estimate: 15 minutes**, with negligible execution cost for literal inputs. Success is a separately filterable **Unknown station = 3** and **All stations = 13**. This matters wherever a consumer receives detail and subtotal rows together.

### 5. Make adjacent actions easier to hit in a dense table — Internal product design / usability check

An icon can look small and still have a generous clickable area. WCAG 2.2’s October 2023 recommendation sets a 24-by-24 CSS-pixel minimum for pointer targets, with exceptions including sufficient spacing. For a compact review table, this gives Paul a way to retain density while reducing the chance of opening the wrong row action. [W3C criterion 2.5.8][S5]

Inspect the clickable bounds of the two closest controls in a development copy. Try expanding the clickable padding around the existing icons. **Estimate: 20–30 minutes, $0** with browser developer tools. Success is that both targets meet the size or spacing criterion, stay distinct, and still fit at the narrowest supported width. Measure the button bounds, including padding, rather than the artwork.

### 6. Turn a grouped drum stem into editable hits — Creative production / existing-tool experiment

Ableton Live 11’s **Convert Drums to New MIDI Track** attempts to identify kick, snare and hi-hat hits in percussive audio. For a grouped Suno export, that gives you an editable performance to play through another kit. The original instrument audio remains mixed in the source. [Ableton Live 11 manual, undated, §12.4][S6]

Pick four bars with a recognizable fill. If the command is available in your installed edition, convert the clip, solo each MIDI lane, and mark missed or misclassified hits against the original. **Estimate: 20 minutes, $0 with an existing compatible edition.** Success is being able to replace just the snare pattern in the reconstructed kit while keeping the fill’s timing. Count the edits so you can decide whether the rest of the song is worth converting.

**Diversity and coverage.** Six picks span purchasing, developer tooling, test metrology, analytics, interface design and music. I checked 25 dated nightly briefs available for November 4–December 3 and searched both series. No Scout entry fell in that window. No briefs surfaced for November 4–6 or 19–20. Yesterday’s lead was field observation. The dbt fix is fresh; the remaining suggestions apply established methods. Public source sections were checked. Internal records, software editions and outcomes remain unverified.

---

## Source ledger

Accessed December 4, 2026. Examples, effort estimates and proposed tests are editorial.

| ID | Date | Primary source and access |
|---|---|---|
| S1 | 2012, revision 11.0 | [Supply Chain Council, SCOR][S1], original model PDF on a third-party host, RL.2.2 calculation and timing-change exceptions inspected. The line-level comparison is a proposed diagnostic. |
| S2 | 2026-12-03 | [dbt project release][S2], v2.0.15 fixes and selection semantics inspected on the official release listing. No local install assumed. |
| S3 | 1986-02-08 | [Bland and Altman, authors’ copy][S3] and [PubMed record](https://pubmed.ncbi.nlm.nih.gov/2868172/), method and publication date checked. Industrial example is an application. |
| S4 | Reference updated 2026-12-03 | [BigQuery aggregate functions][S4], GROUPING examples and page date inspected. No claim of a new SQL feature. |
| S5 | 2023-10-05 | [W3C WCAG 2.2 recommendation][S5] and [explanatory guidance](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum), pointer-target size and exceptions inspected. |
| S6 | Undated, Live 11 | [Ableton reference manual][S6], drum transcription and transient-marker behavior inspected. No user audio or installed edition tested. |

## Selection and history notes

Screened 14 options. Six selected. Alternatives included Dataform job labels (Dec 4, overlaps Nov 17 cost attribution and requires a Dataform workload), limiting Dataform concurrency (Nov 9, no identified scheduling problem), Dataform table lineage (Nov 12, uncertain overlap with existing catalog), dbt BigQuery metadata rate-limit fix (same release and unconfirmed bottleneck), DuckDB Python streamed-result migration (no known dependent code), schedule float analysis (Nov 12 already investigated alternate critical paths), public manufacturing-inspection dataset exploration (weaker immediate decision), and audio slicing (same source material as item 6; transcription better suits instrument-specific editing). Discovery included recent releases and engineering resources across 72-hour, 7-day and 30-day windows, followed by primary references for selected topics. No podcast or proprietary data used.

Window 2026-11-04 through 2026-12-03. Available briefs covered Nov 7–18, Nov 21–30 and Dec 1–3. Compared dated recommendations and neighboring mechanisms, the conversation and the supplied Scout family. Previous seven leads: decimal precision, censored lifetimes, lot genealogy, throughput arithmetic, Git resolution reuse, AI cost mix and field observation. No agent/governance suggestions.

## Structured records

| Stable ID | Domain / type | User and problem | Inputs and mechanism | Intended outcome | Sources | Relation to prior |
|---|---|---|---|---|---|---|
| PM-20261204-01 | Supply chain / analysis | Buyer and planner need historical delivery reliability | Promise revisions, initiator, receipt, accepted window; compare classifications | Expose supplier slips and buyer-driven reschedules separately | S1 | Nov 17 modeled independent date roles and Nov 13 assessed usable inventory; neither reconstructed supplier commitments. |
| PM-20261204-02 | Engineering productivity / release check | CI maintainer needs dispatched implementation changes to select callers | Baseline manifest, changed implementation, caller and control; inspect selector list | Verify impacted model is included | S2 | New parser/selection fix. Dec 3 optimized individual SQL and Dec 1 reused Git conflict resolutions. |
| PM-20261204-03 | Test metrology / exploratory analysis | Test analyst needs magnitude of disagreement between methods | Aligned pairs in the same units; difference versus mean plot | Assess offset and changing spread relative to an owner-defined need | S3 | Nov 17 studied gauge variation by operator and part; Nov 26 compared frequency-specific coherence. Here the output is a discrepancy in engineering units. |
| PM-20261204-04 | Analytics engineering / SQL check | Mart consumer confuses unknown categories with totals | Missing source value plus grouping sets and grouping flag | Independently selectable unknown and grand total | S4 | Nov 18 recomputed weighted percentages; Nov 30 handled missing exclusion keys. This preserves rollup row meaning. |
| PM-20261204-05 | Product design / usability check | Reviewer may activate adjacent controls | Browser-measured hit boxes, padding and spacing | Distinct targets at compact width | S5 | Nov 21 focused on keyboard tab order. Here the evidence is pointer-target geometry. |
| PM-20261204-06 | Creative production / tool reuse | Producer wants editable drum parts from a grouped stem | Four-bar mix, drum-to-MIDI inference and manual correction | Replace one instrument in a reconstructed kit | S6 | Nov 30 used a sidechain and Dec 2 transferred groove timing to bass. This transcribes instrument events. |

[S1]: https://www.technet-21.org/media/com_resources/trl/860/multi_upload/2012_Supply%20Chain%20Operations%20Reference%20SCOR%20Model%20rev%2011_Supply%20Chain%20Council.pdf#page=27
[S2]: https://github.com/dbt-labs/dbt/releases/tag/v2.0.15
[S3]: https://www-users.york.ac.uk/~mb55/meas/ba.htm
[S4]: https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/aggregate_functions#grouping
[S5]: https://www.w3.org/TR/2023/REC-WCAG22-20231005/#target-size-minimum
[S6]: https://www.ableton.com/en/live-manual/11/converting-audio-to-midi/
