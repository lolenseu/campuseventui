import { useParams, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'

const EventDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [event, setEvent] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Event not found')
        return res.json()
      })
      .then(data => {
        setEvent(data)
        setLoading(false)
      })
      .catch(err => {
        console.error(err)
        setLoading(false)
      })
  }, [id])

  if (loading) {
    return (
      <div className="card" style={{ textAlign: 'center' }}>
        <div className="loader"></div>
        <p>Loading event details...</p>
      </div>
    )
  }

  if (!event) {
    return (
      <div className="card" style={{ textAlign: 'center' }}>
        <h2 style={{ color: '#e94560' }}>❌ Event Not Found</h2>
        <button onClick={() => navigate('/events')} className="btn btn-primary" style={{ marginTop: '1rem' }}>
          Back to Events
        </button>
      </div>
    )
  }

  return (
    <div className="card">
      <button onClick={() => navigate('/events')} className="btn btn-outline" style={{ marginBottom: '1.5rem' }}>
        ← Back to Events
      </button>
      
      <h1 style={{ color: '#0f3460', marginBottom: '1rem', fontSize: '2rem' }}>{event.title}</h1>
      
      <div style={{ background: '#f8f9fa', padding: '1.5rem', borderRadius: '10px', marginTop: '1rem' }}>
        <p style={{ marginBottom: '0.75rem' }}>
          <strong>📌 Event ID:</strong> {event.id}
        </p>
        <p style={{ marginBottom: '0.75rem' }}>
          <strong>📝 Title:</strong> {event.title}
        </p>
        <p style={{ marginBottom: '0.75rem' }}>
          <strong>📖 Description:</strong>
        </p>
        <p style={{ lineHeight: '1.6', marginTop: '0.5rem', color: '#555' }}>
          {event.body}
        </p>
      </div>
      
      <div style={{ marginTop: '1.5rem', padding: '1rem', background: '#d4edda', borderRadius: '10px' }}>
        <p style={{ marginBottom: '0.5rem', color: '#155724' }}>✅ <strong>Event Details:</strong></p>
        <p style={{ color: '#155724' }}>📍 Location: Campus Main Auditorium</p>
        <p style={{ color: '#155724' }}>⏰ Time: 10:00 AM - 4:00 PM</p>
        <p style={{ color: '#155724' }}>🎟️ Free registration for all students</p>
      </div>

      <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <button onClick={() => navigate('/events')} className="btn btn-primary">
          Browse More Events
        </button>
        <button onClick={() => window.print()} className="btn btn-outline">
          📄 Print Details
        </button>
      </div>
    </div>
  )
}

export default EventDetails