import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    
    if (email && password) {
      localStorage.setItem('loggedIn', 'true')
      localStorage.setItem('userEmail', email)
      navigate('/dashboard')
    } else {
      setError('Please enter both email and password')
    }
  }

  return (
    <div style={{ maxWidth: '450px', margin: '0 auto' }}>
      <div className="card">
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div style={{ fontSize: '3rem' }}>🔐</div>
          <h2 style={{ color: '#16213e', marginTop: '0.5rem' }}>Welcome Back!</h2>
          <p style={{ color: '#666', fontSize: '0.9rem' }}>Login to access your dashboard</p>
        </div>
        
        {error && (
          <div style={{ background: '#f8d7da', color: '#e94560', padding: '0.75rem', borderRadius: '8px', marginBottom: '1rem', textAlign: 'center' }}>
            {error}
          </div>
        )}
        
        <form onSubmit={handleLogin}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.25rem', color: '#16213e', fontWeight: '500' }}>Email Address</label>
            <input
              type="email"
              placeholder="student@campus.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          <div style={{ marginTop: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.25rem', color: '#16213e', fontWeight: '500' }}>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1.5rem', padding: '0.75rem' }}>
            Login to Dashboard
          </button>
        </form>
        
        <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid #e0e0e0', textAlign: 'center' }}>
          <p style={{ fontSize: '0.8rem', color: '#888' }}>
            Demo: Enter any email and password to login
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login