// Mock API Layer — simulates backend endpoints

export const getAutomations = async () => {
  await delay(300);
  return [
    {
      id: "send_email",
      label: "Send Email",
      params: ["to", "subject", "body"],
    },
    {
      id: "generate_doc",
      label: "Generate Document",
      params: ["template", "recipient"],
    },
    {
      id: "notify_slack",
      label: "Notify Slack Channel",
      params: ["channel", "message"],
    },
    {
      id: "update_hris",
      label: "Update HRIS Record",
      params: ["employeeId", "field", "value"],
    },
    {
      id: "schedule_meeting",
      label: "Schedule Meeting",
      params: ["attendees", "date", "agenda"],
    },
  ];
};

export const simulateWorkflow = async (workflowJson) => {
  await delay(400);

  const { nodes, edges } = workflowJson;

  // Validate structure
  const errors = validateWorkflow(nodes, edges);
  if (errors.length > 0) {
    return { success: false, errors, steps: [] };
  }

  // Build adjacency for execution order
  const ordered = topologicalSort(nodes, edges);
  const execId = `exec-${Date.now()}`;
  const steps = [];
  let totalMs = 0;

  for (const node of ordered) {
    await delay(100);
    const ms = Math.floor(Math.random() * 400 + 300);
    totalMs += ms;

    steps.push({
      nodeId: node.id,
      type: node.type,
      label: node.data?.label || node.type,
      status: "success",
      ms,
      detail: getStepDetail(node),
    });
  }

  return {
    success: true,
    errors: [],
    execId,
    totalMs,
    steps,
  };
};

// ─── helpers ───────────────────────────────────────────────────────────────

function delay(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function validateWorkflow(nodes, edges) {
  const errors = [];
  const startNodes = nodes.filter((n) => n.type === "startNode");
  const endNodes = nodes.filter((n) => n.type === "endNode");

  if (startNodes.length === 0) errors.push("Workflow must have a Start Node.");
  if (startNodes.length > 1) errors.push("Workflow can only have one Start Node.");
  if (endNodes.length === 0) errors.push("Workflow must have an End Node.");

  // Check every non-start node has at least one incoming edge
  const targets = new Set(edges.map((e) => e.target));
  const sources = new Set(edges.map((e) => e.source));

  nodes.forEach((n) => {
    if (n.type !== "startNode" && !targets.has(n.id)) {
      errors.push(`Node "${n.data?.label || n.id}" has no incoming connection.`);
    }
    if (n.type !== "endNode" && !sources.has(n.id)) {
      errors.push(`Node "${n.data?.label || n.id}" has no outgoing connection.`);
    }
  });

  // Cycle detection
  if (hasCycle(nodes, edges)) {
    errors.push("Workflow contains a cycle. Cycles are not allowed.");
  }

  return errors;
}

function hasCycle(nodes, edges) {
  const adj = {};
  nodes.forEach((n) => (adj[n.id] = []));
  edges.forEach((e) => adj[e.source]?.push(e.target));

  const visited = new Set();
  const stack = new Set();

  function dfs(id) {
    if (stack.has(id)) return true;
    if (visited.has(id)) return false;
    visited.add(id);
    stack.add(id);
    for (const neighbor of adj[id] || []) {
      if (dfs(neighbor)) return true;
    }
    stack.delete(id);
    return false;
  }

  return nodes.some((n) => dfs(n.id));
}

function topologicalSort(nodes, edges) {
  const adj = {};
  const inDegree = {};
  nodes.forEach((n) => {
    adj[n.id] = [];
    inDegree[n.id] = 0;
  });
  edges.forEach((e) => {
    adj[e.source]?.push(e.target);
    if (inDegree[e.target] !== undefined) inDegree[e.target]++;
  });

  const queue = nodes.filter((n) => inDegree[n.id] === 0).map((n) => n.id);
  const result = [];
  const nodeMap = Object.fromEntries(nodes.map((n) => [n.id, n]));

  while (queue.length) {
    const id = queue.shift();
    result.push(nodeMap[id]);
    (adj[id] || []).forEach((nid) => {
      inDegree[nid]--;
      if (inDegree[nid] === 0) queue.push(nid);
    });
  }

  return result;
}

function getStepDetail(node) {
  const d = node.data || {};
  switch (node.type) {
    case "startNode":
      return `Workflow initiated: "${d.label || "Workflow Start"}"\nMetadata keys: ${
        d.metadata?.length ? d.metadata.map((m) => m.key).join(", ") : "none"
      }`;
    case "taskNode":
      return `Task assigned to "${d.assignee || "Unassigned"}"\nDue: ${
        d.dueDate || "Not specified"
      } — ${d.description || "No description"}`;
    case "approvalNode":
      return `Awaiting approval from "${d.approverRole || "Manager"}"\nAuto-approve threshold: ${
        d.autoApproveThreshold ?? "N/A"
      } days`;
    case "automatedStepNode":
      return `Executing action: "${d.actionId || "None"}"\nParams: ${JSON.stringify(
        d.actionParams || {}
      )}`;
    case "endNode":
      return `${d.endMessage || "Workflow completed successfully."}\nSummary: ${
        d.summaryFlag ? "Enabled" : "Disabled"
      }`;
    default:
      return "";
  }
}
