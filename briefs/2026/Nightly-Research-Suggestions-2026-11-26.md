**November 26, 2026 — America/New_York.** The strongest practical opportunity is to make the cost of being short explicit before using an average-demand forecast to choose a one-time purchase quantity.

**1. Price “too few” and “too many” separately — Planning / analysis**

MIT’s **Fall 2014** newsvendor lesson models a single ordering decision made before uncertain demand, with different costs for shortage and excess. The useful insight for Paul’s finance-to-manufacturing bridge: the best quantity need not equal average demand. This is older-method synthesis, not new research. [MIT lesson](https://ocw.mit.edu/courses/15-772j-d-lab-supply-chains-fall-2014/6952be57b43aa185119c6f114908bcc5_MIT15_772JF14_Newsboy.pdf).

**Next:** Use a hypothetical, noncritical campaign consumable with one purchase opportunity. List possible demand levels and probabilities, then calculate expected shortage and excess cost for each order quantity. Illustratively, a $100 marginal shortage cost and $25 excess cost imply an 80th-percentile target under the model’s assumptions.

**Estimate:** 60–90 minutes, existing spreadsheet, $0. **Success:** Show how the chosen quantity changes when either cost changes, and reproduce it by enumerating expected costs. Replenishment opportunities, reusable leftovers and nonlinear schedule consequences can invalidate this simple model; a planner must establish applicability.

**2. Decide whether a shared cost is attributed or allocated — Data architecture / modeling experiment**

Kimball’s **May 14, 2014** bridge-table guidance warns that one fact connected to several dimension members can be overcounted unless allocation weights are used. This matters for Paul’s Kimball conventions when a work item supports multiple programs or teams. [Kimball design tip](https://www.kimballgroup.com/2014/05/design-tip-166-potential-bridge-table-detours/).

**Next:** Give one synthetic $100 work item two program links. Demonstrate two legitimate questions: “Which programs were involved?” can show $100 against each, whereas “How is the $100 distributed?” needs an agreed allocation—say $60/$40. Label these as separate measures rather than silently dividing equally.

**Estimate:** One hour, local SQL or spreadsheet. **Success:** Allocated amounts reconcile to $100, involvement remains visible, and an unknown allocation stays unknown. The dependency is a business-approved allocation rule; the bridge itself cannot supply one.

**3. Let short panels shrink without letting long tables take over — Analytics product / quick configuration win**

Grafana’s **November 19** public preview adds Auto fit for table and text panels in an auto-grid layout, with minimum/maximum heights and per-panel overrides. Self-managed support is listed for **13.4.0**. [Official release](https://grafana.com/whats-new/2026-11-19-auto-fit-dashboard-panels-to-their-content/).

**Next:** In a development copy of one suitable dashboard, try the `grafana.dashboardsAutoHeightPanels` toggle, a short text panel and tables containing zero, five and fifty rows. Set an explicit maximum height and compare the scrolling experience at a fixed viewport.

**Estimate:** 30 minutes if compatible access already exists; no new service. **Success:** Less empty space for short content, with long tables still navigable and empty states readable. Preview availability and permission to enable it need checking. Avoid a platform upgrade solely for this experiment.

**4. Ask whether two sensors share a frequency-specific pattern — Test telemetry / exploratory method**

SciPy’s established `signal.coherence` estimates magnitude-squared coherence using Welch’s method. Unlike a single-channel spectrum, it compares two signals across frequency. The current manual is undated and cites Welch’s **1967** method. [SciPy reference](https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.coherence.html).

**Next:** Follow the documentation’s synthetic filtered-noise example, then compare it with an independent-noise control. Keep sample rate, record length and segmentation fixed; repeat with another segment length and random seed. Only afterward consider approved paired measurements.

**Estimate:** 90 minutes, local Python, no API spend. **Success:** Distinguish the deliberately shared component from the control and explain sensitivity to estimation settings. Real channels need synchronized sampling and suitable analysis windows. Coherence does not establish causal direction or identify a faulty component.

**5. Remove one recurring task before automating it — Technical leadership / workflow simplification**

Google’s **2016 SRE book** distinguishes toil from useful engineering work: recurring operational effort that leaves no lasting improvement and grows with service demand. It explicitly includes work whose need can be designed away. That gives the FDE program a useful alternative to another app or agent. [Google SRE chapter](https://sre.google/sre-book/eliminating-toil/).

**Next:** Review ten recent recurring support actions with their owner. Pick one redundant export, manual copy or routine rerun, if present. Check who still consumes the result and whether an existing capability can eliminate the step. Keep judgment-intensive work separate.

**Estimate:** One hour to investigate; change effort depends on the finding. **Success:** Retire one unnecessary step and verify over two weeks that its consumer still gets the needed outcome. Count hands-on minutes actually avoided, not merely script executions. No internal task is presumed unnecessary.

**Diversity and limits:** Five domains; planning analysis, data modeling, configuration, signal experimentation and workflow simplification. No new app or agent-control layer. Twelve candidates screened; five stronger choices retained. Reviewed proposal content in **22 available briefs, October 27–November 25**, searching both filename families; **November 1–6 and 19–20 were unavailable**. Today’s top rotates from manufacturing to planning. Searches prioritized 72 hours, seven days and 30 days; Grafana is the selected recent development, while the others deliberately reuse older methods. Primary-source sections were inspected; no podcast listening, private-system inspection or experiments were performed. Benefits remain hypotheses. Company data stays in approved environments; portable examples stay synthetic.

---
## Source ledger

Accessed November26,2026 America/New_York. Actual dates shown; living documentation is not represented as a fresh release. Effort and success checks are proposals. No cost savings or production results demonstrated.

| ID | Date | URL | Access status |
|---|---|---|---|
| S1 | Fall 2014 | https://ocw.mit.edu/courses/15-772j-d-lab-supply-chains-fall-2014/6952be57b43aa185119c6f114908bcc5_MIT15_772JF14_Newsboy.pdf | Read PDF assumptions, cost derivation, critical fractile and discrete example; no spreadsheet downloaded. |
| S2 | 2014-05-14 | https://www.kimballgroup.com/2014/05/design-tip-166-potential-bridge-table-detours/ | Read bridge overcounting, weighting and alternative-grain discussion. |
| S3 | 2026-11-19 | https://grafana.com/whats-new/2026-11-19-auto-fit-dashboard-panels-to-their-content/ | Read complete short release, preview status, version and toggle. |
| S4 | Undated current SciPy1.18 manual; method reference1967 | https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.coherence.html | Read formula, parameters, overlap notes and synthetic example; no experiment executed. |
| S5 | 2016 book; living web chapter checked2026-11-26 | https://sre.google/sre-book/eliminating-toil/ | Read toil definition and distinction from overhead, project work and manual script execution. |
| S6 | Release entries Nov3–19 2026 | https://grafana.com/whats-new/ | Read recent release index entries; discovery evidence for deferred product candidates, not full linked technical docs. |
| S7 | Undated living guide checked2026-11-26 | https://grafana.com/docs/grafana-cloud/learn-and-build/visualizations/dashboards/build-dashboards/create-dashboard/ | Indexed primary excerpts inspected for Auto fit limits and content overflow. |
| S8 | Search indexed page dated2026-11-24; not verified as new capability | https://www.nasa.gov/lunar-surface-technology/ | Discovery excerpt only: regenerative fuel cell and surface power options. Not selected. |

## Candidate selection

Twelve candidates considered: five selected records plus seven alternatives. Broad discovery searched Google Cloud, Grafana and NASA within72h/7d, then recent release indexes through30d and primary established-method sources. No compelling72h item displaced these. Selection favors four work methods and one configuration improvement; no creative wildcard required. New top planning differs from yesterday's manufacturing. A sixth would disproportionately add another Grafana capability without a demonstrated need.

| Candidate | Problem user / inputs / mechanism / intended outcome | Decision |
|---|---|---|
| Grafana check suggestions | Reliability owner / existing checks / detect duplicates and missing alerting / simplify synthetic monitoring | Nov18 experimental, S6; installation unknown, overlaps recent observability/control themes. |
| Service Center discovery | Platform owner / observed graph entities / bulk service catalog creation / inventory | Nov17 GA, S6; no verified Knowledge Graph deployment or catalog gap. |
| IRM Terraform resources | Incident owner / role-severity definitions / provider resources / reproducible configuration | Nov17 GA, S6; requires provider4.55+, no demonstrated configuration drift. |
| Private probe scaling | Reliability owner / browser checks / horizontal probes / throughput | Nov16 Preview, S6; no capacity issue established. |
| Alloy1.22 enrichment | Telemetry engineer / collector streams / enrichment components / better context | Nov13 release, S6; versions and need unknown; release alone not an actionable recommendation. |
| Dashboard undo/redo | Dashboard editor / edit history / reversible actions / recover mistakes | Nov3 Preview, S6; useful but second dashboard item would reduce diversity. |
| Regenerative fuel-cell study | Aerospace learner / lunar power requirements / compare storage technologies / energy-system understanding | S8 excerpt; relevance less immediate than sensor-method learning, freshness unverified. |

## History and final diversity check

Search both title families found53 files, no next cursor and no same-date Nov26 brief. Read first60 lines of22 available briefs datedOct27–Nov25, plus targeted prior prose forNov10,13,16 andOct30. Prior conversation provides additional context. Not all archival appendices read. MissingNov1–6 and19–20; newest legacyOct12 outside window. Compared core problem, user, mechanism, input and outcome; no duplicate selected mechanism identified within accessible history. Last seven available top picks: Nov25 exposure history;24 seasonality;23 job-shop planning;22 sampling acceptance;21 staffing-sensitive spend;18 reranking;17 cost attribution. Today's one-shot procurement uncertainty differs from recent resource scheduling and forecast modeling. Five domains; analysis/modeling, configuration, method exploration and workflow simplification; all no-new-app, zero agent/governance-control ideas. Unknown current tools, schemas, ownership, approvals, subscriptions and API credits require discovery. NoSupabase, purchases, builds, deployments or messages. No experiment was run. Ongoing research task remains active.

Reviewed identities:

- Nightly-Research-Suggestions-2026-11-25.md — libfile_fde3_f-0aa560f9c5cc8191b6aac6a63f80cd5c_5ff32f4e702c8191b3bcd82fff15abdc
- Nightly-Research-Suggestions-2026-11-24.md — libfile_fde3_f-1c6d015fb3f08191a7d93aa896286c55_5ff32f4e702c8191b3bcd82fff15abdc
- Nightly-Research-Suggestions-2026-11-23.md — libfile_fde3_f-50d6e59dff588191b1dc8becec98273b_5ff32f4e702c8191b3bcd82fff15abdc
- Nightly-Research-Suggestions-2026-11-22.md — libfile_fde3_f-f0af7a76eff48191bb0a857cf8c2cd41_5ff32f4e702c8191b3bcd82fff15abdc
- Nightly-Research-Suggestions-2026-11-21.md — libfile_fde3_f-6b76073ebb388191aa343ea3d8fc1811_5ff32f4e702c8191b3bcd82fff15abdc
- Nightly-Research-Suggestions-2026-11-18.md — libfile_fde3_f-7791baf577b081919f293ad82e4daccb_5ff32f4e702c8191b3bcd82fff15abdc
- Nightly-Research-Suggestions-2026-11-17.md — libfile_fde3_f-d2e4219ae144819198278d19db68cf2c_5ff32f4e702c8191b3bcd82fff15abdc
- Nightly-Research-Suggestions-2026-11-16.md — libfile_fde3_f-aadf87a528608191b76c2b372f42296c_5ff32f4e702c8191b3bcd82fff15abdc
- Nightly-Research-Suggestions-2026-11-15.md — libfile_fde3_f-d1f15f039ecc8191b7bb95ff41ceece8_5ff32f4e702c8191b3bcd82fff15abdc
- Nightly-Research-Suggestions-2026-11-14.md — libfile_fde3_f-213add1d7c288191aa5a2d28d5fe119d_5ff32f4e702c8191b3bcd82fff15abdc
- Nightly-Research-Suggestions-2026-11-13.md — libfile_fde3_f-2dce238198c481919cdcee600ece3709_5ff32f4e702c8191b3bcd82fff15abdc
- Nightly-Research-Suggestions-2026-11-12.md — libfile_fde3_f-7bb162fdb6b481919d5b4e97dcc0c368_5ff32f4e702c8191b3bcd82fff15abdc
- Nightly-Research-Suggestions-2026-11-11.md — libfile_fde3_f-b0f91a8d8908819192a8c8a8cd2ec41a_5ff32f4e702c8191b3bcd82fff15abdc
- Nightly-Research-Suggestions-2026-11-10.md — libfile_fde3_f-1dc9661270388191b107f782b083580a_5ff32f4e702c8191b3bcd82fff15abdc
- Nightly-Research-Suggestions-2026-11-09.md — libfile_924939f2684c8191b9d64f26bb40e5c4
- Nightly-Research-Suggestions-2026-11-08.md — libfile_fc06f0b132508191a5ab519407e71a58
- Nightly-Research-Suggestions-2026-11-07.md — libfile_61eabaaabeb48191a30132fe23353360
- Nightly-Research-Suggestions-2026-10-31.md — libfile_000d31f80e7c8191a6802787733c2c92
- Nightly-Research-Suggestions-2026-10-30.md — libfile_83245ab35fdc819180398a7cd8961111
- Nightly-Research-Suggestions-2026-10-29.md — libfile_dd33545c57288191a512971c9835043f
- Nightly-Research-Suggestions-2026-10-28.md — libfile_1ff560b2de78819194c8aa405f88039a
- Nightly-Research-Suggestions-2026-10-27.md — libfile_574614f3d7188191a33e43b8e48ed2ce

## Structured selected records

```json
[
  {
    "id": "single-period-shortage-excess-cost",
    "category": "planning",
    "type": "analysis",
    "problem": "Mean demand ignores asymmetric shortage and excess consequences",
    "mechanism": "Enumerate expected loss for single-period quantities and compare critical fractile",
    "inputs": "Synthetic demand probabilities and marginal costs",
    "intended_user": "Paul and planning partner",
    "outcome": "Explain cost-sensitive quantity and model limitations",
    "sources": [
      "S1"
    ],
    "relation_to_prior": "Distinct from Oct30 steady-demand EOQ/cycle-stock calculation, Nov15 intermittent forecasting and Nov23 shared-resource scheduling. This chooses a one-shot quantity under asymmetric uncertainty."
  },
  {
    "id": "bridge-involvement-versus-allocation",
    "category": "data architecture",
    "type": "modeling experiment",
    "problem": "Many-to-many dimension involvement is confused with additive allocation",
    "mechanism": "Separate involvement measures from approved weighted allocations",
    "inputs": "One synthetic100-dollar fact and two program associations",
    "intended_user": "Paul and semantic-model owner",
    "outcome": "Allocated100 total with explicit unknown policy",
    "sources": [
      "S2"
    ],
    "relation_to_prior": "Distinct from Nov10 accidental two-fact join fanout: one fact genuinely belongs to multiple members and requires a business allocation choice. Different from Nov18 rate weighting."
  },
  {
    "id": "grafana-auto-fit-bounded-panels",
    "category": "analytics product",
    "type": "configure existing tool",
    "problem": "Short panels waste space while long content can dominate layout",
    "mechanism": "Auto-grid table/text Auto fit with min/max heights",
    "inputs": "Development dashboard and0/5/50-row fixtures",
    "intended_user": "Paul and report readers",
    "outcome": "Reduced blank space and usable long/empty states",
    "sources": [
      "S3",
      "S7"
    ],
    "relation_to_prior": "New Nov19 release; differs from Nov9 reusable filters, Oct31 PowerBI layout bookmarks, and Nov21 keyboard navigation. No new dashboard build."
  },
  {
    "id": "paired-sensor-frequency-coherence",
    "category": "test telemetry",
    "type": "explore method",
    "problem": "Single-channel spectral peaks do not show frequency-specific shared behavior",
    "mechanism": "Welch cross-spectral coherence with independent control and parameter sensitivity",
    "inputs": "Synthetic paired filtered noise then approved synchronized measurements",
    "intended_user": "Paul and test engineer",
    "outcome": "Distinguish known shared component from control without causal claim",
    "sources": [
      "S4"
    ],
    "relation_to_prior": "Extends domain knowledge without repeating Nov16 single-channel band-RMS or Oct31 time-delay cross-correlation. Output is frequency-dependent normalized relation between two channels."
  },
  {
    "id": "retire-recurring-operational-step",
    "category": "technical leadership",
    "type": "simplify workflow",
    "problem": "Recurring manual tasks may persist after their original need disappears",
    "mechanism": "Review actual consumers, remove unnecessary step or reuse existing capability",
    "inputs": "Ten recurring support actions and consumer confirmation",
    "intended_user": "Paul and support/process owner",
    "outcome": "Retired step with actual hands-on time avoided and outcome retained",
    "sources": [
      "S5"
    ],
    "relation_to_prior": "Distinct from Nov13 inter-team FDE exit ownership and Nov16 handoff completeness; task elimination rather than better handoff. Deliberately not Workflow Crystallizer automation or agent orchestration."
  }
]
```

