# December 11, 2026 · Paul Malmquist’s research brief

**Strongest practical opportunity:** run dbt’s new native linter in shadow mode on one active branch; it can improve feedback speed without first changing CI or warehouse behavior.

## 1. Let the new linter audition before it joins CI — Engineering productivity / adopt-and-compare

dbt’s **December 9** release introduces a native `dbt lint` for v2. It reads existing `.sqlfluff` configuration, runs offline, supports BigQuery, and can check only changed files. dbt also warns that its results are not identical to SQLFluff, especially for layout rules. That makes a shadow comparison more useful than an immediate switch. [dbt Labs, Dec. 9][S1]

**Action:** if an approved project is already on dbt v2, run `dbt lint --changed` on one representative branch and compare violations, runtime and false-noise with the current local/CI path. Do not autoformat the branch. **Estimate:** 45–60 minutes, $0 incremental; dependency is v2 plus a representative `.sqlfluff` file. **Success:** every difference is classified, and Paul can choose editor-only, CI, both, or no change. The published “up to 100×” result is dbt’s synthetic 10,000-model benchmark, not an expected internal gain.

## 2. Share a trace event, not the whole factory history — Data architecture & supply chain / workflow design

NIST IR 8536 (**September 2026**) describes a temporally ordered traceability chain built from standardized events and verifiable links without requiring a centralized repository. Its selective-disclosure principle is especially useful when pedigree must cross an organizational boundary but proprietary evidence should stay controlled. [NIST IR 8536][S2]

**Action:** with a supplier/quality owner, model one synthetic receive-or-transform event containing stable subject ID, event type/time, actor/organization, predecessor link, evidence reference and disclosure level. Give only that envelope to a second person and ask what they can verify—and what remains unknowable. **Estimate:** 90 minutes, $0; dependency is agreement on one boundary and identifier semantics. **Success:** the recipient reconstructs event order and validates the link without receiving protected payload data. This is a proposed interoperability probe, not a recommendation to add blockchain or replace existing genealogy.

## 3. Replay duplicates and disconnects before trusting a machine count — Test telemetry / synthetic failure experiment

OpenMES v0.29.0 (**November 16**) claims queued OPC UA events are not double-counted after outage, MQTT messages are processed once, and disconnected collectors are shown as disconnected. Regardless of product choice, those are crisp acceptance properties for any machine-to-operations ingestion path. [OpenMES release][S3]

**Action:** on a portable synthetic MQTT/OPC UA fixture—or an existing approved harness—send numbered part events, duplicate two, interrupt the consumer, queue five, reconnect, and compare source IDs with accepted counts and connection state. **Estimate:** 2–3 hours, local/open-source cost only; dependency is an isolated test path. **Success:** zero silent loss, zero duplicate production count, and an observable disconnect/recovery interval. Do not install a new MES merely to run the idea; reuse the current gateway if one exists.

## 4. Turn one good visual into a reusable style, not a copied report — Analytics product design / configure existing tool

Power BI’s November update made visual style presets generally available: authors can save formatting, distribute presets through report themes, and reset manual overrides without removing conditional formatting or actions. [Microsoft, updated Nov. 17][S4]

**Action:** in a development report, save one reviewed table or chart style and apply it to three copies with different data. Check title hierarchy, units, high-contrast behavior and that conditional formatting still carries meaning. **Estimate:** 30–45 minutes, existing compatible Desktop access; dependency is the November 2026 build and a visual worth standardizing. **Success:** the three visuals match the intended style while retaining distinct semantic cues. Keep bespoke formatting where the preset would hide meaning.

## 5. Test retrieval on the figures that flat text loses — Knowledge retrieval / exploratory benchmark

The **October 23** GEMS-RAG paper treats engineering standards as hierarchical, cross-referenced and visual rather than flat text. It evaluates whether required text, pages and exact figure/table crops appear in the retrieved evidence. The authors report gains on the public MUTCD corpus; that result does not establish value on aerospace material. [GEMS-RAG paper][S5]

**Action:** choose one public engineering standard and write 12 answerable questions: four text-only, four table-dependent and four figure-dependent. Lock the source pages first. Compare the existing/simple text retrieval baseline with a minimal hierarchy-aware package that retains section, page and figure/table IDs—no graph platform required. **Estimate:** half a day, local or bounded model cost; dependency is a legally usable public document. **Success:** higher page/figure hit rate in the top five with acceptable latency, or evidence that flat retrieval is already enough. This differs from November’s reranking and PDF-table work by testing visual evidence routing, not only candidate ordering or extraction.

## 6. Measure what context buys before building manufacturing AI plumbing — Applied ML & manufacturing / ablation study

NIST’s manufacturing intelligence program, updated **November 10**, plans to test how metrology and ISA-95 operational context affect accuracy, latency, cost and grounding; its initial test bench uses the Tennessee Eastman Process. [NIST program][S6]

**Action:** on a public Tennessee Eastman sample or synthetic process trace, ask one fault-location question three ways: signal names only; plus equipment hierarchy and operating mode; plus measurement units/quality and recent operator actions. Keep the method/model fixed and score answer, evidence, latency and token/input size. **Estimate:** 3–4 hours, bounded compute/API cost; dependency is a reproducible sample and answer key. **Success:** quantify the smallest context package that improves the answer—or show that added context only costs more. This is an exploratory hypothesis, not evidence that an internal AI use case exists.

**Diversity and novelty check.** Six picks cover engineering productivity, data architecture/supply chain, telemetry reliability, analytics design, knowledge retrieval and applied ML/manufacturing. Types include tool comparison, workflow design, failure experiment, configuration reuse and two bounded studies; none requires a new app, and zero are agent/swarm/governance-control proposals. I compared **28 accessible dated briefs from November 11–December 10** and all **17 legacy Scout files**; November 19–20 remain unavailable. The dbt item is genuinely new within 72 hours. OpenMES and Power BI are within 30 days; NIST traceability, GEMS-RAG and the NIST contextualization program are older-source synthesis with their actual dates shown. Internal versions, licenses, schemas, owners and benefits remain unverified.

---

## Compact source ledger

Accessed December 11, 2026. Proposed actions, effort, costs and success thresholds are editorial estimates.

| ID | Date | Source | Access/status |
|---|---|---|---|
| S1 | 2026-12-09 | [dbt native linter announcement][S1] | Official post inspected: v2 requirement, BigQuery support, offline behavior, `--changed`, benchmark and known differences from SQLFluff. |
| S2 | 2026-09 | [NIST IR 8536 landing page][S2] | Official abstract inspected: event chains, interoperable interfaces, reference implementation and selective disclosure. Full reference implementation not run. |
| S3 | 2026-11-16 | [OpenMES v0.29.0 release][S3] | Maintainer release notes inspected for OPC UA queue/deduplication, MQTT processing and connection-state claims. No installation or independent validation. |
| S4 | Page updated 2026-11-17 | [Power BI November 2026 update][S4] | Official Microsoft page inspected; style presets listed GA. Tenant/build availability not checked. |
| S5 | 2026-10-23 | [GEMS-RAG][S5] | Primary arXiv paper/appendix inspected for hierarchy/visual retrieval and metrics. Public benchmark result; no aerospace generalization claimed. |
| S6 | Page updated 2026-11-10 | [NIST manufacturing intelligence program][S6] | Official program page inspected: contextualization variables, metrics and Tennessee Eastman test case. Planned research, not a completed benchmark result. |

## Candidate selection notes

Screened 16 plausible candidates. Selected six for bounded effort, clear evidence and domain/type diversity. Deferred: BigQuery AI Index (repeatedly screened after Nov. 14/18 retrieval work); Dataflow managed-I/O upgrades (Dataflow selected Dec. 10); BigQuery Python client 3.47.2 (same version/exposure-check mechanism as Dec. 9); Grafana observability models/Assistant (agent-control emphasis and unknown entitlement); BigQuery data-agent CI/CD (agent governance); NASA lunar-construction experiments (interesting, weak immediate action); Artemis anomaly-resolution tooling (too close to the overrepresented context-compiler family); FAA SDR refresh (FAA failure data selected Dec. 9); Ableton Live 13 beta (beta access/hardware unknown and creative coverage was recent); dbt v1.11 support-end inventory (useful only after version discovery and weaker than the linter experiment).

For each selected candidate, comparison used the actual problem, intended user, mechanism, inputs and intended result. Item 1 is not another generic lint mandate: it compares two implementations and preserves CI. Item 2 exposes only a minimal cross-boundary event rather than building a genealogy app. Item 3 tests delivery semantics under interruption rather than predicting failure. Item 4 reuses report formatting rather than creating another dashboard. Item 5 evaluates visual evidence routing rather than reranking or table extraction. Item 6 measures marginal context value rather than adding an AI control layer.

History window: 2026-11-11 through 2026-12-10. Accessible: Nov. 11–18, Nov. 21–30 and Dec. 1–10 (28 briefs). Missing: Nov. 19–20. All 17 legacy `PaulOS-Podcast-App` files were searched and relevant passages inspected. Previous seven leads: manufacturing scheduling, catalog security, platform reliability, manufacturing scheduling, analytics access, real-time data engineering and manufacturing rate proof. Today’s lead rotates to engineering productivity. Known overrepresented gate/ledger/queue/observatory/governor families were excluded.

## Structured selected records

```yaml
- stable_id: PM-20261211-01
  category: engineering-productivity
  suggestion_type: adopt-and-compare-existing-tool
  problem: SQL style feedback may be slow or inconsistent, but a new linter can disagree with the current one.
  mechanism: Shadow-run dbt lint on changed files and classify deltas before changing editor or CI policy.
  intended_user_outcome: Analytics engineers choose the fastest acceptable feedback path with known differences.
  sources: [S1]
  relation_to_prior_work: Distinct from Dec. 8 dbt check row limits and Dec. 4 macro selection; developer feedback semantics, not test-output volume or model selection.
- stable_id: PM-20261211-02
  category: data-architecture-supply-chain
  suggestion_type: workflow-design-exercise
  problem: Cross-boundary pedigree sharing can expose too much or fail to support verification.
  mechanism: Minimal selectively disclosed, linked trace event tested by a separate recipient.
  intended_user_outcome: Supplier/quality and data owners learn the smallest interoperable verification envelope.
  sources: [S2]
  relation_to_prior_work: Complements Nov. 25 exposure reconstruction and Dec. 5 supplier commonality; cross-organization event exchange rather than internal history analysis.
- stable_id: PM-20261211-03
  category: test-telemetry-reliability
  suggestion_type: synthetic-failure-experiment
  problem: Machine counts can be lost or duplicated across consumer outages and reconnects.
  mechanism: Numbered events, duplicates and a forced disconnect/replay with source-to-accepted reconciliation.
  intended_user_outcome: Controls/data engineers get evidence for loss, deduplication and connection-state behavior.
  sources: [S3]
  relation_to_prior_work: Distinct from Dec. 10 batch checkpointing and Dec. 6 production restart integrity; event-delivery semantics rather than compute state or release authority.
- stable_id: PM-20261211-04
  category: analytics-product-design
  suggestion_type: configure-existing-tool
  problem: Copying report visuals creates style drift and repeated manual edits.
  mechanism: Reusable visual preset applied to different data while semantic cues are checked.
  intended_user_outcome: Report authors reuse approved presentation without erasing meaning.
  sources: [S4]
  relation_to_prior_work: Distinct from Nov. 28 drillthrough and Dec. 3 dynamic formatting; reusable presentation configuration, not navigation or measure typing.
- stable_id: PM-20261211-05
  category: knowledge-retrieval
  suggestion_type: exploratory-benchmark
  problem: Flat text retrieval misses evidence carried by document hierarchy, tables and figures.
  mechanism: Locked-page question set compares text baseline with hierarchy and visual-entity identifiers.
  intended_user_outcome: Retrieval owners know whether visual routing improves top-five evidence coverage enough to justify complexity.
  sources: [S5]
  relation_to_prior_work: Materially different from Nov. 14 RRF, Nov. 18 reranking and Nov. 23 table extraction; evaluates modality/page routing against locked visual evidence.
- stable_id: PM-20261211-06
  category: applied-ml-manufacturing
  suggestion_type: context-ablation-study
  problem: Manufacturing AI pilots may accumulate context without evidence that it improves decisions.
  mechanism: Fixed task/model with progressively richer equipment, operating and metrology context.
  intended_user_outcome: Paul and process owners quantify the minimum useful context package before plumbing investment.
  sources: [S6]
  relation_to_prior_work: Distinct from Dec. 6 Pneuma baseline and Dec. 10 maintenance interview; measures marginal context value on a public process task rather than model discrimination or adoption readiness.
```

[S1]: https://docs.getdbt.com/blog/dbt-lint
[S2]: https://csrc.nist.gov/pubs/ir/8536/final
[S3]: https://github.com/Mes-Open/OpenMes/releases/tag/v0.29.0
[S4]: https://learn.microsoft.com/en-us/power-bi/fundamentals/whats-new
[S5]: https://arxiv.org/abs/2610.33277
[S6]: https://www.nist.gov/programs-projects/super-intelligence-si-manufacturing
