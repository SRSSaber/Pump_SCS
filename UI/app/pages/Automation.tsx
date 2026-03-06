import { useState } from "react";
import { Activity, Plus, Trash2, Save } from "lucide-react";
import { useApp, AutomationSettings } from "../context/AppContext";

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      style={{
        width: 48, height: 26, borderRadius: 13, border: "none",
        background: checked ? "#00C853" : "#333",
        position: "relative", cursor: "pointer", transition: "background 0.2s",
      }}
    >
      <div style={{
        position: "absolute", top: 3, left: checked ? 25 : 3,
        width: 20, height: 20, borderRadius: "50%", background: "#fff",
        transition: "left 0.2s",
      }} />
    </button>
  );
}

function Input({ value, onChange, type = "text", min, max, unit }: {
  value: string | number; onChange: (v: string) => void;
  type?: string; min?: number; max?: number; unit?: string;
}) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <input
        type={type}
        value={value}
        min={min}
        max={max}
        onChange={e => onChange(e.target.value)}
        style={{
          height: 40, borderRadius: 8, border: "1px solid #333",
          background: "#242424", color: "#fff", padding: "0 12px",
          fontSize: 14, outline: "none", width: "100%",
        }}
      />
      {unit && <span style={{ fontSize: 13, color: "#666", whiteSpace: "nowrap" }}>{unit}</span>}
    </div>
  );
}

export default function Automation() {
  const { automation, updateAutomation, isLoading } = useApp();
  const [form, setForm] = useState<AutomationSettings>({ ...automation });

  const update = (key: keyof AutomationSettings, value: unknown) =>
    setForm(f => ({ ...f, [key]: value }));

  const addTime = () => {
    if (form.irrigation_times.length >= 4) return;
    setForm(f => ({ ...f, irrigation_times: [...f.irrigation_times, "12:00"] }));
  };

  const removeTime = (i: number) =>
    setForm(f => ({ ...f, irrigation_times: f.irrigation_times.filter((_, idx) => idx !== i) }));

  const updateTime = (i: number, v: string) =>
    setForm(f => ({ ...f, irrigation_times: f.irrigation_times.map((t, idx) => idx === i ? v : t) }));

  const handleSave = () => updateAutomation({ ...form, max_runtime: Number(form.max_runtime), soil_threshold: Number(form.soil_threshold), retry_attempts: Number(form.retry_attempts) });

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <Activity size={22} color="#00C853" />
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: "#fff" }}>Automation Settings</h1>
          <p style={{ fontSize: 13, color: "#666" }}>Configure irrigation automation logic</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Schedule */}
        <div style={{ background: "#1E1E1E", borderRadius: 12, padding: 20, border: "1px solid #2a2a2a" }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: "#fff", marginBottom: 16 }}>Irrigation Schedule</h2>

          <div className="flex items-center justify-between mb-5 pb-4" style={{ borderBottom: "1px solid #2a2a2a" }}>
            <div>
              <p style={{ fontSize: 14, color: "#fff" }}>Schedule Enabled</p>
              <p style={{ fontSize: 12, color: "#666" }}>Automatically irrigate at scheduled times</p>
            </div>
            <Toggle checked={form.schedule_enabled} onChange={v => update("schedule_enabled", v)} />
          </div>

          <div className="mb-4">
            <div className="flex items-center justify-between mb-3">
              <label style={{ fontSize: 13, color: "#aaa" }}>Irrigation Times</label>
              {form.irrigation_times.length < 4 && (
                <button onClick={addTime} style={{ display: "flex", alignItems: "center", gap: 4, color: "#2196F3", background: "none", border: "none", cursor: "pointer", fontSize: 13 }}>
                  <Plus size={14} /> Add
                </button>
              )}
            </div>
            <div className="flex flex-col gap-2">
              {form.irrigation_times.map((t, i) => (
                <div key={i} className="flex items-center gap-2">
                  <input
                    type="time"
                    value={t}
                    onChange={e => updateTime(i, e.target.value)}
                    style={{ flex: 1, height: 40, borderRadius: 8, border: "1px solid #333", background: "#242424", color: "#fff", padding: "0 12px", fontSize: 14, outline: "none" }}
                  />
                  <button onClick={() => removeTime(i)} style={{ background: "none", border: "none", cursor: "pointer" }}>
                    <Trash2 size={16} color="#555" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Thresholds */}
        <div style={{ background: "#1E1E1E", borderRadius: 12, padding: 20, border: "1px solid #2a2a2a" }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: "#fff", marginBottom: 16 }}>Thresholds & Limits</h2>

          <div className="flex flex-col gap-4">
            <div>
              <label style={{ fontSize: 13, color: "#aaa", display: "block", marginBottom: 6 }}>Soil Moisture Threshold</label>
              <Input value={form.soil_threshold} onChange={v => update("soil_threshold", v)} type="number" min={0} max={100} unit="%" />
              <p style={{ fontSize: 11, color: "#555", marginTop: 4 }}>Irrigate when moisture falls below this value</p>
            </div>

            <div>
              <label style={{ fontSize: 13, color: "#aaa", display: "block", marginBottom: 6 }}>Max Pump Runtime</label>
              <Input value={form.max_runtime} onChange={v => update("max_runtime", v)} type="number" min={5} unit="min" />
              <p style={{ fontSize: 11, color: "#555", marginTop: 4 }}>Pump will stop automatically after this duration</p>
            </div>

            <div>
              <label style={{ fontSize: 13, color: "#aaa", display: "block", marginBottom: 6 }}>Retry Attempts</label>
              <Input value={form.retry_attempts} onChange={v => update("retry_attempts", v)} type="number" min={0} max={10} unit="attempts" />
            </div>

            <div className="flex items-center justify-between pt-2" style={{ borderTop: "1px solid #2a2a2a" }}>
              <div>
                <p style={{ fontSize: 14, color: "#fff" }}>Auto Restart</p>
                <p style={{ fontSize: 12, color: "#666" }}>Restart pump after fault recovery</p>
              </div>
              <Toggle checked={form.auto_restart} onChange={v => update("auto_restart", v)} />
            </div>
          </div>
        </div>
      </div>

      {/* Save */}
      <div className="mt-6 flex justify-end">
        <button
          onClick={handleSave}
          disabled={isLoading}
          style={{
            height: 48, paddingInline: 28, borderRadius: 10, border: "none",
            background: isLoading ? "#555" : "#2196F3",
            color: "#fff", fontSize: 15, fontWeight: 700,
            cursor: isLoading ? "not-allowed" : "pointer",
            display: "flex", alignItems: "center", gap: 8,
          }}
        >
          {isLoading ? (
            <><span style={{ display: "inline-block", width: 16, height: 16, border: "2px solid #fff3", borderTop: "2px solid #fff", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} /> Saving...</>
          ) : (
            <><Save size={18} /> Save Settings</>
          )}
        </button>
      </div>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}
