import { useState } from "react";

export default function StartNodeForm({ data, onChange }) {
  const [metadata, setMetadata] = useState(data.metadata || []);

  const update = (field, value) => onChange({ ...data, [field]: value });

  const addMeta = () => {
    const next = [...metadata, { key: "", value: "" }];
    setMetadata(next);
    onChange({ ...data, metadata: next });
  };

  const updateMeta = (i, field, val) => {
    const next = metadata.map((m, idx) => (idx === i ? { ...m, [field]: val } : m));
    setMetadata(next);
    onChange({ ...data, metadata: next });
  };

  const removeMeta = (i) => {
    const next = metadata.filter((_, idx) => idx !== i);
    setMetadata(next);
    onChange({ ...data, metadata: next });
  };

  return (
    <div className="form-panel">
      <div className="form-section-label">START NODE CONFIG</div>

      <label className="form-label">
        Start Title <span className="required">*</span>
      </label>
      <input
        className="form-input"
        value={data.label || ""}
        onChange={(e) => update("label", e.target.value)}
        placeholder="e.g. Onboarding Start"
      />

      <label className="form-label">Metadata Key-Value Pairs</label>
      <div className="kv-list">
        {metadata.map((m, i) => (
          <div key={i} className="kv-row">
            <input
              className="form-input kv-input"
              placeholder="Key"
              value={m.key}
              onChange={(e) => updateMeta(i, "key", e.target.value)}
            />
            <input
              className="form-input kv-input"
              placeholder="Value"
              value={m.value}
              onChange={(e) => updateMeta(i, "value", e.target.value)}
            />
            <button className="btn-remove" onClick={() => removeMeta(i)}>✕</button>
          </div>
        ))}
      </div>
      <button className="btn-add" onClick={addMeta}>+ Add Metadata</button>
    </div>
  );
}
