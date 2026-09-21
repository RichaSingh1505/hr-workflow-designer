const APPROVER_ROLES = ["Manager", "HRBP", "Director", "VP HR", "CEO", "Custom"];

export default function ApprovalNodeForm({ data, onChange }) {
  const update = (field, value) => onChange({ ...data, [field]: value });

  return (
    <div className="form-panel">
      <div className="form-section-label">APPROVAL CONFIGURATION</div>

      <label className="form-label">
        Title <span className="required">*</span>
      </label>
      <input
        className="form-input"
        value={data.label || ""}
        onChange={(e) => update("label", e.target.value)}
        placeholder="e.g. Manager Approval"
      />

      <label className="form-label">Approver Role</label>
      <select
        className="form-input form-select"
        value={data.approverRole || ""}
        onChange={(e) => update("approverRole", e.target.value)}
      >
        <option value="">Select role...</option>
        {APPROVER_ROLES.map((r) => (
          <option key={r} value={r}>{r}</option>
        ))}
      </select>

      {data.approverRole === "Custom" && (
        <input
          className="form-input"
          style={{ marginTop: 6 }}
          value={data.approverRoleCustom || ""}
          onChange={(e) => update("approverRoleCustom", e.target.value)}
          placeholder="Enter custom role..."
        />
      )}

      <label className="form-label">Auto-Approve Threshold (days)</label>
      <input
        className="form-input"
        type="number"
        min={0}
        value={data.autoApproveThreshold ?? ""}
        onChange={(e) =>
          update("autoApproveThreshold", e.target.value === "" ? null : Number(e.target.value))
        }
        placeholder="e.g. 3 (0 = disabled)"
      />
      <div className="form-hint">
        Auto-approve if no response within this many days. Leave blank to disable.
      </div>
    </div>
  );
}
