export default function EndNodeForm({ data, onChange }) {
  const update = (field, value) => onChange({ ...data, [field]: value });

  return (
    <div className="form-panel">
      <div className="form-section-label">END NODE CONFIG</div>

      <label className="form-label">Title</label>
      <input
        className="form-input"
        value={data.label || ""}
        onChange={(e) => update("label", e.target.value)}
        placeholder="e.g. Workflow Complete"
      />

      <label className="form-label">End Message</label>
      <textarea
        className="form-input form-textarea"
        value={data.endMessage || ""}
        onChange={(e) => update("endMessage", e.target.value)}
        placeholder="Workflow completed successfully."
        rows={3}
      />
      <div className="form-hint">Message shown when workflow reaches this endpoint.</div>

      <div className="form-divider" />

      <div className="toggle-row">
        <div>
          <label className="form-label" style={{ marginBottom: 2 }}>Generate Summary</label>
          <div className="form-hint" style={{ marginTop: 0 }}>
            Attach an execution summary report on completion.
          </div>
        </div>
        <button
          className={`toggle-btn ${data.summaryFlag ? "toggle-on" : "toggle-off"}`}
          onClick={() => update("summaryFlag", !data.summaryFlag)}
        >
          {data.summaryFlag ? "ON" : "OFF"}
        </button>
      </div>
    </div>
  );
}
