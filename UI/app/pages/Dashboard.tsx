import { useState } from "react";
import { Droplets, Timer, Signal, Zap, Clock, AlertTriangle, CheckCircle, Info, X, Play, Square } from "lucide-react";
import { useApp } from "../context/AppContext";

function formatRuntime(seconds: number) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) return `${h}h ${m}m ${s}s`;
  if (m > 0) return `${m}m ${s}s`;
  return `${s}s`;
}

function SignalBars({ level }: { level: number }) {
  const bars = level >= 20 ? 4 : level >= 15 ? 3 : level >= 10 ? 2 : level >= 5 ? 1 : 0;
  const label = bars === 4 ? "Excellent" : bars === 3 ? "Good" : bars === 2 ? "Weak" : bars === 1 ? "Very Weak" : "No Signal";
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex items-end gap-[3px]">
        {[1, 2, 3, 4].map(i => (
          <div key={i} style={{
            width: 8, height: 6 + i * 6,
            borderRadius: 2,
            background: i <= bars ? "#2196F3" : "#333",
          }} />
        ))}
      </div>
      <div style={{ fontSize: 11, color: "#888" }}>{label} ({level})</div>
    </div>
  );
}

const statusColors: Record<string, string> = {
  RUNNING: "#00E676",
  STOPPED: "#9E9E9E",
  FAULT: "#F44336",
  SAFETY_STOP: "#FF9800",
};

const statusLabels: Record<string, string> = {
  RUNNING: "Running",
  STOPPED: "Stopped",
  FAULT: "Fault",
  SAFETY_STOP: "Safety Stop",
};

function ConfirmDialog({ title, message, onConfirm, onCancel, loading }: {
  title: string; message: string;
  onConfirm: () => void; onCancel: () => void; loading: boolean;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4" style={{ background: "rgba(0,0,0,0.75)" }}>
      <div style={{ background: "#1E1E1E", borderRadius: 16, padding: 28, maxWidth: 360, width: "100%", border: "1px solid #333" }}>
        <h3 style={{ fontSize: 18, fontWeight: 700, color: "#fff", marginBottom: 8 }}>{title}</h3>
        <p style={{ fontSize: 14, color: "#aaa", marginBottom: 24 }}>{message}</p>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            disabled={loading}
            style={{
              flex: 1, height: 48, borderRadius: 10, border: "1px solid #444",
              background: "transparent", color: "#ccc", fontSize: 14, cursor: "pointer",
            }}
          >Cancel</button>
          <button
            onClick={onConfirm}
            disabled={loading}
            style={{
              flex: 1, height: 48, borderRadius: 10, border: "none",
              background: loading ? "#555" : "#00C853", color: "#fff", fontSize: 14,
              fontWeight: 700, cursor: loading ? "not-allowed" : "pointer",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            }}
          >
            {loading ? <><span style={{ display: "inline-block", width: 16, height: 16, border: "2px solid #fff3", borderTop: "2px solid #fff", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} />Processing</> : "Confirm"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { status, automation, alerts, dismissAlert, startPump, stopPump, isLoading } = useApp();
  const [confirmAction, setConfirmAction] = useState<"start" | "stop" | null>(null);

  const pumpColor = statusColors[status.pump_state] || "#9E9E9E";
  const runtimePct = Math.min(100, (status.pump_runtime / status.max_runtime) * 100);

  const handleConfirm = async () => {
    if (confirmAction === "start") await startPump();
    else if (confirmAction === "stop") await stopPump();
    setConfirmAction(null);
  };

  return (
    <div>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}} @keyframes glow{0%,100%{opacity:1}50%{opacity:0.6}}`}</style>

      {/* Title */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 700, color: "#fff" }}>Dashboard</h1>
          <p style={{ fontSize: 14, color: "#666", marginTop: 2 }}>Smart Agricultural Pump Controller</p>
        </div>
        <div style={{ fontSize: 13, color: "#555" }}>
          {new Date().toLocaleString()}
        </div>
      </div>

      {/* Status Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* Pump Status */}
        <div style={{ background: "#1E1E1E", borderRadius: 12, padding: 16, border: `1px solid ${pumpColor}33`, gridColumn: "span 2" }} className="lg:col-span-1">
          <div className="flex items-center gap-2 mb-3">
            <Droplets size={16} color={pumpColor} />
            <span style={{ fontSize: 13, color: "#888" }}>Pump Status</span>
          </div>
          <div className="flex items-center gap-3">
            <div style={{
              width: 14, height: 14, borderRadius: "50%",
              background: pumpColor,
              boxShadow: status.pump_state === "RUNNING" ? `0 0 12px ${pumpColor}` : "none",
              animation: status.pump_state === "RUNNING" ? "glow 1.5s ease-in-out infinite" : "none",
            }} />
            <span style={{ fontSize: 22, fontWeight: 700, color: pumpColor }}>
              {statusLabels[status.pump_state]}
            </span>
          </div>
          {status.pump_state === "RUNNING" && (
            <div style={{ marginTop: 8 }}>
              <div className="flex justify-between mb-1">
                <span style={{ fontSize: 11, color: "#666" }}>Runtime</span>
                <span style={{ fontSize: 11, color: "#aaa" }}>{formatRuntime(status.pump_runtime)}</span>
              </div>
              <div style={{ height: 4, background: "#333", borderRadius: 2 }}>
                <div style={{ width: `${runtimePct}%`, height: "100%", background: "#00C853", borderRadius: 2, transition: "width 1s linear" }} />
              </div>
            </div>
          )}
        </div>

        {/* Runtime */}
        <div style={{ background: "#1E1E1E", borderRadius: 12, padding: 16 }}>
          <div className="flex items-center gap-2 mb-3">
            <Timer size={16} color="#2196F3" />
            <span style={{ fontSize: 13, color: "#888" }}>Runtime</span>
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, color: "#fff" }}>
            {formatRuntime(status.pump_runtime)}
          </div>
          <div style={{ fontSize: 11, color: "#555", marginTop: 4 }}>
            Max: {Math.floor(status.max_runtime / 60)}m
          </div>
        </div>

        {/* GSM Signal */}
        <div style={{ background: "#1E1E1E", borderRadius: 12, padding: 16 }}>
          <div className="flex items-center gap-2 mb-3">
            <Signal size={16} color="#2196F3" />
            <span style={{ fontSize: 13, color: "#888" }}>GSM Signal</span>
          </div>
          <SignalBars level={status.gsm_signal} />
        </div>

        {/* Power */}
        <div style={{ background: "#1E1E1E", borderRadius: 12, padding: 16 }}>
          <div className="flex items-center gap-2 mb-3">
            <Zap size={16} color={status.power === "MAIN" ? "#00C853" : "#FF9800"} />
            <span style={{ fontSize: 13, color: "#888" }}>Power</span>
          </div>
          <div style={{ fontSize: 18, fontWeight: 700, color: status.power === "MAIN" ? "#00C853" : "#FF9800" }}>
            {status.power}
          </div>
          <div style={{ fontSize: 11, color: "#555", marginTop: 4 }}>
            {status.battery_voltage}V battery
          </div>
        </div>

        {/* Soil Moisture */}
        <div style={{ background: "#1E1E1E", borderRadius: 12, padding: 16 }}>
          <div className="flex items-center gap-2 mb-3">
            <Droplets size={16} color="#2196F3" />
            <span style={{ fontSize: 13, color: "#888" }}>Soil Moisture</span>
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, color: status.soil_moisture < 35 ? "#FF9800" : "#2196F3" }}>
            {status.soil_moisture}%
          </div>
          <div style={{ marginTop: 6, height: 4, background: "#333", borderRadius: 2 }}>
            <div style={{ width: `${status.soil_moisture}%`, height: "100%", background: "#2196F3", borderRadius: 2 }} />
          </div>
        </div>

        {/* Automation */}
        <div style={{ background: "#1E1E1E", borderRadius: 12, padding: 16 }}>
          <div className="flex items-center gap-2 mb-3">
            <Clock size={16} color={automation.schedule_enabled ? "#00C853" : "#9E9E9E"} />
            <span style={{ fontSize: 13, color: "#888" }}>Automation</span>
          </div>
          <div style={{ fontSize: 18, fontWeight: 700, color: automation.schedule_enabled ? "#00C853" : "#9E9E9E" }}>
            {automation.schedule_enabled ? "ACTIVE" : "OFF"}
          </div>
          <div style={{ fontSize: 11, color: "#555", marginTop: 4 }}>
            Next: {status.next_irrigation}
          </div>
        </div>

        {/* Next Irrigation */}
        <div style={{ background: "#1E1E1E", borderRadius: 12, padding: 16 }}>
          <div className="flex items-center gap-2 mb-3">
            <Clock size={16} color="#2196F3" />
            <span style={{ fontSize: 13, color: "#888" }}>Next Irrigation</span>
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, color: "#2196F3" }}>{status.next_irrigation}</div>
          <div style={{ fontSize: 11, color: "#555", marginTop: 4 }}>
            {automation.irrigation_times.join(" · ")}
          </div>
        </div>
      </div>

      {/* Pump Control */}
      <div style={{ background: "#1E1E1E", borderRadius: 12, padding: 20, marginBottom: 24, border: "1px solid #2a2a2a" }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, color: "#fff", marginBottom: 16 }}>Pump Control</h2>
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => setConfirmAction("start")}
            disabled={status.pump_state === "RUNNING" || isLoading}
            style={{
              flex: 1, height: 56, borderRadius: 12, border: "none",
              background: status.pump_state === "RUNNING" ? "#1b3a2a" : "#00C853",
              color: status.pump_state === "RUNNING" ? "#555" : "#fff",
              fontSize: 16, fontWeight: 700,
              cursor: status.pump_state === "RUNNING" ? "not-allowed" : "pointer",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
              transition: "all 0.2s",
            }}
          >
            <Play size={20} />
            Start Pump
          </button>
          <button
            onClick={() => setConfirmAction("stop")}
            disabled={status.pump_state === "STOPPED" || isLoading}
            style={{
              flex: 1, height: 56, borderRadius: 12, border: "none",
              background: status.pump_state === "STOPPED" ? "#3a1b1b" : "#F44336",
              color: status.pump_state === "STOPPED" ? "#555" : "#fff",
              fontSize: 16, fontWeight: 700,
              cursor: status.pump_state === "STOPPED" ? "not-allowed" : "pointer",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
              transition: "all 0.2s",
            }}
          >
            <Square size={20} />
            Stop Pump
          </button>
        </div>
        {status.dry_run_detected && (
          <div className="mt-4 flex items-center gap-2 px-4 py-3 rounded-lg" style={{ background: "#FF980022", border: "1px solid #FF9800" }}>
            <AlertTriangle size={16} color="#FF9800" />
            <span style={{ fontSize: 13, color: "#FF9800" }}>Dry run protection activated — pump stopped automatically</span>
          </div>
        )}
      </div>

      {/* Alerts */}
      {alerts.length > 0 && (
        <div>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: "#fff", marginBottom: 12 }}>System Alerts</h2>
          <div className="flex flex-col gap-3">
            {alerts.map(alert => (
              <div key={alert.id} className="flex items-start gap-3 px-4 py-3 rounded-lg" style={{
                background: alertBg[alert.type],
                border: `1px solid ${alertBorder[alert.type]}`,
              }}>
                {alert.type === "error" ? <AlertTriangle size={16} color="#F44336" /> :
                  alert.type === "warning" ? <AlertTriangle size={16} color="#FF9800" /> :
                    <Info size={16} color="#2196F3" />}
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 14, color: "#fff" }}>{alert.message}</p>
                  <p style={{ fontSize: 11, color: "#666", marginTop: 2 }}>{alert.timestamp.toLocaleString()}</p>
                </div>
                <button onClick={() => dismissAlert(alert.id)}>
                  <X size={14} color="#666" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Confirm Dialog */}
      {confirmAction && (
        <ConfirmDialog
          title={confirmAction === "start" ? "Start Pump?" : "Stop Pump?"}
          message={confirmAction === "start"
            ? "This will activate the pump immediately. Continue?"
            : "This will stop the pump immediately. Continue?"}
          onConfirm={handleConfirm}
          onCancel={() => setConfirmAction(null)}
          loading={isLoading}
        />
      )}
    </div>
  );
}

const alertBg: Record<string, string> = { error: "#F4433611", warning: "#FF980011", info: "#2196F311" };
const alertBorder: Record<string, string> = { error: "#F4433644", warning: "#FF980044", info: "#2196F344" };
