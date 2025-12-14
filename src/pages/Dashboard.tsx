import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getPredictions } from '../api/prediction'

interface DashboardStats {
  totalPredictions: number
  maintenanceRequired: number
  maintenancePercentage: number
}

export default function Dashboard(){
  const [stats, setStats] = useState<DashboardStats>({
    totalPredictions: 0,
    maintenanceRequired: 0,
    maintenancePercentage: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  async function fetchStats() {
    try {
      const data = await getPredictions()
      const total = data.length
      const maintenance = data.filter((p) => p.prediction === 1).length
      const percentage = total > 0 ? ((maintenance / total) * 100).toFixed(1) : 0

      setStats({
        totalPredictions: total,
        maintenanceRequired: maintenance,
        maintenancePercentage: Number(percentage),
      })
    } catch (err) {
      console.error('Failed to fetch stats:', err)
    } finally {
      setLoading(false)
    }
  }

  const StatCard = ({ title, value, description, color, icon }: any) => (
    <div className="card" style={{
      borderTop: `5px solid ${color}`,
      textAlign: 'center',
      padding: '2.5rem 2rem',
      background: `linear-gradient(135deg, #ffffff 0%, ${color}08 100%)`,
      position:'relative',
      overflow:'hidden'
    }}>
      <div style={{
        position:'absolute',
        top:'-20px',
        right:'-20px',
        fontSize:'5rem',
        opacity:0.1
      }}>
        {icon}
      </div>
      <h3 style={{ color: 'var(--color-text-light)', marginBottom: '1rem', fontSize: '0.8125rem', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight:700 }}>
        {title}
      </h3>
      <div style={{ fontSize: '3rem', fontWeight: '800', color, marginBottom: '0.75rem', lineHeight:1 }}>
        {value}
      </div>
      <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9375rem', fontWeight:500 }}>
        {description}
      </p>
    </div>
  )

  return (
    <div>
      <div style={{marginBottom:'3rem',textAlign:'center'}}>
        <h2 style={{fontSize:'2.25rem',marginBottom:'0.75rem'}}>📊 Dashboard</h2>
        <p style={{ color: 'var(--color-text-light)', fontSize:'1.125rem' }}>
          Overview of machine maintenance predictions
        </p>
      </div>

      {/* Quick Stats */}
      <div className="fade-in" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
        <StatCard
          title="Total Predictions"
          value={loading ? '—' : stats.totalPredictions}
          description={loading ? 'Loading...' : 'predictions analyzed'}
          color="var(--color-primary)"
          icon="📈"
        />
        <StatCard
          title="Maintenance Required"
          value={loading ? '—' : stats.maintenanceRequired}
          description={loading ? 'Loading...' : 'machines needing service'}
          color="var(--color-danger)"
          icon="⚠️"
        />
        <StatCard
          title="Risk Rate"
          value={loading ? '—' : `${stats.maintenancePercentage}%`}
          description={loading ? 'Loading...' : 'of machines at risk'}
          color="var(--color-warning)"
          icon="📊"
        />
      </div>

      {/* Action Buttons */}
      <div className="animate-in" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginTop:'2rem' }}>
        <Link to="/predict" style={{ textDecoration: 'none' }}>
          <button style={{ width: '100%', padding: '1.75rem 2rem', fontSize: '1.125rem', textAlign: 'center', display:'flex', alignItems:'center', justifyContent:'center', gap:'0.75rem' }}>
            <span style={{fontSize:'1.5rem'}}>🔮</span>
            <span>New Prediction</span>
          </button>
        </Link>
        <Link to="/history" style={{ textDecoration: 'none' }}>
          <button className="secondary" style={{ width: '100%', padding: '1.75rem 2rem', fontSize: '1.125rem', textAlign: 'center', display:'flex', alignItems:'center', justifyContent:'center', gap:'0.75rem' }}>
            <span style={{fontSize:'1.5rem'}}>📜</span>
            <span>View History</span>
          </button>
        </Link>
      </div>
    </div>
  )
}
