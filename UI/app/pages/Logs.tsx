import { FileText, Trash2, Download } from "lucide-react";
import { useApp } from "../context/AppContext";

const levelColors: Record<string, string> = {
  INFO: "#2196F3",
  WARN: "#FF9800",
  ERROR: "#F44336",
};

const levelBg: Record<string, string> = {
  INFO: "#2196F311",
  WARN: "#FF980011",
  ERROR: "#F4433611",
};

function pad(n: number) { return String(n).padStart(2, "0"); }

function formatTime(d: Date) {
  return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

function formatDate(d: Date) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export default function Logs() {
  const { logs } = useApp();

  const handleDownload = () => {
    const text = logs.map(l => `[${formatDate(l.timestamp)} ${formatTime(l.timestamp)}] [${l.level}] ${l.message}`).join("\n");
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "smartpump-logs.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <FileText size={22} color="#00C853" />
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 700, color: "#fff" }}>System Logs</h1>
            <p style={{ fontSize: 13, color: "#666" }}>{logs.length} entries</p>
          </div>
        </div>
        <button
          onClick={handleDownload}
          style={{
            height: 40, paddingInline: 16, borderRadius: 8, border: "1px solid #333",
            background: "#242424", color: "#ccc", fontSize: 13,
            display: "flex", alignItems: "center", gap: 6, cursor: "pointer",
          }}
        >
          <Download size={14} />
          Export
        </button>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 mb-4">
        {["INFO", "WARN", "ERROR"].map(level => (
          <div key={level} className="flex items-center gap-2">
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: levelColors[level] }} />
            <span style={{ fontSize: 12, color: "#666" }}>{level}</span>
          </div>
        ))}
      </div>

      <div style={{ background: "#1E1E1E", borderRadius: 12, border: "1px solid #2a2a2a", overflow: "hidden" }}>
        {logs.length === 0 ? (
          <div style={{ padding: 40, textAlign: "center", color: "#555" }}>
            <FileText size={32} style={{ marginBottom: 12, opacity: 0.3 }} />
            <p>No log entries yet</p>
          </div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid #2a2a2a" }}>
                  {["Time", "Level", "Message"].map(h => (
                    <th key={h} style={{ padding: "10px 16px", textAlign: "left", fontSize: 12, color: "#555", fontWeight: 600 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {logs.map(log => (
                  <tr key={log.id} style={{ borderBottom: "1px solid #2a2a2a" }}>
                    <td style={{ padding: "10px 16px", fontSize: 12, color: "#666", whiteSpace: "nowrap", fontFamily: "monospace" }}>
                      <div>{formatDate(log.timestamp)}</div>
                      <div>{formatTime(log.timestamp)}</div>
                    </td>
                    <td style={{ padding: "10px 16px" }}>
                      <span style={{
                        display: "inline-block", padding: "2px 8px", borderRadius: 4,
                        background: levelBg[log.level],
                        color: levelColors[log.level],
                        fontSize: 11, fontWeight: 700, fontFamily: "monospace",
                      }}>
                        {log.level}
                      </span>
                    </td>
                    <td style={{ padding: "10px 16px", fontSize: 13, color: "#ccc" }}>{log.message}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
