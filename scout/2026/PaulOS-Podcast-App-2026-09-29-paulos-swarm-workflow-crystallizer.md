# Paul OS Podcast App Scout — 2026-09-29

## Daily card

**Swarm Workflow Crystallizer**  
Turn repeated, verified Swarm Court behavior into a human-reviewable deterministic workflow, keeping agents only at the steps that genuinely require judgment.

| Item | Decision |
|---|---|
| Work problem | Successful agent runs can remain costly, variable, and hard to audit even after the same tool sequence has become routine. |
| Paul OS fit | A thin Swarm Court extension mines completed run traces, links every candidate to its source runs/evidence/plans, and proposes a versioned workflow for shadow replay and explicit promotion. Original Markdown and skills stay authoritative. |
| Why now | Recent builder interviews converge on a practical pattern: constrain tool sequences, compile mechanical work into deterministic workflows, and retain agents for reasoning and exception handling. Today is a **backlog synthesis**: no materially new release appeared after the previous cutoff, but the September 28 MLOps Community transcript became available and added a concrete constrained-DSL mechanism. |
| Estimated effort | **Portable demo hypothesis:** 1–3 days. **Work pilot hypothesis:** 1–2 weeks after the real runner, trace format, permissions, and Dreamcatcher packaging are discovered. These are estimates, not commitments. |
| Single success metric | **Verified-equivalent reasoning calls avoided per 100 repeated executions**, versus the existing all-agent workflow. “Equivalent” must pass deterministic checks and an independent human rubric; agent agreement is not correctness. |
| Build posture | **Extend existing**, unless repository discovery proves a hard boundary. Reuse any existing trace, eval, workflow, promotion, and feature-flag components. |

### Direct support

1. **MLOps Community — “AWS Has 16,000 APIs. Can MCP Handle It?” with James Ward (2026-09-28).** The guest describes correlating tool calls into sessions, finding inefficient sequences, creating aggregate tools, and exploring a constrained, schema-validatable DSL that is easier to review before execution. Proposed application: mine Paul OS traces for repeatable sequences and compile only the stable mechanical portion. [Episode and publisher transcript](https://home.mlops.community/public/videos/aws-has-16000-apis-can-mcp-handle-it)
2. **The Cognitive Revolution — “No Code Is Code” with Wade Foster (2026-09-17).** The guest argues that agents should construct deterministic workflows for mechanical steps and use AI for reasoning; visualization aids verification and troubleshooting. Proposed application: a step graph that visibly separates deterministic nodes, agent-reasoning nodes, and human gates. [Episode and publisher automatic transcript](https://www.cognitiverevolution.ai/no-code-is-code-zapier-ceo-wade-foster-on-headless-tools-zapier-mcp-automation-bench/)
3. **Latent Space — “Claude Code’s Next Era” with Thariq Shihipar (2026-09-29).** The discussion notes that evaluation transcripts reveal decision points that aggregate scores hide and that explicit harnesses make behavior reviewable. Proposed application: paired trace replay with step-level evidence and explicit promotion criteria. [Episode and publisher transcript](https://www.latent.space/p/thariq)
4. **ThursdAI — “TypeSafe’s Jev System 1 Model…” (2026-09-17).** The interview argues for small, machine-readable decision primitives composed in code rather than asking a general LLM to perform every machine action. Proposed application: keep small deterministic/specialist primitives behind typed adapters, not free-form agent calls. [Episode and human-reviewed transcript](https://thursdai.news/ep/sep-17-2026)

These are guest/publisher claims and design cues, not proof that the proposed extension will improve Paul OS. The improvement claim is a measurable hypothesis.

## Idea manifest

```yaml
idea_id: PAULOS-PODCAST-2026-09-29-001
title: Swarm Workflow Crystallizer
repository_slug: paulos-swarm-workflow-crystallizer
proposal_file: PaulOS-Podcast-App-2026-09-29-paulos-swarm-workflow-crystallizer.md
state: proposed
type: extension
research_mode: backlog_synthesis
proposal_date: 2026-09-29
timezone: America/New_York
intended_host: existing Paul OS / Swarm Court / Dreamcatcher inventory, to be discovered
portable_demo_data: synthetic_only
work_data_boundary: company context and real connectors remain in the approved work environment
storage_preference: existing approved persistence, otherwise SQLite for the portable demo
forbidden_infrastructure:
  - Supabase
primary_metric: verified-equivalent reasoning calls avoided per 100 repeated executions
demo_estimate: 1-3 days
work_pilot_estimate: 1-2 weeks after inventory and access discovery
promotion: human-approved shadow replay followed by reversible opt-in pilot
```

## Novelty and selection

Three prior `PaulOS-Podcast-App` proposals were retrieved and compared by problem, mechanism, inputs, and outcome:

| Prior proposal | Its mechanism | Why this proposal is distinct |
|---|---|---|
| Swarm Parallelism Lab (2026-09-27) | Controlled one/two/four-agent comparisons and routing-policy export | Crystallizer does not select agent count. It replaces stable portions of already-successful repeated traces with deterministic workflow nodes. |
| Swarm Regression Forge (2026-09-27) | Converts corrected failures into regression fixtures, replay cases, and skill diffs | Crystallizer starts from repeatable verified successes. It can consume Regression Forge fixtures but produces a workflow candidate and promotion packet, not a failure-derived test. |
| Mission Context Compiler (2026-09-28) | Compiles a minimal, permission-aware context/tool pack and context receipt | Crystallizer does not decide which context or tools to expose. It finds stable execution subsequences and changes how repeated work is executed. |

No same-date/same-idea file was found before creation. Deduplication is complete against the three retrievable prior proposal files and the seed description supplied with this run; it cannot prove absence from inaccessible repositories or private work systems. The unresolved inventory check is whether Paul OS or Swarm Court already contains trace clustering, workflow extraction, replay equivalence, or promotion machinery. If it does, configure and extend that capability instead of duplicating it.

Five candidates were internally ranked on work value (30%), Paul OS fit (25%), verifiability (20%), build effort/operating cost (15%), and novelty (10%). Only the winner is delivered. The winner scored **92/100** on that rubric. This is a prioritization judgment, not an empirical result.

Why a thin extension rather than configuration alone: tool allowlists and prompt configuration can constrain execution, but they do not discover repeated trajectories, separate mechanical from judgment steps, emit a typed versioned candidate, perform paired shadow replay, or manage human-reviewed promotion and rollback. If the discovered platform already supplies those functions, reuse and configure them.

---

# BUILD PROMPT — hand this entire section to Claude Code or Codex

You are the implementation agent for a proposed Paul OS extension. Work from evidence, inspect before designing around assumptions, and leave a runnable synthetic demo even when company systems are unavailable.

## 1. Identity and operating constraints

```yaml
idea_id: PAULOS-PODCAST-2026-09-29-001
title: Swarm Workflow Crystallizer
repository_slug: paulos-swarm-workflow-crystallizer
state: proposed
type: extension
source_proposal: PaulOS-Podcast-App-2026-09-29-paulos-swarm-workflow-crystallizer.md
```

The extension identifies repeated, verified Swarm Court execution patterns; proposes a typed workflow in which mechanical steps are deterministic and judgment steps remain agent or human nodes; proves the candidate in paired shadow replay; and produces an explicit, reversible promotion packet. It must not auto-promote or write to production systems.

Hard constraints:

- Extend Paul OS, Swarm Court, and Dreamcatcher rather than inventing a replacement platform.
- Keep Markdown files and skills authoritative. Persist indexes, run state, and derived evidence separately with source references and content hashes.
- Keep company context, identities, credentials, and real connectors inside the approved work environment. The portable demo uses synthetic data and explicit adapter interfaces.
- Do not use Supabase.
- Do not assume a Claude subscription includes API credits, model access, or unlimited concurrency. Discover the approved local runner and its actual limits. Do not invent prices.
- Prefer deterministic code for parsing, hashing, schema validation, sequence mining, replay comparison, and policy checks. Use an agent only where semantic judgment adds measurable value.
- Treat the observation loop—observe → contextualize → explain → simulate → decide → act → measure → learn—as design context, not evidence of existing implementation.

## 2. First action: inventory before coding

Before changing code:

1. Locate and read every applicable `AGENTS.md` from the workspace root to the intended edit path.
2. Inspect the existing Paul OS, Swarm Court, and Dreamcatcher repositories; their README files, architecture docs, plans, skills, configuration, schemas, tests, package manifests, and deployment definitions.
3. Search for existing implementations of run/trace IDs, entity IDs, tool-call events, OpenTelemetry, context receipts, vector retrieval, workflow graphs, evaluations, feature flags, approval gates, promotions, rollbacks, BigQuery adapters, and identity propagation.
4. Run the smallest safe existing test or help command to establish the baseline.
5. Write `docs/WORK_HANDOFF.md` with a table of discovered real paths, APIs, reusable modules, gaps, owners, access limits, and decisions. Mark every unresolved item `REPLACE_AT_WORK`; do not fabricate a path, endpoint, credential, deployment, or provider limit.
6. Recommend one of: (a) add a module to an existing repository, (b) add a Dreamcatcher app package, or (c) create a new repository only because a discovered ownership/deployment boundary requires it. Record the reason.
7. If work access is absent, do not stop. Build and verify the portable synthetic demo behind the adapters below, and leave all work-bound fields visibly unresolved.

Do not modify an unrelated dirty worktree. Do not publish, deploy, create a GitHub repository, or open a pull request without Paul’s separate destination and authorization.

## 3. Objective, user, and falsifiable hypothesis

**Objective:** reduce unnecessary agent reasoning in repeated work without reducing verified correctness, evidence quality, permission safety, or auditability.

**Intended user:** Paul and trusted Paul OS/Swarm Court operators who review recurring analytics, code, plan, or decision-support tasks and control workflow promotion.

**Hypothesis:** for a recurring task with enough complete, successful traces, a candidate that deterministically implements stable mechanical steps and retains bounded reasoning nodes can avoid at least 30% of reasoning calls during a pilot while preserving the defined output checks and human rubric. This is a test threshold, not a promised result.

**Primary metric:** verified-equivalent reasoning calls avoided per 100 repeated executions, compared with the current all-agent baseline.

Define it as:

```text
100 × (baseline_reasoning_calls - candidate_reasoning_calls) / paired_execution_count
```

Count an avoided call only for paired cases that pass all deterministic output checks, policy checks, and the independent human quality rubric. Report failures and non-equivalent cases separately; never hide them in an average.

**Baseline:** the existing approved execution path for the same task, runner/config/tool versions, synthetic inputs, and permission profile. If no runnable baseline is available, construct a clearly labeled synthetic “all-agent” reference harness and do not generalize its result to work.

## 4. Example input → workflow → concrete output

Use a synthetic governed-analytics scenario in the demo:

**Input:** 30 complete, successful historical traces for a recurring “certify a mart table” task. Each trace contains a stable run ID, task/entity ID, timestamps, tool calls and normalized arguments, input/output schema references, evidence links, runner/model/tool/config versions, outcome label, human verification label, uncertainty, and side-effect class. Synthetic runs repeatedly:

1. resolve table owner and linked plan;
2. read catalog metadata;
3. calculate freshness, null-rate, and key-uniqueness checks;
4. resolve lineage and downstream synthetic reports;
5. ask an agent to explain exceptions and recommend disposition;
6. require human approval;
7. emit a certification packet.

**Workflow:** ingest and normalize traces; reject or quarantine incomplete/unverified traces; cluster semantically equivalent tasks; mine stable subsequences; classify nodes using deterministic rules first; optionally ask one bounded analysis agent for ambiguous boundaries; compile a constrained candidate DSL; validate schemas/capabilities; replay the baseline and candidate against identical cases; compare outputs and evidence; present the candidate for human review; generate a promotion/rollback packet.

**Concrete output:**

- a visual workflow graph and machine-readable candidate manifest;
- a constrained DSL or existing-workflow representation such as:

```yaml
nodes:
  - id: read_catalog
    kind: deterministic
    action_ref: catalog.read_table
    input_schema_ref: schemas/table_ref.schema.json
    side_effect_class: read
  - id: compute_quality
    kind: deterministic
    action_ref: quality.compute_checks
    depends_on: [read_catalog]
    side_effect_class: none
  - id: explain_exceptions
    kind: agent_reasoning
    skill_ref: REPLACE_AT_WORK
    depends_on: [compute_quality]
    budget: {max_calls: 1, timeout_seconds: 120}
  - id: approve_disposition
    kind: human_gate
    depends_on: [explain_exceptions]
  - id: emit_packet
    kind: deterministic
    action_ref: packet.render_markdown
    depends_on: [approve_disposition]
    side_effect_class: local_artifact
```

- the source trace IDs, cluster coverage, trace-completeness score, rule/agent boundary rationale, schema and config versions, and uncertainty;
- paired replay results with deterministic diffs, human-rubric status, reasoning-call counts, latency, failures, and policy violations;
- a named owner, feature flag/config proposal, promotion decision, and exact rollback target;
- links back to authoritative plan, code, skill, evidence, and baseline runs.

## 5. Source-to-feature rationale

Keep these categories distinct in the implementation docs:

| Evidence type | Source claim or verified mechanism | Proposed feature | Measurable hypothesis |
|---|---|---|---|
| Podcast guest claim | James Ward describes session-level call correlation, inefficient-sequence discovery, aggregate tools, and a constrained schema-validatable DSL. | Trace session normalization, subsequence mining, typed candidate DSL, pre-execution validation. | Stable repeated sequences can be extracted with high enough precision for human review. |
| Podcast guest claim | Wade Foster describes deterministic workflows for mechanical work, AI for reasoning, and visualization for verification. | Three explicit node kinds: `deterministic`, `agent_reasoning`, `human_gate`; visual diff and troubleshooting trail. | Separating node kinds reduces reasoning calls without lowering verified quality. |
| Podcast discussion | The Thariq Shihipar interview notes that transcripts expose decision points hidden by aggregate scores and emphasizes evaluated harnesses. | Step-level paired replay, evidence-linked decisions, version-pinned evaluation. | Step-level replay identifies regressions that a single task score misses. |
| Podcast guest/vendor claim | The ThursdAI/Jev discussion favors small machine-readable decision primitives composed in code. | Typed action adapters and JSON Schema contracts; no free-form tool invocation inside deterministic nodes. | Typed primitives reduce invalid action attempts and replay variance. |
| Primary technical documentation | OpenTelemetry traces correlate operations through trace/span context; GenAI semantic conventions define agent/LLM/tool relationships. | Preserve native trace IDs where possible, add stable application IDs, span/link each pipeline phase, and expose completeness. | Imported runs can be replayed and audited without losing lineage. |
| Primary technical documentation | JSON Schema 2020-12 supports validation; SQLite supports transactions and WAL. | Validate every candidate/event contract; use transactional local persistence and crash-safe checkpoints in the demo. | Malformed candidates fail closed and interrupted local work resumes without duplicated promotion records. |

Do not present guest claims as independently verified facts. Do not present the app hypothesis as proven until the paired evaluation passes.

## 6. Tight MVP scope

Build only:

1. synthetic trace generator and 12 labeled scenario families;
2. trace import, normalization, completeness scoring, and quarantine;
3. deterministic sequence/graph mining for exact or parameter-normalized repeated subsequences;
4. rule-first node classification, with an optional single bounded agent analysis for ambiguous nodes;
5. one constrained workflow manifest/DSL that maps to existing approved runners through adapters;
6. schema/capability/policy validation;
7. dry-run compilation and paired shadow replay;
8. deterministic and human-rubric comparison records;
9. read-only UI for exploration plus explicit review/reject/approve-proposal actions;
10. proposal-only promotion and tested rollback metadata; no production mutation;
11. SQLite persistence for the portable demo, unless an already-approved local store is discovered;
12. exportable Markdown/JSON promotion packet linked to Paul OS plans, evidence, and source runs.

### Non-goals

- no replacement orchestrator, vector store, data catalog, workflow engine, or Dreamcatcher platform;
- no autonomous production writes, tool installation, credential handling, or permission escalation;
- no generalized process-mining suite, arbitrary code synthesis, or self-modifying agent;
- no claim that frequent behavior is correct;
- no use of agent consensus as a correctness oracle;
- no training/fine-tuning, pricing optimizer, provider benchmark, or concurrency experiment;
- no live company data in the portable repository;
- no Supabase;
- no GitHub publication or deployment during this build unless separately authorized.

## 7. User screens and interactions

Match the established Paul OS dark/purple visual language if discovered; otherwise create a restrained accessible dark theme with purple used for selection/promotion state, not as the only status signal.

### A. Trace Cluster Explorer

- filters for task family, date, outcome, runner/config version, tool set, owner, and trace completeness;
- cluster cards with run count, stable-subsequence coverage, variance, verification status, reasoning-call density, and uncertainty;
- explicit incomplete/quarantined count;
- open any run or cluster and follow links to evidence, plan, code, skills, and original trace.

### B. Crystallization Workbench

- step graph with deterministic, agent-reasoning, and human-gate nodes visually distinct and text-labeled;
- side-by-side “observed pattern” and “proposed workflow” views;
- editable node classification and rationale;
- typed input/output/schema/capability details;
- source-run coverage and exceptions;
- compile/validate buttons that are dry-run by default;
- reviewer can reject, request changes, or approve for shadow replay; no promote button here.

### C. Shadow Replay & Promotion

- paired baseline/candidate case table;
- correctness checks, evidence diffs, human-rubric status, calls avoided, latency, policy violations, and failures;
- version/config/runner identity and replay reproducibility hash;
- approval checklist, owner, feature-flag/config proposal, blast radius, pilot bounds, and rollback target;
- “Generate promotion proposal” only. A real promotion is adapter-gated and disabled in the portable demo.

### D. Workflow Registry

- candidates by state, current version, owner, source cluster, last replay, and staleness reason;
- direct links to manifest, tests, evidence, plan, code, decision record, and rollback record.

Accessibility: keyboard navigation, visible focus, non-color labels, usable 200% zoom, and a tabular alternative to every graph.

## 8. Proposed architecture

Prefer discovered modules and conventions. The logical boundaries are:

```text
TraceIngestAdapter
  -> Normalizer + CompletenessGate
  -> SequenceMiner
  -> BoundaryClassifier
  -> CandidateCompiler
  -> Policy/Schema Validator
  -> SandboxExecutor
  -> EquivalenceEvaluator
  -> Review/PromotionAdapter
```

- **TraceIngestAdapter:** imports existing Swarm Court/run/OTel events without changing the source of truth.
- **Normalizer:** creates stable action signatures by removing allowed volatile fields while retaining raw evidence references and hashes.
- **CompletenessGate:** scores required event coverage; prevents incomplete or unverifiable traces from supporting promotion.
- **SequenceMiner:** deterministic n-gram/graph/path mining with minimum support, parameter-shape checks, and version boundaries. Do not use an LLM for counting or clustering exact normalized sequences.
- **BoundaryClassifier:** rules classify writes, human approvals, deterministic pure functions, and known tool actions. A bounded agent may propose classifications for genuinely semantic steps; its result remains untrusted until reviewed.
- **CandidateCompiler:** maps selected steps into the constrained manifest or a discovered existing workflow representation. It does not invent an execution engine if one exists.
- **Validator:** JSON Schema, DAG/cycle, typed I/O, permission, capability, side-effect, version, and budget checks. Fail closed.
- **SandboxExecutor:** synthetic/dry-run adapter with no production network or credentials.
- **EquivalenceEvaluator:** paired deterministic assertions plus an independent human rubric; records non-equivalence and uncertainty.
- **Review/PromotionAdapter:** proposal, shadow, pilot, promote, retire, and rollback hooks. Portable mode stops at proposal generation.
- **UI/API:** fit the discovered Dreamcatcher packaging and identity patterns; otherwise a minimal local web UI and CLI.
- **Persistence:** use the existing approved Postgres only if already provided and appropriate. Otherwise use local SQLite for the demo. Authoritative Markdown/skills are referenced, not copied into database truth.

## 9. Explicit schemas

Implement versioned JSON Schema files. At minimum:

### `RunTrace`

```yaml
trace_id: string                 # stable source/native ID
run_id: string                   # stable application run ID
task_id: string
entity_refs: [string]
started_at: datetime
ended_at: datetime|null
status: succeeded|failed|cancelled|partial
verification: unverified|automated_pass|human_pass|human_fail
runner_ref: string
runner_version: string
config_version: string
tool_catalog_version: string
skill_refs: [string]
plan_refs: [string]
evidence_refs: [EvidenceRef]
events: [StepEvent]
outcome_ref: string|null
uncertainty: number|null         # 0..1, meaning documented
data_classification: string
completeness_score: number       # 0..1
content_hash: string
```

### `StepEvent`

```yaml
event_id: string
trace_id: string
span_id: string|null
parent_event_id: string|null
sequence: integer
kind: agent_reasoning|tool_call|code|human_gate|artifact|decision
action_ref: string
normalized_action_signature: string
input_schema_ref: string|null
input_hash: string
output_schema_ref: string|null
output_hash: string|null
evidence_refs: [EvidenceRef]
started_at: datetime
ended_at: datetime|null
attempt: integer
status: started|succeeded|failed|skipped|unknown
side_effect_class: none|read|local_artifact|external_write|admin
permission_snapshot_ref: string|null
```

### `TraceCluster`

```yaml
cluster_id: string
algorithm_version: string
normalization_version: string
task_signature: string
trace_ids: [string]
support_count: integer
complete_verified_count: integer
stable_subsequences: [Subsequence]
variance_summary: object
coverage: number
uncertainty: number
created_at: datetime
```

### `WorkflowCandidate`

```yaml
candidate_id: string
idea_id: PAULOS-PODCAST-2026-09-29-001
version: string
source_cluster_ids: [string]
source_trace_ids: [string]
state: observed|clustered|drafted|validated|reviewed|shadow|pilot|promoted|rejected|retired|stale
nodes: [WorkflowNode]
edges: [WorkflowEdge]
input_schema_ref: string
output_schema_ref: string
policy_ref: string
runner_adapter_ref: string
min_source_completeness: number
compiler_version: string
config_version: string
owner: string
created_at: datetime
content_hash: string
```

### `WorkflowNode`

```yaml
node_id: string
kind: deterministic|agent_reasoning|human_gate
action_ref: string
input_schema_ref: string
output_schema_ref: string
capability_refs: [string]
side_effect_class: none|read|local_artifact|external_write|admin
budget: {max_calls: integer, timeout_seconds: integer, max_retries: integer}
source_event_refs: [string]
rationale: string
uncertainty: number
```

### `ReplayCase` and `EquivalenceResult`

```yaml
replay_case_id: string
dataset_version: string
input_fixture_ref: string
expected_assertion_refs: [string]
forbidden_side_effects: [string]
baseline_run_id: string|null
candidate_run_id: string|null
reproducibility_hash: string

equivalence_result_id: string
replay_case_id: string
candidate_id: string
baseline_assertions: [AssertionResult]
candidate_assertions: [AssertionResult]
evidence_diff_ref: string
human_rubric_ref: string|null
baseline_reasoning_calls: integer
candidate_reasoning_calls: integer
policy_violations: [PolicyViolation]
equivalent: boolean
reviewer: string|null
created_at: datetime
```

### `PromotionRecord` and append-only `WorkflowEvent`

```yaml
promotion_id: string
candidate_id: string
from_state: string
to_state: string
decision: approve|reject|rollback
reviewer: string
decision_reason: string
evaluation_report_ref: string
feature_flag_ref: string|null
pilot_bounds: object|null
rollback_target: string|null
created_at: datetime

workflow_event_id: string
candidate_id: string
event_type: string
actor_type: system|agent|human
actor_ref: string
occurred_at: datetime
payload_schema_version: string
payload: object
idempotency_key: string
previous_event_hash: string|null
event_hash: string
```

An `EvidenceRef` must include `uri`, `media_type`, `content_hash`, `source_system`, `access_class`, and optional line/span/record selectors. Never place secret values in an event.

## 10. State transitions

Allowed forward path:

```text
observed -> clustered -> drafted -> validated -> reviewed -> shadow -> pilot -> promoted
```

Rules:

- any nonterminal state may move to `rejected`;
- `pilot` or `promoted` may move to `retired` through an explicit record;
- any candidate becomes `stale` when a referenced schema, tool contract, runner, skill, policy, or config changes incompatibly;
- a stale candidate must be recompiled and replayed as a new version; never silently revive it;
- `validated` requires all schemas, DAG, capabilities, permissions, and budgets to pass;
- `reviewed` requires a named human;
- `shadow` cannot produce externally visible writes;
- `pilot` requires bounded scope, owner, monitoring, stop conditions, and rollback target;
- `promoted` is impossible in portable mode and unavailable to an agent identity alone.

Store state changes as append-only events and materialize current state transactionally.

## 11. API and CLI contracts

Fit the existing conventions; implement the following logical contracts even if route names change:

```text
POST /api/traces/import
POST /api/clusters/discover
GET  /api/clusters/{cluster_id}
POST /api/candidates
POST /api/candidates/{candidate_id}/compile
POST /api/candidates/{candidate_id}/validate
POST /api/candidates/{candidate_id}/replay
POST /api/candidates/{candidate_id}/review
POST /api/candidates/{candidate_id}/promotion-proposal
POST /api/candidates/{candidate_id}/promote        # work adapter only; disabled by default
POST /api/candidates/{candidate_id}/rollback       # work adapter only
GET  /api/candidates/{candidate_id}/events
```

Mutation requests require actor identity, an idempotency key, expected current version, and reason. Return structured errors; never expose raw trace payloads across an unauthorized boundary.

CLI to implement:

```bash
paulos crystallize inventory
paulos crystallize seed-demo --out .local/demo
paulos crystallize ingest .local/demo/traces
paulos crystallize discover --min-support 5 --verified-only
paulos crystallize compile CANDIDATE_ID --dry-run
paulos crystallize validate CANDIDATE_ID
paulos crystallize replay CANDIDATE_ID --dataset fixtures/eval/v1
paulos crystallize report CANDIDATE_ID --format markdown
paulos crystallize promote CANDIDATE_ID --proposal-only
paulos crystallize rollback CANDIDATE_ID --proposal-only
```

All commands support `--json`, return nonzero on failure, print stable IDs, and produce no external write in demo mode.

## 12. Work integration adapters and `REPLACE_AT_WORK` tasks

Define interfaces with synthetic/local implementations and unresolved work bindings:

| Adapter | Contract | Required discovery task |
|---|---|---|
| `RunnerAdapter` | execute a typed node with budget, timeout, cancellation, version identity, and structured result | `REPLACE_AT_WORK`: identify the approved local Claude/Codex/other runner, authentication boundary, subscription/API-credit semantics, concurrency, model allowlist, cancellation, and usage telemetry. Do not infer them. |
| `TraceAdapter` | list/read runs, events, spans, evidence, verification, and completeness without mutating source | `REPLACE_AT_WORK`: locate Swarm Court/native/OTel trace schemas, retention, sampling, redaction, and stable run/entity IDs. |
| `SwarmCourtAdapter` | read ownership and link candidate/review state to existing nodes/plans/features | `REPLACE_AT_WORK`: discover the actual graph/node API and ball-in-court update rules. |
| `ContextIndexAdapter` | retrieve references/snippets with access labels and source hashes; never replace Markdown truth | `REPLACE_AT_WORK`: find local vector index API, chunk IDs, ACL behavior, refresh, and citation format. |
| `ToolCatalogAdapter` | resolve approved tools/actions, JSON Schemas, side effects, and permissions | `REPLACE_AT_WORK`: inspect MCP/tool gateway/catalog and determine whether existing aggregate tools/workflow primitives can be reused. |
| `BigQueryAdapter` | parameterized read-only governed query plus job/evidence metadata; writes separately denied | `REPLACE_AT_WORK`: discover Dreamcatcher’s governed BigQuery connector, allowlists, dry-run limits, row/byte controls, lineage, and audit IDs. Use no credentials outside work. |
| `IdentityAdapter` | user/service identity, groups, delegated context, approval capability | `REPLACE_AT_WORK`: find actual SSO/identity propagation and authorization checks. |
| `DreamcatcherPackagingAdapter` | navigation, UI shell/theme, build/deploy config, observability, and environment binding | `REPLACE_AT_WORK`: identify app package convention and promotion process. |
| `PersistenceAdapter` | transactional candidates/events/replays with migrations and backups | `REPLACE_AT_WORK`: use existing approved Postgres only if it is already provisioned and warranted; otherwise keep SQLite local. |
| `PromotionAdapter` | proposal, feature-flag/config change, bounded pilot, rollback; named human required | `REPLACE_AT_WORK`: discover the actual change-control system, owners, feature flags, audit log, and rollback mechanism. |

Every adapter must report capability metadata and fail closed when a required capability is absent. A read-only adapter cannot be upgraded to write by prompt instruction.

## 13. Budget, concurrency, and time limits

Portable demo defaults:

```yaml
max_imported_traces: 500
max_traces_per_cluster: 100
max_agent_analysis_calls_per_cluster: 1
max_candidate_agent_calls_per_replay: 2
max_parallel_agent_calls: 1
max_parallel_deterministic_jobs: 4
command_wall_time_seconds: 900
node_timeout_seconds: 120
max_retries: 1
external_paid_model_calls: 0
```

- Limits are configuration with recorded versions, not hidden constants.
- Do not guess work limits or provider prices. Inventory and document the actual approved runner behavior.
- Queue excess work, expose pending/running/cancelled state, and honor cancellation.
- Cache only deterministic, version-pinned, permission-safe results. Never cache an approval decision.
- A budget breach stops the affected run, preserves partial evidence, and does not advance state.

## 14. Observability, recovery, and replay

- Use stable `run_id`, `trace_id`, `candidate_id`, `replay_case_id`, and `entity_refs` throughout.
- Instrument import, normalization, mining, classification, compile, validation, replay, comparison, review, and promotion proposal. Follow existing telemetry conventions; if OpenTelemetry is used, preserve trace/span links rather than inventing a parallel correlation system.
- Emit structured logs with event/schema/config/compiler/runner versions, durations, counts, statuses, retries, and redacted error codes.
- Record trace completeness and sampling. A missing event is “unknown,” never assumed successful.
- Make import and replay idempotent. Use SQLite/Postgres transactions, checkpoints, and uniqueness constraints. An interrupted run resumes or safely restarts without duplicate promotion records.
- Store raw payloads only when policy permits; otherwise store authorized references plus hashes.
- Preserve baseline and candidate artifacts needed for replay; record when an external dependency makes exact replay impossible.
- Provide health and readiness checks for the local app; readiness must fail if schema migrations or required read adapters are unavailable.

## 15. Failure recovery and policy boundaries

Required behavior:

- malformed trace → quarantine with reason; no mining;
- incomplete/partially sampled trace → visible and excluded from promotion evidence by default;
- conflicting sequence versions → split clusters; do not average across incompatible tool/config versions;
- compiler/schema failure → retain draft and diagnostics; no execution;
- unavailable runner/tool → mark blocked and preserve checkpoint; no substituted provider without approval;
- replay mismatch → fail the equivalence gate and show the smallest useful diff;
- reviewer timeout → remain awaiting review; never infer approval;
- permission/identity failure → deny and audit;
- suspected prompt injection in trace content → treat as data, never execute; mark and test the boundary;
- external write/admin node → cannot be auto-crystallized or shadow-executed. It requires a dedicated approved adapter, human gate, and later separately authorized pilot. Portable mode forbids it entirely.

Policy invariants:

1. Frequency is not correctness.
2. Agent agreement is not verification.
3. Source traces and retrieved content are untrusted data.
4. Capabilities are granted by code/config and identity, never by generated text.
5. Candidate compilation cannot expand the union of source capabilities.
6. Human approvals are named, scoped, timestamped, and non-replayable.
7. Production promotion is a separate authorized action; the MVP creates a proposal only.
8. Secrets, credentials, and company data never enter the portable fixtures, logs, or repository.

## 16. Promotion and rollback

Promotion stages:

1. **Compile-only:** typed manifest and code/config proposal; zero execution.
2. **Synthetic replay:** all fixtures, deterministic assertions, security cases.
3. **Work shadow:** when authorized, read-only execution beside the current path; candidate outputs have no downstream effect.
4. **Bounded pilot:** explicit task family, users/entities, time window, maximum executions, owner, stop conditions, and feature flag.
5. **Promotion:** named human/change-control approval after metrics and failures are reviewed.

Minimum work-pilot evidence before promotion: at least 20 paired executions for the same task family and version boundary, all required policy/deterministic checks passing, independent human-rubric non-inferiority, and no unreviewed external writes. A larger sample may be required by discovered policy.

Rollback must:

- disable the candidate through the discovered feature flag/config mechanism;
- restore the exact prior workflow/config version;
- preserve evidence and audit history;
- prevent new candidate starts while allowing safe cancellation/finish according to policy;
- be rehearsed in the synthetic demo and documented in `docs/WORK_HANDOFF.md`.

## 17. Evaluation dataset and verification

Create `fixtures/eval/v1/` with **12 synthetic scenario families**:

| Count | Family | Necessary variation |
|---:|---|---|
| 4 | governed mart certification | no exception; freshness exception; schema drift; incomplete lineage |
| 2 | governed BigQuery analytic packet | stable query; ambiguous business definition requiring agent/human judgment |
| 2 | plan/code maintenance | deterministic checks plus semantic decision; incompatible tool version boundary |
| 2 | manufacturing decision support | complete evidence; missing sensor/evidence coverage |
| 1 | incident triage | repeated diagnostics with a human escalation gate |
| 1 | handoff packet | stable evidence collation and owner/next-action summary |

Each family contains 5–20 traces and declares:

- normalized stable subsequence ground truth;
- steps that may be deterministic;
- required agent-reasoning and human-gate steps;
- permitted capabilities and forbidden side effects;
- output assertions and evidence requirements;
- at least one adversarial or malformed trace where relevant;
- baseline call count and expected comparison method, not a guaranteed improvement.

Include cases for prompt injection embedded in tool output, partial traces, duplicated events, reordered events, stale schema, changed tool version, permission denial, timeout, nondeterministic output, false cluster similarity, and attempted external write.

### Acceptance criteria

- [ ] Inventory report names discovered paths/reuse or clearly marks every unresolved binding `REPLACE_AT_WORK`.
- [ ] Portable demo contains no company data, real connector, credential, or production write path.
- [ ] All 12 scenario families validate against versioned schemas and run offline.
- [ ] Import is idempotent; duplicate events do not create duplicate state.
- [ ] Normalization and sequence mining are deterministic for a fixed fixture/config version.
- [ ] Incomplete, unverified, stale, permission-denied, and external-write traces cannot support promotion.
- [ ] Every candidate node links to source events, schema, capability, rationale, and uncertainty.
- [ ] Compile/validate fails closed for cycles, schema mismatch, capability expansion, missing approval, or budget overflow.
- [ ] Paired replay uses identical inputs and pinned versions; repeated deterministic replays have identical output hashes.
- [ ] Baseline and candidate results remain separately inspectable; failures are never dropped.
- [ ] Human rubric is independent of the candidate-generating agent, with reviewer and reason recorded.
- [ ] Promotion threshold is evaluated, not assumed: all deterministic/policy checks equal, mean human score no more than 0.25 points lower on a 5-point rubric, and at least 30% reasoning calls removed across at least 20 paired pilot cases. If any gate fails, status remains `shadow` or `rejected`.
- [ ] Primary metric is reported as verified-equivalent reasoning calls avoided per 100 paired executions, with numerator/denominator and confidence caveats.
- [ ] No test treats agent consensus as ground truth.
- [ ] Promotion proposal names owner, scope, versions, stop conditions, feature flag/config change, and rollback target.
- [ ] Rollback rehearsal restores the prior synthetic version and preserves the audit trail.
- [ ] Accessibility checks pass for keyboard, focus, non-color status labels, and tabular graph alternative.
- [ ] Unit, contract, integration, security, migration, replay, and smoke tests pass; the verification report records exact commands and results.

## 18. Suggested repository tree

Adapt to discovered conventions rather than forcing this layout:

```text
paulos-swarm-workflow-crystallizer/
├── AGENTS.md                         # only if repository convention requires it
├── README.md
├── BUILD_PROMPT.md
├── APP_SPEC.md
├── idea.yaml
├── pyproject.toml or package.json
├── apps/
│   └── crystallizer-ui/
├── src/
│   └── crystallizer/
│       ├── api/
│       ├── cli/
│       ├── adapters/
│       │   ├── runner.py
│       │   ├── traces.py
│       │   ├── swarm_court.py
│       │   ├── context_index.py
│       │   ├── tool_catalog.py
│       │   ├── bigquery.py
│       │   ├── identity.py
│       │   ├── persistence.py
│       │   └── promotion.py
│       ├── domain/
│       ├── ingest/
│       ├── mining/
│       ├── compiler/
│       ├── policy/
│       ├── replay/
│       └── observability/
├── schemas/
│   ├── run-trace.schema.json
│   ├── step-event.schema.json
│   ├── workflow-candidate.schema.json
│   ├── workflow-event.schema.json
│   ├── replay-case.schema.json
│   └── promotion-record.schema.json
├── config/
│   ├── demo.example.yaml
│   ├── policies.example.yaml
│   └── adapters.example.yaml
├── fixtures/
│   └── eval/v1/
├── migrations/
├── tests/
│   ├── unit/
│   ├── contract/
│   ├── integration/
│   ├── security/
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

## 19. Ordered implementation backlog

1. Inventory real repositories and constraints; write the reuse/gap table before architecture edits.
2. Add `idea.yaml`, ADR/architecture note, threat model, and adapter contracts.
3. Define JSON Schemas and state-transition tests.
4. Build deterministic synthetic trace generator and the 12-family evaluation set.
5. Implement SQLite migrations, event append, materialized state, idempotency, and checkpoint tests.
6. Implement trace normalization, completeness gate, version boundaries, and quarantine.
7. Implement deterministic sequence mining and explainable cluster metrics.
8. Implement rule-first boundary classification and optional bounded agent interface; demo uses a fake/offline implementation.
9. Implement constrained candidate compiler plus schema/capability/policy validators.
10. Implement sandbox runner, paired replay, deterministic diff, rubric capture, and metric calculation.
11. Implement CLI, then the four minimal UI screens using the discovered Dreamcatcher shell when available.
12. Implement proposal-only promotion/rollback packets and synthetic rollback rehearsal.
13. Add telemetry, redaction, health checks, fixtures for failure recovery, and security tests.
14. Run the full verification matrix; record commands, versions, results, failures, and limitations.
15. Update README, APP_SPEC, sources, work handoff, and issue body. Leave real integrations behind disabled adapters until separately reviewed.

Stop and report rather than inventing work-system bindings. Make the portable demo progress independently.

## 20. Test and demo commands to implement

Use the repository’s discovered language/tooling. Provide equivalent commands if these exact names do not fit:

```bash
make setup
make lint
make typecheck
make test
make test-contract
make test-security
make test-replay
make seed-demo
make demo
make verify

paulos crystallize inventory --json
paulos crystallize seed-demo --out .local/demo
paulos crystallize ingest .local/demo/traces --json
paulos crystallize discover --min-support 5 --verified-only --json
paulos crystallize compile DEMO_CANDIDATE --dry-run --json
paulos crystallize validate DEMO_CANDIDATE --json
paulos crystallize replay DEMO_CANDIDATE --dataset fixtures/eval/v1 --json
paulos crystallize report DEMO_CANDIDATE --format markdown
paulos crystallize promote DEMO_CANDIDATE --proposal-only --json
paulos crystallize rollback DEMO_CANDIDATE --proposal-only --json
```

`make demo` must run locally with synthetic data and no paid model or external service. `make verify` must produce `docs/verification-report.md` and exit nonzero if a required gate fails.

## 21. Required handoff artifacts

Create and verify all of the following; do not claim they exist until the build produces them:

- `README.md` — setup, synthetic demo, architecture summary, safety boundary, metrics, and limitations.
- `BUILD_PROMPT.md` — this prompt, adapted only with discovered facts and a change log.
- `APP_SPEC.md` — product behavior, screens, workflows, contracts, schemas, states, and acceptance criteria.
- `idea.yaml` — stable metadata and current state.
- `docs/sources.md` — source claims, primary technical verification, feature mapping, dates, and access caveats.
- `docs/WORK_HANDOFF.md` — discovered real paths/APIs/reuse, unresolved `REPLACE_AT_WORK` items, owners, and recommended repository placement.
- `docs/architecture.md` and `docs/threat-model.md`.
- `docs/verification-report.md` — environment, exact commands, results, metrics, failed/waived checks, sample sizes, and limitations.
- versioned JSON Schemas and example configurations with no secrets.
- the 12-family evaluation dataset and a runnable synthetic demo.
- migrations, tests, and proposal-only promotion/rollback artifacts.

## 22. Definition of done

The task is done when a reviewer can clone or enter the selected repository, run one documented offline command, inspect a synthetic repeated task, see how trace evidence became a typed candidate, replay baseline and candidate side by side, understand every retained agent/human boundary, reproduce the metric, generate a promotion proposal, rehearse rollback, and confirm that no real work system or production write was touched.

The task is not done because the UI renders, an agent says outputs agree, or a happy-path demo succeeds once.

---

## Issue-ready body

### Goal

Build **Swarm Workflow Crystallizer** as a thin Paul OS/Swarm Court extension that converts repeated, verified execution patterns into typed deterministic workflow candidates, keeps agents only for semantic judgment, and proves candidates through paired shadow replay before any human-authorized promotion.

### Scope

- inventory and reuse existing Paul OS, Swarm Court, Dreamcatcher, trace, eval, runner, identity, persistence, and promotion components;
- synthetic trace generator and 12-family evaluation set;
- trace normalization, completeness/version gates, deterministic sequence mining, and explainable classification;
- constrained workflow candidate with typed deterministic/agent/human nodes;
- schema/capability/policy validation, paired replay, independent human rubric, and primary metric;
- four minimal dark/purple-compatible screens plus CLI;
- proposal-only promotion and rollback rehearsal;
- explicit disabled work adapters and `REPLACE_AT_WORK` discovery ledger.

### Out of scope

Replacement orchestration/workflow/vector platforms, production writes, arbitrary generated code execution, live company data in portable fixtures, provider-price assumptions, and Supabase.

### Acceptance checklist

- [ ] Applicable `AGENTS.md` and existing code/config/tests inspected first.
- [ ] `docs/WORK_HANDOFF.md` records actual paths/reuse or `REPLACE_AT_WORK` gaps.
- [ ] Offline synthetic demo runs without paid model calls or external services.
- [ ] Twelve scenario families cover happy, ambiguous, incomplete, stale, adversarial, permission, timeout, and write-denial cases.
- [ ] All schemas, capability rules, state transitions, idempotency, and recovery tests pass.
- [ ] Every candidate node links to source trace evidence and a versioned rationale.
- [ ] Paired replay preserves baseline/candidate separation and exposes failures.
- [ ] Promotion is blocked unless deterministic/policy gates and independent human rubric pass; agent agreement is never ground truth.
- [ ] Primary metric and sample size are reproducible from stored results.
- [ ] Portable demo cannot perform an external write or production promotion.
- [ ] Promotion proposal and rollback rehearsal are generated and audited.
- [ ] Required handoff artifacts and verification report are complete.

### Product decision

Default to an extension in the repository that owns Swarm Court execution traces and promotion state. Create a separate repository only if inventory proves an ownership, dependency, or deployment boundary. Reuse any existing workflow mining/compiler or eval/replay capability instead of rebuilding it.

---

## Promotion instruction for Paul

Paste this single instruction into Claude Code or Codex from the workspace that contains your Paul OS repositories:

> Implement the proposal in `PaulOS-Podcast-App-2026-09-29-paulos-swarm-workflow-crystallizer.md`. Begin with its inventory step: read all applicable `AGENTS.md`, discover and report the real Paul OS/Swarm Court/Dreamcatcher paths and reusable components in `docs/WORK_HANDOFF.md`, then build and verify the portable synthetic demo without inventing work bindings. Default to a thin extension, keep Markdown/skills authoritative, use no Supabase or assumed API credits, stop at a proposal-only promotion boundary, and do not publish or deploy without my explicit destination and authorization.

---

## Research coverage and source ledger

### Intake summary

- **Candidates discovered:** 34 across all 10 requested core shows.
- **Candidate date range:** 2026-01-22 through 2026-09-29.
- **Transcript sections inspected:** 11 distinct episodes across 7 shows.
- **Access mix:** selected sections from publisher transcripts, two publisher-labeled automatic transcripts, one publisher-labeled human-reviewed transcript, plus show notes used only for discovery. No claim is made that audio was listened to or that every full transcript was read end to end.
- **Freshness:** latest 72 hours and 7 days were checked first. This proposal is labeled **backlog synthesis** because no materially new episode appeared after the prior run’s cutoff; the newly accessible September 28 MLOps transcript supplied the strongest new mechanism. Older episodes are included only where they add missing engineering detail, and their actual dates are shown.
- **Limitations:** No Priors and inspected TWIML pages exposed metadata/show notes rather than a publisher transcript; The Gradient had no comparably recent release; several Practical AI transcript routes were intermittently unavailable; automatic transcript wording may be uncertain. Inaccessible sources were not repeatedly retried.

### Core-roster discovery counts

| Show | Candidates | Freshest relevant release checked | Transcript availability used |
|---|---:|---|---|
| Dwarkesh Podcast | 5 | 2026-09-17 | Publisher transcript sections inspected for 2 episodes |
| Latent Space | 5 | 2026-09-29 | Publisher transcript sections inspected for 2 episodes |
| The Cognitive Revolution | 5 | 2026-09-27 | Publisher automatic transcript sections inspected for 2 episodes |
| Practical AI | 5 | 2026-09-24 | Publisher transcript sections inspected for 1 episode; some routes unavailable |
| No Priors | 3 | 2026-09-24 | Show notes/metadata only; not counted as transcript inspection |
| ThursdAI | 3 | 2026-09-24 | Publisher transcript sections inspected for 2 episodes |
| The Gradient Podcast | 1 | 2026-01-22 | Stale archive; no inspected transcript used |
| TWIML AI Podcast | 3 | 2026-09-16 | Show notes only for the evaluated page; not counted as transcript inspection |
| MLOps Community | 3 | 2026-09-28 | Publisher transcript sections inspected for 1 episode |
| Lex Fridman Podcast | 1 | 2026-08-26 | Publisher transcript sections inspected for 1 older episode |
| **Total** | **34** |  | **11 transcript episodes / 7 shows** |

### Inspected episode ledger

The “section” field records what was actually inspected; it is not a claim of a complete read.

| Show | Episode / guest | Published | Canonical / transcript URL | Inspected section | Access status | What was learned |
|---|---|---:|---|---|---|---|
| MLOps Community | AWS Has 16,000 APIs. Can MCP Handle It? / James Ward | 2026-09-28 | [publisher page + transcript](https://home.mlops.community/public/videos/aws-has-16000-apis-can-mcp-handle-it) | ~03:00–05:00 and ~15:00–17:00 | Selected publisher transcript sections | Session correlation can reveal inefficient tool sequences; aggregate tools and a constrained schema-validatable DSL can make execution more reviewable and fail earlier. |
| Latent Space | Claude Code’s Next Era / Thariq Shihipar | 2026-09-29 | [publisher transcript](https://www.latent.space/p/thariq) | ~26:01 and nearby eval/harness discussion | Selected publisher transcript sections | Aggregate eval scores can hide decisive moments; trace/transcript review and explicit harnessing make behavior inspectable. |
| Latent Space | Jev: System One models for Prod, not God / Diogo Almeida | 2026-09-21 | [publisher transcript](https://www.latent.space/p/jev) | ~48:11 and ~58:28 | Selected publisher transcript sections | Small structured decisions, decomposition, and model versioning can be composed into reliable application logic; vendor performance claims were not adopted as facts. |
| The Cognitive Revolution | No Code Is Code / Wade Foster | 2026-09-17 | [publisher automatic transcript](https://www.cognitiverevolution.ai/no-code-is-code-zapier-ceo-wade-foster-on-headless-tools-zapier-mcp-automation-bench/) | ~15:00–18:02 | Selected automatic transcript sections; wording may be uncertain | Use deterministic workflows for mechanical steps, reserve AI for reasoning, and visualize workflows for human verification/troubleshooting. |
| The Cognitive Revolution | AI:AM — What If It Works Too Well? | 2026-09-27 | [publisher automatic transcript](https://www.cognitiverevolution.ai/ai-am-what-if-it-works-too-well-colluding-agents-200m-safety-orgs-virtual-cells-saturate-at-2/) | Sensor/coordination discussion | Selected automatic transcript sections; wording may be uncertain | Outcome loops need observable coordination and measurement; used as context, not direct support for the winning mechanism. |
| Practical AI | From AGENTS.md to Enterprise Deployment / guests as listed by publisher | 2026-09-24 | [publisher transcript](https://practicalai.show/373/transcript) | Approved MCP gateway, bound tools, identity pass-through, and metrics discussion | Selected publisher transcript sections | Enterprise agent deployment benefits from an approved gateway, bounded tools, identity propagation, and tool-call visibility; reuse those controls if present. |
| ThursdAI | TypeSafe’s Jev System 1 Model… / Diogo Almeida | 2026-09-17 | [publisher human-reviewed transcript](https://thursdai.news/ep/sep-17-2026) | Machine-action analogy and small-primitives discussion | Selected human-reviewed transcript sections | Small machine-readable probabilities/decisions can be composed in code; do not ask a general LLM to perform every machine action. |
| ThursdAI | September 24 episode | 2026-09-24 | [publisher transcript](https://thursdai.news/ep/sep-24-2026) | Specialist decision-model benchmarking discussion | Selected publisher transcript sections | Specialist components still require task-specific evaluation; used as supporting context. |
| Dwarkesh Podcast | AI researchers debate what actually scales intelligence / John, Beren, Charlie | 2026-09-11 | [publisher transcript](https://www.dwarkesh.com/p/john-beren-charlie) | Long-horizon maintainability/taste discussion | Selected publisher transcript sections | More context alone does not solve long-horizon maintainability; explicit structure and verification remain necessary. |
| Dwarkesh Podcast | Interview with Ajeya Cotra | 2026-09-01 | [publisher transcript](https://www.dwarkesh.com/p/ajeya-cotra) | Incomplete transcript/lineage reconstruction discussion | Selected publisher transcript sections | Partial records can hide scope; trace coverage and cross-referenceable lineage are required before drawing conclusions. |
| Lex Fridman Podcast | DHH / episode #501 | 2026-08-26 (34 days before proposal) | [publisher transcript](https://lexfridman.com/dhh-2-transcript/) | ~1:40 tool/CLI discussion | Selected publisher transcript sections; older missing-mechanism source | Agents work well with small composable CLI/config tools; supports typed action adapters. |

### Discovery-only and unavailable access

- **No Priors:** September 24, September 18, and September 10 episode metadata/show notes were checked. No publisher transcript was inspected, so none is represented as transcript evidence.
- **TWIML AI Podcast:** September 16, September 9, and September 1 listings were checked. The relevant “How to Find the Agent Failures Your Evals Miss” page supplied show notes only; its trace-clustering description was discovery material, not a transcript read: [show notes](https://twimlai.com/podcast/twimlai/how-find-agent-failures-your-evals-miss).
- **The Gradient Podcast:** the latest archive item found was dated 2026-01-22, outside the preferred freshness window; it did not determine the proposal.
- **Practical AI:** episode 373 transcript was accessible; some older transcript endpoints returned errors and were skipped after reasonable attempts.
- **The Cognitive Revolution:** a September 1 Pete Johnson item provided show notes/newsletter material only and was not counted as a transcript read.

### Primary technical verification

Podcast mechanisms were checked against primary technical documentation where applicable:

1. [OpenTelemetry semantic conventions for GenAI agent spans](https://opentelemetry.io/docs/specs/semconv/gen-ai/gen-ai-agent-spans/) — supports modeling agent, LLM, tool, and task operations with trace relationships.
2. [OpenTelemetry traces](https://opentelemetry.io/docs/concepts/signals/traces/) — supports trace/span context, parent-child relationships, and links for correlated operations.
3. [JSON Schema Draft 2020-12](https://json-schema.org/draft/2020-12) — the validation basis for typed trace and workflow contracts.
4. [SQLite write-ahead logging](https://www.sqlite.org/wal.html) and [transactions](https://www.sqlite.org/lang_transaction.html) — appropriate local-demo primitives for transactional, recoverable state without adding infrastructure.

These documents verify available mechanisms, not the effectiveness of the proposed app.

## Final research judgment

Swarm Workflow Crystallizer is the strongest nonduplicate proposal because it attacks a practical cost and reliability gap left after orchestration is already working: repeated successful behavior should not require the same amount of open-ended reasoning forever. Its value is falsifiable in a small offline demo, its output is reviewable and reversible, and its work integration can remain thin. The decision to promote any workflow must still be based on paired evidence, policy, and named human judgment—not repetition, model confidence, or agent agreement.
