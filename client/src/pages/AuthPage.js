import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

export default function AuthPage() {
  const [mode, setMode]   = useState('login'); // 'login' | 'register'
  const [form, setForm]   = useState({ name: '', email: '', password: '', role: 'student' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate  = useNavigate();

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      const endpoint = mode === 'login' ? '/auth/login' : '/auth/register';
      const payload  = mode === 'login'
        ? { email: form.email, password: form.password }
        : form;

      const res = await api.post(endpoint, payload);
      login(res.data.token, res.data.user);
      toast.success(mode === 'login' ? `Welcome back, ${res.data.user.name}!` : 'Account created!');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-box">
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🎉</div>
          <h1 className="auth-title">{mode === 'login' ? 'Welcome back' : 'Join EventHub'}</h1>
          <p className="auth-sub">
            {mode === 'login'
              ? 'Sign in to browse and RSVP to events'
              : 'Create your account to get started'}
          </p>
        </div>

        <form onSubmit={submit}>
          {mode === 'register' && (
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input name="name" className="form-control" placeholder="Sairaj Patil"
                value={form.name} onChange={handle} required />
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input name="email" type="email" className="form-control"
              placeholder="you@moderncoe.edu.in"
              value={form.email} onChange={handle} required />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input name="password" type="password" className="form-control"
              placeholder={mode === 'register' ? 'Min 6 characters' : '••••••••'}
              value={form.password} onChange={handle} required minLength={6} />
          </div>

          {mode === 'register' && (
            <div className="form-group">
              <label className="form-label">I am a...</label>
              <select name="role" className="form-control" value={form.role} onChange={handle}>
                <option value="student">Student</option>
                <option value="organizer">Organizer</option>
              </select>
            </div>
          )}

          <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: '0.5rem' }} disabled={loading}>
            {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div className="auth-switch">
          {mode === 'login' ? (
            <>Don't have an account? <span onClick={() => setMode('register')}>Register</span></>
          ) : (
            <>Already have an account? <span onClick={() => setMode('login')}>Sign In</span></>
          )}
        </div>
      </div>
    </div>
  );
}
