import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Predict from './pages/Predict'
import History from './pages/History'
import Login from './pages/Login'
import MachineDetail from './pages/MachineDetail'

function App() {
  return (
    <BrowserRouter>
      <div style={{minHeight:'100vh',display:'flex',flexDirection:'column'}}>
        <header style={{
          background:'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
          borderBottom:'2px solid var(--color-border)',
          boxShadow:'0 4px 20px rgba(0,0,0,0.08)',
          padding:'1.25rem 2.5rem',
          position:'sticky',
          top:0,
          zIndex:100,
          backdropFilter:'blur(8px)'
        }}>
          <div style={{maxWidth:'1400px',margin:'0 auto',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <h1 style={{margin:0,fontSize:'1.75rem',background:'linear-gradient(135deg, var(--color-primary), var(--color-primary-light))',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',fontWeight:800,letterSpacing:'-0.02em'}}>
              🔧 Machine Maintenance Prediction
            </h1>
            <nav style={{display:'flex',gap:'2.5rem',alignItems:'center'}}>
              <Link to="/dashboard" style={{
                textDecoration:'none',
                color:'var(--color-text-secondary)',
                fontWeight:600,
                transition:'all 0.3s',
                fontSize:'1rem',
                padding:'0.5rem 1rem',
                borderRadius:'8px',
                position:'relative'
              }} onMouseEnter={(e) => {e.currentTarget.style.color = 'var(--color-primary)'; e.currentTarget.style.background = 'rgba(79, 70, 229, 0.08)';}} 
                  onMouseLeave={(e) => {e.currentTarget.style.color = 'var(--color-text-secondary)'; e.currentTarget.style.background = 'transparent';}}>
                📊 Dashboard
              </Link>
              <Link to="/predict" style={{
                textDecoration:'none',
                color:'var(--color-text-secondary)',
                fontWeight:600,
                transition:'all 0.3s',
                fontSize:'1rem',
                padding:'0.5rem 1rem',
                borderRadius:'8px'
              }} onMouseEnter={(e) => {e.currentTarget.style.color = 'var(--color-primary)'; e.currentTarget.style.background = 'rgba(79, 70, 229, 0.08)';}} 
                  onMouseLeave={(e) => {e.currentTarget.style.color = 'var(--color-text-secondary)'; e.currentTarget.style.background = 'transparent';}}>
                🔮 Predict
              </Link>
              <Link to="/history" style={{
                textDecoration:'none',
                color:'var(--color-text-secondary)',
                fontWeight:600,
                transition:'all 0.3s',
                fontSize:'1rem',
                padding:'0.5rem 1rem',
                borderRadius:'8px'
              }} onMouseEnter={(e) => {e.currentTarget.style.color = 'var(--color-primary)'; e.currentTarget.style.background = 'rgba(79, 70, 229, 0.08)';}} 
                  onMouseLeave={(e) => {e.currentTarget.style.color = 'var(--color-text-secondary)'; e.currentTarget.style.background = 'transparent';}}>
                📜 History
              </Link>
            </nav>
          </div>
        </header>

        <main style={{flex:1,padding:'3rem 2.5rem',maxWidth:'1400px',margin:'0 auto',width:'100%'}}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/predict" element={<Predict />} />
            <Route path="/history" element={<History />} />
            <Route path="/login" element={<Login />} />
            <Route path="/machine/:id" element={<MachineDetail />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
