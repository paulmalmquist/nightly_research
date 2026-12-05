**November 30, 2026 — America/New_York.** The strongest practical opportunity is to connect work-in-progress, completion rate and elapsed time before promising a faster delivery cycle.

**1. Check the arithmetic behind “finish faster” — Operations planning / analysis**

MIT’s **Fall 2014** process-analysis lesson explains Little’s Law: average inventory equals throughput rate multiplied by average flow time. It gives Paul a useful way to question a delivery target using existing operational records. [MIT exercise](https://ocw.mit.edu/courses/15-772j-d-lab-supply-chains-fall-2014/f17bfc0d70c0a4009931352e72ad7716_MIT15_772JF14_ProblemSet2.pdf).

**Next:** Choose one reasonably stable work stream and define its entry and exit precisely. Compare time-averaged open work, completions per week and observed elapsed time. Illustratively, 30 open items at six completions weekly implies five weeks on average.

**Estimate:** Two hours, existing spreadsheet or SQL. **Success:** Explain whether the three measurements are consistent and what would need to change for a shorter target. Mixed work types, growing backlog and mismatched boundaries can spoil the comparison. The equation does not prove that imposing a WIP limit will increase throughput.

**2. Keep a missing exclusion key from hiding everything — Data engineering / quick check**

BigQuery’s operator reference, updated **November 10, 2026**, documents that scalar `NOT IN` can return NULL when its comparison set contains NULL. A WHERE filter then fails to retain otherwise unmatched rows. This established behavior matters for “orders not yet completed” or similar exception lists. [Google reference](https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/operators).

**Next:** Use candidates 1, 2 and 3 with exclusion keys 2 and NULL. Compare the current pattern with a correlated `NOT EXISTS` equality check. Then add a NULL candidate and an empty exclusion set; explicitly decide the intended unknown-key policy.

**Estimate:** 30 minutes, tiny development query. **Success:** Keep 1 and 3 for the first fixture, exclude 2, and document unknown-key behavior. Inspect actual compiled dbt SQL before changing anything. This concerns exclusion logic, distinct from preserving parents with empty arrays.

**3. Make false low-frequency signals visible — Test telemetry / method experiment**

SciPy’s **undated current** `decimate` documentation applies an anti-aliasing filter before reducing sample rate. Simply keeping every nth row is a different operation, with consequences for telemetry summaries and downstream ML. [SciPy reference](https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.decimate.html).

**Next:** Generate 40 Hz and 180 Hz tones sampled at 1,000 Hz. Reduce to 250 Hz both by taking every fourth sample and by filtered decimation. Compare spectra: the unfiltered 180 Hz component appears at 70 Hz after downsampling.

**Estimate:** 90 minutes, local Python, no API spend. **Success:** Demonstrate that false component and measure its attenuation with filtering. Retain the original signal. Actual sample regularity, passband requirements and filter-edge effects need engineering review; offline zero-phase processing is not automatically suitable for streaming.

**4. Rehearse a plan’s failure while changes are cheap — Technical leadership / meeting practice**

Gary Klein’s **undated author page**, describing his established premortem method, asks teams to imagine a plan has failed and identify plausible causes. His HBR article appeared **September 2007**. This offers a small human exercise for an FDE initiative. [Author’s explanation](https://www.gary-klein.com/premortem).

**Next:** After explaining one bounded plan, spend 15 minutes exploring a concrete failed outcome: “The pilot ran, but its intended users stopped using it.” Invite causes from the people doing and receiving the work; select one preventable cause and revise the plan.

**Estimate:** 15–20 minutes, $0. **Success:** One specific change that addresses a previously unhandled failure path. A facilitator must keep this constructive. This is a proposed planning habit, not a proven improvement percentage or another automated evaluation layer.

**5. Make dashboard editing easier to reverse — Analytics tooling / configuration**

Grafana’s **November 3 public preview** adds undo/redo for up to 100 changes within the current editing session, including after saving. Self-managed availability is listed for **13.4.0**. [Official release](https://grafana.com/whats-new/2026-11-03-undo-and-redo-dashboard-changes/).

**Next:** If compatible access exists, enable `dashboardUndoRedo` in a development environment. On a dashboard copy, move a panel and change a title; undo and redo both, including after a save.

**Estimate:** 15–20 minutes, no new purchase. **Success:** Recover the intended layout without manually reconstructing it. Session undo is not durable version history; verify behavior and preview policy. Avoid upgrading solely for this convenience.

**6. Use grouped drums as a musical trigger — Creative technology / existing-tool experiment**

Ableton’s **undated Live 11 manual** describes filtering a mixed drum sidechain to emphasize the kick. That provides a useful option for Paul’s grouped Suno drums without first extracting individual instruments. [Compressor guidance](https://www.ableton.com/en/live-manual/11/live-audio-effect-reference/).

**Next:** In a remix copy, put Compressor on a bass track, select the grouped drums as its external trigger, and tune the sidechain low-pass filter using its listen function. Compare an eight-bar passage with bypass.

**Estimate:** 30 minutes, existing compatible Live access. **Success:** Bass yields on intended kick hits without reacting excessively to other drums. This deliberately changes mix dynamics; it is separate from the requested dynamics-preserving audio cleanup and does not produce isolated stems.

**Diversity and limits:** Six domains; analysis, SQL checking, signal experimentation, meeting practice, configuration and creative reuse. Twelve candidates screened; no app build or agent-control system. Compared proposal content in **22 available briefs, October 31–November 29**; **November 1–6 and 19–20 were unavailable**. Both filename families were searched. The lead rotates from manufacturing genealogy to flow planning. Recent cloud/tooling and NASA searches covered 72-hour, seven-day and 30-day windows; the selected release is November 3, and the rest apply established evidence. Relevant source sections were inspected, not full books or podcasts. Internal systems and benefits remain unverified; keep company inputs in approved environments and portable examples synthetic.

---

## Source ledger
Access date: 2026-11-30 America/New_York. Page updates are not feature-release dates.

|ID|Date|URL|Access/status|
|---|---|---|---|
|S1|Fall 2014|https://ocw.mit.edu/courses/15-772j-d-lab-supply-chains-fall-2014/f17bfc0d70c0a4009931352e72ad7716_MIT15_772JF14_ProblemSet2.pdf|Read Little's Law formula and process exercise. Example arithmetic and application proposed here.|
|S2|Updated 2026-11-10|https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/operators|Read IN/NOT IN semantics, examples and page update. Established behavior.|
|S3|Undated current manual|https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.decimate.html|Read filtering, equidistant input and zero_phase behavior. No code or experiment run.|
|S4|Undated author page; related article September 2007|https://www.gary-klein.com/premortem|Author description read. HBR metadata/product description also inspected; full paid article not read or purchased.|
|S5|Released 2026-11-03|https://grafana.com/whats-new/2026-11-03-undo-and-redo-dashboard-changes/|Full short release read; Preview, toggle, version and session limit verified.|
|S6|Undated Live 11 manual|https://www.ableton.com/en/live-manual/11/live-audio-effect-reference/|Read Compressor sidechain and mixed drum trigger guidance; did not listen to user audio.|
|D1|2026-11-13|https://grafana.com/whats-new/2026-11-13-grafana-alloy-v122-has-arrived/|Search excerpt only; no compatibility claims relied on.|
|D2|2026-11-05|https://grafana.com/whats-new/2026-11-05-group-and-delete-multiple-panels-from-the-dashboard/|Official indexed announcement excerpt.|
|D3|2026-11-05|https://grafana.com/whats-new/2026-11-05-automatic-self-monitoring-in-fleet-management/|Official indexed announcement excerpt.|
|D4|2026-11-17|https://grafana.com/whats-new/2026-11-17-discover-services-from-knowledge-graph-in-service-center/|Official indexed announcement excerpt; actual user's service inventory unknown.|
|D5|2026-11-18|https://grafana.com/whats-new/2026-11-18-more-ways-to-improve-your-checks-with-check-suggestions/|Official indexed announcement excerpt.|
|D6|2026-11-16|https://grafana.com/whats-new/2026-11-16-scale-synthetic-monitoring-private-probes-beyond-a-single-agent/|Official indexed announcement excerpt; Preview.|
|D7|Checked 2026-11-30|https://docs.cloud.google.com/bigquery/docs/release-notes|Searched current page; no November 30 heading found. No claim that no new features exist.|
|D8|2026-11-16|https://science.nasa.gov/blogs/cosi/2026/11/16/nasa-payload-to-study-gamma-rays-arrives-at-northrop-grumman/|Indexed NASA payload/integration news screened; not promoted into unsupported implementation recommendation.|

## Candidate pool and selection
Twelve candidates screened. Selected six are recorded below, compared by problem, mechanism, inputs, user and outcome. Remaining six:
- Alloy 1.22 adoption (D1): deferred; no known collector/version pain, insufficient excerpt for justified upgrade.
- Bulk panel grouping/deletion (D2): deferred; similar authoring user/input as undo; undo offers clearer recoverability.
- Automatic collector self-monitoring (D3): deferred; Fleet Management use unverified; no collector-health gap established.
- Service discovery from Knowledge Graph (D4): deferred; unverified entitlement/topology; avoid another catalog by default.
- Check Suggestions (D5): deferred; tooling/evaluation-control emphasis already overrepresented; no synthetic-check inventory.
- Private probe clustering (D6): deferred; capacity/availability need unknown, preview infrastructure complexity exceeds a small next step.

NASA COSI integration news (D8) and BigQuery updates (D7) were discovery coverage, not padded additional candidates. No equally useful seventh option found. The selected six cover six domains and at least four types; all start without an app. No agent/swarm control suggestion. The human premortem is at most one broad planning-control item under a conservative classification.

History search returned 57 files across both families, no same-date brief. Reviewed proposal content in 22 available briefs for Oct31–Nov29 (current Library reads plus conversation-held proposal content). Missing Nov1–6 and Nov19–20; novelty for those days cannot be guaranteed. No legacy-family files fall within the window; newest legacy item is Oct12. Known overrepresented family explicitly excluded. Prior seven available leads: manufacturing genealogy, reliability survival, decimal accuracy, inventory economics, exposure history, seasonality, resource scheduling. Lead changes to aggregate operational flow; no consecutive same-domain lead.

History manifest:
- Nightly-Research-Suggestions-2026-11-29.md — libfile_fde3_f-dab8a84013048191a997cc3464fa5993_5ff32f4e702c8191b3bcd82fff15abdc
- Nightly-Research-Suggestions-2026-11-28.md — libfile_fde3_f-bdab607d629881918a4bda834e803f7f_5ff32f4e702c8191b3bcd82fff15abdc
- Nightly-Research-Suggestions-2026-11-27.md — libfile_fde3_f-a4babd94fa248191a67b577b2e2afb0c_5ff32f4e702c8191b3bcd82fff15abdc
- Nightly-Research-Suggestions-2026-11-26.md — libfile_fde3_f-29c2b9de1e088191b17791bed989ac3c_5ff32f4e702c8191b3bcd82fff15abdc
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

Estimates and proposed success checks are ours, not reported empirical benefits. Company tools/entitlements, owners, data and schemas remain unverified. No experiments, installations, purchases, messages, deployments or repository changes were performed. Real inputs remain in approved work environment; portable examples synthetic. No Supabase or assumed API credits. No full implementation prompts until Paul selects an idea.

## Structured records
All records: date 2026-11-30; status proposed, not executed. Source IDs resolve to the ledger above. No repeat of the same core problem/mechanism found in accessible history; unavailable dates remain unknown.

```json
[
  {
    "stable_id": "flow-littles-law-boundary",
    "category": "operations planning",
    "suggestion_type": "analysis",
    "problem": "Delivery targets disconnected from open work and completions",
    "mechanism": "Consistent-boundary average WIP = throughput × elapsed time",
    "intended_user": "Operational owner and Paul",
    "inputs": "Entry/exit timestamps, time-average inventory, completions",
    "intended_outcome": "Explain flow-time target feasibility",
    "sources": "S1",
    "relation_to_prior_work": "Distinct from Nov23 resource-conflict scheduling and Nov12 near-critical path; aggregate flow conservation, not task sequencing."
  },
  {
    "stable_id": "sql-null-exclusion-not-exists",
    "category": "data engineering",
    "suggestion_type": "quick check",
    "problem": "NULL exclusion keys suppress unmatched candidates",
    "mechanism": "Three-valued NOT IN compared with correlated NOT EXISTS and explicit unknown policy",
    "intended_user": "Analytics engineers",
    "inputs": "Synthetic scalar keys; later compiled SQL",
    "intended_outcome": "Correct exception-list membership",
    "sources": "S2",
    "relation_to_prior_work": "Distinct from Nov22 empty-array parent preservation, Nov27 decimal precision and older nullable MERGE identity."
  },
  {
    "stable_id": "telemetry-decimation-aliasing",
    "category": "test telemetry",
    "suggestion_type": "method experiment",
    "problem": "Row thinning creates false lower-frequency content",
    "mechanism": "Filter before decimation; synthetic above-new-Nyquist tone",
    "intended_user": "Paul and test analysts",
    "inputs": "1000 Hz synthetic two-tone input",
    "intended_outcome": "Observe 70 Hz alias and filtered attenuation",
    "sources": "S3",
    "relation_to_prior_work": "Different from Oct31 lag alignment, Nov16 band RMS, Nov21 Allan deviation and Nov26 coherence."
  },
  {
    "stable_id": "human-project-premortem",
    "category": "technical leadership",
    "suggestion_type": "meeting practice",
    "problem": "Unspoken plan failure paths remain unaddressed",
    "mechanism": "Imagine failed pilot; gather plausible causes and revise one plan choice",
    "intended_user": "FDE participants and receiving users",
    "inputs": "Bounded proposed plan and failed outcome",
    "intended_outcome": "One concrete preventive plan change",
    "sources": "S4",
    "relation_to_prior_work": "Different from Nov22 independent effort estimates and Nov29 documentation structure. No Counterfactual Workbench app, score or agent gate."
  },
  {
    "stable_id": "grafana-session-undo-redo",
    "category": "analytics tooling",
    "suggestion_type": "configure existing tool",
    "problem": "Manual reconstruction after exploratory dashboard edits",
    "mechanism": "Existing session undo/redo preview",
    "intended_user": "Dashboard authors",
    "inputs": "Development dashboard copy and edit sequence",
    "intended_outcome": "Recover layout including after save",
    "sources": "S5",
    "relation_to_prior_work": "Different from Nov26 panel auto-height and Nov29 small-multiple encoding. No data/metric reconciliation."
  },
  {
    "stable_id": "audio-mixed-drum-kick-sidechain",
    "category": "creative technology",
    "suggestion_type": "tool experiment",
    "problem": "Grouped drums limit kick-triggered bass shaping",
    "mechanism": "Filter sidechain trigger from mixed drums to duck bass",
    "intended_user": "Paul/music production",
    "inputs": "Owned grouped drum stem plus bass, remix copy",
    "intended_outcome": "Intentional kick-aligned ducking",
    "sources": "S6",
    "relation_to_prior_work": "Different from Nov25 warp alignment and Nov28 convolution texture. Not stem isolation or dynamics-preserving upscale."
  }
]
```

