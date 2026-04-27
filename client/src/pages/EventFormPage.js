import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../utils/api';

const BLANK = {
  title: '', description: '', date: '',
  time: '', location: '', category: 'technical', totalSeats: ''
};

export default function EventFormPage() {
  const { id }   = useParams();
  const isEdit   = Boolean(id);
  const navigate = useNavigate();
  const [form, setForm]         = useState(BLANK);
  const [image, setImage]       = useState(null);
  const [preview, setPreview]   = useState('');
  const [loading, setLoading]   = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (isEdit) {
      api.get(`/events/${id}`).then(r => {
        const e = r.data;
        setForm({
          title: e.title, description: e.description,
          date: e.date?.slice(0, 10), time: e.time,
          location: e.location, category: e.category,
          totalSeats: e.totalSeats,
        });
        if (e.image) setPreview(e.image);
      }).catch(() => toast.error('Could not load event'));
    }
  }, [id, isEdit]);

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleImage = e => {
    const file = e.target.files[0];
    if (!file) return;
    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file');
      return;
    }
    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image must be less than 5MB');
      return;
    }
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const removeImage = () => {
    setImage(null);
    setPreview('');
  };

  const submit = async e => {
    e.preventDefault();
    setLoading(true);
    if (image) setUploading(true);
    try {
      // Use FormData to send image + text fields together
      const data = new FormData();
      Object.entries(form).forEach(([k, v]) => data.append(k, v));
      if (image) data.append('image', image);

      const config = { headers: { 'Content-Type': 'multipart/form-data' } };

      if (isEdit) {
        await api.put(`/events/${id}`, data, config);
        toast.success('Event updated!');
      } else {
        await api.post('/events', data, config);
        toast.success('Event created! 🎉');
      }
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save event');
    } finally {
      setLoading(false);
      setUploading(false);
    }
  };

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 640 }}>
        <div className="page-header">
          <h1 className="page-title">{isEdit ? 'Edit Event' : 'Create New Event'}</h1>
        </div>

        <div className="card">
          <div className="card-body">
            <form onSubmit={submit}>

              {/* Image Upload */}
              <div className="form-group">
                <label className="form-label">Event Banner Image</label>

                {preview ? (
                  <div style={{ position: 'relative', marginBottom: 8 }}>
                    <img
                      src={preview} alt="Preview"
                      style={{ width: '100%', height: 200, objectFit: 'cover', borderRadius: 10, border: '1.5px solid var(--gray-200)' }}
                    />
                    <button
                      type="button" onClick={removeImage}
                      style={{
                        position: 'absolute', top: 8, right: 8,
                        background: 'rgba(0,0,0,0.6)', color: '#fff',
                        border: 'none', borderRadius: '50%',
                        width: 28, height: 28, cursor: 'pointer',
                        fontSize: '0.85rem', display: 'flex',
                        alignItems: 'center', justifyContent: 'center'
                      }}
                    >✕</button>
                  </div>
                ) : (
                  <label className="upload-box">
                    <input
                      type="file" accept="image/*"
                      onChange={handleImage}
                      style={{ display: 'none' }}
                    />
                    <div className="upload-box-inner">
                      <div style={{ fontSize: '2rem', marginBottom: 8 }}>🖼️</div>
                      <div style={{ fontWeight: 600, color: 'var(--gray-700)', marginBottom: 4 }}>
                        Click to upload image
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--gray-400)' }}>
                        PNG, JPG, WEBP up to 5MB
                      </div>
                    </div>
                  </label>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Event Title *</label>
                <input
                  name="title" className="form-control"
                  placeholder="e.g. Tech Fest 2025"
                  value={form.title} onChange={handle} required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Description *</label>
                <textarea
                  name="description" className="form-control" rows={4}
                  placeholder="Tell attendees what your event is about..."
                  value={form.description} onChange={handle} required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Date *</label>
                  <input type="date" name="date" className="form-control"
                    value={form.date} onChange={handle} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Time *</label>
                  <input type="time" name="time" className="form-control"
                    value={form.time} onChange={handle} required />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Location *</label>
                <input
                  name="location" className="form-control"
                  placeholder="e.g. Main Auditorium, Block B"
                  value={form.location} onChange={handle} required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Category *</label>
                  <select name="category" className="form-control" value={form.category} onChange={handle}>
                    {['technical', 'cultural', 'sports', 'academic', 'other'].map(c => (
                      <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Total Seats *</label>
                  <input
                    type="number" name="totalSeats" className="form-control"
                    placeholder="e.g. 100"
                    value={form.totalSeats} onChange={handle}
                    required min="1"
                  />
                </div>
              </div>

              <hr className="divider" />

              <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-outline" onClick={() => navigate(-1)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {uploading ? '⬆️ Uploading image...' : loading ? 'Saving...' : isEdit ? 'Update Event' : 'Create Event'}
                </button>
              </div>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
}