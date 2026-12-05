# December 2, 2026 · Paul Malmquist’s research brief

Paul, the strongest opportunity is to explain a change in AI cost per completed task by holding the workload mix steady. One spreadsheet can tell you whether to investigate unit costs or a shift toward harder work.

### 1. Price the same basket of work twice — FinOps / retrospective analysis

AWS’s December 1 release breaks AI spend down by model, service and user. A different question for a product owner is “What did the same work cost us?” Suppose 90 lookups at $1 and 10 investigations at $10 averaged $1.90 per completion. Next month, each kind gets 20% cheaper, but 90 of the 100 tasks are now investigations. The average rises to **$7.28**. At the original mix, it falls to **$1.52**. The numbers are synthetic. Bickel and colleagues documented the underlying aggregation problem in 1975. [AWS, Dec 1, 2026](https://aws.amazon.com/about-aws/whats-new/2026/12/ai-cost-governance/) · [Bickel et al., Feb 7, 1975](https://faculty.ucmerced.edu/jvevea/classes/Spark/readings/Bickel-Berkeley.pdf)

Try two comparable periods with stable definitions of a completion and two recognizable work types. Reconcile their costs and show unassigned spend separately. **Estimate:** 60–90 minutes, $0 incremental with an approved export. Success is explaining the change in dollars per completion and showing how much spend the calculation covers. No AWS account is needed.

### 2. Ask what is still physically true at shift change — Aerospace operations / handoff exercise

In NASA’s April 2021 *CALLBACK*, a mechanic reported that an oil-draining task was signed off, its log page was closed, and the engines were later run without oil. The work history could be accurate while the equipment’s present condition was easy to miss. This is a voluntary report and an instructive scenario for anyone designing operations records. [NASA ASRS, Apr 2021](https://asrs.arc.nasa.gov/publications/callback/cb_495.html)

On paper, hand a colleague a fictional shift record in which a fixture was disconnected for cleaning and cleaning is complete. Ask what is still disconnected, who owns restoration, and what confirms it. **Estimate:** 25 minutes, $0, with one willing reviewer. Success is that the next reader can answer all three from the handoff alone. Use the exercise to learn which wording helped.

### 3. Give a spreadsheet import two copies of the same date — Data engineering / quick compatibility check

Excel can store July 5, 2011 as **40729** or **39267**, depending on the workbook’s date system. A parser that assumes a single origin can shift a supplier milestone by 1,462 days while returning a perfectly valid date. This older compatibility detail earns a check anywhere original workbooks still enter planning. [Microsoft Support, undated](https://support.microsoft.com/en-us/excel/date-systems-in-excel)

Make one synthetic workbook per date system. Send both through the ordinary development import and inspect the resulting calendar dates. **Estimate:** 20–30 minutes, $0 with Excel and an existing import. Success is two July 5 results or an explicit rejection of an unsupported workbook. If the route only accepts CSV, first establish where workbook conversion occurs.

### 4. Let the database arbitrate a double booking — Database architecture / existing-tool experiment

PostgreSQL 16 documents an exclusion constraint that combines a resource ID with an overlapping time range. It gives an internal booking tool a way to protect one bench slot even when two people submit simultaneously. [PostgreSQL 16 manual, §8.17.10, undated](https://www.postgresql.org/docs/16/rangetypes.html#RANGETYPES-CONSTRAINT)

In a disposable database with the documented btree_gist extension, try two sessions booking the same bench for overlapping times. Use nonempty, non-null intervals with an inclusive start and exclusive end. **Estimate:** 45–60 minutes, $0 locally. Success means only one conflicting booking commits, adjacent bookings both commit, and a different bench can use the same time. Relevance depends on finding an actual transactional booking use case.

### 5. Find where one materials model stops fitting — Materials research / exploratory reading

A December 2 NIST feature revisits a September 14 paper on a polymer whose simulated behavior changed with the rate of disturbance. Deformation dominated at slower rates and inertia at faster ones. That gives Paul a concrete teaching example for a test-data question: when would fitting one trend across an entire sweep conceal a change in physics? [NIST, Dec 2, 2026](https://www.nist.gov/news-events/news/2026/12/nists-nanoscale-simulations-could-help-manufacturers-develop-stronger) · [Bowman et al., online Sep 14, 2026, abstract](https://pubmed.ncbi.nlm.nih.gov/42758493/)

Sketch the two regimes from the abstract, label the wave the authors associate with the crossover, and write one observation that would distinguish the regimes in a different material. **Estimate:** 30–45 minutes, $0. Success is a sketch that distinguishes the published result from the proposed measurement. Transfer to another material is an open question.

### 6. Borrow a drummer’s timing for a bass line — Creative technology / listening experiment

Ableton Live 11 can extract timing and volume from an audio clip and apply its groove to MIDI. Take two bars of your own playing and apply the timing to a duplicate bass clip. Set groove velocity and randomization to zero, keep the synth and levels fixed, and alternate the two versions against the drums. [Ableton Live 11 manual, §13, undated](https://www.ableton.com/en/live-manual/11/using-grooves/)

**Estimate:** 15–20 minutes, $0 with an edition that supports extraction. Live 11 Intro and Lite can apply factory grooves but cannot extract your performance. Success is being able to point to a beat where the bass sits differently against the drums and choosing which take to keep.

**Diversity and coverage.** Six picks span cost, aerospace handoffs, ingestion, transactional design, materials and music. All reuse existing tools or methods. I compared 23 dated briefs available for November 2–December 1 and searched both series. No Scout entry fell inside the window. No briefs surfaced for November 2–6 or 19–20. Yesterday’s lead was Git. The fresh publications are the AWS release and NIST feature. The remaining evidence is older research or undated documentation. I inspected public source sections and abstracts. No internal access, tool editions or outcomes were verified.

---

## Source ledger

All access checks were on 2026-12-02 in America/New_York. S1 and S6 are current announcements. All proposed exercises, effort estimates and success checks are editorial suggestions.

| ID | Date | Source and access |
|---|---|---|
| S1 | 2026-12-01 | [AWS announcement](https://aws.amazon.com/about-aws/whats-new/2026/12/ai-cost-governance/) · release text and breakdown dimensions inspected. |
| S2 | 1975-02-07 | [Bickel, Hammel and O’Connell, Science](https://faculty.ucmerced.edu/jvevea/classes/Spark/readings/Bickel-Berkeley.pdf) · primary paper PDF, pooling discussion inspected. AI example is original arithmetic. |
| S3 | 2021-04 | [NASA CALLBACK 495](https://asrs.arc.nasa.gov/publications/callback/cb_495.html) · mechanic’s first-person account inspected. [ASRS database notes](https://asrs.arc.nasa.gov/search/database.html) · voluntary reporting limitations. |
| S4 | Undated | [Microsoft Support](https://support.microsoft.com/en-us/excel/date-systems-in-excel) · examples and workbook settings inspected. Actual importer behavior is unknown. |
| S5 | Undated, version 16 | [PostgreSQL range types](https://www.postgresql.org/docs/16/rangetypes.html#RANGETYPES-CONSTRAINT) · range bounds and reservation exclusion example inspected. |
| S6 | 2026-12-02 | [NIST feature](https://www.nist.gov/news-events/news/2026/12/nists-nanoscale-simulations-could-help-manufacturers-develop-stronger) · institutional account and original publication date inspected. |
| S7 | 2026-09-14 online | [Authors’ abstract](https://pubmed.ncbi.nlm.nih.gov/42758493/), [paper DOI](https://doi.org/10.1039/D6SM00689B) · abstract inspected, full paper not reviewed. |
| S8 | Undated, Live 11 | [Ableton manual](https://www.ableton.com/en/live-manual/11/using-grooves/) · extraction, parameters and edition restrictions inspected. |

## Selection and history

Discovery covered current cloud releases, aerospace reporting, materials science, database constraints, spreadsheet interoperability and music production. The two announcements inside 72 hours contributed different things: a timely cost question and a new account of an older paper. Other candidates considered included switching on AWS AI budgets (unknown AWS footprint), Bedrock fleet cost monitoring (similar cost question and unverified integration), database branching (no identified branching need), moving to higher-memory or storage-oriented EC2 instances (two separate options, both without a workload baseline), a Drive-to-BigQuery pilot (December 1 already), and another reservation scheduling optimization (November 23 already). No podcast transcript was used. The candidates were screened for an identifiable user, available inputs, distinct mechanism, checkable result, and incremental cost.

Review window: 2026-11-02 through 2026-12-01 inclusive. Available dated content covered Nov 7–18, Nov 21–30 and Dec 1. The seven most recent leads concerned part exposure, asymmetric shortage costs, decimal precision, censored lifetime data, lot genealogy, throughput arithmetic and reusable Git resolutions. The supplied list of repeated Scout proposals was also checked. No selected item introduces an agent or a governance workflow.

## Structured suggestion records

| Stable ID | Category / type | Problem and intended user | Inputs and mechanism | Intended result | Sources | Relation to prior work |
|---|---|---|---|---|---|---|
| PM-20261202-01 | FinOps / retrospective analysis | Product owner needs to explain changing cost per completion | Two periods of counts and attributed costs by task class; reweight later rates to earlier mix | Quantify within-class cost change and mix effect, with coverage | S1, S2 | Nov 17 attributed warehouse spend, Nov 18 regrouped rates, Nov 21 forecast demand and Nov 26 allocated shared cost. Here the deliverable is a retrospective two-effect decomposition. |
| PM-20261202-02 | Aerospace operations / workflow exercise | Incoming shift needs to know a temporary physical condition still exists | Completed cleaning and disconnected fixture; try a handoff identifying condition, restoration owner and confirmation | Reader can reconstruct what remains open | S3 | Nov 14 tracked milestone history and Nov 16 measured handoff completeness. This exercises a physical condition that outlives signed work. |
| PM-20261202-03 | Data engineering / compatibility check | Ingestion owner needs to preserve calendar dates across workbook origins | Two synthetic workbooks; import a known date through the same path | Same calendar day or explicit unsupported-file result | S4 | Nov 17 distinguished date roles and Nov 27 tested decimal precision. This checks the interpretation of an encoded date in its source container. |
| PM-20261202-04 | Database architecture / tool experiment | Booking-product engineer needs simultaneous reservations to remain consistent | Two sessions, resource keys and nonempty time ranges; apply database exclusion | Correct outcomes for collision, adjacency and different resources | S5 | Nov 23 optimized a schedule and Nov 27 bounded migration waits. This enforces admission of a single reservation under concurrency. |
| PM-20261202-05 | Materials research / exploratory reading | Test-data architect wants to recognize a change in governing behavior | Abstract and NIST account; sketch regimes against disturbance rate and distinguish an open measurement | Explain why a single trend may obscure a crossover | S6, S7 | Nov 11 separated measured torque and inferred load, Nov 12 reconstructed deflection measurements and Nov 27 examined factor interactions. This asks where the physical regime changes along one axis. |
| PM-20261202-06 | Creative technology / listening experiment | Producer wants bass phrasing to share a drummer’s timing | Own two-bar audio and MIDI; extract groove and compare timing at fixed velocity | Choose a take and identify the beat responsible | S8 | Nov 25 grouped tracks to correct drift and Nov 30 used drums as a sidechain trigger. This transfers rhythmic offsets to a separately played part. |
