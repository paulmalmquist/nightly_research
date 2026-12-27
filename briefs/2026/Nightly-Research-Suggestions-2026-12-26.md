# December 26, 2026 · Nightly research suggestions

Paul, start with one kitting route: use last week’s pick lists to see whether moving two commonly paired parts closer together would actually save someone a walk.

## 1. Replay a parts pick before moving a bin — Manufacturing operations / layout analysis

The two most popular parts may rarely appear on the same order. A 2016 warehouse study used the frequency with which parts were picked together to assign storage locations. Its largest reported reduction in average travel versus a popularity-based layout was only 2.08% in the studied setting. That modest result is a good reason to test one move on paper. [IFAC study, 2016](https://doi.org/10.1016/j.ifacol.2016.03.006)

**Try it.** Have a stockroom lead choose one aisle and 20 recent pick lists. Count pairs once per list, sketch one feasible bin swap, then retrace the complete routes on a second set of lists. Include trips to the displaced item and any handling restrictions. **Estimate:** 1–2 hours, $0 with an existing map. A useful result is the change in total walking distance and the number of trips made longer. Leave the bins alone if the gain disappears on the second set.

## 2. Ask what a vibration score does on a healthy shift — Applied ML / exploratory analysis

A December 20 study of a CNC stone-cutting machine found that the model with the smallest average reconstruction error also produced an error distribution with pronounced extremes. Those extremes matter to the person who would investigate an alarm. The authors raised false alarms as a possibility. They did not establish a false-alarm rate for another machine. [Ribeiro et al., December 20, 2026](https://doi.org/10.3390/machines14121518)

**Try it.** If an approved vibration score already exists, set a candidate threshold on one operator-reviewed healthy run and replay it on a separate healthy shift. Count consecutive crossings as a single alert episode, then report episodes per hour and minutes spent above threshold. Ask the operator which coincide with ordinary transitions. **Estimate:** 1–2 hours, existing scores and a notebook. Success is a credible estimate of review burden. Fault sensitivity requires separate evidence from faults.

## 3. Decide whether touching outages count as one — Data engineering / SQL quick check

Two records for the same station say it was down from 09:00 to 09:10 and from 09:10 to 09:20. That is twenty minutes either way. Is it one incident or two? BigQuery’s `RANGE_SESSIONIZE` groups touching intervals by default. Its `OVERLAPS` option keeps those two intervals distinct. The function returns a session range on each input row, so counting rows alone misses the difference. [GoogleSQL range functions, updated December 10, 2026](https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/range-functions#range_sessionize)

**Try it.** Give the example to the report owner before showing the SQL. Run both options on synthetic rows grouped by station and count distinct session ranges. Add a one-minute gap as a control. **Estimate:** 20–30 minutes, negligible query cost with approved BigQuery access. Success is an agreed incident-count rule and a test case that distinguishes the options. If the owner needs a repair or restart identifier, the timestamps alone cannot answer the question.

## 4. Hear the people doing the work before ranking requests — Technical leadership / meeting practice

For a week when several teams want the single Final Cut slot, borrow a step from ASQ’s nominal group technique. People write independently, take turns contributing, clarify the ideas, then rank them. This gives a technician’s recurring workaround a chance to be heard before the group starts discussing a manager’s proposal. [ASQ method, undated online adaptation of *The Quality Toolbox*, second edition](https://asq.org/quality-resources/nominal-group-technique)

**Try it.** Use 20 minutes of an existing cross-functional meeting. Ask, “Which repeated task could we remove for someone next week?” Give everyone five quiet minutes, hear one example per person and rank the candidates privately. Use the top example to decide whose work to observe. **Estimate:** $0, one facilitator. Success is one named person, one upcoming occasion and at most one improvement entering the week. The vote informs Paul’s choice.

## 5. Make a gameplay clip identify the build that produced it — Creative technology / capture workflow

Two clips can show the same maneuver while coming from different runtimes. Unity 6000.6 exposes the Player build identifier through `Application.buildGUID`; the Editor returns an empty string. A successful Player build normally records that identifier in its output. Identical incremental output may reuse it, so retain the source revision separately. [Unity runtime reference](https://docs.unity3d.com/6000.6/Documentation/ScriptReference/Application-buildGUID.html) · [Build summary, same version, undated](https://docs.unity3d.com/6000.6/Documentation/ScriptReference/Build.Reporting.BuildSummary-guid.html)

**Try it.** On the next capture, show a one-second slate with runtime, scene and revision. For a Unity Player, match its runtime identifier to the build record. Label a browser reference clip with its actual engine and revision. **Estimate:** 30–60 minutes if the capture job exposes those values, $0 incremental. Hand someone two anonymously named clips. Success is identifying each runtime and locating the matching artifact from the footage alone.

**Diversity and coverage.** Reviewed the November 26–December 25 nightly entries and all 17 legacy Scouts. These five cover manufacturing operations, applied ML, warehouse modeling, technical leadership and creative tooling through a layout replay, signal analysis, SQL check and two workflow changes. The CNC paper is new this week. The other suggestions apply established methods to current decisions. Public sources and archived suggestions were inspected. No company data, capture pipeline, or podcast was accessed.

---

## Source ledger

Accessed December 26, 2026. Estimates and success checks are proposed exercises.

| Key | Source | Publication and access |
|---|---|---|
| S1 | [Correlated Storage Assignment Strategy to reduce Travel Distance in Order Picking](https://doi.org/10.1016/j.ifacol.2016.03.006) | 2016, IFAC-PapersOnLine 49(2), 30–35. Publisher abstract via indexed excerpt. Direct full text unavailable. Result specific to authors’ experiment. |
| S2 | [CNC vibration benchmark](https://www.mdpi.com/2075-1702/14/12/1518) | December 20, 2026. Acquisition, error distributions, conclusions and data availability inspected. No raw trace downloaded. |
| S3 | [GoogleSQL range functions](https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/range-functions#range_sessionize) | Updated December 10, 2026. Definition, defaults and grouped-output example inspected. Existing function. |
| S4 | [ASQ nominal group technique](https://asq.org/quality-resources/nominal-group-technique) | Undated online adaptation, accessed December 26, 2026. Procedure, prioritization and textbook attribution inspected. |
| S5 | [Unity Application.buildGUID](https://docs.unity3d.com/6000.6/Documentation/ScriptReference/Application-buildGUID.html) | 6000.6, undated API reference. Runtime and Editor behavior inspected. |
| S6 | [Unity BuildSummary.guid](https://docs.unity3d.com/6000.6/Documentation/ScriptReference/Build.Reporting.BuildSummary-guid.html) | 6000.6, undated API reference. Output, optional identifier suppression and incremental-build caveat inspected. |

## Selection and history

Searched the 72-hour, seven-day and 30-day windows before checking older methods. Library returned 66 prior nightly files and 17 legacy Scouts. All matched archive filenames and byte sizes. Read recommendation content for the 30-day window and Scout descriptions in the current Library archive. Also checked older close matches and the existing Final Cut protocol. No December 26 research suggestions appeared in Library or GitHub main before filing.

Twelve candidates screened. In addition to the five selections, set aside the December 25 Ruby 4.1 bundled-gem migration (maintainer could check a Gemfile, but no relevant Ruby job identified), Avro reader aliases (engineer could replay a rename, but reader library unknown), BigQuery queue timeout (operator could bound queued work but no observed queue problem), dependency graph transitive reduction (November 24 already removed redundant display edges), Arrow compression thresholds (December 25 already compared V2 page sizes), build-clip audio profiling (December 24 covered virtualized voices), and catalog pipeline navigation (December 17 already updated the operator’s runbook). Selection prioritized an observable decision and low discovery cost. The clip idea addresses a current review problem. No sixth candidate offered comparable value.

## Selected records

| Stable ID | Domain and type | Intended user and problem | Inputs and mechanism | Intended outcome | Sources and prior relation |
|---|---|---|---|---|---|
| NRS-20261226-COPICK | Manufacturing operations / layout analysis | Stockroom lead deciding where to put paired parts | Order-line baskets and aisle map, counterfactual bin swap, held-out complete routes | Net distance and trips worsened | S1. Dec 24 checked substitution eligibility. Dec 17 timed station work. Neither modeled co-pick locations. |
| NRS-20261226-HEALTHY-EPISODES | Applied ML / exploratory analysis | Operator needs to know how often a healthy run would interrupt work | Scores on separate known-healthy runs, fixed threshold, collapse consecutive crossings | Episodes/hour and minutes flagged | S2. Dec 15 counted inspection reviews per unit. This measures persistent excursions over time without labeled faults. |
| NRS-20261226-TOUCHING-RANGES | Data engineering / SQL correctness check | Analyst needs a defensible incident count | Synthetic adjacent intervals and gap, compare range sessionization policies | Explicit boundary rule, counts, missing identity requirement if any | S3. Dec 2 prevented double booking. Dec 19 detected counter resets. Neither defined continuous incident boundaries. |
| NRS-20261226-PRIVATE-RANK | Leadership / meeting practice | Cross-functional participants need independent input on discretionary priorities | Work examples, silent writing, round robin and individual rankings | One observation candidate for Paul | S4. Complements Final Cut with group elicitation. Dec 22 mapped handoff outputs. |
| NRS-20261226-CLIP-ORIGIN | Creative tooling / capture workflow | Reviewer cannot identify runtime or source of a clip | Runtime-provided build ID, revision and scene shown on capture and matched to build | Reviewer locates the corresponding artifact | S5–S6. Dec 24 used the profiler to explain sound loss. This concerns build identity. |
