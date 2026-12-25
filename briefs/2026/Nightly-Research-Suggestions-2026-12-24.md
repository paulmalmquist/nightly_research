# December 24, 2026 · Nightly research for Paul Malmquist

Check whether a parts-availability report treats a one-way substitution as reversible: two part numbers and four test cases can expose a false promise of stock.

## 1. Test a part substitution in both directions — Supply planning / modeling exercise

Suppose B can fill a request for A starting January 1. That statement alone gives a planner no basis for filling a request for B from a bin of A. Oracle’s 2026 release 26D planning guide distinguishes one-way and reciprocal substitution chains and accounts for effective dates. The distinction is useful wherever an availability query groups related part numbers.

Give a planner four synthetic cases: A requested with only B available, then the reverse, each on December 31 and January 1. Compare the report’s answer with the documented rule. **Estimate:** 30 minutes, $0 with a spreadsheet and an owner who can confirm the relationship. **Success:** only the permitted direction on the effective date adds coverage. Any real substitution still depends on the applicable configuration and engineering approval. [Oracle planning guide](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/faurp/how-end-item-substitution-and-supersession-are-performed.html)

## 2. Find the open item a fast completion average hides — Engineering operations / review practice

If nine small requests close in a day and a tenth sits for three weeks, the completed-work average still says one day. The May 2025 Kanban Guide measures the age of unfinished items from their actual start. That gives Paul a way to decide where a few minutes of attention could unblock work already underway.

At one existing review, take the oldest in-progress item from a single class of work. Confirm when work actually started and ask its owner what they are waiting for. **Estimate:** 15 minutes, $0 with reliable status history. **Success:** the review produces one unblock action, a deliberate decision to pause, or a correction to a misleading start date. Keep the result in the existing ticket. [The Kanban Guide](https://kanbanguides.org/the-kanban-guide/2025.5/)

## 3. Stop new invalid rows while repairing the old ones — Data engineering / database rehearsal

PostgreSQL 16 documents a two-stage rollout for a check constraint. Adding it with `NOT VALID` skips the initial historical scan while enforcing the condition on subsequent inserts and updates. A later validation checks the existing rows. That matters when a backlog of old records is delaying a straightforward rule for new data.

In a disposable table, seed one negative duration, add a nonnegative-duration check with `NOT VALID`, then try inserting another negative duration. Validate, repair the seeded row and validate again. **Estimate:** 20 minutes, $0 on local PostgreSQL. **Success:** the new bad insert fails, validation identifies the historical violation, and validation succeeds after repair. Review locks and application write behavior separately before considering a live migration. [PostgreSQL 16 manual](https://www.postgresql.org/docs/16/sql-altertable.html) · [Version released September 14, 2023](https://www.postgresql.org/docs/16/release-16.html)

## 4. Compare the inputs a model actually saw — Applied ML / diagnostic analysis

Two pipelines can have a field with the same name and produce different values for the same prediction. Google’s Rules of ML, updated August 25, 2025, recommends sampling features at serving time so they can be compared with training data. A mismatch can make retraining a costly response to a preprocessing error.

For one model with an approved retained input sample, join 20 prediction IDs and timestamps to their offline feature rows as of prediction time. Start with one feature such as “hours since last observation.” Compare units, null handling and window boundaries for the first mismatch. **Estimate:** 60–90 minutes, $0 incremental with existing extracts. **Success:** explain one reproducible mismatch or establish agreement for that feature and sample. Missing serving inputs are a concrete limitation to report. [Google, rule 29](https://developers.google.com/machine-learning/guides/rules-of-ml/)

## 5. Check which edition supplied one material property — Aerospace materials data / reference review

The December 14 edition of CMH-17 Volume 2 adds six polymer-matrix composite datasets and revises data for a glass-fiber composite. It also retains selected historical data that fall short of current sampling, test-method or documentation requirements. A catalog entry that says only “CMH-17” leaves a materials engineer with a real identification problem.

With a materials owner, choose one reference already in use and see whether its edition, dataset or table identifier, and historical status can be recovered. **Estimate:** 30–45 minutes, $0 if the relevant editions are already licensed. **Success:** the owner can locate the exact source and determine whether the December change warrants a technical review. The public abstract establishes what changed at edition level; it does not establish applicability to any internal material. [SAE publication record, December 14, 2026](https://saemobilus.sae.org/books/composite-materials-handbook-volume-2-2026-edition-r-684)

## 6. Find out why an important sound disappears — Creative technology / profiler check

Unity’s 6000.6 Audio Profiler shows when an active sound becomes virtual because other sounds occupy the available audible voices. That is worth checking before remixing a cue that disappears in a busy scene.

Replay one crowded moment in a profiled Windows player build using its existing sounds. Inspect the cue’s **Virtual** and **Muted** fields at the frame where it vanishes. **Estimate:** 20–30 minutes, $0 with a development build and matching profiler. **Success:** distinguish a voice-limit interruption from a cue that remains active and audible to the engine but is masked in the mix. Only the former points first to source priority or competing voices. [Unity 6000.6 manual, undated](https://docs.unity.com/en-us/engine/6000.6/manual/audio/profiler)

**Diversity and limits.** Reviewed the 30 dated briefs from November 24 through December 23 and 17 earlier Scout proposals. Yesterday led with search retrieval. Today covers supply planning, work review, database migration, model inputs, materials provenance and game audio. The handbook is a new edition; the other five recommendations use established methods. I inspected public documentation and the handbook abstract. Company data, licensed tables and player builds were unavailable for testing.

## Source ledger

Sources accessed December 24, 2026. Estimates and local actions are proposals.

| Key | Date or version | Source | Access and evidence |
| --- | --- | --- | --- |
| A | Oracle 26D, 2026, page undated | https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26d/faurp/how-end-item-substitution-and-supersession-are-performed.html | Read one-way/reciprocal chain and effective-date descriptions. Oracle use is not assumed. |
| B | May 2025 | https://kanbanguides.org/the-kanban-guide/2025.5/ | Definitions of start, finish, age and service-level expectation. |
| C | PostgreSQL 16, released 2023-09-14 | https://www.postgresql.org/docs/16/sql-altertable.html and https://www.postgresql.org/docs/16/release-16.html | Check enforcement, historical validation and version date. |
| D | Updated 2025-08-25 | https://developers.google.com/machine-learning/guides/rules-of-ml/ | Rule 29 on sampling serving inputs for comparison. |
| E | 2026-12-14 | https://saemobilus.sae.org/books/composite-materials-handbook-volume-2-2026-edition-r-684 | Publisher abstract and date. Full tables not accessed. |
| F | Unity 6000.6, page undated | https://docs.unity.com/en-us/engine/6000.6/manual/audio/profiler | Detailed view descriptions for Muted and Virtual. |

## Candidate selection and history

Searched December 21–24, December 17–24 and November 24–December 24. Checked the two Library series and their archived contents. Compared 14 candidates by problem, user, input, mechanism and intended decision. Set aside eight: Dec 24 public SQLite sharing offered no compelling public-sharing need; the BigQuery pipeline hub repeated earlier runbook navigation; a timezone database refresh lacked a newly applicable rule; time-weighted telemetry means repeated Nov 8; Git range-diff repeated earlier rereview proposals; BOM cycle detection would crowd the parts-modeling lead; schedule risk correlation needed joint risk inputs and was close to recent planning simulations; pagination tie-breaking duplicated too much of yesterday’s ordering discussion. The selected six can use existing tools. Prior seven leads covered research prioritization, semantic modeling, benchmark timing, event identity, departmental outputs, retrieval and manufacturing process time (Dec 17–23).

## Selected records

| Stable ID | Category / type | User and problem | Mechanism and inputs | Intended result | Source | Relation to prior work |
| --- | --- | --- | --- | --- | --- | --- |
| NRS-20261224-SUB | Supply planning / modeling | Planner can promise stock that cannot cover demand | Four synthetic combinations of date and direction for a confirmed one-way substitution | Expose false stock coverage | A | Dec 13 identified the limiting part and Dec 19 explored pooled stock. Here eligibility depends on substitution direction. |
| NRS-20261224-AGE | Engineering operations / workflow | Stalled open work is invisible in completion averages | Inspect oldest started, unfinished item in a comparable class with owner | Unblock, pause or correct recorded start | B | Nov 30 related WIP to aggregate throughput. This selects an individual unfinished case. |
| NRS-20261224-VALIDATE | Data engineering / rehearsal | Dirty history delays enforcing a new invariant | Stage a check constraint on synthetic history, reject a new violation, repair then validate | Establish safe separation of new-write enforcement and historical repair | C | Nov 27 bounded migration lock waits. This concerns constraint validity and writer behavior. |
| NRS-20261224-SKEW | Applied ML / analysis | Offline feature may differ from the value served | Match retained input to time-aligned offline feature, inspect mismatch | Identify concrete preprocessing discrepancy | D | Dec 15 replayed a forecast with vintage data. This compares actual serving and training transformations at a shared cutoff. |
| NRS-20261224-CMH | Aerospace materials / reference review | Material-property consumer cannot identify data edition or standing | Compare existing citation and dataset identifier with current publication record and licensed editions | Identify a specific review need | E | Dec 8 traced dimensional output to probe points. This concerns a revised external handbook and historical-data status. |
| NRS-20261224-VOICE | Creative technology / profiler check | Game audio designer loses a cue in a busy scene | Inspect virtual/muted state at disappearance in a profiled build | Separate voice scarcity from a mix problem | F | Dec 21 deliberately choked percussion in a DAW. Here the player runtime may be suspending a sound unintentionally. |
