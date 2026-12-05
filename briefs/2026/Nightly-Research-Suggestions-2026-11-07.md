**November 7, 2026** — The strongest practical move is to split one mixed-purpose merge request before rewriting it, so the reviewer has one decision to make and you can defend it in your own words.

1. **Split the decision before editing the prose**  
   *Technical leadership · workflow change*

   Your feedback on AI-written merge requests suggests a useful test: can you personally explain and defend everything the reviewer is being asked to approve? Google’s established *Small CLs* guide recommends one self-contained change. For your next draft, mark each hunk as mechanical cleanup, behavior change, or unrelated work. Keep the behavior change with its tests; separate cleanup only if each change stands on its own. Then write the opening sentence yourself: what changes for the user, and why? [Google Engineering Practices, Small CLs](https://github.com/google/eng-practices/blob/master/review/developer/small-cls.md)

   **Estimate:** 20–30 minutes; no purchase. Try it on one mixed draft. Success: a colleague can name the decision and its evidence after one read, and you can explain it without reopening the generated narrative.

2. **Try an ambiguous save request before changing JSON libraries**  
   *Storage/API engineering · compatibility experiment*

   The Go team’s November 4 article explains a consequential default: the original JSON package accepts duplicate member names; v2 rejects them by default. The article is new; v2 itself shipped in Go 1.27. For a Strongbox mock app, send raw synthetic JSON containing two different values for the same field, then send a valid control. Use raw bytes because constructing an ordinary object can erase the duplicate before the request leaves the client. [Go team, A new Go API for JSON](https://go.dev/blog/jsonv2)

   **Estimate:** 45–60 minutes; local Go service and mock client. Record the HTTP response and read the record back. Success: one documented interpretation across the boundary, preferably rejection with no state change for ambiguous writes. Discover current behavior first; no defect or package migration is presumed.

3. **Keep “no indication” distinct from “no flaw”**  
   *Manufacturing quality · data-model exercise*

   NASA’s September 2022 inspection guide and August 2023 standard describe probability of detection relative to flaw size and confidence. A clean inspection result alone cannot tell an analyst how many defects were missed. For one synthetic set of reference specimens, put the independently known flaw size, inspection method and observed indication in separate fields. Include a known flaw with no indication and a production-like record whose true condition is unknown. [NASA, NDE probability-of-detection study guide](https://ntrs.nasa.gov/citations/20220013822) · [NASA-STD-5009C](https://standards.nasa.gov/sites/default/files/standards/NASA/C/0/2023-08-03-NASA-STD-5009C-Approved.pdf)

   **Estimate:** 90 minutes in a spreadsheet with a Quality partner; no software spend. Success: answer “how many known flaws were missed?” on the reference set while correctly declining to calculate that rate for records without ground truth. This exercise does not qualify a method.

4. **Make a staffing forecast add up across teams**  
   *Planning · retrospective analysis*

   Forecasts made independently for teams and the whole operation can disagree even when every historical total is correct. Hyndman and Athanasopoulos’s 2021 forecasting text shows a simple alternative: forecast the components and sum them. For a planning example, use weekly inspection labor-hours across three mutually exclusive groups. Compare a forecast made directly for the total with the sum of group forecasts over several historical cutoffs. [Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3e](https://otexts.com/fpp3/hierarchical-forecasting.html)

   **Estimate:** 2–3 hours with approved history or a synthetic worksheet; no new service. Success: report both the hours by which the plans disagree and each total’s held-out error. A plan that adds up can still forecast poorly. Confirm shared work is counted once.

5. **Find one text task small enough to run locally**  
   *Applied ML · exploratory benchmark*

   For your question about training a model versus sending work to Claude, start with a fixed-label task such as routing issue titles. Joulin and colleagues’ April 2017 fastText paper found a lightweight classifier competitive on several benchmarks. That makes it a useful comparison, without implying it understands engineering prose. Use public issues with three stable routing labels; remove label prefixes and near-duplicates before setting aside a later test period. Compare a keyword rule with a CPU-trained classifier. [Joulin et al., Bag of Tricks for Efficient Text Classification](https://aclanthology.org/E17-2068/)

   **Estimate:** Half a day if several hundred labeled examples exist; local compute, no paid inference required. Success: show per-label recall, macro-F1, latency and five disagreements. Keep the rule if the classifier’s gain is too small to justify maintaining it.

6. **Let the dragon leave the score mid-phrase**  
   *Creative technology · existing-tool prototype*

   For Dad’s barrel roll into the tunnel, try letting the music change character the instant he leaves the dragon without restarting the phrase. Live 11’s established Legato launch mode lets a new clip inherit the playing position of the previous clip on the same track. Make two equal-length versions of one original four-bar phrase: full ensemble in flight, stripped-down synth in the tunnel. Compare a next-bar launch with a Legato switch using short launch quantization. [Ableton, Live 11 manual: Launching Clips](https://www.ableton.com/en/live-manual/11/launching-clips/)

   **Estimate:** 30–45 minutes with existing Live access; no Unity integration needed. Trigger both versions on three different beats. Success: the departure feels responsive, the pulse survives, and the new arrangement makes the smaller space audible.

History and coverage: searched October 8–November 6 and read proposal sections in all 24 dated briefs found across both filename families (October 8–31). Neither Library nor conversation search surfaced the November 1–6 nightly briefs, so novelty and top-pick rotation for those six days remain unverified. Six domains; workflow change, experiments, modeling, analysis and music configuration. No app build or agent-control feature. Go’s November 4 article is the fresh source; the other five apply established methods. No internal implementation or performance result was verified.

---

## Source ledger
1. [Google Engineering Practices, Small CLs](https://github.com/google/eng-practices/blob/master/review/developer/small-cls.md) — undated; checked Nov 7. Guide sections inspected.
2. [Go team, A new Go API for JSON](https://go.dev/blog/jsonv2) — Nov 4, 2026. Release context, duplicate names and compatibility options inspected.
3. [NASA, NDE probability-of-detection study guide](https://ntrs.nasa.gov/citations/20220013822) — Sep 1, 2022. Public record, abstract and publication metadata; not full study manual.
4. [NASA-STD-5009C](https://standards.nasa.gov/sites/default/files/standards/NASA/C/0/2023-08-03-NASA-STD-5009C-Approved.pdf) — Aug 3, 2023. Indexed definition excerpt; no claim of applicability to a particular program.
5. [Hyndman & Athanasopoulos, Forecasting: Principles and Practice, 3e](https://otexts.com/fpp3/hierarchical-forecasting.html) — 2021 edition; online chapter checked Nov 7. Bottom-up method and held-out example inspected.
6. [Joulin et al., Bag of Tricks for Efficient Text Classification](https://aclanthology.org/E17-2068/) — April 2017. Publisher abstract and bibliographic record; no independently reproduced benchmark.
7. [Ableton, Live 11 manual: Launching Clips](https://www.ableton.com/en/live-manual/11/launching-clips/) — undated; checked Nov 7. Launch quantization and Legato sections inspected.

## Selection record
[
  {
    "id": "NRS-2026-11-07-MR-SCOPE",
    "category_type": "Technical leadership · workflow change",
    "problem": "mixed review decisions",
    "inputs": "draft diff",
    "mechanism": "partition by independent behavior",
    "user_outcome": "author/reviewer: independently defensible change",
    "relation": "Oct24 measured AI review time; here the author changes the submitted diff.",
    "sources": [
      1
    ]
  },
  {
    "id": "NRS-2026-11-07-JSON-NAMES",
    "category_type": "Storage/API engineering · compatibility experiment",
    "problem": "ambiguous wire input",
    "inputs": "raw duplicate member plus valid control",
    "mechanism": "send raw requests and read back",
    "user_outcome": "API owner: explicit parse and mutation behavior",
    "relation": "Distinct from nullable warehouse merge keys and storage retries; tests parsing one request.",
    "sources": [
      2
    ]
  },
  {
    "id": "NRS-2026-11-07-NDE-TRUTH",
    "category_type": "Manufacturing quality · data-model exercise",
    "problem": "inspection negatives mistaken for truth",
    "inputs": "reference specimens plus unknown production truth",
    "mechanism": "separate observations from known defect size",
    "user_outcome": "Quality analyst: honest detection denominator",
    "relation": "Oct29 bounded defect prevalence; this concerns inspection sensitivity conditional on a known flaw.",
    "sources": [
      3,
      4
    ]
  },
  {
    "id": "NRS-2026-11-07-FORECAST-SUM",
    "category_type": "Planning · retrospective analysis",
    "problem": "disagreeing forward staffing totals",
    "inputs": "weekly mutually exclusive group hours",
    "mechanism": "bottom-up vs direct aggregate backtest",
    "user_outcome": "planner: coherent totals and quantified error",
    "relation": "Oct14 complete-order fill and Oct27 WIP address different decisions.",
    "sources": [
      5
    ]
  },
  {
    "id": "NRS-2026-11-07-LOCAL-ROUTING",
    "category_type": "Applied ML · exploratory benchmark",
    "problem": "unnecessary inference for fixed labels",
    "inputs": "public labeled issue titles",
    "mechanism": "train shallow supervised classifier vs rules",
    "user_outcome": "ML owner: cheapest adequate routing method",
    "relation": "Oct13 themes and Oct30 alert burden did not compare local supervised routing against rules.",
    "sources": [
      6
    ]
  },
  {
    "id": "NRS-2026-11-07-TUNNEL-LEGATO",
    "category_type": "Creative technology · existing-tool prototype",
    "problem": "music restart exposes gameplay seam",
    "inputs": "two original aligned clips and variable trigger beat",
    "mechanism": "inherit clip position during timbre change",
    "user_outcome": "composer: responsive phase-continuous soundtrack",
    "relation": "Distinct from groove extraction, asset optimization, intensity macro and scene color.",
    "sources": [
      7
    ]
  }
]

## Candidate and rotation notes
12 leads screened: six selected above. Deferred independent API default-version tests (less concrete than duplicate-name fixture); Go patch inventory (release timing alone does not establish an affected binary); NESC four-lab hydrazine comparison (near Oct15 measurement reproducibility); NESC backup reentry simulation (close to integrated sequence and common-mode studies); another catalog of NASA lessons (source collection without a decision); and a second Power BI consolidation proposal (already active Nov6). Nearby storage review and follow-up instructions checked for duplicate JSON member coverage; these are not evidence of current code behavior. No Nov7 file surfaced. Search covered recent aerospace, cloud, and Go material before consulting older method references. Latest available prior top: Oct31 result extraction. Missing days preclude a full seven-brief rotation check.

