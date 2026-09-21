import { Handle, Position } from "@xyflow/react";

export default function AutomatedStepNode({ data, selected }) {
  return (
    <div className={`node node-automated ${selected ? "node-selected" : ""}`}>
      <Handle type="target" position={Position.Left} className="handle handle-target" />
      <div className="node-header">
        <span className="node-icon">⚡</span>
        <div>
          <div className="node-title">{data.label || "Automated Step"}</div>
          <div className="node-type">AUTOMATED</div>
        </div>
      </div>
      {data.actionId && <div className="node-meta">🔧 {data.actionId}</div>}
      <Handle type="source" position={Position.Right} className="handle handle-source" />
    </div>
  );
}
