# December 18, 2026 · Nightly research for Paul Malmquist

**Give one proposed investigation a time budget by calculating how much a perfect answer could change the decision.** It gives the Final Cut protocol a stopping rule before anyone starts gathering data.

## 1. Price the answer before commissioning the analysis — Technical leadership / decision exercise

Craig Kirkwood’s 2002 *Decision Tree Primer* puts a ceiling on the value of research: compare the best choice available today with the choice you could make if you knew the outcome in advance.

Take a one-off data migration. Suppose a four-hour preparation step would prevent twelve hours of rework, and the team estimates a 20% chance of needing it. Skipping preparation costs 2.4 hours in expectation, less than doing four hours every time. With perfect advance knowledge, you would prepare only when needed, averaging 0.8 hours. **The most a diagnostic could save is 1.6 hours.** A half-day investigation already costs too much under those assumptions.

**Estimate:** 20 minutes with the decision owner, $0. Use a reversible choice where staff time captures the relevant consequences. Try the owner’s low and high probability estimates. Finish with a research budget or a decision to act now. [Kirkwood, chapter 3](https://www.public.asu.edu/~kirkwood/DAStuff/refs/decisiontrees/DecisionTreePrimer-3.pdf)

## 2. Check the year attached to week 53 — Analytics engineering / quick compatibility check

If a report uses ISO weeks, December 28, 2026 through January 3, 2027 is **one reporting week**. January 4 starts 2027-W01. Pairing a Gregorian year with an ISO week number can split that seven-day period into two groups. Google documents separate functions for ISO year and ISO week, consistent with the 2019 edition of ISO 8601-1. I independently checked all eight dates.

Put one synthetic row per day through the existing calendar dimension and report filter. **Estimate:** 15–25 minutes, $0 locally. Confirm the business actually uses ISO weeks first. Success is seven rows under 2026-W53 and one under 2027-W01, with the same totals after drilling into the daily view. [BigQuery date functions](https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/date_functions) · [ISO 8601-1:2019](https://www.iso.org/standard/70907.html)

## 3. Find out what a blank lineage view means — Data architecture / read-only configuration review

Google clarified on December 18 that Knowledge Catalog lineage reporting for **BigQuery pipelines** is off by default. Its setup guide also says runs using an end user’s Google Account credentials do not report lineage. Those facts change what an architect can infer from an empty diagram.

If an approved project uses this pipeline type, choose one recent run whose output table the owner can identify. Read its workflow settings, check the execution identity, and look for its process node on the output table’s Lineage tab. **Estimate:** 30–45 minutes with read access, $0 incremental for the review. Finish with a visible dependency, a documented reason reporting was unavailable, or one specific unknown for the owner. This concerns Google’s native reporting path. A separate catalog integration needs its own evidence. [December 18 release note](https://docs.cloud.google.com/bigquery/docs/release-notes#December_18_2026) · [Setup and troubleshooting](https://docs.cloud.google.com/bigquery/docs/manage-pipelines)

## 4. Pair one process trace with one inspection image — Manufacturing ML / public-data exploration

On December 17, NIST listed a dataset containing optical reflectance measured during semiconductor growth and microscope images taken afterward. It offers a small way to practice a consequential modeling distinction: a final image may tell you something about the specimen while leaving the moment a defect formed unknown.

Find *Monitoring Metal Accumulation and Defect Formation* in the NIST portal. Pick one trace and one image. Use the README or metadata to establish whether they share a specimen identifier. Sketch what one row of a training set could legitimately represent. **Estimate:** 45–60 minutes, $0 with public files. Success is one defensible pairing with a stated label scope, or the exact missing identifier that prevents it. I verified the listing. File pairing and image labels remain untested. [NIST Data Portal](https://data.nist.gov/sdp/)

## 5. Let the player take a step without moving the camera — Creative technology / Unity configuration trial

For the walk-to-discovery sequence, give the player room to look around while the destination stays in frame. Unity’s Cinemachine 3.1 Position Composer supports a screen region in which target movement leaves the camera position alone. Unity’s January 31, 2025 patch notes also identify an older dead-zone drift bug, so record the installed package version before tuning.

On a duplicate walking shot, compare the current camera with a modest horizontal dead zone. Keep damping, lookahead and the route fixed. **Estimate:** 20–30 minutes, $0 incremental if a compatible package is already installed. Have one player stop, reverse direction and approach the pickup. Keep the change only if small reversals cause fewer camera corrections and the player can still spot the pickup in time. [Position Composer manual](https://docs.unity.cn/Packages/com.unity.cinemachine@3.1/manual/CinemachinePositionComposer.html) · [Unity patch note](https://discussions.unity.com/t/cinemachine-3-1-3-is-now-available/1593287)

**Diversity and coverage.** Five options span prioritization, reporting calendars, catalog operations, manufacturing ML and game design. They use a decision calculation, a compatibility check, a read-only review, a dataset exercise and a camera trial. I checked 28 available briefs from November 18–December 17 and the 17 older Scouts. No November 19 or 20 brief surfaced. Google’s clarification and the NIST listing are new this week. The other three apply established methods. No internal pipelines, production data or Unity project were inspected.

---

## Source ledger

Public sources checked December 18, 2026. The actions and thresholds above are proposals. Cost and time estimates assume existing access. Use synthetic data for portable examples and keep internal work in its approved environment.

| ID | Source and publication date | Access | URL |
|---|---|---|---|
| S1 | Craig W. Kirkwood, Decision Tree Primer, 2002 | Author’s university-hosted chapter 3 and copyright page inspected. Migration arithmetic is our example. | https://www.public.asu.edu/~kirkwood/DAStuff/refs/decisiontrees/DecisionTreePrimer-3.pdf · https://www.public.asu.edu/~kirkwood/DAStuff/refs/decisiontrees/DecisionTreePrimer-Front.pdf |
| S2 | ISO 8601-1:2019 and GoogleSQL living reference | ISO public catalog description and Google’s ISO year/week definitions inspected. Full paid standard not reviewed. Boundary dates checked with Python's independent ISO calendar implementation. | https://www.iso.org/standard/70907.html · https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/date_functions |
| S3 | BigQuery release notes, December 18, 2026 and managing pipelines, living guide | Dated entry, November 12 GA context, setup, identity restrictions and missing-node troubleshooting inspected. | https://docs.cloud.google.com/bigquery/docs/release-notes · https://docs.cloud.google.com/bigquery/docs/manage-pipelines |
| S4 | NIST Data Portal, GaN reflectance release, December 17, 2026 | Indexed primary-source listing and description inspected. Dynamic portal lacked readable detail on direct open. No file manifest, images, trace or specimen IDs verified. | https://data.nist.gov/sdp/ |
| S5 | Unity Cinemachine 3.1 Position Composer and January 31, 2025 release announcement | Position, damping, lookahead, dead-zone controls and dated drift fix inspected. Current project and camera rig unknown. | https://docs.unity.cn/Packages/com.unity.cinemachine@3.1/manual/CinemachinePositionComposer.html · https://discussions.unity.com/t/cinemachine-3-1-3-is-now-available/1593287 |

## Selected records

| Stable ID | Domain / type | Intended user and problem | Inputs and mechanism | Intended outcome | Evidence | Relation to prior work |
|---|---|---|---|---|---|---|
| NRS-20261218-INFO | Technical leadership / decision analysis | Team lead needs a stopping rule for research | One-off choice, state probabilities, labor losses, best expected action with and without advance knowledge | Upper bound on investigative time and sensitivity range | S1 | Extends the requested Final Cut practice with information value. Nov 26 weighed asymmetric ordering losses to pick a quantity. Here the decision is how much to spend learning. |
| NRS-20261218-ISOWEEK | Analytics engineering / compatibility check | Report author risks splitting a weekly total at year-end | Eight synthetic dates through calendar dimension and daily drill | Verify seven plus one at the reporting boundary | S2 | Dec 2 checked date serial origins and Nov 17 distinguished date roles. This checks a week-year grouping key. |
| NRS-20261218-LINEAGE | Data architecture / configuration review | Catalog reader sees an empty dependency view | Known source run, workflow setting, execution identity and process node | Interpret missing lineage evidence | S3 | Nov 16 deferred generic native pipeline lineage. Today’s default/identity information gives a concrete diagnosis. Dec 5 reviewed dbt model dependency visibility and Dec 17 located job history. |
| NRS-20261218-SPECIMEN | Manufacturing ML / dataset exploration | Analyst risks attaching an end-state label to every timestamp | Trace and micrograph, specimen ID, scope of observation | Define a defensible training row or identify missing linkage | S4 | Dec 8 traced an inspection result to probe points. Dec 11 tested whether added context improved predictions. Here the question is which entity can carry a retrospective label. |
| NRS-20261218-CAMERA | Creative technology / configure | Game designer wants a stable view during local player movement | Fixed walking route, duplicate camera and horizontal dead-zone comparison | Choose a framing that resists small corrections and preserves pickup visibility | S5 | Dec 12 investigated rendering cost and Nov 22 animation timing. Neither changed the tracking region. |

## Selection and diversity notes

Both Library series were searched. Their 58 brief filenames and sizes and 17 Scout filenames and sizes matched the current ZIP. Reviewed the in-window dated content, earlier nearby suggestions and Scout problem descriptions. No same-date brief surfaced. The prior seven leads covered analytics communication, planning, product navigation, quality, FinOps and manufacturing operations. Tonight’s lead is the value of additional research to a decision owner.

Screened 13 candidates. The five above earned a slot. Eight others were set aside:

| Candidate | Intended user, input, mechanism and result | Reason |
|---|---|---|
| Power BI script visual retirement | BI owner inventories report definitions to plan replacement | Timely December 15 announcement, but Dec 5 already recommended a visual-feature retirement inventory and applicability is unknown. |
| Hierarchical forecasting | Planner reconciles forecasts by team to a total | Nov 7 already covered coherent totals. |
| Duration-weighted telemetry | Test analyst weights observations by elapsed time | Nearly exact Nov 8 repeat. |
| Git range-diff | Returning reviewer compares two patch series to narrow rereview | Already considered Nov 12 and Dec 15. |
| Arrow patch upgrade | Data engineer matches installed component to published patch | Nov 3 release, no demonstrated local dependency or specific need. |
| BigQuery pipeline runbook | On-call engineer finds prior executions through the unified console | Selected yesterday. |
| Translating a catalog description | Catalog editor tries the December 17 conversational analytics translation capability on multilingual text | No specific translation need or reader established. |
| Foam model fitting | Materials analyst compares a candidate model against NIST’s December 15 public dataset | Close to Dec 2 model-fitting exercise. The trace-to-image task offers a more distinct data-architecture lesson. |

Recent sources were searched across 72-hour, seven-day and 30-day windows, then extended to dated primary material for established methods. No podcast or transcript used. Additional discovery sources include [Microsoft’s December feature summary](https://community.fabric.microsoft.com/blog/fbc_pbiupdatesblog/power-bi-december-2026-feature-summary/5452242), [Apache Arrow releases](https://arrow.apache.org/release/), [Git range-diff](https://git-scm.com/docs/git-range-diff.html), [Forecasting: Principles and Practice](https://otexts.com/fpp3/hierarchical-forecasting.html), and [Timescale Toolkit](https://github.com/timescale/timescaledb-toolkit/blob/main/docs/time_weighted_average.md).
