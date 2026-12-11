/* Supplier Quality comparison. Access decisions belong to the host-side trace. */
(() => {
  "use strict";

  const findTrace = id => window.COMPANY_TRACES.find(trace => trace.id === id);
  const warehouse = findTrace("row");
  const caseFile = findTrace("summary");
  const question = warehouse.question;
  const group = "Supplier Quality";
  const toolUseId = "toolu_demo_company_lookup";
  const tool = {
    name: "search_company_context",
    description: "Look up a reinspection outcome using the caller’s available company sources.",
    input_schema: warehouse.calls[0].request.tools[0].input_schema
  };
  const search = {type: "tool_use", id: toolUseId, name: tool.name, input: warehouse.hostEvents[0].input};
  const firstRequest = {...warehouse.calls[0].request, tools: [tool]};
  const firstResponse = {role: "assistant", content: [search], stop_reason: "tool_use"};
  const finalResponse = warehouse.calls[1].response;

  // “Live” and “Proposed” transcribe the supplied diagram. “Example” marks a scenario assumption.
  const statuses = [
    {id:"agent", label:"Agent and Bifrost", status:"Live", detail:"Claude Code or Helios acts through Bifrost using the caller’s identity."},
    {id:"package", label:"Access package", status:"Live", detail:"Approvers grant access to a group before the person asks a question."},
    {id:"group", label:"Entra group", status:"Live", detail:"Represents a Workday or project team. Both membership decisions in this comparison are illustrative."},
    {id:"mcp", label:"Context MCP", status:"Live", detail:"Provides search, remember and propose operations."},
    {id:"filter", label:"Access filter", status:"Live", detail:"Limits retrieval to content the caller may read."},
    {id:"personal", label:"My memories", status:"Live", detail:"Owner-only memories."},
    {id:"shared", label:"Shared knowledge", status:"Live", detail:"Mirrored content marked readable by all in the diagram."},
    {id:"org", label:"Org space", status:"Live", detail:"Organization-wide notes."},
    {id:"approver", label:"Team approver", status:"Live", detail:"A person decides on a team proposal."},
    {id:"live-source", label:"Live sources", status:"Live", detail:"The diagram names Jira, Confluence and GitLab."},
    {id:"eval", label:"Eval set", status:"Live", detail:"Evaluation cases for context retrieval."},
    {id:"team", label:"Group X space", status:"Proposed", detail:"Team notes and memories, illustrated here by the Supplier Quality case file."},
    {id:"source-check", label:"Source check", status:"Proposed", detail:"Recheck whether the caller can read the original before citing it. Neither sample response includes a live-source citation."},
    {id:"team-policy", label:"Team policy", status:"Proposed", detail:"Team-specific levels and approvers."},
    {id:"project-principals", label:"GitLab projects as access principals", status:"Proposed", detail:"Connect access requests to GitLab project identities."},
    {id:"project-map", label:"Project map", status:"Proposed", detail:"Maps GitLab projects as organizing entities."},
    {id:"floor", label:"The floor", status:"Proposed", detail:"Agents propose changes for people to decide."},
    {id:"time", label:"Time to correct context", status:"Proposed", detail:"Proposed measure for correcting context."},
    {id:"warehouse", label:"BigQuery row access", status:"Example", detail:"Both people have an independent grant to the example row. The photo supplies no BigQuery deployment status."}
  ];

  function makeTrace(profile) {
    const member = profile === "member";
    const record = member ? caseFile : warehouse;
    const sourceId = record.evidenceId;
    const sourceIds = [sourceId];
    const referenceIds = record.calls[1].referencedSourceIds;
    const result = record.hostEvents[0].result;
    const label = member ? "Team member" : "Nonmember";
    const steps = [
      {id:"identity",label:"Acting as",value:label,status:"Live",
        detail:"Bifrost carries the signed-in caller’s identity to Context MCP. The viewer simulates this person."},
      {id:"membership",label:"Entra group",value:member ? "Member" : "Nonmember",status:"Live",
        detail:member ? "This caller belongs to Supplier Quality." : "This caller does not belong to Supplier Quality."},
      {id:"team",label:"Supplier Quality space",value:member ? "Eligible" : "Excluded",status:"Proposed",
        detail:member ? "The group match makes team notes eligible for search." : "The filter excludes this team’s content before assembly of the model request."},
      {id:"source",label:"Evidence selected",value:member ? "Team case file" : "BigQuery row",status:member ? "Proposed" : "Example",
        detail:member ? "The search selects the stored summary and its two references. It opens neither underlying record." : "The search uses the caller’s independent BigQuery grant and returns the A17/R42 inspection row."},
      {id:"delivered",label:"Claude’s tool result",value:member ? "Summary + 2 reference IDs" : "A17 · R42 · PASS",status:"Example",
        detail:member ? "Call 2 contains the case summary and its Jira and BigQuery reference IDs." : "Call 2 contains the lot ID, reinspection ID and PASS disposition."}
    ];
    const access = {
      group, membership:steps[1].value, teamSpace:steps[2].value, warehouse:"Independent grant",
      selected:sourceId, steps
    };
    const host = {
      afterCall:1, beforeCall:2, name:tool.name, toolUseId, input:search.input, synthetic:true,
      decisions:{
        actingAs:label, group, membership:access.membership, teamSpace:access.teamSpace,
        warehouseGrant:"Independent grant in both profiles", warehouseRead:!member,
        sourceCheck:"Proposed; no live-source citation check in this example."
      },
      sourceIds, referencedSourceIds:referenceIds, result
    };
    const resultBlock = {type:"tool_result", tool_use_id:toolUseId, content:JSON.stringify(result)};
    const secondRequest = {...firstRequest, messages:[
      ...firstRequest.messages, {role:"assistant", content:firstResponse.content}, {role:"user", content:[resultBlock]}
    ]};
    const calls = [
      window.companyReplayFrame(1, firstRequest, firstResponse),
      window.companyReplayFrame(2, secondRequest, finalResponse,
        {sourceIdsByToolUse:{[toolUseId]:sourceIds}, referencedSourceIds:referenceIds})
    ];
    return {
      id:"access-" + profile, label, profile, kind:"Supplier Quality access", question, answer:warehouse.answer,
      synthetic:true, evidenceId:sourceId, sourceMode:"mapped", access, calls, hostEvents:[host]
    };
  }

  window.COMPANY_ACCESS = {question, profiles:{member:makeTrace("member"), nonmember:makeTrace("nonmember")}, statuses};
})();
