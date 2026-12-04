import { useState } from "react";
import { Activity, Search, ShieldAlert } from "lucide-react";

const sampleLogs = [
  { id: "LOG-1048", source: "api.moneta.local", event: "Response time exceeded baseline", severity: "High", time: "2 minutes ago" },
  { id: "LOG-1047", source: "192.168.1.20", event: "Unusual outbound traffic detected", severity: "Medium", time: "12 minutes ago" },
  { id: "LOG-1046", source: "192.168.1.50", event: "Repeated connection timeout", severity: "High", time: "25 minutes ago" },
  { id: "LOG-1045", source: "dns.moneta.local", event: "DNS lookup duration returned to normal", severity: "Low", time: "43 minutes ago" },
];

function LogDetection() {
  const [search, setSearch] = useState("");
  const [severityFilter, setSeverityFilter] = useState("All");

  const filteredLogs = sampleLogs.filter((log) => {
    const query = search.toLowerCase();
    const matchesSearch = `${log.id} ${log.source} ${log.event}`.toLowerCase().includes(query);
    const matchesSeverity = severityFilter === "All" || log.severity === severityFilter;
    return matchesSearch && matchesSeverity;
  });

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <div className="eyebrow">MONITORING / LOG ANALYSIS</div>
          <h1>Log Detection</h1>
          <p>Review detected events from monitored network endpoints.</p>
        </div>
        <span className="ai-engine-status">
          <span></span>
          DETECTION ACTIVE
        </span>
      </div>

      <section className="dashboard-panel log-page-panel">
        <div className="panel-header">
          <div>
            <h2>Recent Detected Events</h2>
            <p>Sample events for the current monitoring session.</p>
          </div>
          <span className="panel-tag">LOG STREAM</span>
        </div>

        <div className="target-toolbar">
          <label className="target-search">
            <Search size={16} />
            <input
              type="search"
              placeholder="Search ID, source, or event..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
          <div className="target-filters">
            {["All", "High", "Medium", "Low"].map((item) => (
              <button key={item} className={severityFilter === item ? "active" : ""} onClick={() => setSeverityFilter(item)}>
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="log-list">
          {filteredLogs.map((log) => (
            <article className="log-item" key={log.id}>
              <div className="log-item-icon">
                {log.severity === "High" ? <ShieldAlert size={18} /> : <Activity size={18} />}
              </div>
              <div className="log-item-content">
                <div className="log-item-heading">
                  <span className="anomaly-id">{log.id}</span>
                  <span className={`severity-badge ${log.severity.toLowerCase()}`}>{log.severity}</span>
                </div>
                <h3>{log.event}</h3>
                <div className="log-item-meta">
                  <span>{log.source}</span>
                  <span>{log.time}</span>
                </div>
              </div>
            </article>
          ))}
          {filteredLogs.length === 0 && <div className="empty-table">No detected logs found.</div>}
        </div>
      </section>
    </div>
  );
}

export default LogDetection;