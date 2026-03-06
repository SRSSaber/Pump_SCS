import { useState } from "react";
import { NavLink, Outlet } from "react-router";
import {
  LayoutDashboard, Settings, Shield, Radio, Wrench,
  Activity, FileText, Menu, X, Droplets, ChevronRight, Wifi, Power
} from "lucide-react";
import { useApp } from "../context/AppContext";

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/automation", label: "Automation", icon: Activity },
  { to: "/security", label: "Security", icon: Shield },
  { to: "/gsm", label: "GSM Settings", icon: Radio },
  { to: "/pump-settings", label: "Pump Settings", icon: Wrench },
  { to: "/diagnostics", label: "Diagnostics", icon: Settings },
  { to: "/logs", label: "System Logs", icon: FileText },
];

const statusColors: Record<string, string> = {
  RUNNING: "#00E676",
  STOPPED: "#9E9E9E",
  FAULT: "#F44336",
  SAFETY_STOP: "#FF9800",
};

const notifBg: Record<string, string> = {
  success: "#1b5e20",
  error: "#b71c1c",
  warning: "#e65100",
  info: "#0d47a1",
};
const notifIcon: Record<string, string> = {
  success: "✓", error: "✗", warning: "⚠", info: "ℹ",
};

const DEVICE_IP = "192.168.1.45";

function SignalBars({ level }: { level: number }) {
  const bars = level >= 20 ? 4 : level >= 15 ? 3 : level >= 10 ? 2 : level >= 5 ? 1 : 0;
  return (
    <div className="flex items-end gap-[2px]">
      {[1, 2, 3, 4].map(i => (
        <div key={i} style={{ width: 4, height: 4 + i * 3, borderRadius: 1, background: i <= bars ? "#2196F3" : "#333" }} />
      ))}
    </div>
  );
}

function SidebarInner({ pumpColor, onNav }: { pumpColor: string; onNav?: () => void }) {
  const { status } = useApp();
  return (
    <>
      <div className="mx-4 my-3 px-3 py-2 rounded-lg flex items-center gap-2" style={{ background: "#242424" }}>
        <div style={{
          width: 8, height: 8, borderRadius: "50%", background: pumpColor,
          boxShadow: `0 0 6px ${pumpColor}`,
          animation: status.pump_state === "RUNNING" ? "statusPulse 1.5s ease-in-out infinite" : "none",
        }} />
        <span style={{ fontSize: 12, color: "#ccc" }}>Pump</span>
        <span style={{ fontSize: 12, fontWeight: 700, color: pumpColor, marginLeft: "auto" }}>{status.pump_state}</span>
      </div>

      <nav className="flex-1 px-3 py-2 overflow-y-auto">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            onClick={onNav}
            style={({ isActive }) => ({
              display: "flex", alignItems: "center", gap: 10,
              padding: "10px 12px", borderRadius: 8, marginBottom: 2,
              textDecoration: "none", fontSize: 14,
              color: isActive ? "#fff" : "#888",
              background: isActive ? "#00C85322" : "transparent",
              borderLeft: isActive ? "3px solid #00C853" : "3px solid transparent",
              transition: "all 0.15s",
            })}
          >
            <Icon size={16} />
            {label}
            {to === "/" && <ChevronRight size={12} style={{ marginLeft: "auto", opacity: 0.5 }} />}
          </NavLink>
        ))}
      </nav>

      <div className="px-4 py-3" style={{ borderTop: "1px solid #2a2a2a" }}>
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-1">
            <Wifi size={12} color="#2196F3" />
            <span style={{ fontSize: 11, color: "#666" }}>{status.wifi_signal} dBm</span>
          </div>
          <SignalBars level={status.gsm_signal} />
          <div className="flex items-center gap-1">
            <Power size={12} color={status.power === "MAIN" ? "#00C853" : "#FF9800"} />
            <span style={{ fontSize: 11, color: "#666" }}>{status.power}</span>
          </div>
        </div>
        <div style={{ fontSize: 10, color: "#444", textAlign: "center" }}>PUMP-001 · {DEVICE_IP}</div>
      </div>
    </>
  );
}

export function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { status, notification } = useApp();
  const pumpColor = statusColors[status.pump_state] || "#9E9E9E";

  return (
    <div style={{ background: "#121212", color: "#fff", minHeight: "100vh", fontFamily: "Inter, Roboto, sans-serif", display: "flex" }}>
      <style>{`
        @keyframes statusPulse { 0%,100%{opacity:1} 50%{opacity:0.5} }
        @keyframes livePulse { 0%,100%{opacity:1} 50%{opacity:0.3} }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          style={{ position: "fixed", inset: 0, zIndex: 20, background: "rgba(0,0,0,0.6)" }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Desktop Sidebar */}
      <aside style={{
        width: 240, background: "#1A1A1A", borderRight: "1px solid #2a2a2a",
        flexShrink: 0, display: "flex", flexDirection: "column",
        height: "100vh", position: "sticky", top: 0,
      }} className="hidden lg:flex">
        <div className="flex items-center gap-3 px-5 py-5" style={{ borderBottom: "1px solid #2a2a2a" }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, background: "#00C853", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Droplets size={20} color="#fff" />
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#fff", lineHeight: 1.1 }}>SmartPump</div>
            <div style={{ fontSize: 11, color: "#666" }}>Controller v1.0</div>
          </div>
        </div>
        <SidebarInner pumpColor={pumpColor} />
      </aside>

      {/* Mobile Sidebar */}
      <aside style={{
        position: "fixed", top: 0, left: 0, zIndex: 30, height: "100%", width: 240,
        background: "#1A1A1A", borderRight: "1px solid #2a2a2a",
        display: "flex", flexDirection: "column",
        transform: sidebarOpen ? "translateX(0)" : "translateX(-100%)",
        transition: "transform 0.3s",
      }} className="lg:hidden">
        <div className="flex items-center gap-3 px-5 py-5" style={{ borderBottom: "1px solid #2a2a2a" }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, background: "#00C853", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Droplets size={20} color="#fff" />
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#fff", lineHeight: 1.1 }}>SmartPump</div>
            <div style={{ fontSize: 11, color: "#666" }}>Controller v1.0</div>
          </div>
          <button style={{ marginLeft: "auto", background: "none", border: "none", cursor: "pointer" }} onClick={() => setSidebarOpen(false)}>
            <X size={18} color="#666" />
          </button>
        </div>
        <SidebarInner pumpColor={pumpColor} onNav={() => setSidebarOpen(false)} />
      </aside>

      {/* Main content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        {/* Top bar */}
        <header style={{
          background: "#1A1A1A", borderBottom: "1px solid #2a2a2a",
          minHeight: 56, display: "flex", alignItems: "center",
          gap: 12, padding: "0 16px", position: "sticky", top: 0, zIndex: 10,
        }}>
          <button
            className="lg:hidden"
            style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={20} color="#ccc" />
          </button>
          <div style={{ flex: 1 }} />
          <div style={{ display: "flex", alignItems: "center", gap: 6, background: "#242424", borderRadius: 20, padding: "4px 12px", fontSize: 12 }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#00C853", animation: "livePulse 2s infinite" }} />
            <span style={{ color: "#aaa" }}>Live</span>
          </div>
          <span style={{ fontSize: 13, color: "#555" }}>pump.local</span>
        </header>

        {/* Notification */}
        {notification && (
          <div style={{
            background: notifBg[notification.type], color: "#fff",
            padding: "10px 20px", fontSize: 14,
            display: "flex", alignItems: "center", gap: 8,
          }}>
            <span>{notifIcon[notification.type]}</span>
            {notification.message}
          </div>
        )}

        {/* Page */}
        <main style={{ flex: 1, padding: "24px", overflowY: "auto" }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
