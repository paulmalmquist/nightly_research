# December 22, 2026 · Nightly research for Paul Malmquist

Start the departmental work-product checklist with one handoff: ask the receiving role to show the artifact it actually used and say what it could do once it had it.

## 1. Build the checklist from three real handoffs — Technical leadership / workflow design

“Reviews supplier issues” describes activity. “A disposition record that lets the receiving inspector release or hold a lot” names an output someone can find and use. In a February 2012 ASQ article, Ford practitioners describe mapping a bounded process, identifying its outputs, then identifying the customer and the customer’s expectations. That sequence fits the checklist Paul needs now.

Pick one department and three recent handoffs. Inside the approved work environment, fill one row per handoff: **producing role | work product | live example | receiving role | next action**. Treat the disposition example above as illustrative. Let the recipients correct the names. **Estimate:** 45 minutes, $0, with access to the examples and recipients. **Success:** all three recipients can identify the item and explain what it enabled. Leave unconfirmed rows open before extending the checklist to another department. [ASQ, February 2012](https://asq.org/quality-resources/articles/developing-sipoc-diagrams?id=6d0b7d9b494c40efbe3319afaa909d6d)

## 2. Count GitLab jobs that ran twice for one push — Engineering productivity / compute-cost audit

GitLab documents a configuration in which pushing to a branch with an open merge request starts both branch and merge-request pipelines. Its support for switching between them dates to 2020. This gives Paul a concrete place to look for avoidable runner time, without initially changing a rule or skipping a test.

Inspect the last 20 pushes to open merge requests in one project. Pair pipelines by source commit and trigger, then compare the jobs, inputs and execution context. Count one copy’s runner minutes only where the owner agrees both copies served the same purpose. **Estimate:** 30–45 minutes, $0 with existing job history. **Success:** a defensible number, including zero, and a list of checks that must still run. Convert minutes to dollars only if the runner’s billing model supports it. [GitLab implementation, 2020](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/38673/commits) · [Current workflow documentation](https://docs.gitlab.com/ci/yaml/workflow/)

## 3. Put the holiday calendar into one promised date — Program planning / schedule walkthrough

Four working days starting Thursday finish Tuesday on an ordinary Monday–Friday calendar, but Sunday on a seven-day calendar. GAO’s December 2015 schedule guide uses this example to show how much a calendar choice can change a finish date while the effort estimate stays fixed. That matters this week wherever two teams hand work across different staffed days.

Take one upcoming handoff. Mark when the producer can finish and the first shift when the recipient can act. Keep effort and dependencies fixed, and use each owner’s actual calendar. **Estimate:** 20 minutes, $0. **Success:** both owners agree on the first usable date and can identify any gap between “complete” and “someone can act.” A matching date is enough reason to stop. [GAO Schedule Assessment Guide, best practice 4](https://www.gao.gov/assets/gao-16-89g.pdf#page=77)

## 4. Try a weekly summary that costs one query — Analytics product design / comparison experiment

A December 22 DuckDB case study describes Ziran ADI computing descriptive statistics in SQL and passing results to a local language model for explanation. The fresh evidence is the architecture write-up. It supplies no measured savings for Paul. The worthwhile question is how much explanation a recurring report actually needs.

Take three synthetic weekly rows. Compute the current value, prior value and largest contributor to the change in SQL. Turn the result into one sentence with a plain template. Give a report reader the sentence and the little table. **Estimate:** 30 minutes, $0 using local SQL. **Success:** the reader can name the direction, magnitude and main contributor unaided. If the reader asks *why* it happened, record the evidence needed for that separate question. [DuckDB engineering case study, December 22, 2026](https://duckdb.org/2026/12/22/ziran-adi-duckdb)

## 5. Look at a calibration point on the way up and down — Test metrology / exploratory analysis

Averaging repeated readings at a reference value can hide a difference that follows the direction of approach. The October 1981 National Bureau of Standards sensor handbook defines hysteresis in terms of the output difference at the same input approached from opposite directions. It gives a test analyst a reason to retain sweep direction when summarizing archived data.

With a metrology partner, take one completed calibration sweep with repeated reference settings and comparable settling conditions. Pair rising and falling readings at each setting, then plot their signed differences. **Estimate:** 45–60 minutes, $0 if the existing record has direction and reference values. **Success:** quantify the largest observed paired difference in engineering units, or identify exactly what prevents the comparison. One sweep can reveal a discrepancy; attributing it to the instrument takes further evidence. [NBS Special Publication 615, October 1981](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nbsspecialpublication615.pdf#page=224)

**Diversity and limits.** Reviewed 30 dated briefs from November 22 through December 21 and 17 legacy Scout proposals. Yesterday led with manufacturing event modeling. Today’s five cover organizational handoffs, CI compute, scheduling, report design and metrology. They span a workflow change, a read-only audit, a walkthrough and two experiments. December 22’s case study is new; the other recommendations apply older methods to current decisions. Internal jobs, artifacts, calendars and measurements were not inspected.

## Source ledger

Accessed December 22, 2026. Related sections inspected, without a podcast or proprietary connector.

| Key | Publication | URL | Evidence inspected |
| --- | --- | --- | --- |
| A | Johnston and Dougherty, February 2012 | https://asq.org/quality-resources/articles/developing-sipoc-diagrams?id=6d0b7d9b494c40efbe3319afaa909d6d | ASQ abstract and citation only. Sequence from bounded process to output to recipient expectation. |
| B | GitLab implementation, 2020 | https://gitlab.com/gitlab-org/gitlab/-/merge_requests/38673/commits | Merged change description and 2020 record. |
| C | GitLab workflow documentation, undated | https://docs.gitlab.com/ci/yaml/workflow/ | Branch/MR duplicate triggers and switching rules. |
| D | GAO-16-89G, December 2015 | https://www.gao.gov/assets/gao-16-89g.pdf#page=77 | Working-calendar example in best practice 4. |
| E | DuckDB, December 22, 2026 | https://duckdb.org/2026/12/22/ziran-adi-duckdb | Architecture section on SQL statistics and local model explanations. Proposed template is an independent experiment. |
| F | NBS SP 615, October 1981 | https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nbsspecialpublication615.pdf#page=224 | Definition of hysteresis and distinction from repeatability. Publication month verified in report bibliographic record. |

## Selection and deduplication

Searched December 19–22, December 15–22 and November 22–December 22 across cloud and CI releases, data engineering publications, manufacturing releases and analytics tools. Compared both Library series with the research archive and the available conversation. The five above survived from 14 candidates. Nine alternatives:

- Correlated-feature importance and intermittent demand smoothing repeated November 15.
- Comparing prediction-interval width and coverage repeated November 10. Hierarchical forecast reconciliation repeated November 7.
- Power BI Performance Analyzer repeated October 25. Aggregate mix reversals repeated October 28.
- GitLab 19.7 AI review levels needed an unverified paid feature and offered a weaker connection to compute cost.
- The durable-goods release calendar supplied no specific procurement decision. Distributed DuckDB needed evidence of a workload bottleneck.
- None of the five needs a new application, an API subscription or public company records.

## Selected records

| ID | Domain / type | Intended user and problem | Mechanism and inputs | Intended result | Sources | Relation to prior work |
| --- | --- | --- | --- | --- | --- | --- |
| NRS-20261222-PRODUCT | Leadership / workflow design | Department lead needs a defensible list of outputs by role | Three completed handoffs, approved artifact references and recipient confirmation | Checklist rows bound to actual work and next action | A | Dec 3 watched request friction. Here the unit is the delivered work product and its recipient. |
| NRS-20261222-PIPE | Engineering productivity / audit | CI owner needs to locate avoidable runner use | Pair push and MR pipelines for one commit and verify equivalent jobs | Estimate avoidable runner minutes with checks preserved | B,C | Dec 4 inspected dbt model selection after a macro change. Here whole pipeline triggers can overlap. |
| NRS-20261222-CALENDAR | Planning / walkthrough | Recipient cannot use a completed task outside staffed time | Overlay two verified work calendars on one handoff | Agree on earliest usable date | D | Dec 17 varied task durations across dependencies. Here effort and dependencies are fixed. |
| NRS-20261222-SENTENCE | Analytics product / experiment | Report reader needs to know what moved without paying for inference | SQL aggregates and a deterministic sentence on synthetic data | Reader identifies magnitude, direction and contributor | E | Dec 16 examined cache-share billing. This removes inference from one narrow explanatory task. |
| NRS-20261222-SWEEP | Test metrology / analysis | Test analyst could average away a directional measurement difference | Pair opposite directions at equal reference settings on an archived sweep | Quantify discrepancy or identify missing direction | F | Dec 20 compared decision increment with instrument resolution. Dec 4 compared two instruments. This compares one instrument against itself. |
