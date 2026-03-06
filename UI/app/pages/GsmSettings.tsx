import { useState } from "react";
import { Radio, Save } from "lucide-react";
import { useApp, GsmSettings } from "../context/AppContext";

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

function NumberInput({ label, value, onChange, min, max, unit, desc }: {
  label: string; value: number; onChange: (v: number) => void;
  min?: number; max?: number; unit?: string; desc?: string;
}) {
  return (
    <div>
      <label style={{ fontSize: 13, color: "#aaa", display: "block", marginBottom: 6 }}>{label}</label>
      <div className="flex items-center gap-2">
        <input
          type="number"
          value={value}
          min={min} max={max}
          onChange={e => onChange(Number(e.target.value))}
          style={{ height: 40, borderRadius: 8, border: "1px solid #333", background: "#242424", color: "#fff", padding: "0 12px", fontSize: 14, outline: "none", width: 100 }}
        />
        {unit && <span style={{ fontSize: 13, color: "#666" }}>{unit}</span>}
      </div>
      {desc && <p style={{ fontSize: 11, color: "#555", marginTop: 4 }}>{desc}</p>}
    </div>
  );
}

function SignalBars({ level }: { level: number }) {
  const bars = level >= 20 ? 4 : level >= 15 ? 3 : level >= 10 ? 2 : level >= 5 ? 1 : 0;
  return (
    <div className="flex items-end gap-[3px]">
      {[1, 2, 3, 4].map(i => (
        <div key={i} style={{ width: 8, height: 6 + i * 6, borderRadius: 2, background: i <= bars ? "#2196F3" : "#333" }} />
      ))}
    </div>
  );
}

export default function GsmSettingsPage() {
  const { gsmSettings, updateGsmSettings, isLoading } = useApp();
  const [form, setForm] = useState<GsmSettings>({ ...gsmSettings });

  const update = (key: keyof GsmSettings, value: unknown) => setForm(f => ({ ...f, [key]: value }));

  const handleSave = () => updateGsmSettings(form);

  const modes = [
    { value: "toggle", label: "Toggle", desc: "Each call toggles pump state" },
    { value: "on_only", label: "ON Only", desc: "Calls only start the pump" },
    { value: "off_only", label: "OFF Only", desc: "Calls only stop the pump" },
  ];

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <Radio size={22} color="#00C853" />
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: "#fff" }}>GSM Settings</h1>
          <p style={{ fontSize: 13, color: "#666" }}>Configure call behavior and SMS alerts</p>
        </div>
      </div>

      {/* GSM Status Card */}
      <div style={{ background: "#1E1E1E", borderRadius: 12, padding: 20, marginBottom: 24, border: "1px solid #2a2a2a" }}>
        <h2 style={{ fontSize: 15, fontWeight: 700, color: "#fff", marginBottom: 14 }}>GSM Module Status</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Signal Strength", value: <SignalBars level={form.signal_strength} /> },
            { label: "Operator", value: <span style={{ color: "#fff", fontSize: 14 }}>{form.operator}</span> },
            { label: "Network Mode", value: <span style={{ color: "#2196F3", fontSize: 14 }}>{form.network_mode}</span> },
            { label: "SMS Ready", value: <span style={{ color: form.sms_ready ? "#00C853" : "#F44336", fontSize: 14 }}>{form.sms_ready ? "Yes" : "No"}</span> },
          ].map((item, i) => (
            <div key={i}>
              <p style={{ fontSize: 11, color: "#666", marginBottom: 6 }}>{item.label}</p>
              {item.value}
            </div>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Call Behavior */}
        <div style={{ background: "#1E1E1E", borderRadius: 12, padding: 20, border: "1px solid #2a2a2a" }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: "#fff", marginBottom: 16 }}>Call Behavior</h2>

          <div className="mb-5">
            <label style={{ fontSize: 13, color: "#aaa", display: "block", marginBottom: 10 }}>Call Mode</label>
            <div className="flex flex-col gap-2">
              {modes.map(m => (
                <button
                  key={m.value}
                  onClick={() => update("mode", m.value)}
                  style={{
                    textAlign: "left", padding: "10px 14px", borderRadius: 8, border: "none",
                    background: form.mode === m.value ? "#2196F322" : "#242424",
                    cursor: "pointer",
                    outline: form.mode === m.value ? "2px solid #2196F3" : "none",
                    transition: "all 0.15s",
                  }}
                >
                  <p style={{ fontSize: 14, fontWeight: 600, color: "#fff" }}>{m.label}</p>
                  <p style={{ fontSize: 12, color: "#666", marginTop: 2 }}>{m.desc}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4" style={{ borderTop: "1px solid #2a2a2a", paddingTop: 16 }}>
            <NumberInput
              label="Call Detection Delay"
              value={form.call_detection_time}
              onChange={v => update("call_detection_time", v)}
              min={1} max={30} unit="seconds"
              desc="Time to wait before processing an incoming call"
            />
            <NumberInput
              label="Callback Duration"
              value={form.callback_duration}
              onChange={v => update("callback_duration", v)}
              min={1} max={30} unit="seconds"
              desc="Duration of callback ring after executing command"
            />
          </div>
        </div>

        {/* SMS Alerts */}
        <div style={{ background: "#1E1E1E", borderRadius: 12, padding: 20, border: "1px solid #2a2a2a" }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: "#fff", marginBottom: 16 }}>SMS Alerts</h2>

          <div className="flex flex-col gap-4">
            {[
              { key: "sms_power_loss", label: "Power Loss Alert", desc: "Send SMS when main power is lost" },
              { key: "sms_dry_run", label: "Dry Run Alert", desc: "Send SMS when dry run protection activates" },
            ].map(item => (
              <div key={item.key} className="flex items-center justify-between py-3" style={{ borderBottom: "1px solid #2a2a2a" }}>
                <div>
                  <p style={{ fontSize: 14, color: "#fff" }}>{item.label}</p>
                  <p style={{ fontSize: 12, color: "#666" }}>{item.desc}</p>
                </div>
                <Toggle
                  checked={form[item.key as keyof GsmSettings] as boolean}
                  onChange={v => update(item.key as keyof GsmSettings, v)}
                />
              </div>
            ))}

            <div style={{ background: "#242424", borderRadius: 8, padding: 12, marginTop: 8 }}>
              <p style={{ fontSize: 12, color: "#666" }}>
                📱 SMS alerts are sent to <strong style={{ color: "#aaa" }}>all authorized numbers</strong> when triggered.
                Carrier charges may apply.
              </p>
            </div>

            <div style={{ background: "#242424", borderRadius: 8, padding: 12 }}>
              <p style={{ fontSize: 12, color: "#666" }}>
                🔋 On power loss, system performs a <strong style={{ color: "#aaa" }}>10-second missed call</strong> to
                the primary authorized number as an alert signal.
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
            <><Save size={18} /> Save GSM Settings</>
          )}
        </button>
      </div>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}
