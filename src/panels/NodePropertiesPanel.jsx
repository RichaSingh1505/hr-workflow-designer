import StartNodeForm from "../forms/StartNodeForm";
import TaskNodeForm from "../forms/TaskNodeForm";
import ApprovalNodeForm from "../forms/ApprovalNodeForm";
import AutomatedStepNodeForm from "../forms/AutomatedStepNodeForm";
import EndNodeForm from "../forms/EndNodeForm";

const FORM_MAP = {
  startNode: StartNodeForm,
  taskNode: TaskNodeForm,
  approvalNode: ApprovalNodeForm,
  automatedStepNode: AutomatedStepNodeForm,
  endNode: EndNodeForm,
};

const TYPE_LABELS = {
  startNode: "Start Node",
  taskNode: "Task Node",
  approvalNode: "Approval Node",
  automatedStepNode: "Automated Step",
  endNode: "End Node",
};

export default function NodePropertiesPanel({ node, onDataChange, onDelete }) {
  if (!node) {
    return (
      <div className="props-panel props-empty">
        <div className="props-empty-icon">✏️</div>
        <div className="props-empty-title">No Node Selected</div>
        <div className="props-empty-hint">Click on a node in the canvas to edit its properties</div>
      </div>
    );
  }

  const FormComponent = FORM_MAP[node.type];

  return (
    <div className="props-panel">
      <div className="props-header">
        <div>
          <div className="props-title">{node.data?.label || TYPE_LABELS[node.type] || "Node"}</div>
          <div className="props-subtitle">{TYPE_LABELS[node.type]?.toUpperCase() || "CONFIGURATION"}</div>
        </div>
        <button className="btn-delete-node" onClick={onDelete} title="Delete node">🗑</button>
      </div>

      {FormComponent ? (
        <FormComponent
          data={node.data}
          onChange={(newData) => onDataChange(node.id, newData)}
        />
      ) : (
        <div className="form-hint">No configuration available for this node type.</div>
      )}

      <div className="props-footer">
        ID: <span className="props-id">{node.id}</span>
      </div>
    </div>
  );
}
