import { useNavigate } from 'react-router-dom';

const emoji = { technical: '💻', cultural: '🎭', sports: '⚽', academic: '📚', other: '📌' };

export default function EventCard({ event }) {
  const navigate = useNavigate();

  const seatClass = event.availableSeats === 0
    ? 'seats-none'
    : event.availableSeats <= 5
    ? 'seats-low'
    : 'seats-ok';

  const seatText = event.availableSeats === 0
    ? 'Houseful'
    : `${event.availableSeats} seats left`;

  return (
    <div className="card event-card" onClick={() => navigate(`/events/${event._id}`)}>

      {/* Image or emoji fallback */}
      {event.image ? (
        <img
          src={event.image}
          alt={event.title}
          style={{ width: '100%', height: 165, objectFit: 'cover' }}
        />
      ) : (
        <div className="event-no-img">{emoji[event.category] || '📌'}</div>
      )}

      <div className="card-body">
        <div className="event-meta">
          <span className={`badge badge-${event.category}`}>{event.category}</span>
          <span>•</span>
          <span>{new Date(event.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
          <span>•</span>
          <span>{event.time}</span>
        </div>
        <div className="event-title">{event.title}</div>
        <div className="event-desc">{event.description}</div>
        <div className="flex-between mt-1">
          <span className={`seats-badge ${seatClass}`}>{seatText}</span>
          <span className="text-muted">📍 {event.location}</span>
        </div>
      </div>
    </div>
  );
}