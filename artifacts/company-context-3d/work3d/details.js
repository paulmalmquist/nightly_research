window.TRACE_DETAILS = {
  slack: {
    kind: "Source",
    title: "Slack",
    description: "The quality thread gives the team context about the reinspection.",
    fields: [["Record type", "Thread"], ["Role in this trace", "Context"]],
    links: [["thread", "Read the quality thread"]]
  },
  jira: {
    kind: "Source",
    title: "Jira",
    description: "The reinspection ticket records the disposition for R42.",
    fields: [["Record type", "Issue"], ["Cited detail", "R42 · Accepted"]],
    links: [["ticket", "Inspect the cited ticket"]]
  },
  bigquery: {
    kind: "Source",
    title: "BigQuery",
    description: "The inspection results pair each recorded outcome with its lot and reinspection IDs.",
    fields: [["Record type", "Query result"], ["Selected lot", "A17"]],
    links: [["result", "Inspect the result row"], ["mart", "Explore the mart grain"]]
  },
  confluence: {
    kind: "Source",
    title: "Confluence",
    description: "The receiving procedure gives readers the process context for reinspection.",
    fields: [["Record type", "Procedure"], ["Role in this trace", "Context"]],
    links: [["procedure", "Inspect the receiving procedure"]]
  },
  thread: {
    kind: "Document · context",
    title: "Quality thread",
    description: "The surrounding discussion sits alongside the records the team cited for this claim.",
    fields: [["Source", "Slack"], ["Role", "Background discussion"]],
    links: [["slack", "View the source"], ["claim", "See the cited evidence"]]
  },
  ticket: {
    kind: "Document · cited excerpt",
    title: "Reinspection ticket",
    description: "The selected ticket excerpt shows that the team accepted reinspection R42.",
    fields: [["Cited excerpt", "R42 · Accepted"], ["Source", "Jira"]],
    links: [["claim", "Follow the claim"], ["result", "Compare the inspection result"], ["jira", "View the source"]]
  },
  result: {
    kind: "Document · cited row",
    title: "Inspection results",
    description: "This row ties the recorded PASS outcome to both Lot A17 and reinspection R42.",
    fields: [["Cited row", "A17 · R42 · PASS"], ["Source", "BigQuery"]],
    links: [["claim", "Follow the claim"], ["mart", "Inspect the mart row"], ["bigquery", "View the source"]]
  },
  procedure: {
    kind: "Document · context",
    title: "Receiving procedure",
    description: "The procedure describes how to perform a reinspection. The ticket and result row record what happened for R42.",
    fields: [["Source", "Confluence"], ["Role", "Process guidance"]],
    links: [["confluence", "View the source"], ["claim", "See the cited evidence"]]
  },
  lot: {
    kind: "Claim · subject",
    title: "Lot A17",
    description: "A17 identifies the lot in the claim and in the inspection mart.",
    fields: [["Field", "lot_id"], ["Value", "A17"]],
    links: [["claim", "Follow the passed relationship"], ["mart", "Match the lot ID"]]
  },
  claim: {
    kind: "Claim · graph edge",
    title: "Lot A17 passed reinspection R42",
    description: "The outcome row identifies the lot and records PASS. The Jira excerpt corroborates acceptance of R42.",
    fields: [["Subject", "Lot A17"], ["Relationship", "passed"], ["Object", "Reinspection R42"]],
    links: [["result", "Read the BigQuery row"], ["ticket", "Read the Jira excerpt"], ["kb", "View the knowledge base"]]
  },
  inspection: {
    kind: "Claim · object",
    title: "Reinspection R42",
    description: "R42 identifies the same reinspection in the ticket and the warehouse result.",
    fields: [["Field", "reinspection_id"], ["Value", "R42"]],
    links: [["claim", "Follow the claim"], ["ticket", "Inspect the ticket"], ["result", "Inspect the result row"]]
  },
  notes: {
    kind: "Knowledge · notes",
    title: "Notes",
    description: "Notes hold working observations alongside the team's supplier quality knowledge base.",
    fields: [["Role in this trace", "Context"]],
    links: [["kb", "View the selected knowledge base"]]
  },
  kb: {
    kind: "Knowledge · collection",
    title: "Supplier quality KB",
    description: "In the proposed team space, this example case file indexes the claim and its evidence references. The cited records live in Jira and BigQuery.",
    fields: [["Space", "Team"], ["Indexed claim", "A17 passed R42"]],
    links: [["claim", "Trace the claim"], ["team", "View the team space"]]
  },
  memory: {
    kind: "Knowledge · memory",
    title: "Memory",
    description: "A trail of earlier observations shows how context accumulates over time. Select the case file to inspect the claim the team keeps.",
    fields: [["Role in this trace", "Context"]],
    links: [["kb", "View the selected knowledge base"]]
  },
  org: {
    kind: "Space",
    title: "Org",
    description: "Organization-wide knowledge has its own space. The supplier quality example lives in Team.",
    fields: [["Scope", "Organization"]],
    links: [["team", "View the selected space"]]
  },
  team: {
    kind: "Space · proposed",
    title: "Supplier Quality team",
    description: "The diagram proposes a group space for team notes and memories. This example places the supplier quality case file in that space.",
    fields: [["Owning Entra group", "Supplier Quality"], ["Diagram status", "Group X space · Proposed"], ["Collection", "Supplier quality KB"]],
    links: [["kb", "Explore the knowledge base"], ["claim", "Trace the claim"]]
  },
  personal: {
    kind: "Space",
    title: "Personal",
    description: "Individual working knowledge has its own space. The supplier quality example lives in Team.",
    fields: [["Scope", "Individual"]],
    links: [["team", "View the selected space"]]
  },
  mart: {
    kind: "Semantic layer · BigQuery marts",
    title: "Reinspection mart",
    description: "Each row represents one reinspection. The selected row uses the same lot and reinspection IDs as the claim.",
    fields: [["Grain", "One row per reinspection"], ["Selected row", "A17 · R42 · PASS"]],
    links: [["result", "Compare the cited row"], ["lot", "Match Lot A17"], ["model", "Inspect the semantic model"]]
  },
  model: {
    kind: "Semantic layer · dbt",
    title: "Reinspection semantic model",
    description: "The model divides passed reinspections by completed reinspections for the selected population.",
    fields: [["Numerator", "Completed reinspections with result PASS"], ["Denominator", "All completed reinspections"]],
    links: [["mart", "Inspect the input grain"], ["metric", "View the approved metric"]]
  },
  metric: {
    kind: "Semantic layer · OpenMetadata",
    title: "Reinspection pass rate",
    description: "The approved metric records how to interpret the share of completed reinspections that passed.",
    fields: [["Definition", "Passed ÷ completed"], ["Display", "Percentage"], ["Catalog status", "Approved in this example"]],
    links: [["model", "Inspect the calculation"], ["mart", "Inspect the input grain"]]
  }
};
