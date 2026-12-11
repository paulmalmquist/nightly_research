// Local illustrative fixtures. Source IDs are viewer annotations outside the API messages.
(function () {
  "use strict";

  const asArray = value => Array.isArray(value) ? value : [];
  const unique = values => Array.from(new Set(values));
  const format = value => typeof value === "string" ? value : JSON.stringify(value, null, 2);

  function summarizeBlock(block) {
    if (typeof block === "string") return block;
    if (block && block.type === "text" && typeof block.text === "string") return block.text;
    if (block && block.type === "tool_result" && typeof block.content === "string") return block.content;
    return format(block) || "";
  }

  function sourceIdsFor(block, mapping) {
    if (block?.type !== "tool_result") return [];
    return asArray(mapping?.[block.tool_use_id]).filter(id => typeof id === "string");
  }

  function inputItems(request, mapping) {
    const items = [];
    function append(role, label, raw, sourceIds = []) {
      items.push({role, label, text: summarizeBlock(raw), sourceIds, raw});
    }
    if (!request) return items;
    if (typeof request.system === "string") {
      append("system", "System instructions", request.system);
    } else {
      for (const block of asArray(request.system)) append("system", "System block", block);
    }
    for (const tool of asArray(request.tools)) {
      append("tool_schema", "Tool schema · " + (tool?.name || "unnamed"), tool);
    }
    for (const message of asArray(request.messages)) {
      const role = message?.role || "unknown";
      const content = message?.content;
      const blocks = Array.isArray(content) ? content : [content];
      for (const block of blocks) {
        if (role === "assistant" && block?.type === "tool_use") {
          append("assistant_tool_use", "Prior assistant tool request", block);
        } else if (role === "user" && block?.type === "tool_result") {
          append("user_tool_result", "Returned tool result", block, sourceIdsFor(block, mapping));
        } else {
          append(role, role === "user" ? "User message" : role + " message", block);
        }
      }
    }
    return items;
  }

  // request and response remain available verbatim in the inspector. Summaries are projections.
  function companyReplayFrame(call, request, response, options = {}) {
    const input = inputItems(request, options.sourceIdsByToolUse);
    let kind = "Output not captured";
    let output = {role: "unknown", label: kind, text: kind, sourceIds: [], raw: null};
    if (response != null) {
      const content = response.content;
      const blocks = Array.isArray(content) ? content : content == null ? [] : [content];
      const usesClientTool = blocks.some(block => block?.type === "tool_use");
      kind = usesClientTool ? "Tool request" : response.stop_reason === "end_turn" ? "Final answer" : "Assistant response";
      output = {
        role: usesClientTool ? "assistant_tool_use" : "assistant",
        label: kind,
        text: blocks.map(summarizeBlock).join("\n\n"),
        sourceIds: [],
        raw: content ?? null
      };
    }
    return {
      call, kind, input, output, request, response: response ?? null,
      evidenceSourceIds: unique(input.flatMap(item => item.sourceIds)),
      referencedSourceIds: unique(asArray(options.referencedSourceIds)),
      citationSourceIds: unique(asArray(options.citationSourceIds))
    };
  }

  const question = "Did lot A17 pass reinspection R42?";
  const answer = "Lot A17 passed reinspection R42.";
  const ids = {lot_id: "A17", reinspection_id: "R42"};
  const system = "Use the available tool to answer the user's question. Answer briefly using the returned information.";

  const examples = [
    {
      id: "row", label: "Warehouse row", kind: "Context Layer", question, answer,
      evidenceId: "result", toolName: "get_reinspection_row",
      toolDescription: "Return the inspection result matching the lot and reinspection IDs.",
      args: ids, result: {...ids, result: "PASS"}
    },
    {
      id: "summary", label: "Case-file summary", kind: "Context Layer", question, answer,
      evidenceId: "kb", referencedSourceIds: ["ticket", "result"], toolName: "get_case_file",
      toolDescription: "Return a stored case summary and its reference IDs for a lot and reinspection.",
      args: ids,
      result: {
        case_id: "CASE-A17-R42",
        summary: "Lot A17 passed reinspection R42.",
        reference_ids: ["jira:reinspection/R42", "bigquery:inspection_results/A17/R42"]
      }
    },
    {
      id: "metric", label: "Approved metric", kind: "Semantic Layer",
      question: "How is reinspection pass rate defined?",
      answer: "Reinspection pass rate is the percentage of completed reinspections that passed.",
      evidenceId: "metric", toolName: "get_metric_definition",
      toolDescription: "Return the approved catalog definition for a named metric.",
      args: {metric_id: "reinspection_pass_rate"},
      result: {
        metric_id: "reinspection_pass_rate", name: "Reinspection pass rate", status: "approved",
        numerator: "Completed reinspections with result PASS", denominator: "All completed reinspections",
        display_unit: "percent"
      }
    }
  ];

  function buildExample(example) {
    const {id, label, kind, question, answer, evidenceId, toolName, toolDescription, args, result} = example;
    const referencedSourceIds = example.referencedSourceIds || [];
    const toolUseId = "toolu_demo_" + id;
    const schema = {
      name: toolName, description: toolDescription,
      input_schema: {
        type: "object",
        properties: Object.fromEntries(Object.keys(args).map(key => [key, {type: "string"}])),
        required: Object.keys(args), additionalProperties: false
      }
    };
    const firstRequest = {
      model: "claude-sonnet-4-6", max_tokens: 256, system, tools: [schema],
      messages: [{role: "user", content: [{type: "text", text: question}]}]
    };
    const firstResponse = {
      role: "assistant", content: [{type: "tool_use", id: toolUseId, name: toolName, input: args}],
      stop_reason: "tool_use"
    };
    const resultBlock = {type: "tool_result", tool_use_id: toolUseId, content: JSON.stringify(result)};
    const secondRequest = {
      ...firstRequest,
      messages: [
        ...firstRequest.messages,
        {role: "assistant", content: firstResponse.content},
        {role: "user", content: [resultBlock]}
      ]
    };
    const secondResponse = {
      role: "assistant", content: [{type: "text", text: answer}], stop_reason: "end_turn"
    };
    const annotations = {sourceIdsByToolUse: {[toolUseId]: [evidenceId]}, referencedSourceIds};
    return {
      id, label, kind, question, answer, evidenceId, sourceMode: "mapped", synthetic: true,
      calls: [
        companyReplayFrame(1, firstRequest, firstResponse),
        companyReplayFrame(2, secondRequest, secondResponse, annotations)
      ],
      hostEvents: [{
        afterCall: 1, beforeCall: 2, name: toolName, toolUseId, input: args, result,
        sourceIds: [evidenceId], referencedSourceIds
      }]
    };
  }

  function verifyExample(trace) {
    const [first, second] = trace.calls;
    const [event] = trace.hostEvents;
    const use = first.response.content[0];
    const returned = second.request.messages[2].content[0];
    const same = (left, right) => JSON.stringify(left) === JSON.stringify(right);
    const valid = [
      first.request.tools[0].name === use.name && use.name === event.name,
      first.request.system === second.request.system && same(first.request.tools, second.request.tools),
      same(first.request.messages[0], second.request.messages[0]),
      same(first.response.content, second.request.messages[1].content),
      second.request.messages[1].role === "assistant" && second.request.messages[2].role === "user",
      use.id === returned.tool_use_id && use.id === event.toolUseId,
      same(use.input, event.input) && same(JSON.parse(returned.content), event.result),
      same(first.evidenceSourceIds, []) && same(second.evidenceSourceIds, [trace.evidenceId]),
      same(first.citationSourceIds, []) && same(second.citationSourceIds, []),
      second.output.text === trace.answer
    ];
    if (valid.includes(false)) throw Error("Invalid illustrative replay fixture " + trace.id);
  }

  const traces = examples.map(buildExample);
  traces.forEach(verifyExample);
  if (traces[0].question !== traces[1].question || traces[0].answer !== traces[1].answer) {
    throw Error("The row and case-file examples must have the same question and answer.");
  }
  window.companyReplayFrame = companyReplayFrame;
  window.COMPANY_TRACES = traces;
})();
