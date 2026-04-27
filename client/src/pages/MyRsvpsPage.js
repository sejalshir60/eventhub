import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../utils/api';

const emoji = { technical: '💻', cultural: '🎭', sports: '⚽', academic: '📚', other: '📌' };

export default function MyRsvpsPage() {
  const [rsvps,   setRsvps]   = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchRsvps = () => {
    api.get('/rsvps/my/list')
      .then(r => setRsvps(r.data))
      .catch(() => toast.error('Failed to load RSVPs'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchRsvps(); }, []);

  const cancelRsvp = async (eventId) => {
    if (!window.confirm('Cancel your RSVP for this event?')) return;
    try {
      await api.delete(`/rsvps/${eventId}`);
      toast.success('RSVP cancelled');
      fetchRsvps();
    } catch {
      toast.error('Failed to cancel RSVP');
    }
  };

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <div>
            <h1 className="page-title">My RSVPs</h1>
            <p className="page-subtitle">Events you have registered for</p>
          </div>
        </div>

        {loading ? (
          <div className="spinner" />
        ) : rsvps.length === 0 ? (
          <div className="empty-state">
            <div className="icon">🎟️</div>
            <p>You haven't RSVPed to any events yet.</p>
            <button className="btn btn-primary" style={{ marginTop: '1rem' }} onClick={() => navigate('/')}>
              Browse Events
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {rsvps.map(({ _id, event, createdAt }) => {
              if (!event) return null;
              const isPast = new Date(event.date) < new Date();
              return (
                <div key={_id} className="event-row">
                  <div style={{ fontSize: '2rem', flexShrink: 0 }}>
                    {emoji[event.category] || '📌'}
                  </div>

                  <div className="event-row-info">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 3, flexWrap: 'wrap' }}>
                      <span className={`badge badge-${event.category}`}>{event.category}</span>
                      {isPast && (
                        <span className="badge" style={{ background: '#f1f3f5', color: '#868e96' }}>Past</span>
                      )}
                    </div>
                    <div className="event-row-title">{event.title}</div>
                    <div className="event-row-meta">
                      📅 {new Date(event.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      &nbsp;•&nbsp; ⏰ {event.time}
                      &nbsp;•&nbsp; 📍 {event.location}
                    </div>
                    <div className="text-muted" style={{ marginTop: 2 }}>
                      Registered on {new Date(createdAt).toLocaleDateString('en-IN')}
                    </div>
                  </div>

                  <div className="event-row-actions">
                    <button className="btn btn-outline btn-sm" onClick={() => navigate(`/events/${event._id}`)}>
                      View
                    </button>
                    {!isPast && (
                      <button className="btn btn-danger btn-sm" onClick={() => cancelRsvp(event._id)}>
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
