# December 16, 2026 · Nightly research for Paul Malmquist

The strongest opportunity is to use one week of billing rows to find out whether a spend report can honestly answer “How much of this model’s input came from cache?”

## 1. Check the denominator before adding a spend metric — FinOps / billing analysis

FOCUS 1.5, announced December 10, defines a way to calculate the share of input tokens served from cache. Its authors flag a trap: a provider that reports cache reads but omits ordinary input can look exceptionally efficient. Pick one provider, one model and one week. Sum cache-read input tokens and divide by all input tokens on the same basis. For example, 60,000 reads out of 100,000 input tokens gives 60%. That figure alone says nothing about dollars saved.

**Estimate:** 45–60 minutes with an approved billing export, $0 incremental in a spreadsheet. **Finish when** the denominator ties to the provider’s input total, or mark the metric unavailable and name the missing quantity. Either outcome settles whether it belongs on the report. [Release scope](https://focus.finops.org/focus-1-5-release-scope/) · [Official example and caveat](https://focus.finops.org/docs/use-cases/v1-5/cache-hit-rate-for-token-metered-skus/)

## 2. Find the planned test condition with no usable run — Aerospace test / planning workflow

NASA’s December 16 SkyFall report distinguishes three conditions its team investigated: descent, hover and forward flight. That distinction suggests a better question for a test review than “How many runs did we finish?” Take one existing test plan and mark each planned condition as having a usable run, only an unusable run, or no attempt. Preserve a link to the evidence and leave unplanned runs outside the denominator.

**Estimate:** 45 minutes with a plan, run log and someone who can judge usability, $0 new software. **Finish when** a reviewer can name the next uncovered condition or trace every covered condition to a run. NASA published a campaign summary; this worksheet is a proposed application. [NASA SkyFall update](https://science.nasa.gov/blogs/mars/2026/12/16/nasas-skyfall-mission-completes-initial-wind-tunnel-rotor-testing/)

## 3. Keep “below the limit” intact — Data architecture / quick import check

A result of `<0.05` can disappear into a numeric column as zero, 0.05 or null. Each changes what an analyst can conclude. USGS guidance preserves the detection limit and its unit. A 1988 water-quality study explains why replacing such observations with a single number can distort summary statistics.

Pass three synthetic records through one import and export: a measured 0.05, a reported `<0.05` in the same unit, and a sample never taken. **Estimate:** 20–30 minutes, $0 using an existing local importer. **Finish when** a reader can identify all three and recover the original bound and unit without opening the source file. [USGS reporting guidance, p. 3](https://www.usgs.gov/apps/ngwmn/remote-content/content/tipsheets/ngwmn_wq_webservices_tipsheet.pdf) · [Helsel and Cohn, 1988](https://www.usgs.gov/publications/estimation-descriptive-statistics-multiply-censored-water-quality-data)

## 4. Give an engineering calculation an answer you know — Engineering software / verification experiment

A March 2026 NASA/FAA strategy document describes checking how fast numerical error shrinks as resolution increases. Try this on a routine that uses composite trapezoidal integration. Feed it the curve *y = x²* from zero to one, whose area is exactly one third. At two, four and eight equal intervals, the absolute errors should be 1/24, 1/96 and 1/384. I checked those fractions independently.

**Estimate:** 30–45 minutes, $0 with a local routine or spreadsheet. **Finish when** both refinements reduce error fourfold, or you can explain the discrepancy. This checks the numerical implementation. Whether an engineering model represents a real system remains a separate question. [NASA/FAA verification discussion, p. 77](https://ntrs.nasa.gov/api/citations/20260001729/downloads/NASA-TM-20260001729.pdf#page=77)

## 5. Search for words that occur together — Knowledge retrieval / existing-tool trial

A long maintenance note can mention a bearing on page one and unrelated noise on page nine. SQLite’s FTS5, introduced October 14, 2015, supports a proximity query. In a two-note synthetic check, `bearing AND noise` returned both notes. `NEAR(bearing noise, 5)` returned just the one with adjacent terms.

**Estimate:** 30–45 minutes, $0 with FTS5 enabled. Try both queries on ten public or synthetic notes whose relevant passages you have marked first. **Finish when** you know how many irrelevant hits disappeared and which useful passages were lost. Keep proximity as an optional search shortcut only if that trade is worthwhile. [SQLite query syntax](https://www.sqlite.org/fts5.html#fts5_near_queries) · [FTS5 release](https://sqlite.org/releaselog/3_9_0.html)

## 6. Listen to what one vocal edit took away — Creative production / listening workflow

Before another cleanup pass, audition the difference between the original phrase and its edited copy. Audacity documents how inverting one copy and summing it with another cancels identical material. Use two lossless renders with the same start, gain and processing except for the edit. First check that an untouched passage cancels. If the difference contains a recognizable consonant or phrase attack, ease the edit and listen again in context.

**Estimate:** 10–15 minutes, $0 with an existing editor. **Finish when** the target distraction is quieter and the wanted attack survives. This reuses October’s stem-cancellation technique for an editorial stopping decision. [Audacity Invert manual](https://www.audacityteam.org/manual/effects/special/invert/) · [Audacity release history, 4.0.2 dated November 2, 2026](https://www.audacityteam.org/changelog/)

**Diversity and coverage.** Six domains, spanning billing analysis, test planning, import semantics, numerical verification, text retrieval and music. None requires an app. I checked the November 16–December 15 history against 28 available dated briefs and the 17 older Scout records. No November 19 or 20 brief surfaced. Yesterday’s lead concerned inspection workload. SkyFall is today’s news and FOCUS is last week’s release. The other four apply established methods. No company exports, test logs, search corpus or audio were inspected.

---

## Source ledger

Public sources accessed December 16, 2026. The links above identify the exact sources. Dates below describe the publication or release where available.

| Key | Publication and access | URL |
|---|---|---|
| S1 | FOCUS working group, ratified Dec 3 and announced Dec 10, 2026. Release scope and adoption caveats inspected. | https://focus.finops.org/focus-1-5-release-scope/ |
| S2 | FOCUS 1.5 use case, no separate date. SQL, exclusions and incomplete-input warning inspected. | https://focus.finops.org/docs/use-cases/v1-5/cache-hit-rate-for-token-metered-skus/ |
| S3 | NASA Science, Dec 16, 2026. Campaign report, conditions and future work inspected. No run-level dataset inspected. | https://science.nasa.gov/blogs/mars/2026/12/16/nasas-skyfall-mission-completes-initial-wind-tunnel-rotor-testing/ |
| S4 | USGS groundwater network provider tip sheet, undated. Analyte value and detection limit fields inspected. | https://www.usgs.gov/apps/ngwmn/remote-content/content/tipsheets/ngwmn_wq_webservices_tipsheet.pdf |
| S5 | Helsel and Cohn, Water Resources Research, 1988, volume 24 issue 12. USGS abstract inspected. | https://www.usgs.gov/publications/estimation-descriptive-statistics-multiply-censored-water-quality-data |
| S6 | NASA/TM-20260001729 and DOT/FAA/TC-26/10, March 2026. Cover and code-verification sections inspected. The integral is our worked example. | https://ntrs.nasa.gov/api/citations/20260001729/downloads/NASA-TM-20260001729.pdf#page=77 |
| S7 | SQLite FTS5 manual §3.5, undated living documentation. Syntax, distance and examples inspected. | https://www.sqlite.org/fts5.html#fts5_near_queries |
| S8 | SQLite 3.9.0, Oct 14, 2015. FTS5 introduction verified. | https://sqlite.org/releaselog/3_9_0.html |
| S9 | Audacity Invert manual, undated. Cancellation instructions inspected. | https://www.audacityteam.org/manual/effects/special/invert/ |
| S10 | Audacity changelog, version 4.0.2 released Nov 2, 2026. Date is for the editor release, not the technique. | https://www.audacityteam.org/changelog/ |

## Selection and history notes

The Library series searches found 56 dated briefs and 17 Scouts through Dec 15. Their filenames and sizes matched the corresponding files in the version-16 Library archive. The content comparison used that archive, the preceding seven leads and the conversation's named Scout family. No same-date brief surfaced. Search began with the preceding 72 hours and expanded through seven and 30 days, then to older sources for specific methods. No podcast transcripts or interviews were used.

Thirteen candidates were screened for the user's decision, mechanism, inputs, result, access and effort. Six selected records appear below. Seven alternatives fell out:

| Alternative | User, input and possible result | Reason to leave it out |
|---|---|---|
| FOCUS requester attribution | FinOps owner maps charges to principals to route an inquiry. | Same billing surface as the lead, with greater identity and export dependencies. |
| FOCUS price catalog | Planner models an estimated bill from preview SKU rates and tiers. | Preview data and negotiated prices would need discovery. Dec 2 already addressed pricing a fixed basket. |
| X-59 flight-count milestone | Test reviewer would use a public milestone to discuss campaign progress. | SkyFall names actual conditions, giving the reviewer a more useful question. |
| Large integer JSON round trip | Data engineer would pass boundary values through a parser to find precision loss. | Close to Nov 27's exact-number and Dec 13's import checks. |
| dbt adapter release investigation | Developer inspects adapter versions and changed behavior before an upgrade. | No known matching local configuration and recent developer-tool leads. |
| Carbon-footprint backfill | Reporting owner would compare revised and prior historical export totals. | Needs both retained vintages and a decision that would change. Dec 15 already covered vintage-aware replay. |
| Repeat stem reconstruction | Producer compares a reference mix with summed stems to diagnose routing. | Already covered Oct 22. Only the narrower editorial use of subtraction was retained, explicitly as reuse. |

## Selected records

| Stable ID | Category and type | Intended user and problem | Inputs and mechanism | Intended outcome | Sources | Relation to prior work |
|---|---|---|---|---|---|---|
| NRS-20261216-CACHE | FinOps / billing analysis | Spend owner cannot interpret a cache percentage with incomplete inputs | One model-week of provider rows, input-total reconciliation and token-weighted division | Publish an interpretable rate or a specific coverage gap | S1–S2 | Dec 2 split rate and volume. Here a missing denominator changes whether a metric can be shown. |
| NRS-20261216-CONDITIONS | Aerospace test / workflow | Test reviewer sees run volume but cannot locate an uncovered condition | Planned conditions, evidence links and usable-run mapping | Choose a missing condition or demonstrate complete planned coverage | S3 | Dec 10 tested scale transfer. Dec 12 bounded reliability after zero failures. Neither maps executed runs to planned conditions. |
| NRS-20261216-LIMIT | Data architecture / import check | Analyst loses the meaning of a bounded measurement | Three synthetic observation states, qualifier, bound and unit through an export | Recover each state and distinguish an upper bound from a point | S4–S5 | Nov 28 estimated time-to-failure with right censoring. Dec 15 concerned unit case. Here the task is representing a below-limit result. |
| NRS-20261216-ORDER | Engineering software / verification experiment | Numerical routine owner needs an independent answer | Exact polynomial integral, three equally spaced grids and error ratios | Recover the expected convergence order or locate the discrepancy | S6 | Dec 2 explored material-model fit and Dec 10 studied representative scale. Here an analytic solution checks a numerical implementation. |
| NRS-20261216-NEAR | Knowledge retrieval / tool trial | Reader wants mentions that discuss one issue together | Labeled notes, Boolean and bounded-distance FTS5 queries | Measure discarded false matches and lost relevant hits | S7–S8 | Nov 27 preserved technical tokens. Dec 11 recovered figure information. This changes allowable distance between terms. |
| NRS-20261216-RESIDUE | Creative production / listening workflow | Producer wants a stopping point when cleaning one phrase | Aligned before/after renders and a difference audition | Decide whether the edit removed an intended attack | S9–S10 | Reuse of Oct 22 polarity cancellation for a different decision. Nov 18 removed a local artifact and Dec 14 selected takes. |

Effort estimates refer to hands-on time with the stated inputs. Any benefit at work remains a hypothesis. Keep company samples in their approved environment and use synthetic examples for portable demonstrations.
