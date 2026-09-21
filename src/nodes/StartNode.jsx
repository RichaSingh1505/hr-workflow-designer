import { Handle, Position } from "@xyflow/react";

export default function StartNode({ data, selected }) {
  return (
    <div className={`node node-start ${selected ? "node-selected" : ""}`}>
      <div className="node-header">
        <span className="node-icon">▶</span>
        <div>
          <div className="node-title">{data.label || "Start"}</div>
          <div className="node-type">START</div>
        </div>
      </div>
      {data.metadata?.length > 0 && (
        <div className="node-meta">
          {data.metadata.length} metadata key{data.metadata.length > 1 ? "s" : ""}
        </div>
      )}
      <Handle type="source" position={Position.Right} className="handle handle-source" />
    </div>
  );
}
