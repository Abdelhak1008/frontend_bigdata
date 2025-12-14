import React, { useState } from "react";
import { postPredict } from "../api/prediction";

interface FormState {
  machineId: string;
  temperature: number | string;
  humidity: number | string;
  vibrations: number | string;
  pressure: number | string;
  runtimeHours: number | string;
  machine_status: string;
}

interface PredictionResult {
  prediction: number;
  model_version: string;
}

export default function Predict() {
  const [form, setForm] = useState<FormState>({
    machineId: "",
    temperature: "",
    humidity: "",
    vibrations: "",
    pressure: "",
    runtimeHours: "",
    machine_status: "",
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  function onChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      // Build features array (always numeric)
      const features = [
        Number(form.temperature),
        Number(form.humidity),
        Number(form.vibrations),
        form.pressure === "" ? 0 : Number(form.pressure),
        form.runtimeHours === "" ? 0 : Number(form.runtimeHours),
        form.machine_status === "" ? 0 : Number(form.machine_status),
      ];

      const payload = {
        machine_id: form.machineId,
        features,
      };

      const res = await postPredict(payload);
      setResult(res);
    } catch (err: any) {
      setError(err.message || "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  const isMaintenance = result && result.prediction === 1;

  return (
    <div style={{ maxWidth: 700, margin: '0 auto' }}>
      <div style={{marginBottom:'2.5rem',textAlign:'center'}}>
        <h2 style={{marginBottom:'0.75rem',fontSize:'2rem'}}>🔮 Maintenance Prediction</h2>
        <p style={{ color: "var(--color-text-light)", fontSize:'1.0625rem' }}>
          Enter machine parameters to get an AI-powered maintenance prediction
        </p>
      </div>

      <form onSubmit={handleSubmit} className="card" style={{boxShadow:'var(--shadow-md)'}}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="machineId">Machine ID</label>
            <input
              id="machineId"
              name="machineId"
              value={form.machineId}
              onChange={onChange}
              placeholder="e.g., MACH-001"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="temperature">Temperature (°C)</label>
            <input
              id="temperature"
              name="temperature"
              type="number"
              step="0.1"
              value={form.temperature}
              onChange={onChange}
              placeholder="0"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="humidity">Humidity (%)</label>
            <input
              id="humidity"
              name="humidity"
              type="number"
              step="0.1"
              value={form.humidity}
              onChange={onChange}
              placeholder="0"
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="vibrations">Vibrations (Hz)</label>
            <input
              id="vibrations"
              name="vibrations"
              type="number"
              step="0.1"
              value={form.vibrations}
              onChange={onChange}
              placeholder="0"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="pressure">Pressure (bar)</label>
            <input
              id="pressure"
              name="pressure"
              type="number"
              step="0.1"
              value={form.pressure}
              onChange={onChange}
              placeholder="0"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="runtimeHours">Runtime Hours</label>
            <input
              id="runtimeHours"
              name="runtimeHours"
              type="number"
              step="0.1"
              value={form.runtimeHours}
              onChange={onChange}
              placeholder="0"
            />
          </div>

          <div className="form-group">
            <label htmlFor="machine_status">Machine Status</label>
            <input
              id="machine_status"
              name="machine_status"
              type="number"
              step="0.1"
              value={form.machine_status}
              onChange={onChange}
              placeholder="0"
            />
          </div>
        </div>

        <button type="submit" disabled={loading} style={{ width: "100%", marginTop: "0.5rem" }}>
          {loading && <span className="spinner" style={{ marginRight: "0.5rem" }}></span>}
          {loading ? "Predicting..." : "Submit Prediction"}
        </button>
      </form>

      {error && (
        <div className="alert error animate-in">
          <strong>Error:</strong> {error}
        </div>
      )}

      {result && (
        <div className="card animate-in" style={{ 
          marginTop: "2rem", 
          borderLeft: `5px solid ${isMaintenance ? "var(--color-danger)" : "var(--color-success)"}`,
          background: isMaintenance 
            ? 'linear-gradient(135deg, #ffffff 0%, #fef2f2 100%)' 
            : 'linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%)',
          boxShadow: 'var(--shadow-lg)'
        }}>
          <h3 style={{ marginBottom: "1.5rem", fontSize:'1.5rem', display:'flex', alignItems:'center', gap:'0.5rem' }}>
            {isMaintenance ? '⚠️' : '✓'} Prediction Result
          </h3>
          
          <div style={{ 
            marginBottom: "1.5rem", 
            padding:'1.25rem',
            background: isMaintenance ? 'rgba(239, 68, 68, 0.08)' : 'rgba(16, 185, 129, 0.08)',
            borderRadius:'8px',
            border: `2px solid ${isMaintenance ? 'var(--color-danger-light)' : 'var(--color-success-light)'}`
          }}>
            <div style={{fontSize:'0.875rem',fontWeight:600,color:'var(--color-text-light)',marginBottom:'0.5rem',textTransform:'uppercase',letterSpacing:'0.05em'}}>
              Status
            </div>
            <span className={isMaintenance ? "status-maintenance" : "status-ok"} style={{fontSize:'1.25rem'}}>
              {isMaintenance ? "⚠️ MAINTENANCE REQUIRED" : "✓ NO MAINTENANCE NEEDED"}
            </span>
          </div>

          <div style={{display:'grid',gap:'1rem',gridTemplateColumns:'1fr 1fr'}}>
            {result.model_version && (
              <div style={{ padding:'1rem',background:'var(--color-bg)',borderRadius:'8px' }}>
                <div style={{fontSize:'0.75rem',fontWeight:600,color:'var(--color-text-light)',marginBottom:'0.25rem',textTransform:'uppercase'}}>
                  Model Version
                </div>
                <div style={{fontWeight:600,color:'var(--color-text)'}}>
                  {result.model_version}
                </div>
              </div>
            )}

            <div style={{ padding:'1rem',background:'var(--color-bg)',borderRadius:'8px' }}>
              <div style={{fontSize:'0.75rem',fontWeight:600,color:'var(--color-text-light)',marginBottom:'0.25rem',textTransform:'uppercase'}}>
                Prediction Time
              </div>
              <div style={{fontWeight:600,color:'var(--color-text)',fontSize:'0.875rem'}}>
                {new Date().toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
