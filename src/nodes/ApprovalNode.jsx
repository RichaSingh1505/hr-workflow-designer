import { Handle, Position } from "@xyflow/react";

export default function ApprovalNode({ data, selected }) {
  return (
    <div className={`node node-approval ${selected ? "node-selected" : ""}`}>
      <Handle type="target" position={Position.Left} className="handle handle-target" />
      <div className="node-header">
        <span className="node-icon">◆</span>
        <div>
          <div className="node-title">{data.label || "Approval"}</div>
          <div className="node-type">APPROVAL</div>
        </div>
      </div>
      {data.approverRole && <div className="node-meta">🏷 {data.approverRole}</div>}
      {data.autoApproveThreshold != null && (
        <div className="node-meta">⏱ Auto: {data.autoApproveThreshold}d</div>
      )}
      <Handle type="source" position={Position.Right} className="handle handle-source" />
    </div>
  );
}
