import React, { useState, useEffect } from "react";
import { getPredictions } from "../api/prediction";

interface Prediction {
  machine_id: string;
  features: number[];
  prediction: number;
  model_version: string;
  timestamp?: string;
}

export default function History() {
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filterMachine, setFilterMachine] = useState("");
  const [filterMaintenance, setFilterMaintenance] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"date" | "machine">("date");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  // Fetch predictions on mount
  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    setLoading(true);
    setError(null);
    try {
      const data = await getPredictions();
      setPredictions(data);
    } catch (err: any) {
      setError(err.message || "Failed to fetch predictions");
    } finally {
      setLoading(false);
    }
  }

  // Filter and sort logic
  const filtered = predictions.filter((p) => {
    const machineMatch = !filterMachine || p.machine_id.toLowerCase().includes(filterMachine.toLowerCase());
    const maintenanceMatch =
      filterMaintenance === "all" ||
      (filterMaintenance === "required" && p.prediction === 1) ||
      (filterMaintenance === "ok" && p.prediction === 0);
    return machineMatch && maintenanceMatch;
  });

  const sorted = [...filtered].sort((a, b) => {
    let compareVal = 0;
    if (sortBy === "date") {
      const aDate = new Date(a.timestamp || 0).getTime();
      const bDate = new Date(b.timestamp || 0).getTime();
      compareVal = aDate - bDate;
    } else if (sortBy === "machine") {
      compareVal = (a.machine_id || "").localeCompare(b.machine_id || "");
    }
    return sortOrder === "asc" ? compareVal : -compareVal;
  });

  // Export to CSV
  function exportCSV() {
    if (sorted.length === 0) {
      alert("No data to export");
      return;
    }

    const headers = ["Machine ID", "Temperature", "Humidity", "Vibrations", "Pressure", "Runtime Hours", "Status", "Model"];
    const rows = sorted.map((p) => [
      p.machine_id,
      p.features[0] ?? "",
      p.features[1] ?? "",
      p.features[2] ?? "",
      p.features[3] ?? "",
      p.features[4] ?? "",
      p.prediction === 1 ? "MAINTENANCE REQUIRED" : "OK",
      p.model_version,
    ]);

    const csv = [
      headers.join(","),
      ...rows.map((r) => r.map((v) => (typeof v === "string" && v.includes(",") ? `"${v}"` : v)).join(",")),
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `predictions-${new Date().toISOString().split("T")[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  if (loading) {
    return (
      <div style={{textAlign:'center',padding:'4rem 2rem'}}>
        <div className="spinner" style={{width:'3rem',height:'3rem',borderWidth:'4px',borderColor:'var(--color-border)',borderTopColor:'var(--color-primary)',margin:'0 auto 1.5rem'}}></div>
        <h2 style={{fontSize:'1.5rem',marginBottom:'0.5rem'}}>Loading Predictions...</h2>
        <p style={{ color: "var(--color-text-light)" }}>Fetching your maintenance history</p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "100%" }}>
      <div style={{marginBottom:'3rem',display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:'1rem'}}>
        <div>
          <h2 style={{fontSize:'2.25rem',marginBottom:'0.5rem'}}>📜 Predictions History</h2>
          <p style={{color:'var(--color-text-light)',fontSize:'1.0625rem'}}>
            View and analyze past maintenance predictions
          </p>
        </div>
      </div>

      {error && (
        <div className="alert error animate-in">
          <span style={{fontSize:'1.5rem'}}>⚠️</span>
          <div style={{flex:1}}>
            <strong>Error:</strong> {error}
            <br />
            <button className="secondary" onClick={fetchData} style={{ marginTop: "0.75rem", padding:'0.5rem 1rem' }}>
              🔄 Retry
            </button>
          </div>
        </div>
      )}

      {/* Filters and Controls */}
      <div className="card fade-in" style={{ marginBottom: "2rem", boxShadow:'var(--shadow-md)' }}>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", alignItems: "flex-end" }}>
          <div style={{ flex: "1 1 200px" }}>
            <label htmlFor="filter-machine">Filter by Machine ID</label>
            <input
              id="filter-machine"
              type="text"
              placeholder="e.g., MACH-001"
              value={filterMachine}
              onChange={(e) => setFilterMachine(e.target.value)}
            />
          </div>

          <div style={{ flex: "1 1 150px" }}>
            <label htmlFor="filter-status">Filter by Status</label>
            <select
              id="filter-status"
              value={filterMaintenance}
              onChange={(e) => setFilterMaintenance(e.target.value)}
            >
              <option value="all">All</option>
              <option value="ok">OK</option>
              <option value="required">Maintenance Required</option>
            </select>
          </div>

          <div style={{ flex: "1 1 150px" }}>
            <label htmlFor="sort-by">Sort by</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value as "date" | "machine")}>
              <option value="date">Date</option>
              <option value="machine">Machine ID</option>
            </select>
          </div>

          <div>
            <button
              className="secondary"
              onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
              style={{ padding: "0.75rem 1rem" }}
            >
              {sortOrder === "asc" ? "↑ Asc" : "↓ Desc"}
            </button>
          </div>

          <div>
            <button onClick={exportCSV} style={{ padding: "0.875rem 1.75rem", display:'flex', alignItems:'center', gap:'0.5rem' }}>
              <span>📥</span>
              <span>Export CSV</span>
            </button>
          </div>
        </div>
      </div>

      {/* Results Info */}
      <div style={{ marginBottom: "1.5rem", padding:'1rem 1.5rem', background:'var(--color-bg-secondary)', borderRadius:'var(--border-radius-sm)', display:'flex', justifyContent:'space-between', alignItems:'center', boxShadow:'var(--shadow-sm)' }}>
        <div style={{fontWeight:600, color:'var(--color-text)'}}>
          Showing <span style={{color:'var(--color-primary)',fontSize:'1.125rem'}}>{sorted.length}</span> of <span style={{color:'var(--color-text-secondary)'}}>{predictions.length}</span> predictions
        </div>
        {sorted.length > 0 && (
          <div style={{fontSize:'0.875rem',color:'var(--color-text-light)'}}>
            Last updated: {new Date().toLocaleTimeString()}
          </div>
        )}
      </div>

      {/* Table */}
      {sorted.length === 0 ? (
        <div className="card animate-in" style={{ textAlign: "center", padding: "4rem 2rem", background:'linear-gradient(135deg, #ffffff 0%, var(--color-bg) 100%)' }}>
          <div style={{fontSize:'4rem',marginBottom:'1rem',opacity:0.3}}>📭</div>
          <h3 style={{marginBottom:'0.5rem',color:'var(--color-text)'}}>No predictions found</h3>
          <p style={{ color: "var(--color-text-light)" }}>Try adjusting your filters or create a new prediction</p>
        </div>
      ) : (
        <div className="animate-in" style={{ overflowX: "auto", borderRadius:'var(--border-radius)', boxShadow:'var(--shadow-md)' }}>
          <table className="card" style={{margin:0}}>
            <thead>
              <tr>
                <th>Machine ID</th>
                <th>Temperature (°C)</th>
                <th>Humidity (%)</th>
                <th>Vibrations (Hz)</th>
                <th>Pressure (bar)</th>
                <th>Runtime (hrs)</th>
                <th>Status</th>
                <th>Model</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((p, idx) => (
                <tr key={idx}>
                  <td>{p.machine_id || "—"}</td>
                  <td>{(p.features[0] ?? "—").toFixed(2)}</td>
                  <td>{(p.features[1] ?? "—").toFixed(2)}</td>
                  <td>{(p.features[2] ?? "—").toFixed(2)}</td>
                  <td>{(p.features[3] ?? "—").toFixed(2)}</td>
                  <td>{(p.features[4] ?? "—").toFixed(2)}</td>
                  <td>
                    <span className={p.prediction === 1 ? "status-maintenance" : "status-ok"}>
                      {p.prediction === 1 ? "⚠️ MAINTENANCE" : "✓ OK"}
                    </span>
                  </td>
                  <td>{p.model_version || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
