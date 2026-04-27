import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

const emoji = { technical: '💻', cultural: '🎭', sports: '⚽', academic: '📚', other: '📌' };

export default function EventDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate  = useNavigate();
  const [event, setEvent]       = useState(null);
  const [hasRsvp, setHasRsvp]   = useState(false);
  const [loading, setLoading]   = useState(true);
  const [rsvpLoad, setRsvpLoad] = useState(false);

  const fetchData = useCallback(async () => {
    try {
      const [evRes, rsvpRes] = await Promise.all([
        api.get(`/events/${id}`),
        api.get('/rsvps/my/list'),
      ]);
      setEvent(evRes.data);
      setHasRsvp(rsvpRes.data.some(r => r.event?._id === id));
    } catch {
      toast.error('Failed to load event');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleRsvp = async () => {
    setRsvpLoad(true);
    try {
      if (hasRsvp) {
        await api.delete(`/rsvps/${id}`);
        toast.success('RSVP cancelled');
      } else {
        await api.post(`/rsvps/${id}`);
        toast.success('RSVP confirmed! 🎉');
      }
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Action failed');
    } finally {
      setRsvpLoad(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this event? This cannot be undone.')) return;
    try {
      await api.delete(`/events/${id}`);
      toast.success('Event deleted');
      navigate('/dashboard');
    } catch {
      toast.error('Failed to delete event');
    }
  };

  if (loading) return <div className="spinner" />;
  if (!event)  return <div className="container page"><p>Event not found.</p></div>;

  const isOrganizer = user._id === event.organizer?._id;
  const canManage   = isOrganizer || user.role === 'admin';
  const filled      = event.totalSeats - event.availableSeats;

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 720 }}>
        <button className="btn btn-outline btn-sm" onClick={() => navigate(-1)} style={{ marginBottom: '1rem' }}>
          ← Back
        </button>

        <div className="card">
          {/* Image — real photo or blue gradient with emoji */}
          {event.image ? (
            <img
              src={event.image}
              alt={event.title}
              style={{ width: '100%', height: 260, objectFit: 'cover' }}
            />
          ) : (
            <div style={{
              width: '100%', height: 200,
              background: 'linear-gradient(135deg, #eff6ff, #dbeafe)',
              display: 'flex', alignItems: 'center',
              justifyContent: 'center', fontSize: '4.5rem'
            }}>
              {emoji[event.category] || '📌'}
            </div>
          )}

          <div className="card-body">
            <div className="event-meta" style={{ marginBottom: '0.75rem' }}>
              <span className={`badge badge-${event.category}`}>{event.category}</span>
              <span>•</span>
              <span>{new Date(event.date).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span>
              <span>•</span>
              <span>{event.time}</span>
            </div>

            <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--gray-900)' }}>
              {event.title}
            </h1>

            <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.9rem', color: 'var(--gray-500)', marginBottom: '1rem', flexWrap: 'wrap' }}>
              <span>📍 {event.location}</span>
              <span>👤 Organized by <strong style={{ color: 'var(--gray-700)' }}>{event.organizer?.name}</strong></span>
            </div>

            <p style={{ color: 'var(--gray-500)', lineHeight: 1.75, marginBottom: '0.5rem' }}>
              {event.description}
            </p>

            {/* Seat stats */}
            <div className="detail-stats">
              <div className="detail-stat-item">
                <div className="detail-stat-num">{event.totalSeats}</div>
                <div className="detail-stat-label">Total Seats</div>
              </div>
              <div className="detail-stat-item">
                <div className="detail-stat-num" style={{ color: event.availableSeats === 0 ? '#dc2626' : 'var(--blue)' }}>
                  {event.availableSeats}
                </div>
                <div className="detail-stat-label">Available</div>
              </div>
              <div className="detail-stat-item">
                <div className="detail-stat-num">{filled}</div>
                <div className="detail-stat-label">Registered</div>
              </div>
            </div>

            {/* Action buttons */}
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1rem' }}>
              {user.role === 'student' && (
                <button
                  className={`btn ${hasRsvp ? 'btn-outline' : 'btn-primary'}`}
                  onClick={handleRsvp}
                  disabled={rsvpLoad || (!hasRsvp && event.availableSeats === 0)}
                >
                  {rsvpLoad ? '...' : hasRsvp ? '✕ Cancel RSVP' : '✓ RSVP Now'}
                </button>
              )}

              {canManage && (
                <>
                  <button className="btn btn-outline" onClick={() => navigate(`/events/${id}/edit`)}>
                    ✏️ Edit
                  </button>
                  <button className="btn btn-danger" onClick={handleDelete}>
                    🗑️ Delete
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
