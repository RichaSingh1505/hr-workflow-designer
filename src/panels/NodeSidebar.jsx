const NODE_TYPES = [
  {
    type: "startNode",
    label: "Start Node",
    hint: "Entry point of the workflow",
    icon: "▶",
    color: "#22c55e",
    defaultData: { label: "Start", metadata: [] },
  },
  {
    type: "taskNode",
    label: "Task Node",
    hint: "Human task with assignee",
    icon: "✓",
    color: "#3b82f6",
    defaultData: { label: "New Task", description: "", assignee: "", dueDate: "", customFields: [] },
  },
  {
    type: "approvalNode",
    label: "Approval Node",
    hint: "Manager or HR approval step",
    icon: "◆",
    color: "#f59e0b",
    defaultData: { label: "Approval", approverRole: "Manager", autoApproveThreshold: null },
  },
  {
    type: "automatedStepNode",
    label: "Automated Step",
    hint: "System-triggered automation",
    icon: "⚡",
    color: "#a855f7",
    defaultData: { label: "Automated Step", actionId: "", actionParams: {} },
  },
  {
    type: "endNode",
    label: "End Node",
    hint: "Workflow completion point",
    icon: "■",
    color: "#ef4444",
    defaultData: { label: "End", endMessage: "Workflow completed successfully.", summaryFlag: false },
  },
];

export { NODE_TYPES };

export default function NodeSidebar() {
  const onDragStart = (e, type, defaultData) => {
    e.dataTransfer.setData("application/reactflow-type", type);
    e.dataTransfer.setData("application/reactflow-data", JSON.stringify(defaultData));
    e.dataTransfer.effectAllowed = "move";
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-logo">HR</div>
        <div>
          <div className="sidebar-brand-name">HR Flow</div>
          <div className="sidebar-brand-sub">WORKFLOW DESIGNER</div>
        </div>
      </div>

      <div className="sidebar-tabs">
        <button className="sidebar-tab sidebar-tab-active">Nodes</button>
        <button className="sidebar-tab">Templates</button>
      </div>

      <div className="sidebar-section-label">DRAG TO CANVAS</div>

      <div className="node-palette">
        {NODE_TYPES.map(({ type, label, hint, icon, color, defaultData }) => (
          <div
            key={type}
            className="palette-item"
            draggable
            onDragStart={(e) => onDragStart(e, type, defaultData)}
          >
            <div className="palette-icon" style={{ color }}>
              {icon}
            </div>
            <div className="palette-text">
              <div className="palette-label">{label}</div>
              <div className="palette-hint">{hint}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="sidebar-tip">
        💡 Drag nodes onto the canvas, then connect them by dragging from a handle
      </div>
    </aside>
  );
}
