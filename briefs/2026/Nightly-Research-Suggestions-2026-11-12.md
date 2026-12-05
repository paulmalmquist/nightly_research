# November 12, 2026

Try GitLab’s push-to-push comparison on one returning merge request before adding anything to Review Desk. It can take you straight to the code that changed after your feedback.

**1. Resume a review at the last push you actually read** · *Engineering productivity / workflow change*

GitLab keeps a merge-request diff version for each push. That gives the Reviewing section of your proposed Review Desk a useful first action: open the changes since your last pass. Three commits pushed together produce one version, so use the push you reviewed as the reference. [GitLab diff versions](https://docs.gitlab.com/user/project/merge_requests/versions/)

Try it on one MR where an author responded to feedback. In **Changes → Compare**, select the reviewed push and the latest push. Identify which edit answers your comment and whether anything unrelated arrived. **Estimate: 15 minutes** with an existing multi-push MR. Success is explaining the new behavior in your own words and knowing which parts of the full diff still need attention.

**2. Teach what happens when a source row disappears** · *Analytics engineering / skills exercise*

A good question for your skills discussion is “What evidence lets us call a missing row deleted?” dbt snapshots can ignore a hard delete, close the old record, or add an explicit deletion record. The default is ignore. The newer options arrived with dbt v1.9 in December 2024 and support the BigQuery adapter. [dbt hard deletes](https://docs.getdbt.com/reference/resource-configs/hard-deletes)

In a fresh development snapshot, capture three complete extracts: a part exists, disappears, then returns with a later update timestamp. Ask an engineer to predict the history before running it. **Estimate: 45–60 minutes** plus a small dev query charge. Success is explaining the result and why a partial extract cannot establish deletion. Existing snapshot tables need an explicit migration plan.

**3. Check whether a filtered PostgreSQL view protects the write path** · *Platform reliability / release investigation*

PostgreSQL 16.16, released **November 12**, fixes a case where an upsert through a filtered view could update an existing row hidden by that view. This is a specific question for a Strongbox review if any tenant-scoped write goes through an updatable view. [PostgreSQL 16.16 release notes](https://www.postgresql.org/docs/16/release-16-16.html)

Start with one save route. Identify the database object it writes to, whether it uses ON CONFLICT DO UPDATE, and the installed database build. **Estimate: 30–45 minutes** with work-local source, metadata and a database owner. A useful result is a confirmed matching path for the owner to investigate, or evidence that this route writes directly to a table. Cloud SQL rollout and backport status need separate confirmation.

**4. Reconstruct how a printed bridge’s deflection was measured** · *Additive manufacturing / public benchmark*

NIST’s 2018 AM-Bench team measured ridge heights relative to a baseplate, cut the bridge legs free, then measured again. The change in relative height gave deflection. At ridge 1, NIST reports 1.276 mm for its IN625 specimen and 1.168 mm for its 15-5 specimen. Those numbers give you a concrete test for a manufacturing data model. [NIST part-deflection results](https://www.nist.gov/ambench/chal-amb2018-01-pd)

Sketch the records needed to reproduce one plotted point: specimen, ridge, probe position, before/after cut, baseplate reference and units. Use synthetic readings to exercise the calculation. **Estimate: one hour**, free procedure and spreadsheet. Success is tracing a point back to both measurement rounds and the three probe positions without confusing absolute height with deflection.

**5. Find the second path that can delay an initiative** · *Planning / schedule analysis*

GAO’s December 22, 2015 schedule guide explains how a near-critical chain of work can become the one that determines a finish date. For the Planning side of your desk, take an initiative with two parallel prerequisites. If data preparation takes six days and access approval takes five, the initiative can start its next step on day six. A two-day slip in approval moves that to day seven. [GAO Schedule Assessment Guide](https://www.gao.gov/assets/gao-16-89g.pdf)

Draw the two chains for one initiative on paper. Confirm dependencies and working calendars with the owners, then delay the shorter chain by one day and by two. **Estimate: 30 minutes**, no new tooling. Success is naming the first slip that changes the milestone and which dependency deserves an earlier follow-up.

**6. Decide which test events must survive a lost data stream** · *Test telemetry / tabletop exercise*

An August 13, 2012 NASA paper describes how Mars Science Laboratory transmitted event indications using both tones and telemetry during landing. Borrow the diagnostic question for a ground-test replay: if the detailed stream stopped halfway through, which completed step could an engineer still establish? [NASA MSL communications paper](https://ntrs.nasa.gov/citations/20150004642)

Sketch a synthetic sequence from command issued through actuator motion to settling. Choose three event indications and say exactly what observation earns each one. Hide the detailed stream after the second indication and ask a colleague for the last confirmed physical event. **Estimate: 45 minutes**, paper only. Success is distinguishing a command from observed motion and identifying what remains unknowable if the indication path also fails.

**Diversity and coverage.** I screened 13 candidates and reviewed the proposal sections of all 24 dated briefs found for October 13–November 11. Both filename families were searched. November 1–6 were unavailable, so novelty for those six days is unverified. The picks span review workflow, analytics engineering, database reliability, manufacturing, planning and telemetry. PostgreSQL is today’s release. The other five apply established sources. Internal implementations and expected outcomes remain unverified.

## Source ledger

1. [GitLab diff versions](https://docs.gitlab.com/user/project/merge_requests/versions/). Undated living manual, checked November 12. Compared prerequisites, version semantics, tiers and UI steps.
2. [dbt hard deletes](https://docs.getdbt.com/reference/resource-configs/hard-deletes). v1.9 released December 9, 2024. Checked the config, adapter list, default and migration warning.
3. [PostgreSQL 16.16 release notes](https://www.postgresql.org/docs/16/release-16-16.html). November 12, 2026. Read upstream migration notes and CVE-2026-16237 entry. Managed rollout unverified.
4. [NIST part-deflection results](https://www.nist.gov/ambench/chal-amb2018-01-pd). Created May 18, 2018, updated April 24, 2025. Inspected published method and ridge-1 results; no raw measurement file analyzed.
5. [GAO Schedule Assessment Guide](https://www.gao.gov/assets/gao-16-89g.pdf). Published December 22, 2015. Inspected discussion of near-critical paths and total float.
6. [NASA MSL communications paper](https://ntrs.nasa.gov/citations/20150004642). August 13, 2012. Publisher abstract inspected; full text was not available from the record.

## Structured selection records

| Stable ID | Domain and type | Intended user / inputs / mechanism | Intended outcome | Sources | Relationship to earlier briefs |
|---|---|---|---|---|---|
| NRS-20261112-MR-PUSH | Engineering productivity / workflow change | Reviewer / last-read and current push / isolate follow-up edits | Resume a review at the last push you actually read | 1 | November 7 split a draft by author intent. This helps the returning reviewer after a push. |
| NRS-20261112-SNAPSHOT-DELETE | Analytics engineering / skills exercise | Analytics engineer / three complete source extracts / compare deletion states | Teach what happens when a source row disappears | 2 | October 29 checked duplicate rows from nullable merge keys; November 11 concerned sparse observations in a balance measure. |
| NRS-20261112-VIEW-UPSERT | Platform reliability / release investigation | Database owner / target object, write statement, running build / establish applicability | Check whether a filtered PostgreSQL view protects the write path | 3 | November 10 checked an HTTP concurrency bug in Go. This concerns SQL visibility during a conflicting write. |
| NRS-20261112-BRIDGE-DEFLECTION | Additive manufacturing / public benchmark | Manufacturing analyst / paired referenced measurements / reproduce derived deflection | Reconstruct how a printed bridge’s deflection was measured | 4 | November 11 distinguished torque from inferred force. This reconstructs a measured displacement from a paired spatial protocol. |
| NRS-20261112-NEAR-CRITICAL | Planning / schedule analysis | Initiative owner / two dependency chains and durations / perturb the shorter chain | Find the second path that can delay an initiative | 5 | October 21 sampled milestone uncertainty. This locates deterministic slack and the point at which a second chain governs. |
| NRS-20261112-EVENT-INDICATION | Test telemetry / tabletop exercise | Test engineer / event sequence and evidence / reason about observability after signal loss | Decide which test events must survive a lost data stream | 6 | October 21 detected dropped packets; October 28 mapped common failure domains. Here the question is what event information is worth transmitting. |

## Candidate selection

The 24 in-window records all used the nightly filename. Yesterday led with Power BI balances. Engineering review leads today because a built-in comparison meets a concrete need without first extending Review Desk. The two desk-related ideas concern different users’ decisions: inspecting a new patch versus locating schedule slack. No agent-control project selected.

Other candidates screened: Git range-diff (same returning-reviewer problem, more setup), blanket index rebuilding (requires affected-index evidence and operations ownership), PostgreSQL 14 end-of-life (no known relevant 14 installation), a shared-component kit allocation exercise (close to October 14 complete-order forecasting), another BigQuery graph connector (November 10 overlap and added infrastructure), replaying Mars Polar Lander’s touchdown signal (close to October 23 sequence timing), and a new planning dashboard (paper exercise can answer the dependency question first). Fresh searches covered Google Cloud, PostgreSQL, manufacturing and aerospace. Only PostgreSQL displaced an established-method suggestion. No private repository, datasets or systems were inspected.
