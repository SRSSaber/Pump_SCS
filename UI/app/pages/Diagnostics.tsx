import { Settings, RefreshCw, RotateCcw } from "lucide-react";
import { useApp } from "../context/AppContext";
import { useState } from "react";

function formatUptime(seconds: number) {
  const d = Math.floor(seconds / 86400);
  const h = Math.floor((seconds % 86400) / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  return `${d}d ${h}h ${m}m`;
}

function InfoRow({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <div className="flex items-center justify-between py-3" style={{ borderBottom: "1px solid #2a2a2a" }}>
      <span style={{ fontSize: 13, color: "#888" }}>{label}</span>
      <span style={{ fontSize: 14, fontWeight: 600, color: color || "#fff" }}>{value}</span>
    </div>
  );
}

function SignalBars({ level }: { level: number }) {
  const bars = level >= 20 ? 4 : level >= 15 ? 3 : level >= 10 ? 2 : level >= 5 ? 1 : 0;
  const label = ["No Signal", "Very Weak", "Weak", "Good", "Excellent"][bars];
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-end gap-[2px]">
        {[1, 2, 3, 4].map(i => (
          <div key={i} style={{ width: 6, height: 4 + i * 4, borderRadius: 1, background: i <= bars ? "#2196F3" : "#333" }} />
        ))}
      </div>
      <span style={{ fontSize: 13, color: "#aaa" }}>{label} ({level})</span>
    </div>
  );
}

export default function Diagnostics() {
  const { status, gsmSettings, deviceInfo, showNotification } = useApp();
  const [restarting, setRestarting] = useState(false);

  const handleRestart = async () => {
    setRestarting(true);
    await new Promise(r => setTimeout(r, 2000));
    setRestarting(false);
    showNotification("Device restart simulated (firmware would reboot)", "info");
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <Settings size={22} color="#00C853" />
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: "#fff" }}>System Diagnostics</h1>
          <p style={{ fontSize: 13, color: "#666" }}>Real-time system health and device information</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        {/* Device Info */}
        <div style={{ background: "#1E1E1E", borderRadius: 12, padding: 20, border: "1px solid #2a2a2a" }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: "#fff", marginBottom: 4 }}>Device Information</h2>
          <p style={{ fontSize: 12, color: "#666", marginBottom: 12 }}>{deviceInfo.device_name}</p>
          <InfoRow label="Firmware Version" value={`v${deviceInfo.firmware_version}`} color="#00C853" />
          <InfoRow label="Device ID" value="PUMP-001" />
          <InfoRow label="IP Address" value={deviceInfo.ip} color="#2196F3" />
          <InfoRow label="WiFi Network" value={deviceInfo.ssid} />
          <InfoRow label="Uptime" value={formatUptime(deviceInfo.uptime)} />
          <InfoRow label="Free Heap" value={`${Math.round(deviceInfo.heap_free / 1024)} KB`} />
        </div>

        {/* GSM Status */}
        <div style={{ background: "#1E1E1E", borderRadius: 12, padding: 20, border: "1px solid #2a2a2a" }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: "#fff", marginBottom: 16 }}>GSM Status</h2>
          <div className="mb-4">
            <p style={{ fontSize: 12, color: "#666", marginBottom: 8 }}>Signal Strength</p>
            <SignalBars level={gsmSettings.signal_strength} />
          </div>
          <InfoRow label="Operator" value={gsmSettings.operator} />
          <InfoRow label="Network Mode" value={gsmSettings.network_mode} color="#2196F3" />
          <InfoRow label="SMS Ready" value={gsmSettings.sms_ready ? "Yes" : "No"} color={gsmSettings.sms_ready ? "#00C853" : "#F44336"} />
          <InfoRow label="WiFi Signal" value={`${status.wifi_signal} dBm`} />
        </div>

        {/* Power & Pump */}
        <div style={{ background: "#1E1E1E", borderRadius: 12, padding: 20, border: "1px solid #2a2a2a" }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: "#fff", marginBottom: 16 }}>Power & Pump State</h2>
          <InfoRow label="Power Source" value={status.power} color={status.power === "MAIN" ? "#00C853" : "#FF9800"} />
          <InfoRow label="Battery Voltage" value={`${status.battery_voltage}V`} color={status.battery_voltage > 3.7 ? "#00C853" : "#FF9800"} />
          <InfoRow label="Pump State" value={status.pump_state} color={status.pump_state === "RUNNING" ? "#00E676" : "#9E9E9E"} />
          <InfoRow label="Soil Moisture" value={`${status.soil_moisture}%`} color={status.soil_moisture < 35 ? "#FF9800" : "#2196F3"} />
          <InfoRow label="Dry Run" value={status.dry_run_detected ? "DETECTED" : "Normal"} color={status.dry_run_detected ? "#F44336" : "#00C853"} />
          <InfoRow label="Next Irrigation" value={status.next_irrigation} color="#2196F3" />
        </div>

        {/* System Actions */}
        <div style={{ background: "#1E1E1E", borderRadius: 12, padding: 20, border: "1px solid #2a2a2a" }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: "#fff", marginBottom: 16 }}>System Actions</h2>

          <div className="flex flex-col gap-3">
            <button
              style={{
                height: 48, borderRadius: 10, border: "1px solid #333",
                background: "#242424", color: "#ccc",
                display: "flex", alignItems: "center", gap: 10, padding: "0 16px",
                fontSize: 14, cursor: "pointer",
              }}
            >
              <RefreshCw size={16} color="#2196F3" />
              Refresh Status
            </button>

            <button
              onClick={handleRestart}
              disabled={restarting}
              style={{
                height: 48, borderRadius: 10, border: "1px solid #F4433644",
                background: restarting ? "#333" : "#F4433611", color: restarting ? "#666" : "#F44336",
                display: "flex", alignItems: "center", gap: 10, padding: "0 16px",
                fontSize: 14, cursor: restarting ? "not-allowed" : "pointer",
              }}
            >
              {restarting ? (
                <span style={{ display: "inline-block", width: 16, height: 16, border: "2px solid #F443363", borderTop: "2px solid #F44336", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} />
              ) : (
                <RotateCcw size={16} />
              )}
              {restarting ? "Restarting..." : "Restart Device"}
            </button>

            <div style={{ background: "#242424", borderRadius: 8, padding: 12, marginTop: 4 }}>
              <p style={{ fontSize: 12, color: "#555" }}>
                Device: LILYGO TTGO T-Call V1.4<br />
                MCU: ESP32 + SIM800L<br />
                API: http://pump.local
              </p>
            </div>
          </div>
        </div>
      </div>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}
