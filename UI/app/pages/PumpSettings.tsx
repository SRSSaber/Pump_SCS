import { useState } from "react";
import { Wrench, Save } from "lucide-react";
import { useApp, PumpSettings } from "../context/AppContext";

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
        width: 20, height: 20, borderRadius: "50%", background: "#fff", transition: "left 0.2s",
      }} />
    </button>
  );
}

export default function PumpSettingsPage() {
  const { pumpSettings, updatePumpSettings, isLoading } = useApp();
  const [form, setForm] = useState<PumpSettings>({ ...pumpSettings });

  const update = (key: keyof PumpSettings, value: unknown) => setForm(f => ({ ...f, [key]: value }));

  const handleSave = () => updatePumpSettings(form);

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <Wrench size={22} color="#00C853" />
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: "#fff" }}>Pump Settings</h1>
          <p style={{ fontSize: 13, color: "#666" }}>Configure relay control mode and safety limits</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Control Mode */}
        <div style={{ background: "#1E1E1E", borderRadius: 12, padding: 20, border: "1px solid #2a2a2a" }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: "#fff", marginBottom: 16 }}>Control Mode</h2>

          <div className="flex flex-col gap-3 mb-5">
            {[
              {
                value: "pulse",
                label: "Pulse Mode",
                emoji: "⚡",
                desc: "Relay activates for a short pulse. For pump panels with push-button start input.",
              },
              {
                value: "maintained",
                label: "Maintained Mode",
                emoji: "🔄",
                desc: "Relay stays active while pump should run. For selector switch panels.",
              },
            ].map(m => (
              <button
                key={m.value}
                onClick={() => update("control_mode", m.value)}
                style={{
                  textAlign: "left", padding: "14px 16px", borderRadius: 10, border: "none",
                  background: form.control_mode === m.value ? "#2196F322" : "#242424",
                  cursor: "pointer",
                  outline: form.control_mode === m.value ? "2px solid #2196F3" : "none",
                  transition: "all 0.15s",
                }}
              >
                <div style={{ fontSize: 20, marginBottom: 6 }}>{m.emoji}</div>
                <p style={{ fontSize: 14, fontWeight: 700, color: "#fff" }}>{m.label}</p>
                <p style={{ fontSize: 12, color: "#666", marginTop: 4 }}>{m.desc}</p>
              </button>
            ))}
          </div>

          {form.control_mode === "pulse" && (
            <div style={{ borderTop: "1px solid #2a2a2a", paddingTop: 16 }}>
              <label style={{ fontSize: 13, color: "#aaa", display: "block", marginBottom: 6 }}>Pulse Duration</label>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min={100}
                  max={5000}
                  step={100}
                  value={form.pulse_duration}
                  onChange={e => update("pulse_duration", Number(e.target.value))}
                  style={{ flex: 1, accentColor: "#2196F3" }}
                />
                <span style={{ fontSize: 14, color: "#fff", minWidth: 60, textAlign: "right" }}>{form.pulse_duration} ms</span>
              </div>
              <div className="flex justify-between mt-1">
                <span style={{ fontSize: 11, color: "#555" }}>100ms</span>
                <span style={{ fontSize: 11, color: "#555" }}>5000ms</span>
              </div>
              <p style={{ fontSize: 11, color: "#555", marginTop: 4 }}>Duration of the relay activation pulse</p>
            </div>
          )}
        </div>

        {/* Safety */}
        <div style={{ background: "#1E1E1E", borderRadius: 12, padding: 20, border: "1px solid #2a2a2a" }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: "#fff", marginBottom: 16 }}>Safety Limits</h2>

          <div className="flex flex-col gap-5">
            <div>
              <label style={{ fontSize: 13, color: "#aaa", display: "block", marginBottom: 6 }}>Max Runtime</label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={60}
                  value={form.max_runtime}
                  onChange={e => update("max_runtime", Number(e.target.value))}
                  style={{ height: 40, width: 120, borderRadius: 8, border: "1px solid #333", background: "#242424", color: "#fff", padding: "0 12px", fontSize: 14, outline: "none" }}
                />
                <span style={{ fontSize: 13, color: "#666" }}>seconds ({Math.floor(form.max_runtime / 60)} min)</span>
              </div>
              <p style={{ fontSize: 11, color: "#555", marginTop: 4 }}>Pump auto-stops after this duration to prevent damage</p>
            </div>

            <div>
              <label style={{ fontSize: 13, color: "#aaa", display: "block", marginBottom: 6 }}>Dry Run Timeout</label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={10}
                  value={form.dry_run_timeout}
                  onChange={e => update("dry_run_timeout", Number(e.target.value))}
                  style={{ height: 40, width: 120, borderRadius: 8, border: "1px solid #333", background: "#242424", color: "#fff", padding: "0 12px", fontSize: 14, outline: "none" }}
                />
                <span style={{ fontSize: 13, color: "#666" }}>seconds</span>
              </div>
              <p style={{ fontSize: 11, color: "#555", marginTop: 4 }}>Stop pump if no water detected for this duration</p>
            </div>

            <div className="flex items-center justify-between py-3" style={{ borderTop: "1px solid #2a2a2a" }}>
              <div>
                <p style={{ fontSize: 14, color: "#fff" }}>Auto Restart</p>
                <p style={{ fontSize: 12, color: "#666" }}>Automatically restart pump after fault clears</p>
              </div>
              <Toggle checked={form.auto_restart} onChange={v => update("auto_restart", v)} />
            </div>

            {/* Safety notice */}
            <div style={{ background: "#FF980011", borderRadius: 8, padding: 12, border: "1px solid #FF980033" }}>
              <p style={{ fontSize: 12, color: "#FF9800" }}>
                ⚠️ Safety limits protect your pump from damage. Setting max runtime too high may cause overheating. Dry run protection prevents pump damage when water supply is empty.
              </p>
            </div>
          </div>
        </div>
      </div>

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
            <><Save size={18} /> Save Pump Settings</>
          )}
        </button>
      </div>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}
