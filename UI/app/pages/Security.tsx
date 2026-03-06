import { useState } from "react";
import { Shield, Plus, Trash2, Phone, Save, AlertTriangle } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function Security() {
  const { authorizedNumbers, updateNumbers, isLoading } = useApp();
  const [numbers, setNumbers] = useState<string[]>([...authorizedNumbers, ...Array(5 - authorizedNumbers.length).fill("")]);
  const [error, setError] = useState("");

  const updateNumber = (i: number, v: string) => {
    const arr = [...numbers];
    arr[i] = v;
    setNumbers(arr);
    setError("");
  };

  const handleSave = () => {
    const valid = numbers.filter(n => n.trim() !== "");
    for (const n of valid) {
      if (!/^\+\d{8,15}$/.test(n.trim())) {
        setError(`Invalid number format: "${n}" — must start with + and contain 8-15 digits`);
        return;
      }
    }
    updateNumbers(valid);
  };

  const filledCount = numbers.filter(n => n.trim() !== "").length;

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <Shield size={22} color="#00C853" />
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: "#fff" }}>Security Settings</h1>
          <p style={{ fontSize: 13, color: "#666" }}>Manage authorized phone numbers for GSM control</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Numbers list */}
        <div className="lg:col-span-2" style={{ background: "#1E1E1E", borderRadius: 12, padding: 20, border: "1px solid #2a2a2a" }}>
          <div className="flex items-center justify-between mb-4">
            <h2 style={{ fontSize: 16, fontWeight: 700, color: "#fff" }}>Authorized Numbers</h2>
            <span style={{ fontSize: 13, color: "#666" }}>{filledCount} / 5</span>
          </div>

          <div className="flex flex-col gap-3">
            {numbers.map((num, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: 10,
                background: "#242424", borderRadius: 10, padding: "10px 14px",
                border: num.trim() !== "" ? "1px solid #333" : "1px dashed #2a2a2a",
              }}>
                <div style={{
                  width: 28, height: 28, borderRadius: "50%",
                  background: num.trim() !== "" ? "#2196F322" : "#1a1a1a",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0,
                }}>
                  {num.trim() !== "" ? <Phone size={14} color="#2196F3" /> : <span style={{ fontSize: 12, color: "#444" }}>{i + 1}</span>}
                </div>
                <input
                  type="tel"
                  value={num}
                  onChange={e => updateNumber(i, e.target.value)}
                  placeholder={`Slot ${i + 1} — e.g. +21612345678`}
                  style={{
                    flex: 1, background: "transparent", border: "none",
                    color: num.trim() !== "" ? "#fff" : "#555",
                    fontSize: 14, outline: "none",
                  }}
                />
                {num.trim() !== "" && (
                  <button onClick={() => updateNumber(i, "")} style={{ background: "none", border: "none", cursor: "pointer" }}>
                    <Trash2 size={14} color="#555" />
                  </button>
                )}
                {num.trim() === "" && (
                  <span style={{ fontSize: 11, color: "#444", fontStyle: "italic" }}>Empty</span>
                )}
              </div>
            ))}
          </div>

          {error && (
            <div className="mt-4 flex items-start gap-2 px-3 py-2 rounded-lg" style={{ background: "#F4433611", border: "1px solid #F4433644" }}>
              <AlertTriangle size={14} color="#F44336" style={{ marginTop: 2 }} />
              <span style={{ fontSize: 13, color: "#F44336" }}>{error}</span>
            </div>
          )}

          <button
            onClick={handleSave}
            disabled={isLoading}
            style={{
              marginTop: 20, height: 48, width: "100%", borderRadius: 10, border: "none",
              background: isLoading ? "#555" : "#2196F3",
              color: "#fff", fontSize: 15, fontWeight: 700,
              cursor: isLoading ? "not-allowed" : "pointer",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            }}
          >
            {isLoading ? (
              <><span style={{ display: "inline-block", width: 16, height: 16, border: "2px solid #fff3", borderTop: "2px solid #fff", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} /> Saving...</>
            ) : (
              <><Save size={18} /> Save Numbers</>
            )}
          </button>
        </div>

        {/* Info panel */}
        <div style={{ background: "#1E1E1E", borderRadius: 12, padding: 20, border: "1px solid #2a2a2a" }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: "#fff", marginBottom: 12 }}>Security Info</h2>
          <div className="flex flex-col gap-3">
            {[
              { icon: "🔐", title: "Access Control", desc: "Only listed numbers can control the pump via GSM call." },
              { icon: "🚫", title: "Unauthorized Calls", desc: "Calls from unlisted numbers are automatically rejected and ignored." },
              { icon: "📞", title: "Call Format", desc: "Caller calls the SIM number. System verifies, executes command, then callbacks." },
              { icon: "📋", title: "Max Numbers", desc: "Up to 5 authorized numbers can be registered in the system." },
            ].map((item, i) => (
              <div key={i} style={{ background: "#242424", borderRadius: 8, padding: 12 }}>
                <div style={{ fontSize: 16, marginBottom: 4 }}>{item.icon}</div>
                <p style={{ fontSize: 13, fontWeight: 600, color: "#fff", marginBottom: 4 }}>{item.title}</p>
                <p style={{ fontSize: 12, color: "#666" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}
