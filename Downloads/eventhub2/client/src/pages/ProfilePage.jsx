import { useState } from 'react';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

export default function ProfilePage() {
  const { user, login } = useAuth();
  const [name,    setName]    = useState(user?.name || '');
  const [loading, setLoading] = useState(false);

  const submit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.put('/users/profile', { name });
      login(localStorage.getItem('token'), res.data);
      toast.success('Profile updated!');
    } catch {
      toast.error('Update failed');
    } finally {
      setLoading(false);
    }
  };

  const roleLabel = { student: 'Student', organizer: 'Organizer', admin: 'Admin' };
  const initials  = user?.name?.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 480 }}>
        <div className="page-header">
          <h1 className="page-title">My Profile</h1>
        </div>

        <div className="card">
          <div className="card-body">

            <div className="text-center" style={{ marginBottom: '1.8rem' }}>
              <div className="profile-avatar">{initials}</div>
              <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>{user?.name}</div>
              <div className="text-muted">{user?.email}</div>
              <div style={{ marginTop: '0.5rem' }}>
                <span className={`role-chip role-${user?.role}`}>
                  {roleLabel[user?.role]}
                </span>
              </div>
            </div>

            <hr className="divider" />

            <form onSubmit={submit}>
              <div className="form-group">
                <label className="form-label">Display Name</label>
                <input
                  className="form-control"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input
                  className="form-control"
                  value={user?.email}
                  disabled
                />
                <p className="text-muted" style={{ marginTop: 4 }}>Email cannot be changed</p>
              </div>

              <div className="form-group">
                <label className="form-label">Role</label>
                <input
                  className="form-control"
                  value={roleLabel[user?.role]}
                  disabled
                />
              </div>

              <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: '0.5rem' }} disabled={loading}>
                {loading ? 'Saving...' : 'Update Profile'}
              </button>
            </form>

          </div>
        </div>
      </div>
    </div>
  );
}
