# PaulOS Podcast App Scout — 2026-10-03

## Daily card

**Name:** Swarm Delegation Contract Gate  
**Stable idea ID:** `paulos-app-2026-10-03-delegation-contract-gate`  
**Repository slug:** `paulos-swarm-delegation-contract-gate`  
**Classification:** backlog synthesis; `state=proposed`; `type=extension`

**One-sentence benefit:** Turn every agent-to-agent or agent-to-human handoff into a typed, versioned agreement that the receiver must acknowledge, clarify, or reject before work starts, then close it only when the returned artifact passes explicit acceptance checks.

**Work problem:** Swarm Court can make “ball in court” ownership visible while the actual handoff remains underspecified: objective, authoritative inputs, allowed assumptions, permissions, expected artifact, definition of done, and escalation conditions may live in prose or only in the delegator’s head. The receiver then has to guess whether to stop and ask or proceed on an assumption, and completion can mean “an answer arrived” rather than “the contract was satisfied.”

**How it augments Paul OS:** Add a contract and receipt layer to existing Swarm Court edges. Keep Markdown plans and skills authoritative; link each contract to the real node, plan, code, evidence, and stable run/entity IDs; project state into local SQLite; render acknowledgement, clarification, verification, and friction analytics in Dreamcatcher’s dark/purple visual language. This is not a replacement orchestrator.

**Why now:** No materially new October 3 release appeared on the checked core roster, so this is a **backlog synthesis**. Recent transcripts converge on a concrete gap: children need a sanctioned way to clarify a parent’s intent; persistent subagents need deliberate communication rules and externalized state; and growing agent fleets create governance/review volume. A small contract gate fits the existing system better than another general agent framework.

**Estimated effort:** portable synthetic demo hypothesis: **1–3 days**; work pilot hypothesis after repository and adapter discovery: **1–2 weeks**. These are estimates, not commitments.

**Single success metric:** **Verified first-pass handoff rate** — the percentage of completed delegated tasks whose first submitted artifact passes all required deterministic checks and an independent human rubric without clarification after submission or rework. Compare against replayed/current free-form delegation; do not assume improvement.

**Direct support:**

1. [Dwarkesh Podcast — Noam Brown: Agent swarms, alignment, & recursive self-improvement (2026-09-17)](https://www.dwarkesh.com/p/noam-brown), publisher transcript, selected section 00:11–00:16. Brown describes the child-agent dilemma: stop to ask a clarification question or guess the parent’s intent, and argues that basic inter-agent messaging permits clarification and reconciliation.
2. [Latent Space — Academia is for Ambition: Alex Zhang, MIT (2026-10-02)](https://www.latent.space/p/rlm), publisher transcript, selected section 00:52–00:57. Zhang describes deliberate rules for who subagents may communicate with, persistent subagents, and filesystem externalization for state.
3. [Agentic AI Foundation / MLOps Community — What Happens When Every Developer Has 20 AI Agents (2026-07-19)](https://home.mlops.community/public/videos/what-happens-when-every-developer-has-20-ai-agents), publisher-hosted video transcript, selected section 00:15–00:23. Stephen O’Grady argues that organizations will face a management/governance problem when agent and application counts explode. This older episode supplies a missing operational mechanism and is explicitly labeled older.
4. [Practical AI — From AGENTS.md to Enterprise Deployment (2026-09-24)](https://practicalai.show/373/transcript), publisher transcript, selected section 24:55–30:02. The guest describes per-user identity propagation, approved tool boundaries, and event monitoring rather than a generic shared service account.

**Recommendation:** Build as a thin extension inside the existing Paul OS / Swarm Court / Dreamcatcher boundary unless repository inspection proves there is no compatible extension point. Reuse an existing contract/evaluator/state-machine capability if one is discovered. The unresolved inventory check is the exact node/edge schema, message APIs, run IDs, identity model, verifier hooks, approved local runner, context-index interface, governed BigQuery connector, and Dreamcatcher packaging contract.

**Why a thin extension instead of configuration alone:** a template can encourage better delegation text, but it cannot atomically block ownership transfer until acknowledgement, bind a receiver to an immutable content hash and permission subset, enforce state transitions, run deterministic acceptance checks, produce a replayable receipt, or measure handoff friction. Those behaviors require a small stateful boundary. If those semantics already exist, configure and expose them instead of duplicating them.

---

## Copyable BUILD PROMPT

### Role

You are the implementation agent for Paul OS. Build the smallest safe, testable extension described below. Treat every repository path, existing API, runtime, connector, deployment target, and inventory item as unknown until discovered. Do not invent paths, credentials, provider prices, subscription entitlements, or concurrency limits. Do not publish a GitHub repository or deploy anything without Paul’s destination and authorization.

### Manifest

```yaml
idea_id: paulos-app-2026-10-03-delegation-contract-gate
title: Swarm Delegation Contract Gate
repository_slug: paulos-swarm-delegation-contract-gate
state: proposed
type: extension
proposal_date: 2026-10-03
proposal_timezone: America/New_York
selection_mode: backlog_synthesis
extends:
  - Paul OS Markdown and skills architecture
  - Swarm Court ownership graph
  - Dreamcatcher internal app shell
authoritative_source: existing Markdown plans and skills
portable_demo_data: synthetic_only
preferred_local_store: sqlite
forbidden_infrastructure:
  - supabase
primary_metric: verified_first_pass_handoff_rate
demo_estimate: 1-3 days
work_pilot_estimate: 1-2 weeks after inventory
status_note: estimates are hypotheses; measure before promotion
```

### Objective and intended user

Build a delegation-contract gate that sits on Swarm Court ownership edges. Before an agent or human accepts work, the receiver must see a compact typed contract and choose **Acknowledge**, **Clarify**, or **Reject**. Acknowledgement binds the receiver to a specific contract version and content hash. Work cannot move to `active` until acknowledgement succeeds. Submission creates a structured receipt; deterministic checks run before any reasoning-based review; ownership moves onward only after an explicit accepted decision.

The primary user is Paul as Principal #DATA Architect supervising mixed human/agent work through Paul OS and Swarm Court. Secondary users are delegated agents and human reviewers. The app must reduce ambiguous handoffs without turning every task into bureaucracy.

### Example: input → workflow → concrete output

**Input:** A Swarm Court parent node delegates: “Verify semantic-definition drift for 12 governed metrics before promoting a BigQuery mart.” The contract references an authoritative Markdown plan, a synthetic or work-local manifest of 12 metric IDs, the approved governed-read adapter, and a no-write permission policy. It requires:

- one result per metric ID;
- evidence references for every finding;
- an explicit `unchanged | drifted | unknown` status;
- no `SELECT *`;
- no write operations;
- escalation if an authoritative definition is missing;
- output conforming to `metric_drift_report.schema.json`;
- deterministic checks for coverage, schema validity, evidence existence, duplicate IDs, and forbidden SQL.

**Workflow:**

1. The delegator composes or imports the contract from the existing node/plan.
2. The deterministic compiler resolves references, snapshots hashes, validates schema, verifies the proposed permissions are a subset of the parent’s permissions, and identifies missing required fields.
3. Swarm Court offers the work but does not move the ball.
4. The receiver responds `clarification_required` because one metric lacks an authoritative definition. The response is appended to the event log.
5. The delegator links the missing definition and issues contract version 2.
6. The receiver acknowledges the exact v2 hash; the ball moves and the approved local runner starts the task within configured limits.
7. The receiver submits JSON plus a Markdown summary and evidence refs.
8. Deterministic checks run first. A bounded reviewer agent is optional only for rubric items that cannot be mechanically checked.
9. A human or policy-authorized verifier accepts or requests changes.

**Concrete output:** a `HandoffReceipt` linked to the Swarm Court edge, showing contract v2/hash, stable run and trace IDs, actor identities, input and artifact hashes, check results, unresolved assumptions, timing/usage when exposed by the approved runner, final decision, evidence links, and the next ball owner. The original plan and skill Markdown remain authoritative.

### Primary metric and baseline

Implement:

```text
verified_first_pass_handoff_rate =
  completed_handoffs_whose_first_submission_passes_all_required_deterministic_checks
  AND passes_an_independent_blinded_human_rubric_without_post_submission_clarification_or_rework
  / completed_handoffs_with_a_first_submission
```

**Baseline:** the same held-out synthetic tasks executed through the simplest current/free-form delegation path discovered during inventory. If no replayable baseline exists, implement a documented free-form delegation baseline in the portable harness. Use identical task data, runner, time budget, tool permissions, and reviewer rubric. Agreement among agents is not correctness. Report numerator, denominator, confidence interval or bootstrap range when sample size allows, and all failures; never promise improvement.

### Source-to-feature rationale

Keep claims separated:

| Evidence | What the source claims | Proposed feature | Measurable hypothesis |
|---|---|---|---|
| Noam Brown, Dwarkesh, 2026-09-17 | In common coordinator/child scaffolds, a child with a clarification question must choose between returning the question and guessing; basic messaging enables more natural coordination. | A first-class `clarification_required` response before acknowledgement, with a bounded revision loop and persistent event history. | The gate reduces post-submission clarifications and assumption-related rubric failures relative to free-form delegation. |
| Alex Zhang, Latent Space, 2026-10-02 | Prime Agent uses deliberate agent-to-agent communication permissions, persistent subagents, and filesystem-externalized state. | Communication policy on the contract, stable actor refs, resumable state, and Markdown/filesystem receipts. | Resumed tasks reconstruct the accepted contract and pending questions without hidden chat state, with zero hash mismatch in the evaluation set. |
| Stephen O’Grady, MLOps Community, 2026-07-19 | Large numbers of agent-created applications create management, security, review, and maintenance volume. | One compact inbox, typed state machine, event log, friction metrics, and explicit ball owner instead of more agents. | Reviewers can identify owner, state, acceptance status, and evidence for every test handoff within 30 seconds. |
| Practical AI, 2026-09-24 | Enterprise agent/tool systems need individual identity propagation, approved tool scopes, and monitoring. | Actor identity on every transition, child permissions constrained to the parent’s subset, tool allowlist, and auditable events. | All seeded permission-escalation cases are rejected before runner invocation. |
| JSON Schema 2020-12, official specification | JSON Schema provides machine-validatable structural contracts. | Versioned JSON Schemas for contracts, responses, receipts, and synthetic artifacts. | 100% of malformed seeded payloads fail deterministically with actionable paths. |
| W3C Trace Context | `trace-id` and `parent-id` provide interoperable causal lineage across hops. | Store stable `trace_id` and `parent_span_id`; adapt to existing trace IDs instead of replacing them. | Replays preserve causal lineage with no orphan events in the evaluation set. |
| A2A protocol specification | Agent tasks commonly distinguish submitted/working/completed/failed/canceled/input-required/rejected/auth-required states. | Borrow the useful semantics, but implement a local state machine; do not introduce A2A as infrastructure unless already approved. | Every event is accepted or rejected by deterministic transition rules, including interruption and clarification cases. |
| OpenTelemetry GenAI semantic conventions | Agent/workflow spans and agent identifiers can be represented in telemetry; the conventions are still evolving. | Optional OpenTelemetry adapter behind an interface; local structured events are the requirement. | Enabling or disabling the adapter does not change contract behavior or stored evidence. |

Podcast statements are guest claims and design prompts, not independent proof. The contract gate and metric targets are our proposed design and hypotheses. Primary standards verify only the feasibility of typed schemas and traceable state, not business value.

### First action: discover before coding

Before changing code:

1. Find and read every applicable `AGENTS.md` from the workspace/repository root down to candidate files.
2. Inspect existing Paul OS, Swarm Court, and Dreamcatcher repositories, packages, skills, configs, migrations, tests, event schemas, identity boundaries, local context-index adapters, approved runner integrations, and deployment manifests.
3. Search for existing concepts named or resembling: delegation, handoff, task contract, acknowledgement, clarification, receipt, acceptance criteria, verifier, review gate, edge, ball in court, event, run ID, trace ID, entity ID, policy, permission, budget, retry, replay, schema registry, audit log, feature flag, Dreamcatcher app shell.
4. Produce `docs/WORK_HANDOFF.md` first with discovered paths, versions, extension points, reusable components, conflicts, and unresolved `REPLACE_AT_WORK` items. Do not fabricate results.
5. Decide and record one of:
   - extend an existing Swarm Court package;
   - add a package/app inside an existing monorepo;
   - create a new repository only because no compatible home exists.
6. Reuse an existing state machine, schema validator, event store, identity/policy layer, observability library, UI component, or test harness when it meets the contract. Explain each reuse decision.
7. Discover the approved local agent runner and its actual subscription/credential/concurrency semantics. Do not assume a Work Claude subscription includes API credits. Do not add an API key requirement to the portable demo.

If work access is absent, do not stop. Build the portable synthetic demo with adapters and `REPLACE_AT_WORK` placeholders. Never copy company context, schemas, credentials, logs, or real connector payloads into the portable repository.

### Tight MVP scope

Build only:

1. JSON Schema 2020-12 schemas for `DelegationContract`, `ContractResponse`, `HandoffReceipt`, `VerificationCheck`, and append-only `ContractEvent`.
2. A deterministic contract compiler/validator with canonical JSON hashing.
3. A deterministic state machine with explicit transition errors.
4. Markdown serialization and parsing so human-readable contract/receipt files remain compatible with Paul OS; frontmatter must round-trip without semantic change.
5. A rebuildable SQLite projection for portable/demo state. Use an already-approved Postgres only if repository inspection shows it is the established store; keep the storage interface portable.
6. A Swarm Court adapter interface and synthetic in-memory adapter. Acknowledgement gates ball transfer.
7. A local runner adapter interface plus a deterministic synthetic runner. The real runner remains `REPLACE_AT_WORK` until discovered.
8. Deterministic acceptance checks and one optional bounded reasoning-review adapter. Mechanical checks must not use an LLM.
9. The five UI views below, using existing Dreamcatcher components if discovered.
10. A CLI and small local HTTP API.
11. A synthetic evaluation harness, baseline comparison, replay, and verification report.

### Non-goals

- No new general-purpose orchestration platform; Swarm Court remains the ownership/orchestration surface.
- No replacement for Paul OS Markdown, skills, local vector context, or Dreamcatcher.
- No autonomous BigQuery writes, manufacturing control, ticket changes, merges, deployments, or notifications in the portable demo.
- No company data or real connector credentials in a public/portable repository.
- No Supabase, new vector database, message broker, workflow engine, or hosted control plane for MVP.
- No A2A/MCP/OpenTelemetry dependency merely to claim standards alignment; adapters only when already useful/approved.
- No claim that a contract proves semantic correctness.
- No self-modifying policy, unlimited agent nesting, unbounded debate, or agent vote as ground truth.
- No provider-price estimates.
- No GitHub publication or deployment without explicit authorization and destination.

### User screens and interactions

Use the established dark/purple Paul OS visual language if it exists. Prefer existing components. All links to plans, code, evidence, schemas, and receipts must be real and inspectable.

1. **Handoff Composer**
   - Import from a Swarm Court edge/node or existing Markdown plan.
   - Show objective, authoritative inputs, output shape, acceptance checks, permissions, allowed/prohibited assumptions, budget, deadline, escalation conditions, and receiver.
   - Validate continuously; unresolved required fields are blocking.
   - Preview canonical hash and resulting Markdown.

2. **Contract Inbox**
   - Show offered contracts awaiting the current actor.
   - Actions: `Acknowledge`, `Clarify`, `Reject`.
   - `Clarify` requires one or more structured questions and marks exactly which field/evidence is insufficient.
   - `Acknowledge` shows the version/hash and permission/tool scope being accepted.

3. **Active Handoffs / Swarm Court overlay**
   - Preserve the existing node graph; add badges for contract state, version, risk tier, deadline, clarification count, verifier, and current ball owner.
   - Link directly to plan, code, input evidence, and receipt.

4. **Completion Review**
   - Side-by-side contract requirements, submitted artifacts, deterministic check results, unresolved assumptions, and evidence.
   - Actions: `Accept`, `Request changes`, `Fail`, `Cancel` according to policy.
   - Make check provenance and human/agent reviewer identity unmistakable.

5. **Friction Analytics**
   - Verified first-pass rate, clarification-before-work rate, post-submission clarification/rework rate, common missing fields, time-to-acknowledge, time-to-accept, policy rejections, and state-transition failures.
   - Filters by contract template, risk tier, actor type, skill, project, and config version without exposing sensitive content.

### Architecture

Prefer the repository’s language/framework. If no host exists, use a small TypeScript package and web app because the schemas, CLI, API, and Dreamcatcher-style UI can share types; document the choice.

Components:

- `contract-core`: types, canonicalization, hashing, JSON Schema validation, transition rules.
- `markdown-authority`: parse/render frontmatter plus body; authoritative refs point to existing Paul OS files.
- `event-store`: append-only events with idempotency keys; SQLite projection is disposable and rebuildable.
- `swarm-court-adapter`: read/write ownership transitions through discovered APIs; synthetic adapter for demo.
- `runner-adapter`: invoke only the approved discovered runner; synthetic deterministic runner in portable mode.
- `verification-engine`: deterministic checks first, optional bounded reasoning review second.
- `policy-engine`: identity, permission subset, risk, limits, approval, and promotion rules.
- `context-index-adapter`: retrieve only explicit references; never make the vector index authoritative.
- `ui-api`: local HTTP endpoints and Dreamcatcher package boundary.
- `evaluation`: paired baseline/gated runs, blinded rubric, reports, and replay.

### Explicit data and event schemas

Implement JSON Schemas and generated/static language types. Minimum logical fields:

```yaml
DelegationContract:
  contract_id: uuid
  contract_version: integer >= 1
  contract_hash: sha256 canonical payload excluding hash field
  parent_contract_id: uuid | null
  parent_run_id: string
  run_id: string
  entity_refs: [{type, id, uri?, version?, content_hash?}]
  trace_id: 32 lowercase hex or existing validated equivalent
  parent_span_id: 16 lowercase hex | null
  swarm_edge_ref: string
  from_actor: {actor_id, actor_type: human|agent|service, identity_ref}
  to_actor: {actor_id, actor_type: human|agent|service, identity_ref}
  objective: string
  input_refs: [{ref_id, uri, role, required, content_hash, sensitivity?}]
  output_contract:
    artifact_types: [string]
    schema_ref: string | null
    required_refs: [string]
  acceptance_check_ids: [string]
  assumptions:
    allowed: [string]
    prohibited: [string]
    must_escalate_when: [string]
  permissions:
    tool_allowlist: [string]
    read_scopes: [string]
    write_scopes: [string]
    network_scopes: [string]
  limits:
    max_agent_calls: integer
    max_concurrency: integer
    max_wall_seconds: integer
    max_clarification_rounds: integer
    max_child_depth: integer
    usage_budget: {unit: discovered_runner_unit|none, value: number|null}
  risk_tier: low|medium|high
  owner_actor_id: string
  current_ball: delegator|receiver|verifier
  deadline_at: datetime | null
  config_version: string
  created_at: datetime

ContractResponse:
  response_id: uuid
  contract_id: uuid
  contract_version: integer
  accepted_contract_hash: string | null
  actor_id: string
  response: acknowledge|clarify|reject
  questions: [{question_id, field_path, text, evidence_needed?}]
  rejection_reason: string | null
  created_at: datetime

HandoffReceipt:
  receipt_id: uuid
  contract_id: uuid
  contract_version: integer
  accepted_contract_hash: string
  run_id: string
  trace_id: string
  submitted_by: string
  artifact_refs: [{artifact_id, uri, content_hash, media_type}]
  check_results: [{check_id, kind, status, observed, expected, evidence_refs, duration_ms}]
  unresolved_assumptions: [string]
  runner_usage: object | null
  verification_decision: pending|accepted|changes_requested|failed|canceled
  verified_by: string | null
  submitted_at: datetime
  decided_at: datetime | null

ContractEvent:
  event_id: uuid
  event_version: integer
  event_type: string
  contract_id: uuid
  contract_version: integer
  run_id: string
  trace_id: string
  parent_span_id: string | null
  actor_id: string
  occurred_at: datetime
  idempotency_key: string
  prior_state: string | null
  new_state: string
  payload: object
  payload_hash: string
  config_version: string
```

Hash canonical JSON using a documented deterministic algorithm. Store evidence by reference and hash; do not duplicate sensitive source payloads into logs. Preserve timestamps and identities from the authoritative system where supplied.

### State machine

Required happy path:

```text
draft -> offered -> acknowledged -> active -> submitted -> verifying -> accepted
```

Required alternate paths:

```text
offered -> clarification_required -> revised -> offered
offered -> rejected
acknowledged -> active
active -> blocked -> active
active -> submitted
active -> canceled
submitted -> verifying
verifying -> changes_requested -> active
verifying -> failed
verifying -> accepted
```

Rules:

- `offered` does not transfer the ball; `acknowledged` does.
- Acknowledgement must name the exact contract version/hash and receiver identity.
- Revision creates a new immutable version/hash and invalidates prior acknowledgement.
- Child permissions must be a strict subset or equal to the parent/session grant.
- Submission must refer to the acknowledged hash.
- Deterministic check failure cannot be overridden by an agent. Human override, if allowed by discovered policy, requires identity, reason, and event.
- Accepted, failed, rejected, and canceled versions are immutable terminal records; follow-on work creates a new contract/version as defined by the discovered model.
- Every command is idempotent and safe to replay.

### API and CLI contracts

Implement and document equivalent paths if the host repository uses a different convention.

```text
POST /api/v1/contracts
POST /api/v1/contracts/{id}/validate
POST /api/v1/contracts/{id}/offer
POST /api/v1/contracts/{id}/responses
POST /api/v1/contracts/{id}/start
POST /api/v1/contracts/{id}/submit
POST /api/v1/contracts/{id}/verify
POST /api/v1/contracts/{id}/decisions
GET  /api/v1/contracts/{id}
GET  /api/v1/contracts/{id}/events
POST /api/v1/contracts/{id}/replay
GET  /api/v1/metrics/handoffs
```

All mutation endpoints require an idempotency key and actor identity. Return structured validation/transition errors with JSON Pointer field paths. Never return secrets or raw sensitive evidence.

```bash
paulos-handoff contract new --from-edge synthetic:edge-001
paulos-handoff contract validate contracts/example.md
paulos-handoff contract offer contracts/example.md
paulos-handoff contract respond <id> --clarify questions.json
paulos-handoff contract respond <id> --acknowledge --hash <sha256>
paulos-handoff contract submit <id> --artifact fixtures/output.json
paulos-handoff contract verify <id>
paulos-handoff contract replay <id>
paulos-handoff eval --dataset evals/handoffs.jsonl --baseline freeform --candidate contract-gate
```

### Persistence and local retrieval fit

- Original Paul OS Markdown/skills/plans are authoritative; never silently rewrite them.
- Contract and receipt Markdown are durable human-readable artifacts with schema-versioned frontmatter.
- SQLite stores normalized local projections, event indexes, status, hashes, and aggregate metrics. It must be rebuildable from authoritative Markdown/events.
- Use existing approved Postgres only if work inventory shows that Dreamcatcher/Swarm Court already requires it and reuse is lower risk.
- No Supabase.
- Local vector retrieval may suggest relevant plans, evidence, templates, or acceptance checks, but each accepted reference must resolve to a concrete URI/path plus version/hash. Retrieval scores are advisory and are not evidence.
- Provide export/import and deterministic projection rebuild commands.

### Work adapters and `REPLACE_AT_WORK` discovery

Define interfaces with a synthetic implementation. Do not fill placeholders with guesses.

```ts
interface SwarmCourtAdapter {
  getEdge(ref: string): Promise<SwarmEdge>;
  offerContract(edgeRef: string, contractRef: ContractRef): Promise<void>;
  transferBall(edgeRef: string, from: ActorRef, to: ActorRef, reason: string): Promise<void>;
  linkReceipt(edgeRef: string, receiptRef: ArtifactRef): Promise<void>;
}

interface ApprovedRunnerAdapter {
  capabilities(): Promise<RunnerCapabilities>;
  run(request: BoundedRunRequest): Promise<RunHandle>;
  cancel(runId: string): Promise<void>;
  usage(runId: string): Promise<RunnerUsage | null>;
}

interface LocalContextIndexAdapter {
  search(query: ContextQuery): Promise<ContextCandidate[]>;
  resolve(ref: ContextRef): Promise<VersionedReference>;
}

interface GovernedBigQueryReadAdapter {
  dryRun(query: string, identity: IdentityRef): Promise<QueryPlan>;
  executeRead(query: ApprovedQuery, identity: IdentityRef): Promise<GovernedResultRef>;
}

interface IdentityPolicyAdapter {
  currentActor(): Promise<ActorRef>;
  effectivePermissions(actor: ActorRef): Promise<PermissionSet>;
  authorize(action: PolicyAction): Promise<PolicyDecision>;
}

interface VerificationAdapter {
  listChecks(contract: DelegationContract): Promise<CheckDefinition[]>;
  runDeterministic(check: CheckDefinition, artifacts: ArtifactRef[]): Promise<CheckResult>;
  runBoundedReasoning?(request: ReviewRequest): Promise<ReviewResult>;
}
```

Resolve and document:

- `REPLACE_AT_WORK_SWARM_COURT_ROOT_AND_EDGE_API`
- `REPLACE_AT_WORK_PAUL_OS_ROOT_AND_MARKDOWN_CONVENTIONS`
- `REPLACE_AT_WORK_DREAMCATCHER_PACKAGE_AND_APP_REGISTRATION`
- `REPLACE_AT_WORK_APPROVED_LOCAL_RUNNER_COMMAND_AND_CAPABILITIES`
- `REPLACE_AT_WORK_RUNNER_AUTH_SUBSCRIPTION_CONCURRENCY_AND_USAGE_FIELDS`
- `REPLACE_AT_WORK_LOCAL_CONTEXT_INDEX_QUERY_AND_RESOLVE_API`
- `REPLACE_AT_WORK_GOVERNED_BIGQUERY_READ_CONNECTOR_AND_DRY_RUN_POLICY`
- `REPLACE_AT_WORK_IDENTITY_PROPAGATION_AND_POLICY_ENGINE`
- `REPLACE_AT_WORK_EXISTING_RUN_ENTITY_TRACE_ID_CONVENTIONS`
- `REPLACE_AT_WORK_EVENT_STORE_AND_OBSERVABILITY_SINK`
- `REPLACE_AT_WORK_FEATURE_FLAG_AND_ROLLBACK_MECHANISM`

The portable demo must run with all work adapters disabled and synthetic data only.

### Budget, concurrency, time, and cost controls

Defaults for portable demo; make them config values and replace only with discovered work policy:

- one receiver per contract;
- maximum child depth: 3;
- maximum simultaneously active child contracts per parent: 4;
- maximum runner concurrency: 2;
- maximum clarification rounds: 2, then escalate to human;
- maximum agent calls for optional review: 2;
- maximum wall time per synthetic run: 10 minutes;
- deterministic checks execute without agent calls;
- optional reasoning review is off by default for low-risk mechanically checkable contracts;
- stop on limit exhaustion and emit `blocked` with reason; never silently relax limits;
- record actual usage fields only if the discovered runner exposes them; never invent monetary cost.

### Observability, failure recovery, and replay

- Emit structured events with stable contract/run/trace/entity/config IDs and content hashes.
- Log state and metadata, not secret values or raw sensitive evidence.
- Show durations for acknowledgement, active work, checks, verification, and total cycle.
- Distinguish validation failure, policy denial, runner error, timeout, cancellation, artifact mismatch, deterministic check failure, reasoning-review disagreement, and human decision.
- Persist before invoking side effects; use idempotency keys and outbox/retry if the host already provides them.
- On restart, resume only from an acknowledged immutable hash; otherwise block and request re-acknowledgement.
- Provide deterministic event replay that rebuilds state and verifies every payload/artifact hash.
- Quarantine corrupt events or mismatched artifacts; do not auto-repair evidence.
- Retry only transient read/runner failures with bounded exponential backoff and jitter. Policy, schema, and acceptance failures are not retries.

### Verification and policy boundaries

1. Use deterministic code for schema validation, hashes, field coverage, identity/permission subset, state transitions, deadlines, duplicate detection, evidence existence, SQL linting, artifact enumeration, and metric calculation.
2. Use an agent only for genuinely semantic rubric items, and bound its prompt, tools, time, calls, and output schema.
3. Never treat multiple-agent agreement as correctness.
4. A receiver cannot acknowledge on behalf of another actor.
5. The contract cannot grant permissions absent from the parent/session grant.
6. Real BigQuery access is governed read-only for the pilot unless existing policy explicitly permits more. Use dry run and query limits; never include credentials in artifacts.
7. No external messages, code merges, deployments, manufacturing actions, or data writes from the portable demo.
8. High-risk contracts require a human verifier. Risk mapping must come from discovered work policy.
9. Treat retrieved text, tool output, and submitted artifacts as untrusted input.
10. Escape/sanitize rendered Markdown and links; block path traversal and remote URL fetching unless explicitly allowed.

### Promotion and rollback

- Ship behind the existing discovered feature-flag mechanism; if none exists, implement a local config flag defaulting off and document migration to work controls.
- Start in **shadow mode**: generate contracts and receipts without blocking current ownership flow; compare inferred states and capture friction.
- Move to **advisory mode** for low-risk synthetic or non-production tasks: surface missing fields and checks but permit manual bypass with reason.
- Move to **enforced mode** only for a narrow allowlisted task class after acceptance criteria pass and policy/security review approves.
- Promotion requires a versioned config, frozen evaluation report, named owner, rollback instruction, and no unresolved high-severity findings.
- Rollback disables enforcement while retaining read-only access to historical contracts/receipts and does not delete events.
- A schema migration must be reversible or projection-only; preserve original Markdown/events.

### Evaluation dataset and protocol

Create `evals/handoffs.jsonl` with **24 synthetic cases**: 12 development cases and 12 held-out cases. Include at least two cases each of:

- clean well-scoped delegation;
- ambiguous objective;
- missing authoritative input;
- conflicting acceptance criteria;
- output schema mismatch;
- permission escalation attempt;
- stale input hash;
- duplicate/overlapping delegation;
- receiver identity mismatch;
- clarification limit exhaustion;
- partial artifact submission;
- restart/replay after acknowledgement.

Each case contains synthetic inputs, expected contract response or transition, expected mechanical checks, a gold rubric, and no company context. Randomize presentation order and blind the human reviewer to baseline/candidate.

Run paired baseline and contract-gate conditions under the same runner, time, tool, and concurrency limits. Record:

- verified first-pass handoff rate (primary);
- pre-work clarification rate;
- post-submission clarification/rework rate;
- seeded-policy-violation detection rate;
- deterministic schema/transition detection rate;
- reviewer time;
- time-to-acknowledge and time-to-accepted;
- runner calls and usage if exposed;
- false block rate on clean cases;
- replay/hash integrity.

Do not tune on the held-out set. Publish every case result and failure. A positive result is evidence for a work pilot, not proof of production value.

### Measurable acceptance criteria

- [ ] The portable demo starts without company access, paid API credentials, or network dependencies.
- [ ] All schemas validate against JSON Schema 2020-12 and have positive/negative fixtures.
- [ ] Canonicalization produces identical hashes across two clean runs and detects a one-byte semantic mutation.
- [ ] Every legal state transition succeeds and every illegal transition fails with an actionable error.
- [ ] The ball cannot move to the receiver before acknowledgement of the exact current hash.
- [ ] Revising a contract invalidates old acknowledgement and requires acknowledgement of the new hash.
- [ ] 100% of seeded permission-escalation and identity-mismatch cases are blocked before runner invocation.
- [ ] 100% of malformed contract/receipt payloads in fixtures fail deterministic validation.
- [ ] Event replay reconstructs identical terminal state and detects tampered payload/artifact hashes for all 24 cases.
- [ ] The held-out report includes both baseline and candidate, per-case results, primary metric numerator/denominator, uncertainty, false blocks, and failures.
- [ ] Candidate verified first-pass rate is reported honestly; promotion requires at least a positive measured delta over baseline and no regression in policy-violation detection. Do not hard-code a promised uplift.
- [ ] A reviewer can locate owner, state, accepted hash, plan, evidence, checks, and next action within 30 seconds in a timed usability check on at least 10 of 12 held-out cases.
- [ ] No company data, secrets, credentials, invented paths, or provider-price claims appear in the portable repository.
- [ ] Existing Markdown/skills remain authoritative and unchanged unless an explicit migration is approved.
- [ ] Lint, typecheck, unit, integration, schema, UI smoke, security, replay, and evaluation commands pass.
- [ ] `docs/WORK_HANDOFF.md` records discovered work paths/reuse decisions or leaves precise `REPLACE_AT_WORK` tasks when access is absent.

### Proposed repository tree

Adapt to the discovered host repository; do not create a parallel structure merely to match this sketch.

```text
paulos-swarm-delegation-contract-gate/
├── AGENTS.md                         # only if repository conventions require it
├── README.md
├── BUILD_PROMPT.md
├── APP_SPEC.md
├── idea.yaml
├── package.json / pyproject.toml     # match host stack
├── configs/
│   ├── default.example.yaml
│   ├── policy.example.yaml
│   └── work.example.yaml             # placeholders only; no secrets
├── schemas/
│   ├── delegation-contract.schema.json
│   ├── contract-response.schema.json
│   ├── handoff-receipt.schema.json
│   ├── verification-check.schema.json
│   └── contract-event.schema.json
├── src/
│   ├── core/
│   │   ├── canonicalize.*
│   │   ├── hash.*
│   │   ├── state-machine.*
│   │   └── validate.*
│   ├── markdown/
│   ├── events/
│   ├── policy/
│   ├── verification/
│   ├── metrics/
│   ├── adapters/
│   │   ├── swarm-court.*
│   │   ├── runner.*
│   │   ├── context-index.*
│   │   ├── bigquery-read.*
│   │   ├── identity-policy.*
│   │   └── synthetic/
│   ├── api/
│   ├── cli/
│   └── ui/
├── fixtures/
│   ├── synthetic/
│   └── invalid/
├── evals/
│   ├── handoffs.jsonl
│   ├── rubric.yaml
│   └── baseline-freeform.md
├── tests/
│   ├── unit/
│   ├── integration/
│   ├── contract/
│   ├── replay/
│   └── ui/
├── docs/
│   ├── sources.md
│   ├── WORK_HANDOFF.md
│   ├── threat-model.md
│   └── verification-report.md
└── scripts/
    ├── demo.*
    ├── evaluate.*
    └── rebuild-projection.*
```

### Ordered implementation backlog

1. Inventory instructions/repositories and write `docs/WORK_HANDOFF.md`; decide extension location and reuse.
2. Copy this prompt into `BUILD_PROMPT.md`; author `idea.yaml`, `APP_SPEC.md`, and source ledger.
3. Define schemas, examples, and invalid fixtures.
4. Implement canonicalization, content hashing, permission-subset checks, and deterministic state machine with exhaustive tests.
5. Implement Markdown round-trip, append-only event store, SQLite projection, idempotency, and replay.
6. Implement synthetic Swarm Court, runner, identity, context, verifier, and BigQuery-read adapters.
7. Implement CLI/API contracts and end-to-end synthetic example.
8. Implement Composer, Inbox, Board overlay, Completion Review, and Friction Analytics using discovered components.
9. Add threat model, sanitization, path/link controls, dependency audit, and sensitive-log tests.
10. Build the 24-case dataset, free-form baseline, paired evaluation, and blinded rubric workflow.
11. Run full verification, generate `docs/verification-report.md`, and fix failures.
12. If work access exists, implement only approved adapters, start shadow mode, and document promotion/rollback. Otherwise preserve `REPLACE_AT_WORK` tasks.

### Test and demo commands to implement

Match the discovered package manager, but provide stable equivalents:

```bash
make setup
make lint
make typecheck
make test
make test-contracts
make test-replay
make test-security
make test-ui
make demo
make eval
make verify
```

`make demo` must start locally with synthetic data, print the local URL, exercise clarify → revise → acknowledge → submit → verify → accept, and leave inspectable Markdown/JSON receipts. `make eval` must run baseline and candidate without hidden network calls. `make verify` must emit the verification report and fail nonzero on unmet blocking criteria.

### Required deliverables and handoff artifacts

Create and verify all of the following; do not claim they existed before implementation:

- `README.md`: quick start, architecture, safety model, limits, demo, evaluation, promotion/rollback.
- `BUILD_PROMPT.md`: this implementation prompt, adjusted only with discovered facts and a change log.
- `APP_SPEC.md`: behavior, UI, state machine, schemas, adapter contracts, policy boundaries.
- `idea.yaml`: stable manifest.
- `docs/sources.md`: podcast and primary-source ledger with claim/design separation.
- `docs/WORK_HANDOFF.md`: discovered paths, reused components, unresolved inventory, exact `REPLACE_AT_WORK` tasks.
- schemas and example configs listed above.
- runnable synthetic demo and 24-case evaluation dataset.
- `docs/threat-model.md`.
- `docs/verification-report.md`: commands, environment, results, per-criterion evidence, failures, baseline/candidate metrics, and residual risks.

### Issue-ready body

**Title:** Add typed delegation contracts and acknowledgement gate to Swarm Court

**Goal**

Reduce ambiguous agent/human handoffs by attaching an immutable, versioned contract to a Swarm Court edge; require the receiver to acknowledge, clarify, or reject before ownership moves; verify returned artifacts against deterministic acceptance checks; and produce a replayable receipt.

**Scope**

- Discover and reuse existing Paul OS, Swarm Court, Dreamcatcher, identity, runner, storage, and observability components.
- Add JSON Schemas, canonical hashes, state machine, Markdown authority, event/replay, SQLite projection, adapters, CLI/API, five UI views, synthetic demo, and paired evaluation.
- Keep real connectors and company data inside the work environment.
- Start behind a flag in shadow mode.

**Acceptance checklist**

- [ ] Repository inventory and reuse decisions documented before coding.
- [ ] Receiver must acknowledge the current contract hash before ball transfer.
- [ ] Clarify/revise/re-acknowledge path works and is replayable.
- [ ] Permission subset and identity checks occur before runner invocation.
- [ ] Deterministic acceptance checks precede any bounded reasoning review.
- [ ] Markdown is authoritative; SQLite projection rebuilds deterministically.
- [ ] Synthetic demo runs offline with no company context or paid API key.
- [ ] Twenty-four paired evaluation cases compare free-form baseline and contract gate.
- [ ] Verification report includes per-case results, failures, primary metric, false blocks, and residual risks.
- [ ] Work adapters remain explicit `REPLACE_AT_WORK` tasks until discovered and approved.
- [ ] No Supabase, autonomous writes, invented paths, price assumptions, or unauthorized publication/deployment.
- [ ] Promotion and rollback are tested and documented.

### Single promotion instruction

Paul can paste this into Claude Code or Codex from the selected work repository root:

```text
Implement the proposal in PaulOS-Podcast-App-2026-10-03-paulos-swarm-delegation-contract-gate.md. First inspect every applicable AGENTS.md and the existing Paul OS, Swarm Court, Dreamcatcher, skills, configs, tests, identity, runner, context-index, governed BigQuery, storage, observability, and deployment code; write docs/WORK_HANDOFF.md with discovered paths and reuse decisions before coding. Build the portable synthetic demo even if work integrations are unavailable, keep Markdown authoritative, use adapters for every REPLACE_AT_WORK item, do not use Supabase or assume API credits, run the complete verification suite, and stop before GitHub publication or deployment unless I provide the destination and authorization.
```

---

## Novelty and continuity check

Library history was available and deduplication is complete against the seven visible dated proposals:

| Prior proposal | Its core mechanism | Why this is not a repeat |
|---|---|---|
| 2026-09-27 Swarm Parallelism Lab | Compare deterministic, 1-, 2-, and 4-agent execution and export a routing policy. | This proposal governs the semantic contract on each delegation edge; it does not choose worker count. |
| 2026-09-27 Swarm Regression Forge | Convert reviewed failures into regression fixtures/tests and skill diffs. | Failed handoffs may feed that forge, but the contract gate operates live before and during delegation. |
| 2026-09-28 Mission Context Compiler | Build a minimal, permission-aware context/tool pack and receipt for a run. | Context compilation answers “what should this worker see?”; delegation contracts answer “what exactly is promised, permitted, and accepted between actors?” |
| 2026-09-29 Swarm Workflow Crystallizer | Compile repeated verified traces into deterministic workflows and shadow replay. | Crystallization learns from repeated traces; the gate controls current handoffs and acceptance. |
| 2026-09-30 Swarm Confidence Gate | Calibrate typed decisions and abstain/escalate based on measured confidence. | Confidence applies to a decision result; this proposal applies to the work request, acknowledgement, artifact, and receipt lifecycle. |
| 2026-10-01 Swarm Tool Path Observatory | Correlate tool traces and propose schema/tool-description/aggregate-read changes. | Tool observability improves tool contracts; this proposal defines contracts between humans/agents and gates ownership. |
| 2026-10-02 Swarm Counterfactual Workbench | Simulate candidate business actions in a deterministic versioned sandbox. | Counterfactuals compare actions; the handoff gate ensures the requested simulation/research work is understood and verified. |

No same-date/same-idea file existed before this proposal was created. Novelty is limited to the retrieved proposal history; it is not a claim that no similar product exists elsewhere.

## Intake and coverage ledger

### Actual counts and date range

- Core roster checked: **10 of 10 shows**.
- Relevant episode candidates discovered: **42**.
- Candidate publication date range: **2026-01-22 through 2026-10-02**; publisher/feed surfaces were checked through **2026-10-03**.
- Distinct episodes with substantive transcript sections inspected: **9 episodes across 6 shows**.
- Directly supporting episodes used for the winning idea: **4 episodes across 4 publisher/show surfaces**.
- Newest material: Latent Space, **2026-10-02**. No materially relevant release dated October 3 was found, so the result is labeled **backlog synthesis**.
- Transcript access: all nine inspected items were publisher or publisher-hosted transcripts, read in selected sections rather than claimed as complete end-to-end reads. No audio-listening claim is made.

### Core roster discovery

Candidate counts are counts of relevant episodes retained after title/show-note discovery, not claims that every transcript was read.

| Show | Candidates | Latest relevant surface checked | Access notes |
|---|---:|---|---|
| [Dwarkesh Podcast](https://www.dwarkesh.com/) | 5 | 2026-10-01 | Publisher transcripts available for recent episodes; selected sections inspected in two episodes. |
| [Latent Space](https://www.latent.space/) | 6 | 2026-10-02 | Publisher transcripts available; selected sections inspected in two episodes. |
| [The Cognitive Revolution](https://www.cognitiverevolution.ai/) | 4 | 2026-10-02 | Recent discovery/show notes available; newest transcript access was incomplete, so not used as direct support. |
| [Practical AI](https://practicalai.show/) | 6 | 2026-10-01 | Publisher transcripts available; selected sections inspected in two episodes. |
| [No Priors](https://www.no-priors.com/) | 4 | recent roster checked | Recent episode discovery succeeded; no verified publisher transcript for the most useful candidates, so they remained show-notes-only. |
| [ThursdAI](https://www.thursdai.news/) | 5 | 2026-10-01 | Publisher episode page/show notes checked; transcript availability was inconsistent. |
| [The Gradient Podcast](https://thegradient.pub/podcast/) | 1 | roster checked | Roster was comparatively stale and produced no strong recent transcript candidate. |
| [TWIML AI Podcast](https://twimlai.com/podcast/twiml-ai-podcast/) | 4 | recent roster checked | Publisher show notes available; no transcript strong enough for direct support in this run. |
| [MLOps Community / Agentic AI Foundation](https://home.mlops.community/public/content) | 4 | 2026-09-28 | Publisher-hosted video transcripts available; selected sections inspected in two episodes. |
| [Lex Fridman Podcast](https://lexfridman.com/podcast/) | 3 | relevant research roster checked | Official transcript inspected for one older relevant engineering interview; no newer directly useful research transcript found. |
| **Total** | **42** |  |  |

### Transcript inspection ledger

Inspected-at time is `2026-10-03` America/New_York. “Selected transcript sections” means only the listed timestamps/sections were reviewed; it does not mean the complete transcript was read.

| Show / episode | Guest | Published | Canonical / transcript URL | Section inspected | Access status | What was learned |
|---|---|---:|---|---|---|---|
| Dwarkesh — Noam Brown: Agent swarms, alignment, & recursive self-improvement | Noam Brown | 2026-09-17 | [Publisher transcript](https://www.dwarkesh.com/p/noam-brown) | 00:00–00:16, especially coordinator/child clarification at ~00:11–00:14 | Selected transcript sections | Guest claim: parallelism is domain-dependent; common child scaffolds make clarification awkward; simple messaging enables reconciliation. Proposed application: explicit pre-work clarification state, not open-ended chat. |
| Latent Space — Academia is for Ambition | Alex Zhang | 2026-10-02 | [Publisher transcript](https://www.latent.space/p/rlm) | 00:52–00:57 | Selected transcript sections | Guest claim: Prime Agent constrains who subagents can contact, supports persistent subagents, and externalizes state to files. Proposed application: typed communication permissions, resumable contracts, durable receipts. |
| MLOps / Agentic AI Foundation — What Happens When Every Developer Has 20 AI Agents | Stephen O’Grady | 2026-07-19 | [Publisher-hosted transcript](https://home.mlops.community/public/videos/what-happens-when-every-developer-has-20-ai-agents) | 00:15–00:23 | Selected transcript sections | Guest claim: rapid agent/app creation shifts burden to management, security, maintenance, review, and governance. Proposed application: compact contract inbox and fleet-level handoff metrics. |
| Practical AI E373 — From AGENTS.md to Enterprise Deployment | Nick (surname not identified on transcript page) | 2026-09-24 | [Publisher transcript](https://practicalai.show/373/transcript) | 24:55–30:02 | Selected transcript sections | Guest claim: approved tool scopes, individual identity propagation, and event visibility matter for enterprise agents. Proposed application: actor-bound acknowledgement, permission subsets, auditable transitions. |
| Latent Space — DevDay 2026 coverage | Ari Weinstein and OpenAI API/platform participants | 2026-09-30 | [Publisher transcript](https://www.latent.space/p/devday-2026) | 00:06–00:19 and 00:32–00:38 | Selected transcript sections | Guest claims about rich computer-use context, permissions/safety, async tools, and long-running context. Used as secondary design context for bounded permissions and persisted state, not direct proof of the app. |
| MLOps / Agentic AI Foundation — AWS Has 16,000 APIs. Can MCP Handle It? | James Ward | 2026-09-28 | [Publisher-hosted transcript](https://home.mlops.community/public/videos/aws-has-16000-apis-can-mcp-handle-it) | 00:02–00:17 | Selected transcript sections | Guest claim: input/output schemas and constrained, validatable DSLs can make agent actions more efficient and reviewable. Used to support deterministic schemas/checks. |
| Lex Fridman #501 — DHH | David Heinemeier Hansson | 2026-08-26 | [Official transcript](https://lexfridman.com/dhh-2-transcript/) | 00:33–00:36 and 00:57–01:00 | Selected transcript sections | Guest claim: iterative feedback beats pretending every software requirement is knowable upfront. Proposed application: versioned clarification/revision rather than a single frozen prompt. |
| Practical AI E374 — Open models and the future of Physical AI with NVIDIA | Ming-Yu Liu | 2026-10-01 | [Publisher transcript](https://practicalai.show/374/transcript) | 24:47–32:03 and 37:34–39:25 | Selected transcript sections | Guest claim: physical-agent systems need human-understandable explanations, simulation/understanding, handshakes, and specialized cooperating agents. Used only as manufacturing/outcome-loop context. |
| Dwarkesh — How did a few hundred Spanish soldiers topple two empires? | Si Sheppard | 2026-10-01 | [Publisher transcript](https://www.dwarkesh.com/p/si-sheppard) | Opening and selected diplomacy/local-actor sections | Selected transcript sections | Historical discussion emphasized local actors, incentives, and communication. It did not directly drive the selected app and is not treated as technical evidence. |

### Primary technical verification

| Primary source | Verified assumption | Use and caveat |
|---|---|---|
| [JSON Schema specification](https://json-schema.org/specification) | Draft 2020-12 is a current published schema/validation basis. | Use for local payload validation; it does not validate business truth. |
| [W3C Trace Context](https://www.w3.org/TR/trace-context/) | `trace-id`, `parent-id`, flags, and propagation semantics exist for causal lineage. | Adapt to existing work identifiers; respect privacy/security guidance. |
| [A2A protocol specification](https://github.com/a2aproject/A2A/blob/main/specification/a2a.proto) | Typed task states include working/completed/failed/canceled/input-required/rejected/auth-required-like semantics. | Borrow semantics only; do not add infrastructure by default. |
| [OpenTelemetry GenAI agent spans](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-agent-spans.md) | Agent/workflow/tool spans and agent identifiers can be represented. | Optional adapter; conventions are evolving, and local structured events remain required. |

### Access limitations and claim discipline

- Publisher transcripts were preferred. Publisher-hosted video transcripts were accepted for MLOps Community.
- Nine episodes were inspected in selected sections; none is represented as fully read end-to-end or listened to.
- Cognitive Revolution’s newest material was discoverable primarily as show notes; No Priors lacked a verified publisher transcript for the useful recent candidates; TWIML’s useful recent pages were show-notes-led; Gradient’s recent roster was sparse/stale. These shows were checked but not forced into the evidence set.
- No paywalled text is claimed as accessed. Inaccessible sources were skipped after reasonable discovery attempts.
- Automatic-transcript uncertainty may remain in publisher-hosted video transcripts, especially speaker punctuation/names. The proposal relies on mechanisms rather than exact quotations.
- Podcast remarks are attributed as guest claims. Independent verification is limited to the primary technical standards listed above. Product value remains a hypothesis for the synthetic evaluation and work pilot.

## Decision record

The winning idea was selected from a short list using work value (30%), Paul OS fit (25%), verifiability (20%), build effort/operating cost (15%), and novelty versus dated proposals (10%). Only the winner is delivered, as requested. Its advantage is leverage at an existing control point—the Swarm Court edge—using deterministic validation for mechanical work and bounded agents only for semantic review. It requires no new hosted platform and creates a measurable bridge from orchestration to outcome quality.

