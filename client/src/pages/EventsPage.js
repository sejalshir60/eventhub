import { useState, useEffect } from 'react';
import api from '../utils/api';
import EventCard from '../components/EventCard';

const CATEGORIES = ['all', 'technical', 'cultural', 'sports', 'academic', 'other'];

export default function EventsPage() {
  const [events, setEvents]   = useState([]);
  const [category, setCategory] = useState('all');
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    setLoading(true);
    const params = category !== 'all' ? { category } : {};
    api.get('/events', { params })
      .then(r => setEvents(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [category]);

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <div>
            <h1 className="page-title">Upcoming Events</h1>
            <p className="page-subtitle">Browse and RSVP to events at your college</p>
          </div>
        </div>

        <div className="filter-bar">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${category === cat ? 'active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="spinner" />
        ) : events.length === 0 ? (
          <div className="empty-state">
            <div className="icon">📭</div>
            <p>No events found in this category</p>
          </div>
        ) : (
          <div className="events-grid">
            {events.map(e => <EventCard key={e._id} event={e} />)}
          </div>
        )}
      </div>
    </div>
  );
}
