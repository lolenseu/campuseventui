import { createContext, useReducer, useContext } from 'react'

const EventContext = createContext()

const initialState = {
  events: [
    { id: 1, title: '🎉 Annual Tech Conference 2026', status: 'upcoming' },
    { id: 2, title: '🎵 Campus Music Festival', status: 'ongoing' },
    { id: 3, title: '🏆 Sports Championship', status: 'completed' },
    { id: 4, title: '📚 Career Fair & Networking', status: 'upcoming' },
    { id: 5, title: '🎨 Art Exhibition', status: 'upcoming' },
  ]
}

const eventReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_EVENT':
      return {
        ...state,
        events: [...state.events, action.payload]
      }
    
    case 'DELETE_EVENT':
      return {
        ...state,
        events: state.events.filter(event => event.id !== action.payload)
      }
    
    case 'TOGGLE_STATUS':
      return {
        ...state,
        events: state.events.map(event =>
          event.id === action.payload
            ? {
                ...event,
                status: event.status === 'upcoming' 
                  ? 'ongoing' 
                  : event.status === 'ongoing' 
                    ? 'completed' 
                    : 'upcoming'
              }
            : event
        )
      }
    
    default:
      return state
  }
}

export const EventProvider = ({ children }) => {
  const [state, dispatch] = useReducer(eventReducer, initialState)
  
  return (
    <EventContext.Provider value={{ state, dispatch }}>
      {children}
    </EventContext.Provider>
  )
}

export const useEvents = () => {
  const context = useContext(EventContext)
  if (!context) {
    throw new Error('useEvents must be used within an EventProvider')
  }
  return context
}