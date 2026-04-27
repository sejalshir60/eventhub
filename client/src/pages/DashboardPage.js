import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../utils/api';

export default function DashboardPage() {
  const [events,  setEvents]  = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchEvents = () => {
    api.get('/events/my')
      .then(r => setEvents(r.data))
      .catch(() => toast.error('Failed to load your events'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchEvents(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this event?')) return;
    try {
      await api.delete(`/events/${id}`);
      toast.success('Event deleted');
      fetchEvents();
    } catch {
      toast.error('Failed to delete');
    }
  };

  const totalRsvps = events.reduce((sum, e) => sum + (e.totalSeats - e.availableSeats), 0);
  const totalSeats = events.reduce((sum, e) => sum + e.totalSeats, 0);
  const fillRate   = totalSeats > 0 ? Math.round((totalRsvps / totalSeats) * 100) : 0;

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <div>
            <h1 className="page-title">Dashboard</h1>
            <p className="page-subtitle">Manage your events and track attendees</p>
          </div>
          <button className="btn btn-primary" onClick={() => navigate('/events/new')}>
            + New Event
          </button>
        </div>

        <div className="stat-cards">
          <div className="stat-card">
            <div className="stat-num">{events.length}</div>
            <div className="stat-label">My Events</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">{totalRsvps}</div>
            <div className="stat-label">Total RSVPs</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">{totalSeats}</div>
            <div className="stat-label">Total Seats</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">{fillRate}%</div>
            <div className="stat-label">Fill Rate</div>
          </div>
        </div>

        {loading ? (
          <div className="spinner" />
        ) : events.length === 0 ? (
          <div className="empty-state">
            <div className="icon">📭</div>
            <p>No events yet.</p>
            <button className="btn btn-primary" style={{ marginTop: '1rem' }} onClick={() => navigate('/events/new')}>
              Create your first event
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {events.map(event => {
              const filled = event.totalSeats - event.availableSeats;
              return (
                <div key={event._id} className="event-row">
                  <div className="event-row-info">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 3, flexWrap: 'wrap' }}>
                      <span className={`badge badge-${event.category}`}>{event.category}</span>
                      <span className="text-muted">
                        {new Date(event.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </span>
                    </div>
                    <div className="event-row-title">{event.title}</div>
                    <div className="event-row-meta">
                      📍 {event.location} &nbsp;•&nbsp; {filled}/{event.totalSeats} seats filled
                    </div>
                  </div>

                  <div className="event-row-actions">
                    <button className="btn btn-outline btn-sm" onClick={() => navigate(`/events/${event._id}`)}>
                      View
                    </button>
                    <button className="btn btn-outline btn-sm" onClick={() => navigate(`/events/${event._id}/edit`)}>
                      Edit
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(event._id)}>
                      Delete
                    </button>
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
