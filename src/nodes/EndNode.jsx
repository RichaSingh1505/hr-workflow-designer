import { Handle, Position } from "@xyflow/react";

export default function EndNode({ data, selected }) {
  return (
    <div className={`node node-end ${selected ? "node-selected" : ""}`}>
      <Handle type="target" position={Position.Left} className="handle handle-target" />
      <div className="node-header">
        <span className="node-icon">■</span>
        <div>
          <div className="node-title">{data.label || "End"}</div>
          <div className="node-type">END</div>
        </div>
      </div>
      {data.endMessage && (
        <div className="node-meta node-end-msg">{data.endMessage}</div>
      )}
      {data.summaryFlag && <div className="node-meta">📋 Summary enabled</div>}
    </div>
  );
}
