import { useState, useEffect } from "react";
import { BrainCircuit, Search, Activity, AlertTriangle, ShieldCheck, Clock, ArrowUpRight, Zap, X, Trash2 } from "lucide-react";

const initialAnomalies = [
  {
    id: "ANM-2048",
    title: "Unusual Response Time",
    target: "api.moneta.local",
    description: "Response time increased significantly above the normal baseline.",
    severity: "High",
    time: "2 minutes ago",
    value: "485 ms",
    category: "Latency",
  },
  {
    id: "ANM-2047",
    title: "Abnormal Traffic Pattern",
    target: "192.168.1.20",
    description: "Unusual traffic volume detected during a low-activity period.",
    severity: "Medium",
    time: "12 minutes ago",
    value: "+68%",
    category: "Traffic",
  },
  {
    id: "ANM-2046",
    title: "Packet Loss Detected",
    target: "192.168.1.50",
    description: "Packet loss exceeded the configured network threshold.",
    severity: "High",
    time: "25 minutes ago",
    value: "18.5%",
    category: "Connectivity",
  },
  {
    id: "ANM-2045",
    title: "Minor Latency Variation",
    target: "dns.moneta.local",
    description: "Small latency variation detected compared to historical behavior.",
    severity: "Low",
    time: "43 minutes ago",
    value: "+12 ms",
    category: "Latency",
  },
  {
    id: "ANM-2044",
    title: "Connection Instability",
    target: "auth.moneta.local",
    description: "Intermittent connection failures detected across recent probes.",
    severity: "Medium",
    time: "1 hour ago",
    value: "7 failures",
    category: "Connectivity",
  },
];

function AIAnomalies() {
  const [anomalies, setAnomalies] = useState(initialAnomalies);
  const [search, setSearch] = useState("");
  const [severityFilter, setSeverityFilter] = useState("All");
  const [selectedAnomaly, setSelectedAnomaly] = useState(null);

  const filteredAnomalies = anomalies.filter((anomaly) => {
    const searchText = search.toLowerCase();

    const matchesSearch = anomaly.title.toLowerCase().includes(searchText) || anomaly.target.toLowerCase().includes(searchText) || anomaly.id.toLowerCase().includes(searchText);

    const matchesSeverity = severityFilter === "All" || anomaly.severity === severityFilter;

    return matchesSearch && matchesSeverity;
  });

  const highCount = anomalies.filter((item) => item.severity === "High").length;

  const mediumCount = anomalies.filter((item) => item.severity === "Medium").length;

  const confidenceValues = anomalies.map((item) => item.confidence).filter((value) => Number.isFinite(value));
  const averageConfidence = confidenceValues.length > 0 ? (confidenceValues.reduce((total, value) => total + value, 0) / confidenceValues.length).toFixed(1) : "—";

  const openDetail = (anomaly) => {
    setSelectedAnomaly(anomaly);
  };

  const closeDetail = () => {
    setSelectedAnomaly(null);
  };

  const handleDelete = () => {
    const confirmed = window.confirm(`Apakah Anda yakin ingin menghapus anomali "${selectedAnomaly.title}"?`);

    if (!confirmed) return;

    setAnomalies((previous) => previous.filter((item) => item.id !== selectedAnomaly.id));

    closeDetail();
  };

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeDetail();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <div className="eyebrow">INTELLIGENCE / DETECTION</div>
          <h1>AI Anomalies</h1>
          <p>AI-powered detection of unusual network behavior.</p>
        </div>

        <span className="ai-engine-status">
          <span></span>
          AI ENGINE ACTIVE
        </span>
      </div>

      <div className="target-summary-grid">
        <div className="target-summary-card">
          <div className="target-summary-icon purple">
            <BrainCircuit size={19} />
          </div>
          <div>
            <p>Total Detections</p>
            <h2>{anomalies.length}</h2>
          </div>
        </div>

        <div className="target-summary-card">
          <div className="target-summary-icon red">
            <AlertTriangle size={19} />
          </div>
          <div>
            <p>High Severity</p>
            <h2>{highCount}</h2>
          </div>
        </div>

        <div className="target-summary-card">
          <div className="target-summary-icon orange">
            <Activity size={19} />
          </div>
          <div>
            <p>Medium Severity</p>
            <h2>{mediumCount}</h2>
          </div>
        </div>

        <div className="target-summary-card">
          <div className="target-summary-icon green">
            <ShieldCheck size={19} />
          </div>
          <div>
            <p>AI Confidence</p>
            <h2>
              {averageConfidence}
              {averageConfidence === "—" ? "" : "%"}
            </h2>
          </div>
        </div>
      </div>

      <section className="dashboard-panel anomaly-page-panel">
        <div className="panel-header">
          <div>
            <h2>Detection Stream</h2>
            <p>Recently detected network anomalies.</p>
          </div>
          <span className="panel-tag">AI MONITORING</span>
        </div>

        <div className="target-toolbar">
          <div className="target-search">
            <Search size={16} />
            <input type="text" placeholder="Search anomaly, target, or ID..." value={search} onChange={(event) => setSearch(event.target.value)} />
          </div>

          <div className="target-filters">
            {["All", "High", "Medium", "Low"].map((item) => (
              <button key={item} className={severityFilter === item ? "active" : ""} onClick={() => setSeverityFilter(item)}>
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="anomaly-page-list">
          {filteredAnomalies.map((anomaly) => (
            <article className="anomaly-page-item" key={anomaly.id}>
              <div className={`anomaly-page-icon ${anomaly.severity.toLowerCase()}`}>
                <BrainCircuit size={20} />
              </div>

              <div className="anomaly-page-content">
                <div className="anomaly-page-top">
                  <div>
                    <span className="anomaly-id">{anomaly.id}</span>
                    <h3>{anomaly.title}</h3>
                  </div>

                  <span className={`severity-badge ${anomaly.severity.toLowerCase()}`}>{anomaly.severity}</span>
                </div>

                <p>{anomaly.description}</p>

                <div className="anomaly-page-meta">
                  <span>
                    <Activity size={13} />
                    {anomaly.target}
                  </span>

                  <span>
                    <Clock size={13} />
                    {anomaly.time}
                  </span>

                  <span className="anomaly-category">{anomaly.category}</span>
                </div>
              </div>

              <button className="table-action" title="View anomaly details" onClick={() => openDetail(anomaly)}>
                <ArrowUpRight size={17} />
              </button>
            </article>
          ))}

          {filteredAnomalies.length === 0 && <div className="empty-table">No anomalies found.</div>}
        </div>

        <div className="ai-insight">
          <Zap size={17} />
          <div>
            <strong>AI Detection Insight</strong>
            <p>Detection results shown here are sample data. Connect the detection service to display live AI analysis.</p>
          </div>
        </div>
      </section>

      {selectedAnomaly && (
        <div className="detail-overlay" onClick={closeDetail}>
          <div className="detail-modal" onClick={(event) => event.stopPropagation()}>
            <div className="detail-modal-header">
              <div>
                <h2>Anomaly Details</h2>
                <p>{selectedAnomaly.id}</p>
              </div>

              <button className="detail-close-button" onClick={closeDetail} title="Close">
                <X size={19} />
              </button>
            </div>

            <div className="detail-main-info">
              <div className="detail-large-icon">
                <BrainCircuit size={25} />
              </div>

              <div>
                <h3>{selectedAnomaly.id}</h3>
                <p>{selectedAnomaly.target}</p>
              </div>

              <span className={`severity-badge ${selectedAnomaly.severity.toLowerCase()}`}>{selectedAnomaly.severity}</span>
            </div>

            <div className="detail-grid">
              <div className="detail-grid-item">
                <span>Anomaly ID</span>
                <strong>{selectedAnomaly.id}</strong>
              </div>
              <div className="detail-grid-item">
                <span>Target</span>
                <strong>{selectedAnomaly.target}</strong>
              </div>
              <div className="detail-grid-item">
                <span>Severity</span>
                <strong>{selectedAnomaly.severity}</strong>
              </div>
              <div className="detail-grid-item">
                <span>Category</span>
                <strong>{selectedAnomaly.category}</strong>
              </div>
              <div className="detail-grid-item">
                <span>Confidence</span>
                <strong>{selectedAnomaly.confidence == null ? "—" : `${selectedAnomaly.confidence}%`}</strong>
              </div>
              <div className="detail-grid-item">
                <span>Detected Value</span>
                <strong>{selectedAnomaly.value}</strong>
              </div>
              <div className="detail-grid-item">
                <span>Time</span>
                <strong>{selectedAnomaly.time}</strong>
              </div>
              <div className="detail-grid-item">
                <span>Description</span>
                <strong>{selectedAnomaly.description}</strong>
              </div>
            </div>

            <div className="detail-modal-actions">
              <button className="detail-delete-button" onClick={handleDelete}>
                <Trash2 size={15} />
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AIAnomalies;
