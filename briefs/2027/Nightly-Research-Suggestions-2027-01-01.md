# January 1, 2027 · Nightly research for Paul Malmquist

Paul, before moving short-lived exports into colder storage, price one month of actual file lifetimes against the minimum number of days the provider will bill.

## 1. Price the days after the file disappears — FinOps / cost analysis

Google Cloud’s Archive class, launched January 8, 2020, has a 365-day minimum. Coldline has a 90-day minimum and Nearline has 30. For an object written directly to Archive and permanently deleted on day 30 under ordinary manual class management, the storage comparison is **365 days at the Archive rate versus 30 at the Standard rate**. That is a different calculation from comparing monthly prices. [Current pricing][S1] · [Archive announcement][S2]

Take one completed cohort of temporary exports. In a spreadsheet, price both classes using each object’s size, billable lifetime, actual region and expected reads. Include retrieval and operation charges. Check versioning, soft delete and Autoclass first because they change the calculation. **Estimate: 45–60 minutes, $0** with approved usage metadata. Finish with a dollar difference for that cohort and a decision about whether a lifecycle change deserves further work.

## 2. Show an inspector a flawless part in the wrong place — Manufacturing quality / exploratory exercise

A scratch is visible on the part itself. A pristine spacer in the wrong slot is defective only in relation to the assembly. MVTec’s 2022 LOCO benchmark distinguishes these failure types. The December 27 IAU-Bench preprint pairs reference and inspection images to ask what evidence supports a judgment. [MVTec benchmark][S3] · [IAU-Bench][S4]

Draw a reference tray and three simple variants: a scratched spacer, an empty required slot and a clean spacer moved to the wrong slot. Ask an inspector to document each problem using the fields available today. **Estimate: 30–45 minutes, $0** with synthetic drawings. Success is that a second reader can reconstruct the expected slot and the observed condition in all three cases. The first missing field gives you a concrete improvement before any model trial.

## 3. Follow a half cent through the warehouse — Data architecture / quick compatibility check

When BigQuery writes an exact decimal into a two-decimal column, the column’s rounding rule can change the stored value. In Google’s example, 1.025 becomes 1.02 under half-even and 1.03 under half-away-from-zero. Formatting a downstream report cannot recover the discarded digit. [BigQuery schema guide, updated December 10][S5]

Give a synthetic cost import three values: 1.025, 1.035 and −1.025. Inspect the source decimal, the stored value and the export. Ask the cost owner where rounding belongs, particularly if the unit rate is later multiplied by quantity. **Estimate: 20–30 minutes, negligible sandbox cost.** Finish when the first loss of precision is identified and all three outputs follow the agreed rule.

## 4. Count how many orders can leave complete — Supply operations / metric review

APQC defines separate fill rates for complete order lines and complete orders. Suppose ten orders each contain ten lines. If one line is short on every order, **90% of lines are filled and zero orders are complete**. Put all ten shortages on a single order and the same 90% line rate leaves nine orders complete. [Order-line definition][S6] · [Order definition][S7]

Ask a fulfillment lead to choose one cutoff and ten orders due by then. Using quantities available at that cutoff, calculate both rates and identify the orders a full-order shipping policy would hold. **Estimate: 30–45 minutes, $0** with order IDs, quantities and an agreed partial-shipment policy. Success is a count the lead can reconcile to the hold list, plus a clear choice of which measure belongs in the dispatch conversation.

## 5. Hand off a reproducible example with its history — Engineering productivity / existing-tool trial

A ZIP of source files lets someone run the current example. A Git bundle also lets them inspect the commit that changed its behavior. Git documents how to clone one named branch directly from a bundle. I tested it on a synthetic two-commit repository: the clone had both commits, the same tip and identical file contents. [Git bundle manual, revised December 21][S8]

Try it next time a colleague needs a portable teaching example. In a synthetic repository whose branch is named main, use `git bundle create demo.bundle main`, then `git clone -b main demo.bundle replay`. **Estimate: 10–15 minutes, $0** with Git installed. Finish when the recipient can show the change between the two commits offline. Uncommitted edits and external datasets need separate handling.

## 6. Release a cockpit control while the game is in the background — Creative technology / playtest

Unity’s Input System documents a focus-loss mode that resets affected devices and cancels their active actions. An application can still maintain its own steering or thrust state. That makes switching windows a useful way to test where a held command actually ends. [Unity behavior reference][S9] · [Package history][S10]

In an existing Windows player build, hold a reversible steering input, switch windows, release it, then return without touching the controls. Repeat with a normal in-focus release as the comparison. **Estimate: 15 minutes, $0** with a build and keyboard. Record the installed input package and background setting. Success is neutral steering on return and exactly one response to the next press. A stuck turn gives the developer a short reproduction.

**Coverage and novelty.** Reviewed the 30 dated briefs from December 2–31 and all 17 available legacy Scouts. Thirteen candidates yielded six domains and five kinds of work, including cost analysis, a paper exercise, compatibility checks, metric review and hands-on trials. IAU-Bench is recent preprint evidence. The remaining recommendations apply established methods. Only the Git example was run. No internal data, company connectors or podcasts were accessed.

## Source ledger

All sources checked January 1, 2027. Effort, cost and proposed outcomes are estimates for the exercises.

| ID | Date | Source and access |
| --- | --- | --- |
| S1 | Living pricing schedule, checked 2027-01-01 | [Google Cloud Storage pricing][S1]. Minimum durations, early-deletion exceptions, noncurrent and soft-deleted object treatment inspected. Actual SKU, region, access pattern and agreement determine cost. |
| S2 | 2020-01-08 | [Google Cloud Archive GA][S2]. Used for launch context only. |
| S3 | 2022 paper | [MVTec LOCO AD][S3]. Dataset description, example classes and noncommercial license inspected. Proposed drawings require no dataset download. |
| S4 | Submitted 2026-12-27 | [IAU-Bench preprint][S4]. Abstract and reference/query task description inspected. No benchmark scores reproduced. |
| S5 | Revised 2026-12-10 | [BigQuery schema guide][S5]. Exact-decimal write example and rounding modes inspected. |
| S6, S7 | Undated definitions, checked 2027-01-01 | APQC [line][S6] and [order][S7] definitions read. No paid benchmark data used. |
| S8 | Manual revision 2026-12-21 | [Git bundle][S8]. Offline transfer, named refs and full-bundle clone examples inspected. Local test used a disposable synthetic repository. |
| S9, S10 | Versioned 1.4 documentation, 1.4.2 dated 2022-08-12 | Unity [background behavior][S9] and [changelog][S10]. Historical behavior reference. Discover installed package and player settings before interpreting any result. |

[S1]: https://cloud.google.com/storage/pricing
[S2]: https://cloud.google.com/blog/products/storage-data-transfer/archive-storage-class-for-coldest-data-now-available
[S3]: https://www.mvtec.com/research-teaching/datasets/mvtec-loco-ad
[S4]: https://arxiv.org/abs/2612.43678
[S5]: https://docs.cloud.google.com/bigquery/docs/schemas#rounding_mode
[S6]: https://www.apqc.org/what-we-do/benchmarking/open-standards-benchmarking/measures/order-line-fill-rate
[S7]: https://www.apqc.org/what-we-do/benchmarking/open-standards-benchmarking/measures/order-fill-rate
[S8]: https://git-scm.com/docs/git-bundle
[S9]: https://docs.unity3d.com/ja/Packages/com.unity.inputsystem@1.4/api/UnityEngine.InputSystem.InputSettings.BackgroundBehavior.html
[S10]: https://docs.unity3d.com/ja/Packages/com.unity.inputsystem@1.4/changelog/CHANGELOG.html

## Candidate and history review

Searched December 29–January 1 first, then the preceding week and month across industrial vision, cloud storage, SQL, open-source tools, fulfillment and creative tooling. Read the recent brief contents and Scout descriptions in the latest Library archive. December 31 led with program dependencies. Today's lead addresses storage economics. All six interventions can be tried without building a service.

| Other candidate | Decision |
| --- | --- |
| Evaluate the December 31 UniFlow-IAD model's edits of industrial images | A model benchmark and target-domain access would be a larger commitment than identifying the inspection record's missing information. |
| Introduce distributed DuckDB for large queries | No verified single-machine bottleneck or qualifying workload. |
| Test elapsed durations against a moving wall clock | October 29 used the same injected clock-jump exercise. |
| Use velocity zones to alternate drum articulations | December 19 already selected the two-sample version. |
| Lock storage object retention | Distinct preservation objective, but no applicable retention policy or owner established. |
| Forecast intermittent stock demand to improve service | December 29 already changed how spare-parts forecasts are evaluated. Today's fill-rate exercise measures current fulfillment. |
| Use an incremental Git bundle between two repositories | Useful after recurring transfers are established, but overlaps the portable handoff and adds prerequisite commits. |

## Structured suggestion records

| Stable ID | Domain / type | Problem and user | Inputs and mechanism | Intended result | Sources | Relation to prior work |
| --- | --- | --- | --- | --- | --- | --- |
| NRS-20270101-MINDAYS | FinOps / analysis | Storage owner may price short-lived artifacts at headline monthly rates | Closed cohort, billable lifetime, size, policy, region and reads, replay two class bills | Identify actual cohort cost difference | S1–2 | Dec 25 classified billing months and Dec 29 repriced inference. This models minimum storage days and access charges. |
| NRS-20270101-SLOT | Manufacturing quality / paper exploration | Inspector must describe absent or misplaced valid parts | Reference drawing and three synthetic variants, reconstruct expected and observed placement | Find missing relational context in an inspection record | S3–4 | Dec 28 plotted physical damage density and Dec 31 tracked specimen identity. Here the item can be undamaged. |
| NRS-20270101-HALFCENT | Data architecture / compatibility check | Cost owner needs reproducible stored unit rates | Exact signed decimal fixtures through storage and export, inspect first rounding step | Agree when to round and reproduce all outputs | S5 | Dec 20 concerned instrument resolution and Dec 27 interpreted quote tiers. This tests decimal write semantics. |
| NRS-20270101-FILLED | Supply operations / metric review | Dispatch lead needs count of completely fillable orders | Order-line quantities at cutoff regrouped into whole orders | Reconcile completeness to hold list | S6–7 | Dec 13 found a build-limiting part and Dec 4 compared delivery promises. Here the decision depends on how shortages cluster among orders. |
| NRS-20270101-BUNDLE | Engineering productivity / tool trial | Recipient needs portable example and history | Named branch, full bundle, clone and compare tip/content | Inspect two revisions offline | S8 | Dec 30 verified a distributed Python wheel. This hands off tracked history for comparison. |
| NRS-20270101-FOCUS | Creative technology / playtest | Player returns to potentially latched steering | Focus loss during held action, release outside, return and press again | Determine if control returns to neutral | S9–10 | Dec 23 compared visor control modes and Dec 29 tested voice correction. This tests an interrupted input lifecycle. |
