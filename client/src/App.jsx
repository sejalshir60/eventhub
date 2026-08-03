import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import AuthPage from './pages/AuthPage';
import HomePage from './pages/HomePage';
import EventsPage from './pages/EventsPage';
import EventDetailPage from './pages/EventDetailPage';
import EventFormPage from './pages/EventFormPage';
import DashboardPage from './pages/DashboardPage';
import ProfilePage from './pages/ProfilePage';
import MyRsvpsPage from './pages/MyRsvpsPage';

const Private = ({ children, roles }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="spinner" />;
  if (!user) return <Navigate to="/auth" />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" />;
  return children;
};

export default function App() {
  const { user } = useAuth();
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/auth" element={user ? <Navigate to="/events" /> : <AuthPage />} />
        <Route path="/events" element={<Private><EventsPage /></Private>} />
        <Route path="/events/new" element={<Private roles={['organizer','admin']}><EventFormPage /></Private>} />
        <Route path="/events/:id/edit" element={<Private roles={['organizer','admin']}><EventFormPage /></Private>} />
        <Route path="/events/:id" element={<Private><EventDetailPage /></Private>} />
        <Route path="/my-rsvps" element={<Private><MyRsvpsPage /></Private>} />
        <Route path="/dashboard" element={<Private roles={['organizer','admin']}><DashboardPage /></Private>} />
        <Route path="/profile" element={<Private><ProfilePage /></Private>} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}