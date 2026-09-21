import { useEffect, useState } from "react";
import { getAutomations } from "../api/mockApi";

export default function AutomatedStepNodeForm({ data, onChange }) {
  const [automations, setAutomations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAutomations().then((list) => {
      setAutomations(list);
      setLoading(false);
    });
  }, []);

  const update = (field, value) => onChange({ ...data, [field]: value });

  const selectedAction = automations.find((a) => a.id === data.actionId);

  const handleActionChange = (actionId) => {
    const action = automations.find((a) => a.id === actionId);
    // Reset params when action changes
    const freshParams = {};
    (action?.params || []).forEach((p) => (freshParams[p] = ""));
    onChange({ ...data, actionId, actionParams: freshParams });
  };

  const updateParam = (key, value) => {
    update("actionParams", { ...(data.actionParams || {}), [key]: value });
  };

  return (
    <div className="form-panel">
      <div className="form-section-label">AUTOMATED STEP CONFIG</div>

      <label className="form-label">
        Title <span className="required">*</span>
      </label>
      <input
        className="form-input"
        value={data.label || ""}
        onChange={(e) => update("label", e.target.value)}
        placeholder="e.g. Send Welcome Email"
      />

      <label className="form-label">Action</label>
      {loading ? (
        <div className="form-hint">Loading actions from API...</div>
      ) : (
        <select
          className="form-input form-select"
          value={data.actionId || ""}
          onChange={(e) => handleActionChange(e.target.value)}
        >
          <option value="">Select an action...</option>
          {automations.map((a) => (
            <option key={a.id} value={a.id}>{a.label}</option>
          ))}
        </select>
      )}

      {selectedAction && selectedAction.params.length > 0 && (
        <>
          <div className="form-divider" />
          <label className="form-label">Action Parameters</label>
          {selectedAction.params.map((param) => (
            <div key={param} style={{ marginBottom: 8 }}>
              <label className="form-label" style={{ fontSize: 11, opacity: 0.7 }}>
                {param}
              </label>
              <input
                className="form-input"
                value={data.actionParams?.[param] || ""}
                onChange={(e) => updateParam(param, e.target.value)}
                placeholder={`Enter ${param}...`}
              />
            </div>
          ))}
        </>
      )}

      {!loading && (
        <div className="form-hint" style={{ marginTop: 10 }}>
          Actions loaded from <code>GET /automations</code> · {automations.length} available
        </div>
      )}
    </div>
  );
}
