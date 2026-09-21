import { useState } from "react";

export default function TaskNodeForm({ data, onChange }) {
  const [customFields, setCustomFields] = useState(data.customFields || []);

  const update = (field, value) => onChange({ ...data, [field]: value });

  const addField = () => {
    const next = [...customFields, { key: "", value: "" }];
    setCustomFields(next);
    onChange({ ...data, customFields: next });
  };

  const updateField = (i, field, val) => {
    const next = customFields.map((f, idx) => (idx === i ? { ...f, [field]: val } : f));
    setCustomFields(next);
    onChange({ ...data, customFields: next });
  };

  const removeField = (i) => {
    const next = customFields.filter((_, idx) => idx !== i);
    setCustomFields(next);
    onChange({ ...data, customFields: next });
  };

  return (
    <div className="form-panel">
      <div className="form-section-label">TASK CONFIGURATION</div>

      <label className="form-label">
        Task Title <span className="required">*</span>
      </label>
      <input
        className="form-input"
        value={data.label || ""}
        onChange={(e) => update("label", e.target.value)}
        placeholder="e.g. Collect Documents"
      />

      <label className="form-label">Description</label>
      <textarea
        className="form-input form-textarea"
        value={data.description || ""}
        onChange={(e) => update("description", e.target.value)}
        placeholder="Describe what needs to be done..."
        rows={3}
      />

      <label className="form-label">Assignee</label>
      <input
        className="form-input"
        value={data.assignee || ""}
        onChange={(e) => update("assignee", e.target.value)}
        placeholder="e.g. HR Coordinator"
      />
      <div className="form-hint">Person or role responsible for this task.</div>

      <label className="form-label">Due Date</label>
      <input
        className="form-input"
        type="date"
        value={data.dueDate || ""}
        onChange={(e) => update("dueDate", e.target.value)}
      />

      <div className="form-divider" />
      <label className="form-label">Custom Fields</label>
      <div className="kv-list">
        {customFields.map((f, i) => (
          <div key={i} className="kv-row">
            <input
              className="form-input kv-input"
              placeholder="Key"
              value={f.key}
              onChange={(e) => updateField(i, "key", e.target.value)}
            />
            <input
              className="form-input kv-input"
              placeholder="Value"
              value={f.value}
              onChange={(e) => updateField(i, "value", e.target.value)}
            />
            <button className="btn-remove" onClick={() => removeField(i)}>✕</button>
          </div>
        ))}
      </div>
      <button className="btn-add" onClick={addField}>+ Add Custom Field</button>
    </div>
  );
}
