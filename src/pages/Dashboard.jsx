import { useEvents } from '../context/EventContext'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Dashboard = () => {
  const { state, dispatch } = useEvents()
  const navigate = useNavigate()
  const [apiCount, setApiCount] = useState(0)
  const [userEmail, setUserEmail] = useState('')
  const [newEventTitle, setNewEventTitle] = useState('')

  useEffect(() => {
    // Fetch additional stats for dashboard
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(res => res.json())
      .then(data => setApiCount(data.length))
      .catch(err => console.error(err))
    
    // Get logged in user email
    const email = localStorage.getItem('userEmail')
    if (email) setUserEmail(email)
  }, [])

  const stats = {
    totalManagedEvents: state.events.length,
    upcomingEvents: state.events.filter(e => e.status === 'upcoming').length,
    completedEvents: state.events.filter(e => e.status === 'completed').length,
    ongoingEvents: state.events.filter(e => e.status === 'ongoing').length,
    apiEventsTotal: apiCount
  }

  const handleAddEvent = () => {
    if (newEventTitle.trim()) {
      dispatch({
        type: 'ADD_EVENT',
        payload: {
          id: Date.now(),
          title: newEventTitle,
          status: 'upcoming'
        }
      })
      setNewEventTitle('')
    }
  }

  const handleDeleteEvent = (id) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      dispatch({ type: 'DELETE_EVENT', payload: id })
    }
  }

  const handleToggleStatus = (id) => {
    dispatch({ type: 'TOGGLE_STATUS', payload: id })
  }

  return (
    <div>
      {/* Welcome Header - White Card */}
      <div className="card" style={{ textAlign: 'center', background: 'linear-gradient(135deg, #0f3460 0%, #16213e 100%)', color: 'white' }}>
        <h1>📊 Welcome to Your Dashboard</h1>
        <p>Logged in as: <strong>{userEmail || 'Student User'}</strong></p>
        <p style={{ marginTop: '0.5rem' }}>This is a protected page - only visible when logged in!</p>
      </div>

      {/* Statistics Cards */}
      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-number">{stats.totalManagedEvents}</div>
          <div className="stat-label">Total Managed Events</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{stats.upcomingEvents}</div>
          <div className="stat-label">Upcoming Events</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{stats.ongoingEvents}</div>
          <div className="stat-label">Ongoing Events</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{stats.completedEvents}</div>
          <div className="stat-label">Completed Events</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{stats.apiEventsTotal}</div>
          <div className="stat-label">Total API Events</div>
        </div>
      </div>

      {/* Add New Event Section - White Card */}
      <div className="card">
        <h3 style={{ marginBottom: '1rem', color: '#16213e' }}>➕ Add New Event</h3>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <input
            type="text"
            placeholder="Enter event title..."
            value={newEventTitle}
            onChange={(e) => setNewEventTitle(e.target.value)}
            style={{ flex: 1, minWidth: '200px' }}
            onKeyPress={(e) => e.key === 'Enter' && handleAddEvent()}
          />
          <button onClick={handleAddEvent} className="btn btn-primary">
            Add Event
          </button>
        </div>
      </div>

      {/* Manage Events Section - White Card */}
      <div className="card">
        <h3 style={{ marginBottom: '1rem', color: '#16213e' }}>📋 Manage Your Events</h3>
        {state.events.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#666', padding: '2rem' }}>
            No events yet. Add your first event above!
          </p>
        ) : (
          <div className="events-grid">
            {state.events.map(event => (
              <div key={event.id} className="event-card" style={{ cursor: 'default' }}>
                <h4 className="event-title">{event.title}</h4>
                <div style={{ marginTop: '0.5rem' }}>
                  <span className={`event-status status-${event.status}`}>
                    {event.status.toUpperCase()}
                  </span>
                </div>
                <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <button 
                    onClick={() => handleToggleStatus(event.id)}
                    className="btn btn-success"
                    style={{ fontSize: '0.8rem' }}
                  >
                    Toggle Status
                  </button>
                  <button 
                    onClick={() => handleDeleteEvent(event.id)}
                    className="btn btn-danger"
                    style={{ fontSize: '0.8rem' }}
                  >
                    Delete
                  </button>
                  <button 
                    onClick={() => navigate(`/events/${event.id}`)}
                    className="btn btn-outline"
                    style={{ fontSize: '0.8rem' }}
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions - White Card */}
      <div className="card">
        <h3 style={{ marginBottom: '1rem', color: '#16213e' }}>🎯 Quick Actions</h3>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <button onClick={() => navigate('/events')} className="btn btn-primary">
            Browse All Events
          </button>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="btn btn-outline">
            Scroll to Top ↑
          </button>
        </div>
      </div>
    </div>
  )
}

export default Dashboard