import { useCallback, useRef, useState } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  addEdge,
  useEdgesState,
  useNodesState,
  ReactFlowProvider,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import StartNode from "./nodes/StartNode";
import TaskNode from "./nodes/TaskNode";
import ApprovalNode from "./nodes/ApprovalNode";
import AutomatedStepNode from "./nodes/AutomatedStepNode";
import EndNode from "./nodes/EndNode";

import NodeSidebar from "./panels/NodeSidebar";
import NodePropertiesPanel from "./panels/NodePropertiesPanel";
import SandboxPanel from "./panels/SandboxPanel";

import { v4 as uuid } from "uuid";

const nodeTypes = {
  startNode: StartNode,
  taskNode: TaskNode,
  approvalNode: ApprovalNode,
  automatedStepNode: AutomatedStepNode,
  endNode: EndNode,
};

const INIT_NODES = [
  {
    id: "start-1",
    type: "startNode",
    position: { x: 80, y: 200 },
    data: { label: "Start", metadata: [] },
  },
];

function WorkflowCanvas() {
  const reactFlowWrapper = useRef(null);
  const [rfInstance, setRfInstance] = useState(null);
  const [nodes, setNodes, onNodesChange] = useNodesState(INIT_NODES);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedNode, setSelectedNode] = useState(null);
  const [sandboxOpen, setSandboxOpen] = useState(false);

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge({ ...params, animated: true, style: { stroke: "#6366f1" } }, eds)),
    [setEdges]
  );

  const onNodeClick = useCallback((_, node) => {
    setSelectedNode(node);
  }, []);

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
  }, []);

  const onDragOver = useCallback((e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  }, []);

  const onDrop = useCallback(
    (e) => {
      e.preventDefault();
      const type = e.dataTransfer.getData("application/reactflow-type");
      const rawData = e.dataTransfer.getData("application/reactflow-data");
      if (!type || !rfInstance) return;

      const position = rfInstance.screenToFlowPosition({
        x: e.clientX,
        y: e.clientY,
      });

      const data = rawData ? JSON.parse(rawData) : { label: type };
      const newNode = {
        id: `${type}-${uuid().slice(0, 8)}`,
        type,
        position,
        data,
      };

      setNodes((nds) => [...nds, newNode]);
    },
    [rfInstance, setNodes]
  );

  const onDataChange = useCallback(
    (nodeId, newData) => {
      setNodes((nds) =>
        nds.map((n) => (n.id === nodeId ? { ...n, data: newData } : n))
      );
      setSelectedNode((prev) =>
        prev?.id === nodeId ? { ...prev, data: newData } : prev
      );
    },
    [setNodes]
  );

  const onDeleteSelected = useCallback(() => {
    if (!selectedNode) return;
    setNodes((nds) => nds.filter((n) => n.id !== selectedNode.id));
    setEdges((eds) =>
      eds.filter(
        (e) => e.source !== selectedNode.id && e.target !== selectedNode.id
      )
    );
    setSelectedNode(null);
  }, [selectedNode, setNodes, setEdges]);

  const exportJSON = () => {
    const data = JSON.stringify({ nodes, edges }, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "workflow.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearCanvas = () => {
    if (!window.confirm("Clear the entire canvas?")) return;
    setNodes([]);
    setEdges([]);
    setSelectedNode(null);
  };

  return (
    <div className="app-layout">
      <NodeSidebar />

      <div className="canvas-wrapper">
        <div className="topbar">
          <div className="topbar-left">
            <span className="workflow-name">✦ New HR Workflow</span>
            <span className="workflow-badge">{nodes.length} nodes</span>
            <span className="workflow-badge">{edges.length} edges</span>
          </div>
          <div className="topbar-right">
            <button className="btn-export" onClick={exportJSON}>↓ Export JSON</button>
            <button className="btn-clear" onClick={clearCanvas}>✕ Clear</button>
            <button className="btn-test" onClick={() => setSandboxOpen(true)}>▶ Test Workflow</button>
          </div>
        </div>

        <div ref={reactFlowWrapper} className="flow-container">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={onNodeClick}
            onPaneClick={onPaneClick}
            onInit={setRfInstance}
            onDrop={onDrop}
            onDragOver={onDragOver}
            nodeTypes={nodeTypes}
            fitView
            deleteKeyCode="Delete"
          >
            <Background color="#1e1e2e" gap={28} size={1.5} variant="dots" />
            <Controls style={{ background: "#1e1e2e", border: "1px solid #2a2a3e", borderRadius: 8 }} />
            <MiniMap
              nodeColor={(n) => {
                const map = {
                  startNode: "#22c55e",
                  taskNode: "#6366f1",
                  approvalNode: "#f59e0b",
                  automatedStepNode: "#a855f7",
                  endNode: "#ef4444",
                };
                return map[n.type] || "#888";
              }}
              style={{ background: "#13131f", border: "1px solid #2a2a3e", borderRadius: 8 }}
            />
          </ReactFlow>
        </div>
      </div>

      <NodePropertiesPanel
        node={selectedNode}
        onDataChange={onDataChange}
        onDelete={onDeleteSelected}
      />

      {sandboxOpen && (
        <SandboxPanel
          nodes={nodes}
          edges={edges}
          onClose={() => setSandboxOpen(false)}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <ReactFlowProvider>
      <WorkflowCanvas />
    </ReactFlowProvider>
  );
}
