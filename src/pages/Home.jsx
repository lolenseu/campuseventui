import { useNavigate } from 'react-router-dom'
import { useEvents } from '../context/EventContext'

const Home = () => {
  const navigate = useNavigate()
  const { state } = useEvents()
  
  // Get upcoming events (limit to 4 for display)
  const upcomingEvents = state.events
    .filter(event => event.status === 'upcoming')
    .slice(0, 4)

  const features = [
    { icon: "🎯", title: "Event Management", description: "Create, update, and manage all campus events in one place" },
    { icon: "📊", title: "Real-time Dashboard", description: "View statistics and track event participation" },
    { icon: "🔍", title: "Smart Search", description: "Find events quickly with our intelligent search" },
    { icon: "⚡", title: "Live Updates", description: "Get real-time notifications about event changes" },
  ]

  return (
    <>
      {/* Hero Section */}
      <div className="hero-section">
        <h1 className="hero-title">🎓 CampusEventUI</h1>
        <p className="hero-subtitle">
          Your Ultimate Platform for Campus Events & Activities
        </p>
        <button 
          className="cta-button"
          onClick={() => navigate('/events')}
        >
          Explore Events Now →
        </button>
      </div>

      {/* Features Section - White Card */}
      <div className="card">
        <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: '#16213e' }}>
          ✨ Why Choose CampusEventUI?
        </h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming Events Section - White Card */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <h2 style={{ color: '#16213e' }}>📅 Upcoming Events</h2>
          <button 
            className="btn btn-outline"
            onClick={() => navigate('/events')}
          >
            View All Events →
          </button>
        </div>
        
        {upcomingEvents.length > 0 ? (
          <div className="events-grid">
            {upcomingEvents.map(event => (
              <div key={event.id} className="event-card" onClick={() => navigate(`/events/${event.id}`)}>
                <h3 className="event-title">{event.title}</h3>
                <span className={`event-status status-${event.status}`}>
                  {event.status.toUpperCase()}
                </span>
                <p style={{ marginTop: '0.5rem', color: '#666', fontSize: '0.9rem' }}>
                  Click to view details →
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p style={{ textAlign: 'center', color: '#666', padding: '2rem' }}>
            No upcoming events at the moment. Check back soon!
          </p>
        )}
      </div>

      {/* Quick Stats Section - White Card */}
      <div className="card">
        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem', color: '#16213e' }}>
          📊 Campus Event Statistics
        </h2>
        <div className="dashboard-stats">
          <div className="stat-card">
            <div className="stat-number">{state.events.length}</div>
            <div className="stat-label">Total Events</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">
              {state.events.filter(e => e.status === 'upcoming').length}
            </div>
            <div className="stat-label">Upcoming Events</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">
              {state.events.filter(e => e.status === 'ongoing').length}
            </div>
            <div className="stat-label">Ongoing Events</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">
              {state.events.filter(e => e.status === 'completed').length}
            </div>
            <div className="stat-label">Completed Events</div>
          </div>
        </div>
      </div>

      {/* Call to Action - White Card */}
      <div className="card" style={{ textAlign: 'center', background: '#f8f9fa' }}>
        <h2 style={{ color: '#16213e', marginBottom: '1rem' }}>Ready to Get Started?</h2>
        <p style={{ color: '#555', marginBottom: '1.5rem' }}>
          Login to access your personalized dashboard and manage events
        </p>
        <button 
          className="btn btn-primary"
          onClick={() => navigate('/login')}
          style={{ padding: '0.75rem 2rem', fontSize: '1rem' }}
        >
          Login Now
        </button>
      </div>
    </>
  )
}

export default Home