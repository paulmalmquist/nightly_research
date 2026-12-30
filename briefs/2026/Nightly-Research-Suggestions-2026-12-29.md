# December 29, 2026 · Nightly research for Paul Malmquist

Paul, the strongest opportunity is to rescore two spare-parts forecasts you already have against the quantity a buyer must order before spending time on a better model.

## 1. Ask which forecast wins at reorder time — Applied forecasting / analysis

A December 27 preprint found a reversal across three spare-parts datasets. The historical median beat the historical mean when the authors averaged errors part by part (0.648 versus 0.697, lower is better). When they scored total demand over the replenishment horizon, the mean won (1.513 versus 1.622). November’s brief explored how to forecast intermittent demand. The new finding changes how to choose between forecasts. [Paper, §IV and Table II][S1]

Pick ten parts with the same replenishment interval. Freeze the forecast date, make both predictions from earlier observations, then rank them twice using §IV’s per-item and horizon-total scores. For the buyer, also show the units short and units over for each part. **Estimate: 60–90 minutes, $0** with complete demand histories on which both scores are defined, or synthetic examples. Ask a buyer which miss is more consequential. Finish with one example where the scoring choice changes the recommendation, or a documented agreement between the two rankings.

## 2. Price only the AI work that can wait — FinOps / quick estimate

Anthropic’s Message Batches API, introduced October 8, 2024, currently charges half the standard API price. Unfinished requests can expire at 24 hours. That gives a narrow question for a recurring job such as tagging documents overnight: how much spend could actually move to batch? [Announcement][S2] · [Current terms][S3]

Take 20 completed requests for one eligible model. Mark which ran independently, when someone needed the result, and whether there was time to recover from expiry. Reprice only those qualifying token charges. If $8 of a $40 sample qualifies at standard rates, the gross opportunity is $4 before retries. **Estimate: 30 minutes, $0** using billing metadata. Finish with a dollar ceiling and a count of eligible requests. The estimate needs actual API rates and usage, and requires no new calls.

## 3. Give a corrected record two dates — Data architecture / modeling exercise

A December 15 report assigns a fixture to Line A. On December 18, the owner learns that the fixture moved to Line B on December 12. Both “Which line had it on the 15th?” and “Why did the report say A?” deserve answers. Martin Fowler’s April 7, 2021 example shows how an effective date and a recorded date preserve both. [Worked example][S4]

Sketch the fictional move in a spreadsheet. Ask for the December 15 assignment twice, first using what was known that day and then using the correction. **Estimate: 30–45 minutes, $0.** Finish when another analyst retrieves A and B and identifies which answer a report promises. If nobody needs the earlier view, that settles how much history to model.

## 4. Measure the setup in both directions — Manufacturing / workflow observation

Switching from job family A to B may take a different amount of time than switching back. Scheduling research distinguishes sequence-dependent setups, and a published job-shop example represents each transition with its own matrix entry. This matters when a planner has one average setup allowance for a work center. [June 16, 2008 survey][S5] · [Worked model][S6]

With the operator, inspect three past changes in each direction. Agree on setup start and end, separate waiting for material, and keep the six durations visible beside the two medians. **Estimate: 60–90 minutes, $0** if those records exist. Finish when the planner can say whether one allowance concealed a repeatable difference or whether the sample is too mixed to tell. Six observations can justify more measurement.

## 5. Follow a canceled request one service farther — Platform reliability / diagnostic experiment

A caller can time out while downstream work keeps running. The gRPC guide, updated July 7, 2025, explains that a service can pass the remaining time to its next call. Propagation defaults vary by language, and the application must stop work it started. [Deadline and cancellation guide][S7]

If an approved development service uses gRPC, give one read-only request a one-second deadline and delay the first hop by 700 milliseconds. Observe how much time reaches the second service and when its work ends. **Estimate: 45–60 minutes, $0 incremental** with existing tracing or local logs. Success is seeing roughly 300 milliseconds or less remaining, plus evidence that the downstream task stopped. A client timeout alone answers only half the question.

## 6. Let a player correct one word — Creative technology / paper playtest

Try a spoken game command before wiring up speech recognition. Google’s conversation-design guidance, updated September 18, 2024, describes how a person can correct one misunderstood detail in a single turn. For example, a player says “Send the rover to Bay Four.” The game answers “Rover to Bay Five,” and the player says “No, Four.” The rover and action should carry over. [One-step corrections][S8]

Have one person play the game and another read its lines. Deliberately mishear a destination in five short commands. **Estimate: 15–20 minutes, $0** with a willing partner. Count how often the player repairs the command in one reply without repeating it. If a player restates everything, ask what the game could have said to make the shorter correction obvious.

**Diversity and access.** Reviewed the November 29–December 28 nightly briefs and all 17 available legacy Scouts. Fourteen candidates yielded six domains spanning analysis, estimation, modeling, observation, a diagnostic experiment and a paper playtest. The forecast result is new preprint evidence. The other five apply established sources to proposed exercises. No podcast or internal system was accessed. Use synthetic data for portable examples and keep company records in the approved environment.

## Source ledger

All sources checked December 29, 2026. Dates below describe publication or revision where available. Outcomes, effort and cost estimates in the brief are proposed checks.

| ID | Date | Source and access |
| --- | --- | --- |
| S1 | 2026-12-27, preprint v1 | [arXiv paper](https://arxiv.org/html/2612.43594v1), submission record, metric definitions in §IV and Table II inspected. Comparison uses the fixed naive baselines. No dataset downloaded or replication run. |
| S2 | 2024-10-08, updated 2024-12-17 | [Anthropic announcement](https://claude.com/resources/articles/message-batches-api), launch date and availability note inspected. |
| S3 | Living documentation, undated | [Claude batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing), pricing, independent requests, model support and expiry sections inspected. |
| S4 | 2021-04-07 | [Martin Fowler, Bitemporal History](https://martinfowler.com/articles/bitemporal-history.html), salary correction, two dates and when the extra history is useful inspected. |
| S5 | 2008-06-16 | [Allahverdi et al.](https://www.sciencedirect.com/science/article/pii/S0377221706008174), publisher search result with abstract and issue date. Direct article access unavailable. |
| S6 | Repository page undated | [Flexible job-shop model](https://github.com/plaborie/cpoptimizer-examples/blob/main/how_to/model/classical_scheduling_problems/flexible_job_shop_setup_times/README.md), formulation and machine-specific ordered setup matrix inspected. |
| S7 | Revised 2025-07-07 | [gRPC deadlines](https://grpc.io/docs/guides/deadlines/), cancellation, propagation and language examples inspected. |
| S8 | Revised 2024-09-18 | [Google Conversation Design](https://developers.google.com/assistant/conversation-design/confirmations), corrections section inspected as interaction guidance. No dependency on a Google runtime. |

[S1]: https://arxiv.org/html/2612.43594v1
[S2]: https://claude.com/resources/articles/message-batches-api
[S3]: https://platform.claude.com/docs/en/build-with-claude/batch-processing
[S4]: https://martinfowler.com/articles/bitemporal-history.html
[S5]: https://www.sciencedirect.com/science/article/pii/S0377221706008174
[S6]: https://github.com/plaborie/cpoptimizer-examples/blob/main/how_to/model/classical_scheduling_problems/flexible_job_shop_setup_times/README.md
[S7]: https://grpc.io/docs/guides/deadlines/
[S8]: https://developers.google.com/assistant/conversation-design/confirmations

## Selection and history

Searched recent releases, working papers, public datasets and publisher documentation, starting with December 26–29, then December 22–29 and November 29–December 29. Inspected the series in the current Library ZIP after title searches for both series. All 30 previous nightly dates were represented. Compared prior recommendation text, related examples and the most recent seven leads. Yesterday led with inspection defect locations. Today's lead changes both the domain and the decision. No agent-control recommendation or new app.

| Eight alternatives considered | Reason for leaving out |
| --- | --- |
| Walk the BigQuery Pipelines & Connections page with a pipeline owner | Same navigation and runbook problem addressed December 17. |
| Interpret another regional manufacturing survey for a planner | Same respondent-based diffusion measure used December 28. |
| Reproduce a censored reliability curve from incomplete lifetimes | November 28 already supplied the NIST curve and the same analyst exercise. |
| Bisect an introducing Git commit | October 26 used the same input commits, pass/fail test and localization result. |
| Fit another intermittent-demand smoother | November 15 already compared demand-size and interval smoothing. Retained the new metric reversal instead. |
| Check a GDAL patch against a raster workflow | Identified a December release, but no affected driver, fixture or consumer was established. |
| Decode Landsat surface-reflectance scale and offset | Concrete public-data exercise, but less immediate than the warehouse history question. |
| Compare a NIST polymer dataset's measurement modalities | Data catalog identified the modalities, but the decision for a specific data consumer remained unclear. |

## Selected records for future comparison

| Stable ID | Category and type | Problem and intended user | Inputs and mechanism | Intended outcome | Sources | Relation to prior work |
| --- | --- | --- | --- | --- | --- | --- |
| NRS-20261229-HORIZON | Applied forecasting / analysis | Buyer needs a forecast suited to reorder quantity | Earlier demand, held-out demand and fixed mean/median predictions, compare per-item error with total-horizon misses | Show whether the winner changes and which error matters | S1 | Nov 15 selected a smoother, Dec 15 replayed vintages, Dec 19 pooled stock. New Dec 27 evidence changes the ranking criterion. |
| NRS-20261229-BATCH | FinOps / estimate | AI workload owner needs a credible upper bound on batch savings | Request deadlines, dependence, charged tokens and eligible batch rates, reprice feasible subset | Estimate recoverable gross spend without a pilot | S2, S3 | Dec 2 held work mix fixed across periods and Dec 16 reconciled cache denominators. Here eligibility is determined by delay tolerance. |
| NRS-20261229-TWODATES | Data architecture / modeling | Analyst needs to explain an issued report after a backdated correction | Fictional assignment change with effective and record dates, query same effective day at two knowledge dates | Retrieve both original and corrected assignment | S4 | Dec 4 compared supplier promises for a KPI, Dec 9 explored live dimensions, Dec 15 verified historical model inputs. Here the deliverable is the meaning of a corrected master record. |
| NRS-20261229-SETUP | Manufacturing / observation | Planner needs a credible setup allowance | Matched historical A-to-B and B-to-A changes, operator-defined endpoints and excluded waits | Decide whether directional allowances deserve more observations | S5, S6 | Dec 7 compared dispatch rules and Dec 17 measured overlapping steps within a cycle. Here paired transition directions are the input. |
| NRS-20261229-DEADLINE | Platform reliability / diagnostic experiment | Service owner needs to know whether abandoned work consumes resources | Delayed local call, incoming deadline, child cancellation and end time | Confirm remaining budget and end of downstream work | S7 | Dec 20 tested omitted benchmark arrivals, Dec 23 localized slow clicks. Neither traced work after caller cancellation. |
| NRS-20261229-REPAIR | Creative technology / paper playtest | Player needs to fix a misheard destination | Scripted command and mistaken readback, repair only misunderstood parameter | Count one-turn corrections in five attempts | S8 | Dec 23 changed a visor control, Dec 25 carried a form identifier forward. Neither tested correction turns after misrecognition. |
