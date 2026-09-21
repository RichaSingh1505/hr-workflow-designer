import { useState } from "react";
import { simulateWorkflow } from "../api/mockApi";

const TYPE_COLOR = {
  startNode: "#22c55e",
  taskNode: "#3b82f6",
  approvalNode: "#f59e0b",
  automatedStepNode: "#a855f7",
  endNode: "#ef4444",
};

const TYPE_LABEL = {
  startNode: "START",
  taskNode: "TASK",
  approvalNode: "APPROVAL",
  automatedStepNode: "AUTO",
  endNode: "END",
};

export default function SandboxPanel({ nodes, edges, onClose }) {
  const [result, setResult] = useState(null);
  const [running, setRunning] = useState(false);

  const runSim = async () => {
    setRunning(true);
    setResult(null);
    try {
      const res = await simulateWorkflow({ nodes, edges });
      setResult(res);
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="sandbox-overlay">
      <div className="sandbox-modal">
        <div className="sandbox-header">
          <div>
            <div className="sandbox-title">▶ Workflow Sandbox</div>
            <div className="sandbox-subtitle">Simulate your workflow execution step by step</div>
          </div>
          <button className="sandbox-close" onClick={onClose}>✕</button>
        </div>

        <div className="sandbox-actions">
          <button
            className={`btn-run ${running ? "btn-run-loading" : ""}`}
            onClick={runSim}
            disabled={running}
          >
            {running ? "⏳ Running..." : "▶ Run Simulation"}
          </button>
          <button className="btn-clear-sim" onClick={() => setResult(null)}>
            Clear
          </button>
        </div>

        {result && (
          <>
            {/* Status banner */}
            <div className={`sim-status ${result.success ? "sim-success" : "sim-error"}`}>
              <div className="sim-status-left">
                <span>{result.success ? "✓" : "✕"}</span>
                <span>
                  {result.success ? "Simulation Complete" : "Simulation Failed"}
                </span>
              </div>
              {result.success && (
                <div className="sim-status-right">
                  exec-{result.execId?.slice(-10)} · {result.steps?.length} steps · {result.totalMs}ms
                </div>
              )}
            </div>

            {/* Validation errors */}
            {result.errors?.length > 0 && (
              <div className="sim-errors">
                <div className="sim-errors-title">Validation Errors</div>
                {result.errors.map((e, i) => (
                  <div key={i} className="sim-error-item">⚠ {e}</div>
                ))}
              </div>
            )}

            {/* Execution log */}
            {result.steps?.length > 0 && (
              <div className="sim-log">
                <div className="sim-log-title">EXECUTION LOG</div>
                <div className="sim-steps">
                  {result.steps.map((step, i) => (
                    <div key={i} className="sim-step">
                      <div className="sim-step-icon">✓</div>
                      <div className="sim-step-body">
                        <div className="sim-step-header">
                          <span
                            className="sim-step-type"
                            style={{ background: TYPE_COLOR[step.type] + "33", color: TYPE_COLOR[step.type] }}
                          >
                            {TYPE_LABEL[step.type] || step.type}
                          </span>
                          <span className="sim-step-label">{step.label}</span>
                          <span className="sim-step-ms">{step.ms}ms</span>
                        </div>
                        <div className="sim-step-detail">
                          {step.detail.split("\n").map((line, j) => (
                            <div key={j}>{line}</div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {/* Workflow JSON preview */}
        <details className="sim-json-details">
          <summary className="sim-json-summary">View Workflow JSON ({nodes.length} nodes, {edges.length} edges)</summary>
          <pre className="sim-json-pre">
            {JSON.stringify({ nodes, edges }, null, 2)}
          </pre>
        </details>
      </div>
    </div>
  );
}
