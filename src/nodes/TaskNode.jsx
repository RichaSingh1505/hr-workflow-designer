import { Handle, Position } from "@xyflow/react";

export default function TaskNode({ data, selected }) {
  return (
    <div className={`node node-task ${selected ? "node-selected" : ""}`}>
      <Handle type="target" position={Position.Left} className="handle handle-target" />
      <div className="node-header">
        <span className="node-icon">✓</span>
        <div>
          <div className="node-title">{data.label || "Task"}</div>
          <div className="node-type">TASK</div>
        </div>
      </div>
      {data.assignee && <div className="node-meta">👤 {data.assignee}</div>}
      {data.dueDate && <div className="node-meta">📅 {data.dueDate}</div>}
      <Handle type="source" position={Position.Right} className="handle handle-source" />
    </div>
  );
}
