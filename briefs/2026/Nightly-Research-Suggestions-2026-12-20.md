# December 20, 2026 · Nightly research for Paul Malmquist

Before the next capacity decision, check whether the benchmark quietly stops sending work whenever the system slows down. A spreadsheet can show whether that assumption hides the wait users care about.

## 1. See which arrivals disappear from a benchmark — Platform reliability / simulation

Grafana’s k6 documentation distinguishes two kinds of demand. A person may wait for a report before asking for another. A scheduled feed can deliver the next file while the previous one is still processing. A benchmark that waits for every completion can make the second workload look healthier during a slowdown.

**Try it.** In a sheet, give one worker a file every minute. Make the fifth file take four minutes and all others one. In a second column, let each file arrive only when the previous one finishes. In the first scenario the sixth file waits three minutes. In the second it waits zero. Ask the workload owner which clock reflects the decision they are sizing for. **Estimate:** 30 minutes, $0. **Success:** the next sizing discussion names its arrival assumption and includes time from arrival to completion. [Grafana documentation](https://grafana.com/docs/k6/latest/using-k6/scenarios/concepts/open-vs-closed/) · [k6 scenario release, July 14, 2020](https://community.grafana.com/t/k6-v0-27-0-is-out/95979)

## 2. Ask what the instrument can actually distinguish — Manufacturing quality / measurement review

Extra decimal places can make two readings look meaningfully different. NIST’s resolution guidance explains why display precision alone cannot establish the smallest change a gauge can distinguish under working conditions. That matters before a team uses a small movement in a chart to trigger an investigation.

**Try it.** Choose one plotted measurement. Ask its metrology owner for the established resolution in the relevant setup and the smallest change that would alter a decision. **Estimate:** 30–45 minutes, $0 with existing records. **Success:** the owner can justify interpreting that change, or the chart carries a specific caveat pending a reference-artifact check. Leave the raw measurements intact. [NIST resolution guidance](https://itl.nist.gov/div898/handbook/mpc/section4/mpc451.htm) · [handbook announced June 15, 2002](https://www.nist.gov/news-events/news/2002/06/new-e-handbook-statistical-methods-available-online-nist)

## 3. Count a large JSON export in the browser — Data engineering / existing-tool experiment

On December 18, Simon Willison’s ijson-pyodide release added wheels for Python 3.13, 3.14 and 3.15. It packages an existing incremental JSON parser for Python running in the browser. It gives Paul a reason to revisit a small portable demo that would otherwise need a hosted parser.

**Try it.** In a compatible browser notebook, count records of one type in a synthetic JSON export. Feed it from the local file in chunks. Compare with loading the whole document at two file sizes. **Estimate:** 1–2 hours, $0 on an existing machine. **Success:** identical counts and a smaller measured peak memory footprint on the larger file. Stop if the runtime cannot load the wheel or the notebook buffers the whole input. [Release notes, Dec 18, 2026](https://github.com/simonw/ijson-pyodide/releases/tag/3.6.0.post1) · [upstream parser README](https://github.com/ICRAR/ijson)

## 4. Link a research note to the sentence it uses — Knowledge retrieval / quick workflow change

The W3C Web Annotation standard describes an exact quotation plus a little preceding and following text. The surrounding words distinguish repeated passages. This gives a reader of a long technical reference a way back to the specific claim even after a heading moves.

**Try it.** In one existing note, add the source URL, a short exact phrase and a few neighboring words to three references. Have a colleague locate the passages in a copy whose headings have moved. **Estimate:** 15–20 minutes, $0. **Success:** all three resolve uniquely in under a minute each. If the quoted wording changes, flag the reference for rereading. [W3C recommendation, Feb 23, 2017, §4.2.4](https://www.w3.org/TR/2017/REC-annotation-model-20170223/#text-quote-selector)

## 5. Pair two jobs before assigning either one — Operations planning / allocation analysis

Google’s assignment example minimizes total cost across feasible pairings. Consider two available reviewers and two independent jobs. Reviewer A needs one or two hours respectively, reviewer B needs two or nine. Giving A the first job commits ten hours of effort. Swapping assignments takes four. Those numbers are illustrative.

**Try it.** For one upcoming pair of reviews, draw the four cells on paper. Rule out ineligible pairings first, then compare total effort. **Estimate:** 20 minutes, $0. **Success:** the planner can name the better feasible pairing and say whether a deadline or an uncertain estimate reverses it. [Google OR-Tools worked example, updated Mar 18, 2026](https://developers.google.com/optimization/assignment/linear_assignment)

## 6. Give a backup analyst a checklist they can actually use — Technical leadership / handoff rehearsal

Degani and Wiener’s May 1990 NASA report distinguishes a list that guides each action from one that verifies a completed routine. The distinction is worth borrowing for a recurring data handoff: “select reporting period” helps someone perform the task, while “read the period on the exported file” can catch a stale export.

**Try it.** Rehearse one routine report with a backup analyst using a synthetic prior-period file. Move the necessary actions into order and keep one independent check on the output. **Estimate:** 30–45 minutes, $0, with the author and backup. **Success:** the backup catches the stale file and completes the handoff without prompting. [NASA contractor report, May 1990, §3.1.4](https://ntrs.nasa.gov/api/citations/19910017830/downloads/19910017830.pdf)

**Diversity and limits.** Six domains, spanning simulation, measurement review, an existing-tool trial, workflow design, allocation analysis and a handoff rehearsal. All six can start without building an app. The November 20–December 19 window yielded 29 briefs (no November 20 file), plus 17 earlier Scout proposals for comparison. The previous top pick concerned semantic modeling. Only the December 18 browser package is a new release here. The other five adapt established sources. Company systems, access and local benefits remain unverified.

---

## Source ledger

Accessed December 20, 2026. Relevant sections inspected. No podcast, company connector, paid database or internal dataset used.

| Key | Publisher and date | URL | Access and evidence |
| --- | --- | --- | --- |
| A | Grafana, living documentation, undated | https://grafana.com/docs/k6/latest/using-k6/scenarios/concepts/open-vs-closed/ | Open and closed workload explanations inspected. |
| B | k6, July 14, 2020 | https://community.grafana.com/t/k6-v0-27-0-is-out/95979 | Release announcement dates the execution engine and scenarios. |
| C | NIST/SEMATECH, undated section | https://itl.nist.gov/div898/handbook/mpc/section4/mpc451.htm | Read full section on resolution, specifications and reference artifacts. |
| D | NIST, June 15, 2002 | https://www.nist.gov/news-events/news/2002/06/new-e-handbook-statistical-methods-available-online-nist | Publication announcement dates handbook, not individual section. |
| E | Simon Willison, December 18, 2026 | https://simonwillison.net/2026/Dec/18/ijson-pyodide/ | Maintainer announcement and linked release tag 3.6.0.post1 inspected. Runtime compatibility and memory savings untested. |
| F | ICRAR, living README, undated | https://github.com/ICRAR/ijson | Iterative file-like input and item iteration inspected. |
| G | W3C, February 23, 2017 | https://www.w3.org/TR/2017/REC-annotation-model-20170223/#text-quote-selector | Recommendation §4.2.4, exact/prefix/suffix semantics. |
| H | Google OR-Tools, updated March 18, 2026 | https://developers.google.com/optimization/assignment/linear_assignment | Cost matrix, feasibility and total-cost objective inspected. |
| I | Degani and Wiener, May 1990 | https://ntrs.nasa.gov/api/citations/19910017830/downloads/19910017830.pdf | Report methods section inspected. Transfer to data publishing is a proposal. |

## Candidate selection and history

Compared the problem, person, inputs, mechanism and desired result against the available dated briefs, legacy Scout proposals and one another. December 13–19 leads covered kit availability, product usability, inspection-model workload, spend denominators, production cycle time, decision research cost and semantic definitions. This brief leads with reliability. The 15 candidates included the six above and these nine alternatives:

| Alternative | Decision |
| --- | --- |
| Move a public dataset alert subscription to NASA Earthdata (NSIDC transition, Dec 16) | No evidenced dependency for Paul. Nearby catalog retirement and runbook updates already appeared. |
| Try Grafana’s columnar frontend observability backend (Dec 14) | Would need the relevant Grafana Cloud product and a query worth changing. |
| Grafana dashboard editing changes (Dec 9 release) | Prior dashboard undo/redo coverage and weak incremental outcome. |
| Model an observation feed's final timestamp | Too close to Dec 13 on the end of a data feed. |
| Randomized blocks for material batches | Direct October 31 precedent. Stronger new quality question available. |
| Estimate survival under right censoring | November 28 already reproduced a censored life-test curve. |
| Capture a room impulse for a mix | November 28 already tried convolution using an original impulse. |
| Transfer a tempo map with stems | December 7 already used the same interchange mechanism. |
| Conduct an inspector agreement exercise | December 19 already investigated inconsistent labels. |

## Structured suggestion records

| Stable ID | Category / type | Problem and intended user | Mechanism and inputs | Intended result | Sources | Relation to prior work |
| --- | --- | --- | --- | --- | --- | --- |
| NRS-20261220-ARRIVAL | Reliability / simulation | Capacity owner can miss a backlog when completions pace the benchmark | Compare two arrival rules with identical synthetic service times | Size against the relevant arrival-to-completion wait | A, B | Nov 24 addressed spreading retries. Here the independent variable is whether arrivals continue during a stall. |
| NRS-20261220-RESOLUTION | Manufacturing quality / measurement review | Chart consumer may act on changes below instrument capability | Compare decision increment to in-use gauge resolution with metrology owner | Establish which chart movements warrant interpretation | C, D | Dec 16 preserved bounded readings. Nov 17 considered operator and gauge variation. This decision concerns the smallest distinguishable change. |
| NRS-20261220-IJSON | Data engineering / tool trial | Demo author may need excessive browser memory for a large export | Stream local synthetic bytes to ijson in compatible Pyodide and compare counts and peak memory | Decide whether the demo can stay local | E, F | Dec 13 tested code preservation on import. Here the issue is whole-document memory pressure. |
| NRS-20261220-QUOTE | Knowledge retrieval / workflow | Reader loses the exact passage used in a research note | URL, exact phrase and adjacent words tested after headings move | Recover a unique source passage | G | Dec 16 ranked documents by term proximity. This anchors an already identified passage. |
| NRS-20261220-PAIR | Planning / analysis | Planner can spend excessive total effort assigning independent reviews sequentially | Enumerate eligible pairings with four estimates and hard constraints | Choose a feasible pairing with explicit tradeoffs | H | Dec 7 considered schedule rules and Dec 17 tested dependency delays. Here jobs are independent and pairings compete. |
| NRS-20261220-HANDOFF | Technical leadership / rehearsal | Backup analyst can follow instructions and still share a stale report | Rehearse ordered actions plus independent inspection of synthetic output | Catch wrong-period export unaided | I | Dec 6 represented procedures and Dec 13 faded a teaching example. This separates acting from verifying a finished artifact. |
