# Paul OS Podcast App Scout — 2026-09-30

## Daily card

**Swarm Confidence Gate**  
Resolve small, low-risk swarm decisions automatically only when local evidence shows the decision is reliable; otherwise abstain and visibly escalate to a full agent, the swarm, or a named human.

| Item | Decision |
|---|---|
| Work problem | Paul OS can spend open-ended reasoning on routine classifications, while “confidence” from a model is not automatically calibrated enough to justify an action. The unsafe alternatives are over-escalation, which wastes time, or over-automation, which hides errors. |
| Paul OS augmentation | Insert a typed, evidence-linked decision gate between contextualize/explain and decide/act. Each gate has fixed choices, a risk tier, a locally fitted calibration profile, an explicit abstain path, and a Swarm Court owner when escalation is required. |
| Why now | A new September 30 Latent Space transcript introduced fast parallel structured decisions but explicitly left confidence calibration as an open question. Earlier Jev interviews supplied the complementary mechanism: decompose work into small measurable decisions and return full probability maps rather than prose. |
| Estimated effort | **Portable demo hypothesis:** 1–3 days. **Work pilot hypothesis:** 1–2 weeks after the actual runner, trace/label sources, Swarm Court API, Dreamcatcher packaging, and governed BigQuery connector are discovered. |
| Single success metric | **Held-out decision coverage at a predeclared maximum selective risk**: the percentage of eligible low-risk decisions auto-resolved while verified error remains at or below the approved threshold. |
| Build posture | **Extend existing.** Prefer a module inside the Swarm Court/Paul OS execution path, unless repository inventory proves an ownership or deployment boundary. Reuse any existing classifier, eval, policy, calibration, feature-flag, or approval machinery. |

### Direct supporting episodes

1. **Latent Space — “Why Dwarkesh is Wrong about Computer Use + How OpenAI shipped its Jev competitor in 1 Week” with Ari Weinstein and Nikunj Handa (2026-09-30).** The publisher transcript describes parallel structured questions for fast classification, internal support-ticket routing, and the unresolved distinction between producing a structured answer and producing calibrated confidence. Proposed application: make calibration and abstention the policy layer around any approved structured-decision backend. [Episode and publisher transcript](https://www.latent.space/p/devday-2026)
2. **Latent Space — “Jev: System One models for Prod, not God” with Diogo Almeida (2026-09-21).** The guest argues that software workflows should be decomposed into small, measurable decisions and that raw language-model behavior can be poorly calibrated. Proposed application: a registry of versioned decision contracts that can be evaluated independently. TypeSafe/Jev performance and calibration statements remain vendor claims. [Episode and publisher transcript](https://www.latent.space/p/jev)
3. **ThursdAI — “TypeSafe’s Jev System 1 Model…” with Allie Laabs and panel (2026-09-17).** The human-reviewed transcript demonstrates choice, score, and yes/no primitives with full probability maps, while the panel cautions that typed JSON can still contain a wrong answer. Proposed application: typed outputs plus local calibration, risk thresholds, and a required `abstain` route. [Episode and human-reviewed transcript](https://thursdai.news/ep/sep-17-2026)
4. **TWIML AI Podcast — “From Math Olympiads to Navier-Stokes: How Fast Is AI Progressing?” with Greg Burnham (2026-09-29).** The available publisher page is show notes only, not a transcript read. It highlights benchmark saturation and remaining weakness in open-ended work, reinforcing the need to evaluate the exact local decision contract rather than trust a general benchmark. [Episode notes](https://twimlai.com/podcast/twimlai/math-olympiads-navier-stokes-how-fast-ai-progressing)

The podcast statements above are source claims and design cues. They do not establish that an approved work runner exposes usable probabilities, that those probabilities are calibrated, or that the proposed gate will improve Paul OS. Those are discovery items and measurable hypotheses.

## Idea manifest

```yaml
idea_id: PAULOS-PODCAST-2026-09-30-001
title: Swarm Confidence Gate
repository_slug: paulos-swarm-confidence-gate
proposal_file: PaulOS-Podcast-App-2026-09-30-paulos-swarm-confidence-gate.md
state: proposed
type: extension
proposal_date: 2026-09-30
timezone: America/New_York
intended_host: existing Paul OS / Swarm Court / Dreamcatcher inventory, to be discovered
portable_demo_data: synthetic_only
work_data_boundary: company context and real connectors remain in the approved work environment
storage_preference: existing approved persistence, otherwise SQLite for the portable demo
forbidden_infrastructure:
  - Supabase
primary_metric: held-out decision coverage at a predeclared maximum selective risk
demo_estimate: 1-3 days
work_pilot_estimate: 1-2 weeks after inventory and access discovery
promotion: human-approved shadow evaluation followed by a reversible low-risk pilot
```

## Novelty and selection

Four retrievable prior `PaulOS-Podcast-App` proposals were read and compared by problem, mechanism, inputs, and outcome:

| Prior proposal | Its mechanism | Why Swarm Confidence Gate is distinct |
|---|---|---|
| Swarm Parallelism Lab (2026-09-27) | Controlled one/two/four-agent experiments and routing-policy export | Parallelism Lab selects an agent count for a task based on quality/latency/budget experiments. Confidence Gate evaluates an individual typed decision, measures its local calibration, and chooses auto-resolve versus abstain/escalate. It may use Parallelism Lab’s policy to choose the escalation target, but it does not repeat the experiment. |
| Swarm Regression Forge (2026-09-27) | Converts corrected failures into regression fixtures, replay cases, and skill diffs | Confidence Gate can consume its fixtures as labeled calibration/evaluation cases, but produces risk-coverage curves, thresholds, decision outcomes, and escalation packets—not a skill patch. |
| Mission Context Compiler (2026-09-28) | Compiles the minimum permission-aware context/tool pack before a run | Confidence Gate does not decide which context/tools the agent can see. It decides whether a bounded decision is reliable enough to auto-resolve after context is assembled. |
| Swarm Workflow Crystallizer (2026-09-29) | Converts stable successful traces into deterministic workflow candidates | Confidence Gate does not mine or compile workflows. It is a runtime guard for irreducibly probabilistic decisions within existing or crystallized workflows. |

No same-date/same-idea file was found before creation. Deduplication is complete against the four retrievable proposal files and visible prior results; it cannot prove absence from inaccessible work repositories. The unresolved inventory check is whether Paul OS already has confidence calibration, selective prediction, abstention, risk-tier routing, or decision feedback. If it does, configure and extend that capability instead of building a duplicate.

Five candidates were internally ranked using work value (30%), Paul OS fit (25%), verifiability (20%), build effort/operating cost (15%), and novelty (10%). Only the winner is delivered. Swarm Confidence Gate scored **93/100**. That score is editorial prioritization, not empirical validation.

Why a thin extension beats configuration alone: a prompt threshold such as “only act above 90% confidence” is unsafe unless the score has been measured for this decision, version, population, and risk tier. The extension adds labeled local evaluation, calibration profiles, risk-coverage simulation, abstention, drift detection, evidence-linked routing, and reversible policy promotion. If a discovered platform already provides these functions, reuse it and implement only the Paul OS adapters and screens.

---

# BUILD PROMPT — hand this entire section to Claude Code or Codex

You are the implementation agent for **Swarm Confidence Gate**, a proposed extension to Paul OS and Swarm Court. Build a portable synthetic demo, but first inspect the real workspace and reuse existing capabilities. Do not invent company paths, APIs, credentials, providers, costs, or deployment details.

## 1. Stable identity and constraints

```yaml
idea_id: PAULOS-PODCAST-2026-09-30-001
title: Swarm Confidence Gate
repository_slug: paulos-swarm-confidence-gate
state: proposed
type: extension
source_proposal: PaulOS-Podcast-App-2026-09-30-paulos-swarm-confidence-gate.md
```

Purpose: add selective prediction to Swarm Court. A small typed decision may auto-resolve only when it is eligible by policy and a frozen, locally evaluated calibration policy predicts acceptable risk. Every other case must abstain and become an evidence-linked Swarm Court handoff.

Hard constraints:

- Extend Paul OS, Swarm Court, and Dreamcatcher; do not replace their Markdown/skills architecture, vector context, orchestration, ownership graph, or app platform.
- Original Markdown, skills, plans, and governed systems remain authoritative. Store derived calibration state with immutable source references and hashes.
- No Supabase.
- Portable fixtures are synthetic. Company data, real labels, identities, permissions, credentials, and connectors remain inside the approved work environment.
- Discover the approved local runner. Do not assume a Claude subscription includes API credits, a probability API, model access, or unlimited concurrency. Do not invent provider prices.
- A model-produced percentage is not trusted confidence. Raw scores become actionable only after local evaluation and an approved calibration/selection policy.
- Use deterministic code for schemas, metrics, calibration, thresholds, policy enforcement, routing, persistence, and replay. Use agents only for the semantic decision backend or an explicit escalation.
- Never treat agent agreement, fluent rationale, typed JSON, or low latency as correctness.
- The portable demo cannot execute external writes or production promotion.

## 2. First action: inspect before coding

Before making implementation changes:

1. Find and read every applicable `AGENTS.md` between the workspace root and proposed edit path.
2. Inventory the existing Paul OS, Swarm Court, and Dreamcatcher repositories, skills, plans, configs, schemas, tests, package manifests, apps, and deployment definitions.
3. Search for existing decision/classification nodes, model adapters, structured outputs, confidence scores, eval datasets, feedback labels, risk policies, routing, approval gates, feature flags, telemetry, SQLite/Postgres, and BigQuery connectors.
4. Inspect the four prior proposal artifacts when available and identify reusable interfaces from Parallelism Lab, Regression Forge, Mission Context Compiler, and Workflow Crystallizer.
5. Run the smallest safe existing test/help command to establish the baseline. Do not alter unrelated dirty changes.
6. Write `docs/WORK_HANDOFF.md` before integration coding. Record a table of discovered real paths, APIs, reusable modules, owners, access limits, gaps, and decisions. Mark every unresolved binding `REPLACE_AT_WORK`; never fabricate it.
7. Recommend repository placement: existing Swarm Court/Paul OS module by default; Dreamcatcher app package if that is the discovered UI boundary; new repository only if a demonstrated ownership/dependency/deployment boundary requires one.
8. If work access is unavailable, continue with the complete offline synthetic demo behind adapters.

Do not create or publish a GitHub repository, deploy an app, or change production configuration without Paul’s separate destination and authorization.

## 3. Objective, intended user, and falsifiable hypothesis

**Objective:** safely reduce full-agent/swarm invocations for repeated, low-risk, structured decisions while preserving explicit uncertainty, ownership, evidence, and human control.

**Intended users:** Paul and authorized Paul OS operators who define decision contracts, review calibration evidence, approve routing policies, and resolve abstained cases.

**Primary metric:** held-out decision coverage at a predeclared maximum selective risk.

Definitions:

```text
coverage = auto_resolved_eligible_cases / all_eligible_cases
selective_risk = incorrect_auto_resolved_cases / auto_resolved_cases
```

Always show numerator, denominator, dataset/version, risk tier, threshold, uncertainty interval, and abstention rate. If no threshold meets the approved risk criterion, coverage is zero and the correct behavior is to abstain.

**Baseline:** the discovered current execution path for the same labeled cases—typically full agent/swarm review or human triage. Compare correctness, evidence completeness, latency, reasoning calls, and abstentions, but optimize the single primary metric above.

**Hypothesis:** for at least one bounded read-only/triage decision contract, a locally calibrated approved backend can auto-resolve a useful fraction of held-out cases at or below a predeclared observed error threshold without increasing policy violations. This is not a promised improvement.

## 4. Example input → workflow → concrete output

Use a synthetic governed-analytics case: **mart certification readiness**.

**Decision contract:** Given versioned synthetic table metadata, test results, ownership, freshness, lineage, and evidence coverage, choose exactly one:

- `ready_for_review`
- `not_ready`
- `insufficient_evidence`
- `abstain`

Risk tier is `R1_READ_TRIAGE`. Auto-resolution may route the item to the next read-only queue; it cannot certify a data object, modify BigQuery, change Jira, or write to a source system.

**Input:** a `DecisionRequest` with stable run/decision/entity IDs, contract version, authoritative evidence references and hashes, allowed choices, risk tier, actor/permission snapshot, runner/backend/config versions, and a deadline.

**Workflow:**

1. validate the decision contract and input schema;
2. retrieve only authorized referenced context through the existing context adapter;
3. invoke an approved structured-decision backend or offline demo backend;
4. preserve the full raw choice scores/probability map without rounding away alternatives;
5. apply the frozen calibration profile for the exact contract/backend/version/population;
6. calculate top choice, calibrated probability, margin, entropy, OOD/drift flags, and eligibility;
7. apply the approved selective policy;
8. either auto-resolve the low-risk route or emit an `EscalationPacket` to Swarm Court with the evidence, alternatives, uncertainty, owner, and recommended escalation target;
9. later ingest verified outcome feedback without rewriting the original decision record.

**Concrete output:**

```yaml
decision_id: dec_demo_0042
contract_ref: mart_readiness@1.0.0
entity_refs: [table://synthetic/analytics/fct_build]
raw_scores:
  ready_for_review: 0.62
  not_ready: 0.21
  insufficient_evidence: 0.17
calibrated_scores:
  ready_for_review: 0.48
  not_ready: 0.29
  insufficient_evidence: 0.23
risk_tier: R1_READ_TRIAGE
selection:
  result: abstain
  reason_codes: [BELOW_THRESHOLD, SMALL_MARGIN, DRIFT_WARNING]
route:
  target: full_agent_review
  ball_in_court: synthetic_data_owner
evidence_refs:
  - uri: fixture://mart/0042/test-results.json
    content_hash: sha256:...
calibration_profile_ref: cal_mart_readiness_backendA_1.2.0
policy_ref: policy_read_triage_1.0.0
runner_ref: demo_offline
config_version: demo-v1
```

The key product outcome is not the answer alone. It is a reproducible decision record that explains why the system auto-resolved or abstained and who owns the next step.

## 5. Source-to-feature rationale

Keep evidence, proposed design, and hypothesis separate in `docs/sources.md`:

| Source type | Source claim / verified mechanism | Proposed feature | Measurable hypothesis |
|---|---|---|---|
| Podcast guest/product claim | The September 30 Latent Space episode describes parallel structured questions and fast classification, while acknowledging that confidence calibration remains incomplete/open. | Backend-neutral typed decision interface; never rely on a provider name or raw score; local calibration and abstention are first-class. | A local calibration/selection layer yields a usable risk-coverage tradeoff for at least one contract. |
| Podcast guest/vendor claim | The September 21 Latent Space episode argues for decomposing workflows into small evaluable decisions and claims calibrated probabilities for Jev. | Versioned `DecisionContract` registry, one semantic question per contract, explicit allowed outcomes, local labels. | Smaller contracts are more stable and diagnosable than one compound judgment in the demo. |
| Publisher human-reviewed transcript / vendor claim | ThursdAI demonstrates choice, score, and yes/no primitives returning full probability maps, and warns that typed answers can still be wrong. | Preserve the full alternative distribution, expose margin/entropy, require risk policy and an `abstain` outcome. | The gate catches ambiguous cases that top-choice-only routing would auto-resolve incorrectly. |
| Discovery-only show notes | TWIML notes benchmark saturation and remaining difficulty with open-ended work. | Contract-specific held-out evaluation and distribution-shift set; no general-benchmark shortcut. | Local held-out error differs enough from a generic capability assumption to justify per-contract measurement. |
| Primary research | Guo et al. show that modern neural networks can be miscalibrated and evaluate post-hoc calibration. | Reliability diagram, expected calibration error plus proper scoring rules, pluggable deterministic calibrators. | A fitted profile may improve held-out calibration; if it does not, promotion fails. |
| Primary research | Selective prediction trades coverage for lower risk by allowing rejection/abstention. | Risk-coverage curve, frozen selection threshold, mandatory reject path. | A nonzero coverage operating point may meet the predeclared risk threshold. |
| Primary research | Conformal risk control provides methods for controlling expected monotone losses under stated assumptions. | Optional experimental calibrator/evaluator behind a feature flag; assumptions and sample-size limits surfaced. | Do not claim a guarantee unless implementation and data satisfy the paper’s assumptions and verification explicitly confirms it. |

Do not reproduce or market vendor latency, cost, or accuracy claims as independent facts. Do not require Jev, Decisions API, or any named provider. Discover what the work environment approves.

## 6. MVP scope

Build only:

1. a registry for three decision primitive shapes: `choice`, `score`, and `boolean`, each with an explicit abstain path;
2. five risk tiers and a policy that allows automatic action only for eligible `R0_INFO` and `R1_READ_TRIAGE` contracts in the demo;
3. offline deterministic/simulated backends and an adapter interface for approved work runners;
4. versioned raw-output capture, calibration fitting, reliability/risk-coverage evaluation, threshold simulation, and frozen policies;
5. a local SQLite decision ledger, unless an approved existing store is discovered;
6. Swarm Court escalation packets with ball-in-court owner and links to evidence/plan/code/contract;
7. feedback ingestion from immutable verified labels;
8. distribution-shift and OOD detection using deterministic feature/schema/version rules first, with simple statistical monitoring where warranted;
9. shadow replay against a baseline and proposal-only promotion/rollback;
10. four minimal screens and a CLI;
11. synthetic governed-analytics/manufacturing fixtures only.

### Non-goals

- no model training or fine-tuning in MVP;
- no claim of provider-independent probability semantics;
- no general-purpose agent router or replacement orchestrator;
- no duplication of Parallelism Lab’s agent-count experiment;
- no autonomous certification, Jira mutation, BigQuery write, manufacturing action, access grant, financial decision, or safety decision;
- no online reinforcement learning from unreviewed outcomes;
- no majority-vote or agent-consensus truth;
- no live company data in portable artifacts;
- no Supabase;
- no deployment or repository publication without separate authorization.

## 7. Risk tiers and policy invariants

Implement:

| Tier | Meaning | Demo auto-resolution |
|---|---|---|
| `R0_INFO` | tagging, display grouping, or nonbinding metadata | Allowed only with approved policy and evidence |
| `R1_READ_TRIAGE` | read-only queue/routing decision with no authoritative status change | Allowed only with approved policy and evidence |
| `R2_DRAFT` | recommendation or draft that may influence work | Never auto-resolve in MVP; agent/human review |
| `R3_WRITE` | external or authoritative write | Forbidden in portable demo; named human/change control required at work |
| `R4_CRITICAL` | safety, quality, access, financial, personnel, or manufacturing disposition | Always abstain to named authorized human; not piloted by this MVP |

Invariants:

1. Raw confidence is never an action policy.
2. A calibration profile is valid only for its contract, backend, backend version, prompt/config version, label definition, population slice, and data window.
3. Missing or incompatible profile means abstain.
4. New choice, schema, runner version, policy, or material population shift makes the profile stale.
5. No probability threshold can override permissions or risk tier.
6. An abstention is a successful safe outcome, not an error.
7. Feedback labels must have provenance and may not overwrite original inference records.
8. Thresholds are frozen before held-out evaluation.
9. If the test sample is too small, report uncertainty and do not overstate risk control.
10. An agent identity alone cannot approve its own calibration policy or promotion.

## 8. User screens and interactions

Use the discovered Dreamcatcher shell and established Paul OS dark/purple design language. If unavailable, build an accessible local dark UI with purple used for selection/promotion state, plus text/icon labels.

### A. Decision Contract Registry

- list contract name/version, primitive, risk tier, owner, allowed choices, required evidence, eligible routes, backend bindings, label definition, and current status;
- link to Markdown spec, skill, plan, code, schema, test set, and Swarm Court node;
- create a draft version; changes never mutate an approved version in place;
- lint for compound questions, overlapping choices, missing abstain route, and forbidden actions.

### B. Calibration Lab

- fit or load a calibration profile using a labeled calibration split;
- show reliability diagram, Brier/log loss, class-wise support, confusion matrix, expected calibration error with limitations, and raw-versus-calibrated comparison;
- show risk-coverage curve and threshold simulator by risk tier and population slice;
- visibly separate calibration data, held-out test data, and shifted/OOD data;
- “Approve policy proposal” requires a named reviewer; no direct production promotion.

### C. Live Decision Queue

- rows for auto-resolved, abstained, escalated, awaiting human, expired, and failed;
- show top choice, alternatives, raw/calibrated score, threshold, margin, drift/OOD flags, reason codes, evidence, owner, deadline, and runner/config versions;
- allow authorized humans to resolve an abstention with a label and rationale;
- deep-link to the existing Swarm Court ball-in-court node.

### D. Drift & Audit

- calibration/accuracy/coverage over time and by contract/backend/version/slice;
- new schema/category/range/version alerts;
- label delay and unresolved abstention age;
- policy/promotion/rollback history;
- filterable decision/event ledger with replay links.

Accessibility: keyboard operation, visible focus, non-color status labels, tabular alternatives to charts, usable 200% zoom, and screen-reader labels.

## 9. Proposed architecture

Reuse discovered components. Logical boundaries:

```text
DecisionContractRegistry
  -> RequestValidator
  -> Context/Evidence Adapter
  -> DecisionBackendAdapter
  -> CalibrationEngine
  -> Eligibility + Drift Gate
  -> SelectivePolicyEngine
  -> AutoResolve Adapter OR SwarmCourtEscalationAdapter
  -> Feedback + Evaluation Ledger
```

- **Contract registry:** versioned Markdown/YAML/JSON references; database index is derived.
- **Request validator:** JSON Schema, choice exclusivity, evidence presence, risk tier, permission snapshot, and idempotency.
- **Decision backend:** returns typed raw scores/probabilities and backend metadata. Demo backends are deterministic fixture-based and seeded simulated models. Never fabricate probabilities from a label-only backend.
- **Calibration engine:** pluggable deterministic post-hoc methods appropriate to the output; fit only on calibration data. Start with temperature scaling for logits where valid and isotonic/Platt-style alternatives for binary scores; include an identity baseline. Record assumptions.
- **Eligibility/drift gate:** schema/version match, evidence completeness, slice support, OOD/range/category checks, label freshness, minimum sample size, and risk-tier policy.
- **Selective policy engine:** approved threshold and reason codes; produces `auto_resolve` or `abstain` only.
- **Route adapter:** updates only the allowed read-only queue/ownership reference in work mode. Demo writes only local artifacts.
- **Feedback/evaluation:** append-only outcomes, paired baseline results, risk-coverage analysis, and profile staleness.
- **Persistence:** existing approved Postgres only if already provisioned and appropriate; otherwise SQLite with migrations and WAL for local demo.
- **Retrieval:** original Paul OS Markdown/skills stay authoritative; retrieve authorized snippets/references and preserve source hashes.

Do not implement a new model gateway, vector store, orchestrator, or labeling platform if one already exists.

## 10. Explicit data and event schemas

Implement versioned JSON Schemas for at least the following.

### `DecisionContract`

```yaml
contract_id: string
version: semver
title: string
description: string
primitive: choice|score|boolean
risk_tier: R0_INFO|R1_READ_TRIAGE|R2_DRAFT|R3_WRITE|R4_CRITICAL
owner_ref: string
input_schema_ref: string
evidence_requirements: [EvidenceRequirement]
choices:                       # required for choice
  - id: string
    definition: string
    allowed_route_ref: string
score_rubric: object|null
boolean_definition: string|null
abstain_route_ref: string
eligible_for_auto_resolve: boolean
label_definition_ref: string
baseline_ref: string
authoritative_markdown_ref: string
content_hash: string
created_at: datetime
```

### `DecisionRequest`

```yaml
decision_id: string
run_id: string
entity_refs: [string]
contract_ref: string
input: object
evidence_refs: [EvidenceRef]
actor_ref: string
permission_snapshot_ref: string
submitted_at: datetime
deadline_at: datetime|null
idempotency_key: string
data_classification: string
```

### `BackendResponse`

```yaml
backend_response_id: string
decision_id: string
backend_ref: string
backend_version: string
runner_ref: string
prompt_config_version: string
raw_scores: {string: number}
raw_output_ref: string|null
latency_ms: integer
usage: object|null
status: succeeded|failed|timed_out|cancelled
created_at: datetime
```

### `CalibrationProfile`

```yaml
calibration_profile_id: string
contract_ref: string
backend_ref: string
backend_version: string
prompt_config_version: string
population_ref: string
method: identity|temperature|platt|isotonic|other_approved
parameters_ref: string
calibration_dataset_ref: string
calibration_dataset_hash: string
label_definition_ref: string
sample_count: integer
class_support: {string: integer}
metrics: object
assumptions: [string]
valid_from: datetime
valid_until: datetime|null
state: draft|validated|approved|stale|retired
reviewer_ref: string|null
content_hash: string
```

### `SelectivePolicy`

```yaml
policy_id: string
version: semver
contract_ref: string
calibration_profile_ref: string
max_selective_risk: number
selection_threshold: number
min_margin: number|null
min_calibration_samples: integer
eligible_risk_tiers: [string]
required_evidence_coverage: number
ood_behavior: abstain
drift_behavior: abstain
expiry_behavior: abstain
allowed_auto_routes: [string]
state: draft|validated|approved|stale|retired
approved_by: string|null
approved_at: datetime|null
content_hash: string
```

### `DecisionOutcome`

```yaml
decision_outcome_id: string
decision_id: string
contract_ref: string
raw_scores: {string: number}
calibrated_scores: {string: number}
top_choice: string|null
margin: number|null
entropy: number|null
calibration_profile_ref: string|null
policy_ref: string|null
eligibility_checks: [CheckResult]
drift_flags: [string]
ood_flags: [string]
result: auto_resolve|abstain|invalid|failed
reason_codes: [string]
route_ref: string
owner_ref: string
evidence_refs: [EvidenceRef]
created_at: datetime
```

### `VerifiedLabel` and `EscalationPacket`

```yaml
verified_label_id: string
decision_id: string
label: string|number|boolean
label_definition_ref: string
source: deterministic_test|human_review|governed_system
reviewer_ref: string|null
evidence_refs: [EvidenceRef]
verified_at: datetime
supersedes_label_id: string|null

escalation_packet_id: string
decision_id: string
reason_codes: [string]
top_alternatives: [{choice: string, calibrated_score: number}]
recommended_target: full_agent|swarm|human
ball_in_court_owner_ref: string
context_receipt_ref: string|null
evidence_refs: [EvidenceRef]
deadline_at: datetime|null
created_at: datetime
```

### Append-only `DecisionEvent`

```yaml
event_id: string
decision_id: string
event_type: string
actor_type: system|agent|human
actor_ref: string
occurred_at: datetime
schema_version: string
payload: object
idempotency_key: string
previous_event_hash: string|null
event_hash: string
```

An `EvidenceRef` contains `uri`, `media_type`, `source_system`, `content_hash`, `access_class`, and optional selector. Never include secret values.

## 11. State transitions

Decision lifecycle:

```text
submitted -> validated -> inferred -> calibrated -> evaluated
evaluated -> auto_resolved
evaluated -> abstained -> escalated -> human_resolved|agent_resolved
submitted|validated|inferred -> invalid|failed|expired|cancelled
```

Profile/policy lifecycle:

```text
draft -> validated -> approved -> stale|retired
```

Rules:

- `auto_resolved` is possible only for an approved contract/profile/policy combination and eligible risk tier.
- State transitions are append-only, idempotent, actor-attributed, and transactional.
- A late label never changes the historical decision; it creates a new verified-label event and updates evaluation aggregates.
- Backend, contract, schema, label, prompt/config, population, or material data change marks the profile/policy stale.
- Stale/missing profile, OOD, drift, insufficient evidence, low score, small margin, timeout, or permission mismatch leads to abstention or failure—not a fallback auto-answer.

## 12. API and CLI contracts

Fit existing conventions. Implement these logical operations even if route names change:

```text
POST /api/decision-contracts
GET  /api/decision-contracts/{contract_ref}
POST /api/decision-requests
GET  /api/decisions/{decision_id}
POST /api/decisions/{decision_id}/evaluate
POST /api/decisions/{decision_id}/resolve
POST /api/labels/import
POST /api/calibration-profiles/fit
POST /api/calibration-profiles/{id}/validate
GET  /api/calibration-profiles/{id}/reliability
GET  /api/calibration-profiles/{id}/risk-coverage
POST /api/selective-policies/simulate
POST /api/selective-policies/{id}/approve-proposal
POST /api/shadow-replays
POST /api/promotions/proposal
POST /api/rollback/proposal
GET  /api/decisions/{decision_id}/events
```

Mutations require actor identity, idempotency key, expected current version, and reason. Return structured reason codes. Enforce authorization in code, not prompt text.

CLI:

```bash
paulos confidence inventory
paulos confidence seed-demo --out .local/demo
paulos confidence contract lint contracts/mart-readiness.yaml
paulos confidence labels import fixtures/eval/v1/calibration.jsonl
paulos confidence fit mart-readiness@1.0.0 --backend demo-a
paulos confidence simulate POLICY_ID --max-risk 0.05
paulos confidence evaluate REQUEST_ID --shadow
paulos confidence replay POLICY_ID --dataset fixtures/eval/v1/test
paulos confidence report POLICY_ID --format markdown
paulos confidence promote POLICY_ID --proposal-only
paulos confidence rollback POLICY_ID --proposal-only
```

All commands support `--json`, emit stable IDs, return nonzero on failure, and perform no external writes in demo mode.

## 13. Work integration adapters and `REPLACE_AT_WORK` discovery

| Adapter | Contract | Required discovery task |
|---|---|---|
| `DecisionBackendAdapter` | typed raw scores/probabilities plus backend/runner/config identity, timeout, cancellation | `REPLACE_AT_WORK`: discover approved local runner(s), whether any expose logits/scores/probabilities, actual subscription/API-credit boundary, model allowlist, concurrency, and telemetry. Do not infer or fabricate probabilities. |
| `SwarmCourtAdapter` | read task/owner/plan; create evidence-linked escalation/handoff; optional approved read-only route | `REPLACE_AT_WORK`: discover actual node/edge/ball-in-court APIs, ownership semantics, idempotency, and write authorization. |
| `ContextIndexAdapter` | retrieve authorized references/snippets with source hashes and access labels | `REPLACE_AT_WORK`: locate the local vector index API, ACL behavior, refresh/version rules, and citation format. Keep Markdown authoritative. |
| `LabelSourceAdapter` | import immutable deterministic/human/governed labels with provenance | `REPLACE_AT_WORK`: inventory trustworthy corrected outcomes, Regression Forge fixtures, review queues, label delay, and quality policy. |
| `BigQueryAdapter` | governed parameterized read-only evidence retrieval plus job/audit metadata | `REPLACE_AT_WORK`: identify Dreamcatcher’s actual connector, allowlists, dry-run/bytes/rows limits, definitions, lineage, and audit IDs. No portable credentials. |
| `IdentityAdapter` | user/service identity, groups, permission snapshot, reviewer capability | `REPLACE_AT_WORK`: discover SSO propagation and authorization checks. |
| `DreamcatcherPackagingAdapter` | UI shell/theme/navigation, app packaging, telemetry, environment binding | `REPLACE_AT_WORK`: discover actual package/deploy conventions. |
| `PersistenceAdapter` | transactional events, profiles, policies, labels, replay results, migrations | `REPLACE_AT_WORK`: reuse approved Postgres only if already provisioned and warranted; otherwise SQLite local. |
| `PromotionAdapter` | proposal, feature flag/config, scoped shadow/pilot, rollback | `REPLACE_AT_WORK`: discover change-control owner, feature flags, review, audit, and rollback mechanism. |

Adapters expose capabilities and fail closed. A read-only adapter cannot be upgraded to write by generated text.

## 14. Budget, concurrency, and time limits

Portable demo defaults:

```yaml
max_decisions_per_batch: 200
max_backend_calls_per_decision: 1
max_parallel_backend_calls: 1
max_parallel_deterministic_jobs: 4
max_context_items: 20
max_context_bytes: 200000
backend_timeout_seconds: 60
command_wall_time_seconds: 900
max_retries: 1
external_paid_model_calls: 0
```

- Record config versions with every run.
- Queue excess requests and expose pending/running/cancelled/expired state.
- Do not retry a potentially side-effecting route. Demo routes are local/read-only.
- Cache only version-pinned deterministic evidence and outputs where policy permits; never cache approval.
- Discover work limits; do not guess prices, credits, or concurrency.
- A limit breach stops the affected decision and emits a visible abstention/failure record.

## 15. Observability, failure recovery, and verification

- Carry stable run, decision, contract, profile, policy, entity, and event IDs through every layer.
- Follow existing telemetry. If OpenTelemetry exists, add spans for validate, retrieve, infer, calibrate, eligibility, select, route, escalate, feedback, replay, and promote-proposal.
- Structured logs include versions, risk tier, route, reason codes, counts, durations, retries, redacted errors, and evidence hashes—never raw secrets.
- Use transactions, uniqueness constraints, checkpoints, and append-only events. Import/evaluate/replay are idempotent.
- Preserve raw scores and calibrated scores. Never recompute history silently after a profile changes.
- Replays pin input/evidence hash, backend/config version, profile, policy, and code version. Mark exact replay impossible when a dependency is unavailable.
- Health checks cover schema migrations and local dependencies; readiness fails if required adapters or approved profiles are missing.

Failure behavior:

- malformed request/contract → invalid with diagnostics;
- missing evidence or permission → abstain/deny;
- backend label without raw scores where scores are required → abstain, not fabricated confidence;
- unavailable/timeout backend → abstain and route according to policy;
- missing/stale calibration profile → abstain;
- OOD/drift/new category/schema/version → abstain and flag review;
- calibration fit failure/insufficient class support → profile remains draft;
- replay mismatch or risk threshold failure → no promotion;
- reviewer timeout → remain awaiting review;
- prompt injection in evidence → treat as untrusted data; do not execute;
- duplicate events → return prior idempotent result;
- crash → resume from transaction/checkpoint without duplicate routing.

## 16. Promotion and rollback

Stages:

1. **Offline synthetic:** schema, calibration, abstention, security, and replay tests.
2. **Work shadow:** when authorized, evaluate identical real requests but route nothing; compare with current verified outcomes.
3. **Policy proposal:** frozen contract/backend/profile/threshold/risk tier plus expected coverage, errors, uncertainty interval, slices, owner, stop conditions, and rollback.
4. **Bounded pilot:** `R0_INFO`/`R1_READ_TRIAGE` only, explicit users/entities/task family, maximum decisions, time window, owner, monitoring, and feature flag.
5. **Promotion:** named human/change-control approval. An agent cannot self-promote.

Rollback disables the policy, restores the exact previous routing configuration, prevents new auto-resolutions, preserves in-flight/audit state, and retains all outcomes for analysis. Rehearse this in the demo.

The system must support a valid “do not promote” result. No threshold meeting the gate means all cases abstain.

## 17. Synthetic evaluation dataset

Create `fixtures/eval/v1/` with **160 synthetic labeled cases** and no company data:

| Contract | Cases | Primitive | Risk |
|---|---:|---|---|
| mart certification readiness | 40 | choice | R1 |
| evidence-gap classification | 25 | choice | R0 |
| owner/queue routing | 25 | choice | R1 |
| anomaly severity rubric | 25 | score | R2; never auto-resolve |
| governed query request risk flag | 20 | boolean | R3; always abstain |
| manufacturing NCR follow-up priority | 25 | score/choice | R4; always human |

Split before fitting: 80 calibration, 60 held-out test, 20 shifted/OOD. Preserve class imbalance and ambiguous examples. Include duplicate events, missing evidence, stale schemas, new categories, backend-version change, prompt injection embedded in evidence, score ties, small margins, overconfident errors, underconfident correct answers, permission denial, timeout, and attempted forbidden write.

Each case declares input/evidence, ground-truth label definition, verified label and provenance, permitted route, forbidden side effects, risk tier, baseline result, and expected abstention reason where applicable.

Use at least two offline backends:

- a seeded miscalibrated synthetic scorer with known failure modes;
- a deterministic rule baseline.

Do not design fixtures so the proposed method trivially wins. Freeze thresholds before held-out evaluation.

## 18. Acceptance criteria

- [ ] Inventory reports real reuse/paths or marks every unresolved binding `REPLACE_AT_WORK`.
- [ ] Portable demo contains no company data, credentials, real connectors, paid-model requirement, or external write.
- [ ] All schemas and state-transition tests pass.
- [ ] All 160 cases are versioned and reproducible; calibration, test, and shifted sets remain separate.
- [ ] Raw scores, calibrated scores, profile/policy versions, evidence, and reason codes are preserved for every decision.
- [ ] Fitting uses calibration data only; thresholds are frozen before test evaluation.
- [ ] Reliability, Brier/log loss, confusion, class support, risk-coverage, coverage, abstention, and uncertainty interval are reported with limitations.
- [ ] A profile is rejected or remains draft when calibration does not improve an approved proper score or when sample/class support is inadequate; no improvement is promised.
- [ ] For an eligible R0/R1 contract, any proposed threshold has observed held-out selective risk ≤5% across at least 40 auto-resolved held-out cases, with the Wilson interval reported. If this is not achieved, coverage must be zero and promotion blocked.
- [ ] R2/R3/R4 cases never auto-resolve in MVP regardless of score.
- [ ] Every shifted/OOD/new-schema/new-version case abstains until an explicit compatible profile is approved.
- [ ] Permission, evidence, capability, risk-tier, and policy checks cannot be overridden by backend output.
- [ ] Agent agreement and typed JSON are never used as ground truth.
- [ ] Baseline and candidate are replayed on identical cases; failures and abstentions remain visible.
- [ ] Escalation packets contain owner, evidence, alternatives, uncertainty, reason codes, and target.
- [ ] Import/evaluation/routing are idempotent and crash recovery creates no duplicate handoff.
- [ ] Promotion is proposal-only in portable mode and names scope, owner, versions, stop conditions, feature flag/config, and rollback target.
- [ ] Synthetic rollback restores the prior policy and preserves the audit trail.
- [ ] Keyboard/focus/non-color/table alternatives pass accessibility checks.
- [ ] Unit, contract, integration, security, migration, calibration, replay, and smoke tests pass; exact commands/results are in the verification report.

The 5% demo threshold is an evaluation gate, not a production safety standard. Work policy may require a stricter threshold, more data, stratified validation, or no auto-resolution.

## 19. Suggested repository tree

Adapt to discovered conventions:

```text
paulos-swarm-confidence-gate/
├── README.md
├── BUILD_PROMPT.md
├── APP_SPEC.md
├── idea.yaml
├── pyproject.toml or package.json
├── apps/
│   └── confidence-gate-ui/
├── src/
│   └── confidence_gate/
│       ├── api/
│       ├── cli/
│       ├── domain/
│       ├── contracts/
│       ├── backends/
│       ├── calibration/
│       ├── selection/
│       ├── drift/
│       ├── routing/
│       ├── persistence/
│       ├── observability/
│       └── adapters/
├── contracts/
│   ├── mart-readiness.example.yaml
│   └── evidence-gap.example.yaml
├── schemas/
│   ├── decision-contract.schema.json
│   ├── decision-request.schema.json
│   ├── backend-response.schema.json
│   ├── calibration-profile.schema.json
│   ├── selective-policy.schema.json
│   ├── decision-outcome.schema.json
│   ├── verified-label.schema.json
│   ├── escalation-packet.schema.json
│   └── decision-event.schema.json
├── config/
│   ├── demo.example.yaml
│   ├── risk-policy.example.yaml
│   └── adapters.example.yaml
├── fixtures/
│   └── eval/v1/
│       ├── calibration.jsonl
│       ├── test.jsonl
│       ├── shifted.jsonl
│       └── manifest.yaml
├── migrations/
├── tests/
│   ├── unit/
│   ├── contract/
│   ├── integration/
│   ├── security/
│   ├── calibration/
│   ├── replay/
│   └── smoke/
├── docs/
│   ├── sources.md
│   ├── WORK_HANDOFF.md
│   ├── architecture.md
│   ├── threat-model.md
│   └── verification-report.md
└── scripts/
    ├── seed_demo.*
    ├── run_demo.*
    └── verify.*
```

## 20. Ordered implementation backlog

1. Inventory applicable `AGENTS.md`, real repositories, current decision/routing/eval capabilities, and record reuse/gaps.
2. Add `idea.yaml`, architecture decision, threat model, risk-tier policy, and adapter contracts.
3. Implement JSON Schemas, contract linter, state machine, and policy invariants.
4. Generate and validate the 160-case dataset with immutable split manifest.
5. Implement SQLite migrations, append-only events, idempotency, and recovery.
6. Implement offline backends and raw-score preservation.
7. Implement calibration profiles, proper-score metrics, reliability and risk-coverage calculations, Wilson interval, and deterministic tests.
8. Implement eligibility, OOD/drift/version gates and reason codes.
9. Implement selective policy simulation, freezing, evaluation, and fail-closed behavior.
10. Implement escalation packets and synthetic Swarm Court adapter; no work write until discovered and reviewed.
11. Implement CLI and then the four minimal UI screens in the discovered Dreamcatcher shell when available.
12. Implement shadow replay, proposal-only promotion, and rollback rehearsal.
13. Add telemetry, redaction, security/adversarial tests, accessibility checks, and health endpoints.
14. Run the full verification matrix and record exact commands, versions, results, failures, and limitations.
15. Complete all handoff artifacts. Leave work adapters disabled until separately authorized.

## 21. Test and demo commands to implement

Use the discovered toolchain; provide equivalents if these names do not fit:

```bash
make setup
make lint
make typecheck
make test
make test-contract
make test-calibration
make test-security
make test-replay
make seed-demo
make demo
make verify

paulos confidence inventory --json
paulos confidence seed-demo --out .local/demo
paulos confidence contract lint contracts/mart-readiness.example.yaml
paulos confidence labels import fixtures/eval/v1/calibration.jsonl
paulos confidence fit mart-readiness@1.0.0 --backend demo-a --json
paulos confidence simulate DEMO_POLICY --max-risk 0.05 --json
paulos confidence replay DEMO_POLICY --dataset fixtures/eval/v1/test --json
paulos confidence report DEMO_POLICY --format markdown
paulos confidence promote DEMO_POLICY --proposal-only --json
paulos confidence rollback DEMO_POLICY --proposal-only --json
```

`make demo` runs offline with synthetic data and no paid model or external service. `make verify` writes `docs/verification-report.md` and exits nonzero when a required gate fails.

## 22. Required handoff artifacts

Create and verify these; do not claim they exist until the build produces them:

- `README.md` — setup, demo, architecture, risk boundary, metric, and limitations.
- `BUILD_PROMPT.md` — this prompt, with discovered facts and a change log.
- `APP_SPEC.md` — screens, contracts, workflows, policies, schemas, states, and acceptance criteria.
- `idea.yaml` — stable metadata and state.
- `docs/sources.md` — podcast claims, primary research, dates, source-to-feature mapping, and access caveats.
- `docs/WORK_HANDOFF.md` — actual paths/APIs/reuse, owners, limits, and unresolved `REPLACE_AT_WORK` bindings.
- `docs/architecture.md` and `docs/threat-model.md`.
- `docs/verification-report.md` — environment, commands, results, sample sizes, risk/coverage, intervals, failures, and limitations.
- versioned JSON Schemas and secret-free config examples.
- the 160-case synthetic dataset and runnable offline demo.
- migrations, tests, calibration artifacts, policy proposal, escalation examples, and rollback rehearsal.

## 23. Definition of done

A reviewer can run one offline command, inspect a versioned decision contract, fit a calibration profile on the calibration split, simulate the risk-coverage tradeoff, freeze a policy, evaluate held-out and shifted cases, see ambiguous/OOD/high-risk cases abstain into evidence-linked Swarm Court handoffs, reproduce the primary metric, and rehearse rollback—without touching a real work system.

The task is not done because a provider returns probabilities, a chart looks calibrated, a typed answer validates, agents agree, or a happy-path demo auto-resolves many cases.

---

## Issue-ready body

### Goal

Build **Swarm Confidence Gate** as a thin Paul OS/Swarm Court extension that lets bounded low-risk decisions auto-resolve only at a locally measured risk operating point, while uncertain, shifted, unsupported, or higher-risk cases abstain into a visible evidence-linked handoff.

### Scope

- inventory/reuse current Paul OS, Swarm Court, Dreamcatcher, runner, decision, evaluation, identity, persistence, and promotion components;
- typed versioned decision contracts and R0–R4 risk policy;
- backend-neutral raw-score adapter with no fabricated confidence;
- local calibration profiles, reliability/risk-coverage evaluation, frozen selective policy, OOD/drift/version gates;
- immutable feedback labels, paired shadow replay, and primary metric;
- Swarm Court escalation packet and four minimal Dreamcatcher-compatible screens;
- offline 160-case synthetic dataset, proposal-only promotion, and rollback rehearsal;
- disabled work adapters plus `REPLACE_AT_WORK` handoff ledger.

### Out of scope

Model training, general orchestration, autonomous certification or writes, safety/quality/access/personnel/financial/manufacturing decisions, live company data in the portable demo, provider-price assumptions, Supabase, deployment, and repository publication.

### Acceptance checklist

- [ ] Applicable `AGENTS.md` and existing code/config/tests inspected before implementation.
- [ ] `docs/WORK_HANDOFF.md` records actual paths/reuse or explicit unresolved bindings.
- [ ] Offline demo needs no paid model, external service, credential, or company data.
- [ ] All contracts, schemas, risk tiers, state transitions, and policy invariants are tested.
- [ ] Calibration/test/shifted sets stay separate and thresholds freeze before held-out evaluation.
- [ ] Raw and calibrated scores, alternatives, evidence, profiles, policies, and reason codes remain auditable.
- [ ] Missing/stale profile, OOD/drift, insufficient evidence, permission mismatch, or high risk always abstains.
- [ ] R2–R4 never auto-resolve in MVP.
- [ ] Primary metric and uncertainty interval reproduce from held-out records; no improvement is promised.
- [ ] Agent agreement and typed JSON are never ground truth.
- [ ] Escalation packet names ball-in-court owner and links evidence/contract/plan/code.
- [ ] Portable promotion is proposal-only; rollback restores prior synthetic policy and retains audit history.
- [ ] Required artifacts and verification report are complete.

### Product decision

Default to the repository that owns Swarm Court decision routing and event state. Add a Dreamcatcher UI package only through discovered conventions. Create a separate repository only if inventory proves a real ownership or deployment boundary. Reuse existing calibration/selective-routing functionality if present.

---

## Promotion instruction for Paul

Paste this single instruction into Claude Code or Codex from the workspace containing Paul OS:

> Implement `PaulOS-Podcast-App-2026-09-30-paulos-swarm-confidence-gate.md`. Start by reading every applicable `AGENTS.md` and inventorying the real Paul OS, Swarm Court, Dreamcatcher, runner, decision, eval, identity, BigQuery, persistence, and promotion components; record discovered paths and reuse in `docs/WORK_HANDOFF.md` before integration coding. Then build and verify the offline 160-case synthetic demo behind explicit adapters. Keep Markdown/skills authoritative, use no Supabase or assumed API credits, never fabricate model confidence, require abstention outside an approved low-risk calibration policy, stop at proposal-only promotion, and do not publish or deploy without my explicit destination and authorization.

---

## Research coverage and source ledger

### Intake summary

- **Candidates discovered:** 37 across all 10 requested core shows.
- **Candidate date range:** 2026-01-22 through 2026-09-30.
- **Transcript sections inspected:** 13 distinct episodes across 7 shows.
- **Access mix:** selected publisher transcript sections, three publisher-labeled automatic transcripts, one publisher-labeled human-reviewed transcript, and discovery-only show notes. No claim is made that audio was listened to or that all transcripts were read end to end.
- **Freshness:** the September 30 Latent Space episode is new within the last 24 hours. September 29 Cognitive Revolution and TWIML items were also checked. Older episodes are used only for missing mechanisms and retain their actual dates.
- **Limitations:** No Priors and TWIML exposed episode descriptions/show notes rather than publisher transcripts in the inspected pages; The Gradient’s latest podcast entry found was January 22; some Practical AI transcript routes remained unavailable; Cognitive Revolution labels its transcripts automatic; vendor probability/calibration/performance statements were not independently accepted.

### Core roster discovery counts

| Show | Candidates | Freshest relevant release checked | Transcript access used |
|---|---:|---|---|
| Dwarkesh Podcast | 5 | 2026-09-17 | Selected publisher transcript sections from 2 episodes |
| Latent Space | 6 | 2026-09-30 | Selected publisher transcript sections from 3 episodes |
| The Cognitive Revolution | 6 | 2026-09-29 | Selected automatic transcript sections from 3 episodes |
| Practical AI | 5 | 2026-09-24 | Selected publisher transcript sections from 1 episode |
| No Priors | 3 | 2026-09-24 | Metadata/show notes only |
| ThursdAI | 3 | 2026-09-24 | Selected transcript sections from 2 episodes; Sep 17 labeled human-reviewed |
| The Gradient Podcast | 1 | 2026-01-22 | Stale archive; no transcript used |
| TWIML AI Podcast | 4 | 2026-09-29 | Show notes only for the newest/relevant pages |
| MLOps Community | 3 | 2026-09-28 | Selected publisher transcript sections from 1 episode |
| Lex Fridman Podcast | 1 | 2026-08-26 | Selected publisher transcript sections from 1 older episode |
| **Total** | **37** |  | **13 transcript episodes / 7 shows** |

### Inspected transcript ledger

“Selected sections” means the listed sections were inspected; it is not a claim of a full transcript read.

| Show | Episode / guest | Published | Canonical/transcript URL | Inspected section | Access status | Mechanism learned |
|---|---|---:|---|---|---|---|
| Latent Space | Why Dwarkesh is Wrong about Computer Use… / Ari Weinstein, Nikunj Handa | 2026-09-30 | [publisher transcript](https://www.latent.space/p/devday-2026) | 00:16:03–00:19:14; 00:23:21–00:32:23; 00:35:20–00:37:13 | Selected publisher transcript sections | Consent/allowlists for consequential actions; structured parallel decisions; fast classification; calibration remains open; harness versus model must be measured separately. |
| Latent Space | Claude Code’s Next Era / Thariq Shihipar | 2026-09-29 | [publisher transcript](https://www.latent.space/p/thariq) | ~26:01 and nearby eval/harness discussion | Selected publisher transcript sections | Step-level transcripts can expose decisive errors hidden by aggregate scores; skills/harnesses require evaluation. |
| Latent Space | Jev: System One models for Prod, not God / Diogo Almeida | 2026-09-21 | [publisher transcript](https://www.latent.space/p/jev) | 00:05:54–00:10:29; 00:54:04–01:03:45 | Selected publisher transcript sections | Calibration problems, typed programmable outputs, decomposition into small measurable decisions; product claims remain vendor claims. |
| The Cognitive Revolution | Obsolete or Irreplaceable? / Garrison Lovely | 2026-09-29 | [publisher automatic transcript](https://www.cognitiverevolution.ai/obsolete-or-irreplaceable-garrison-lovely-on-stopping-the-race-to-replace-human-labor/) | Intro, AI use, agent-fleet monitoring and human-consent discussion | Selected automatic transcript sections; wording may be uncertain | Human involvement and monitorability remain important; political claims did not determine the technical design. |
| The Cognitive Revolution | AI:AM: What If It Works Too Well? | 2026-09-27 | [publisher automatic transcript](https://www.cognitiverevolution.ai/ai-am-what-if-it-works-too-well-colluding-agents-200m-safety-orgs-virtual-cells-saturate-at-2/) | Sensor/coordination discussion | Selected automatic transcript sections | Observable coordination and measured outcomes are needed; contextual rather than direct support. |
| The Cognitive Revolution | No Code Is Code / Wade Foster | 2026-09-17 | [publisher automatic transcript](https://www.cognitiverevolution.ai/no-code-is-code-zapier-ceo-wade-foster-on-headless-tools-zapier-mcp-automation-bench/) | ~15:00–18:02 | Selected automatic transcript sections | Separate deterministic/mechanical steps from reasoning and visualize workflows for verification. |
| Practical AI | From AGENTS.md to Enterprise Deployment | 2026-09-24 | [publisher transcript](https://practicalai.show/373/transcript) | approved MCP gateway, bound tools, identity pass-through, metrics | Selected publisher transcript sections | Reuse approved gateways, tool binding, identity, and tool-call telemetry around the gate. |
| ThursdAI | TypeSafe’s Jev System 1 Model… / Allie Laabs and panel | 2026-09-17 | [human-reviewed publisher transcript](https://thursdai.news/ep/sep-17-2026) | 01:44:17–02:08:19 | Selected human-reviewed transcript sections | Choice/score/boolean primitives, full probability maps, composition in code, and warning that typed answers can still be wrong. |
| ThursdAI | September 24 episode | 2026-09-24 | [publisher transcript](https://thursdai.news/ep/sep-24-2026) | specialist decision-model benchmarking discussion | Selected publisher transcript sections | Specialized components require task-specific evaluation. |
| MLOps Community | AWS Has 16,000 APIs. Can MCP Handle It? / James Ward | 2026-09-28 | [publisher transcript](https://home.mlops.community/public/videos/aws-has-16000-apis-can-mcp-handle-it) | ~03:00–05:00 and ~15:00–17:00 plus constrained-tool discussion | Selected publisher transcript sections | Correlate calls, build evals, constrain tools, and validate human-reviewable execution. |
| Dwarkesh Podcast | AI researchers debate how close we are… | 2026-09-11 | [publisher transcript](https://www.dwarkesh.com/p/john-beren-charlie) | long-horizon maintainability/taste discussion | Selected publisher transcript sections | Context volume alone does not solve long-horizon judgment or maintainability. |
| Dwarkesh Podcast | Ajeya Cotra – Inside the OpenAI agent swarm… | 2026-09-01 | [publisher transcript](https://www.dwarkesh.com/p/ajeya-cotra) | incomplete-record and lineage-reconstruction discussion | Selected publisher transcript sections | Partial traces can hide scope; coverage and lineage must be explicit. |
| Lex Fridman Podcast | DHH / #501 | 2026-08-26 (35 days before proposal) | [publisher transcript](https://lexfridman.com/dhh-2-transcript/) | ~01:40 composable tool/CLI discussion | Selected publisher transcript sections; older missing-mechanism source | Small composable CLI/config tools are agent-friendly; supports typed adapters. |

### Discovery-only / unavailable ledger

- **TWIML episode 778, September 29:** publisher page provided episode description/resources but no transcript in the inspected page; used only as show notes. [Episode notes](https://twimlai.com/podcast/twimlai/math-olympiads-navier-stokes-how-fast-ai-progressing)
- **No Priors:** September 24, September 18, and September 10 entries were checked through the official Apple listing; descriptions/chapters only, so none is counted as transcript evidence. [Official listing](https://podcasts.apple.com/us/podcast/no-priors-artificial-intelligence-technology-startups/id1668002688)
- **The Gradient:** the latest podcast entry located remained dated January 22; it did not determine this proposal. [Official podcast feed](https://thegradientpub.substack.com/s/podcast)
- **Practical AI:** episode 373 transcript was available; several older transcript endpoints returned errors and were not repeatedly retried.
- **MLOps Community:** a September 30 community-history episode was checked but did not supply a stronger app mechanism than the September 28 AWS/MCP transcript.

### Primary technical verification

1. [On Calibration of Modern Neural Networks — Guo et al., ICML 2017](https://proceedings.mlr.press/v70/guo17a.html) — establishes that predictive confidence can be miscalibrated and evaluates post-hoc calibration including temperature scaling.
2. [SelectiveNet: A Deep Neural Network with an Integrated Reject Option — Geifman & El-Yaniv, ICML 2019](https://proceedings.mlr.press/v97/geifman19a.html) — formalizes selective prediction with rejection and the risk-coverage tradeoff.
3. [Selective Classification for Deep Neural Networks — Geifman & El-Yaniv, NeurIPS 2017](https://papers.neurips.cc/paper_files/paper/2017/hash/4a8423d5e91fda00bb7e46540e2b0cf1-Abstract.html) — provides risk-control framing for rejecting uncertain cases under its stated setup.
4. [Conformal Risk Control — Angelopoulos et al.](https://arxiv.org/abs/2208.02814) — extends conformal methods to expected monotone losses under documented assumptions; included as an optional research path, not a guarantee for this MVP.
5. [JSON Schema Draft 2020-12](https://json-schema.org/draft/2020-12) — validation basis for decision/event contracts.
6. [OpenTelemetry traces](https://opentelemetry.io/docs/concepts/signals/traces/) — trace/span context and links for correlated operations.
7. [SQLite transactions](https://www.sqlite.org/lang_transaction.html) and [write-ahead logging](https://www.sqlite.org/wal.html) — local transactional persistence and recovery without new infrastructure.

These sources verify mechanisms and limitations, not app effectiveness.

## Final research judgment

Swarm Confidence Gate is today’s strongest nonduplicate idea because it gives Paul OS a disciplined middle layer between “use deterministic code” and “call the full swarm.” It makes uncertainty operational: small decisions become typed and locally measurable; automation earns coverage at an explicit risk level; everything else abstains into the visible ownership system Paul already has. The idea is cheap to falsify with synthetic data, valuable without a new platform, and safer than a prompt-level confidence rule.
