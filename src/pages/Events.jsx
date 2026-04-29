import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useEvents } from '../context/EventContext'

const Events = () => {
  const [apiEvents, setApiEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [lastUpdated, setLastUpdated] = useState(new Date())
  const [newEventTitle, setNewEventTitle] = useState('')
  
  const { state, dispatch } = useEvents()

  // Fetch API Data with Real-time behavior (auto-refresh every 30 seconds)
  useEffect(() => {
    fetchEvents()
    
    const interval = setInterval(() => {
      fetchEvents()
    }, 30000)
    
    return () => clearInterval(interval)
  }, [])

  const fetchEvents = async () => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts')
      if (!response.ok) throw new Error('Failed to fetch events')
      const data = await response.json()
      setApiEvents(data.slice(0, 12))
      setLastUpdated(new Date())
      setLoading(false)
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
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
    if (window.confirm('Delete this event?')) {
      dispatch({ type: 'DELETE_EVENT', payload: id })
    }
  }

  const handleToggleStatus = (id) => {
    dispatch({ type: 'TOGGLE_STATUS', payload: id })
  }

  // Filter events based on search
  const filteredEvents = apiEvents.filter(event =>
    event.title.toLowerCase().includes(search.toLowerCase())
  )

  if (loading) {
    return (
      <div className="card" style={{ textAlign: 'center' }}>
        <div className="loader"></div>
        <p>Loading amazing events...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="card" style={{ textAlign: 'center' }}>
        <h3 style={{ color: '#e94560' }}>⚠️ Error Loading Events</h3>
        <p>{error}</p>
        <button onClick={fetchEvents} className="btn btn-primary" style={{ marginTop: '1rem' }}>
          Try Again
        </button>
      </div>
    )
  }

  return (
    <div>
      {/* Header with last updated */}
      <div className="page-header">
        <h2>📅 Campus Events</h2>
        <p style={{ fontSize: '0.8rem', color: '#666', background: '#f0f0f0', padding: '0.25rem 0.75rem', borderRadius: '20px' }}>
          Last updated: {lastUpdated.toLocaleTimeString()}
        </p>
      </div>

      {/* Search Feature - White Card */}
      <div className="card">
        <div className="search-box">
          <input
            type="text"
            placeholder="🔍 Search events by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ marginBottom: 0 }}
          />
        </div>
      </div>

      {/* Local Events from State Management - White Card */}
      <div className="card">
        <h3 style={{ marginBottom: '1rem', color: '#16213e' }}>🎯 My Managed Events</h3>
        
        {/* Add Event Form */}
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
          <input
            type="text"
            placeholder="New event title..."
            value={newEventTitle}
            onChange={(e) => setNewEventTitle(e.target.value)}
            style={{ flex: 1, minWidth: '200px' }}
            onKeyPress={(e) => e.key === 'Enter' && handleAddEvent()}
          />
          <button onClick={handleAddEvent} className="btn btn-primary">
            + Add Event
          </button>
        </div>

        {/* Display Managed Events */}
        {state.events.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#666', padding: '1rem' }}>
            No events yet. Add your first event above!
          </p>
        ) : (
          <div className="events-grid">
            {state.events.map(event => (
              <div key={event.id} className="event-card" style={{ cursor: 'default' }}>
                <h4 className="event-title">{event.title}</h4>
                <span className={`event-status status-${event.status}`}>
                  {event.status}
                </span>
                <div style={{ marginTop: '0.75rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <button 
                    onClick={() => handleToggleStatus(event.id)}
                    className="btn btn-success"
                    style={{ fontSize: '0.75rem' }}
                  >
                    Toggle Status
                  </button>
                  <button 
                    onClick={() => handleDeleteEvent(event.id)}
                    className="btn btn-danger"
                    style={{ fontSize: '0.75rem' }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* API Events - White Card */}
      <div className="card">
        <h3 style={{ marginBottom: '1rem', color: '#16213e' }}>🌐 Events from API</h3>
        <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '1rem' }}>
          Showing {filteredEvents.length} of {apiEvents.length} events
        </p>
        <div className="events-grid">
          {filteredEvents.map(event => (
            <Link to={`/events/${event.id}`} key={event.id} style={{ textDecoration: 'none' }}>
              <div className="event-card">
                <h4 className="event-title">{event.title}</h4>
                <p style={{ color: '#666', fontSize: '0.85rem', marginTop: '0.5rem' }}>
                  {event.body.substring(0, 80)}...
                </p>
                <small style={{ color: '#0f3460', marginTop: '0.5rem', display: 'inline-block', fontWeight: '500' }}>
                  Click for details →
                </small>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Events