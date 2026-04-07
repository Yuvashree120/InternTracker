import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useState, useEffect } from 'react';
import { getNotifications, markAllRead } from '../../services/api';

const Navbar = () => {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();
  const [unread, setUnread] = useState(0);
  const [showNotifs, setShowNotifs] = useState(false);
  const [notifs, setNotifs] = useState([]);

  useEffect(() => {
    if (user) fetchNotifs();
  }, [user]);

  const fetchNotifs = async () => {
    try {
      const { data } = await getNotifications();
      setNotifs(data);
      setUnread(data.filter(n => !n.isRead).length);
    } catch {
      // silently fail
    }
  };

  const handleMarkAll = async () => {
    await markAllRead();
    setUnread(0);
    setNotifs(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <nav className="navbar">
      <Link to="/dashboard" className="navbar-brand">
        🎯 Intern<span>Tracker</span>
      </Link>

      <ul className="navbar-links">
        <li><Link to="/dashboard">Dashboard</Link></li>
        <li><Link to="/internships">Internships</Link></li>
        <li><Link to="/tracker">Tracker</Link></li>
        <li><Link to="/resumes">Resumes</Link></li>
        <li><Link to="/profile">Profile</Link></li>

        {/* Notification Bell */}
        <li style={{ position: 'relative' }}>
          <button
            onClick={() => { setShowNotifs(!showNotifs); fetchNotifs(); }}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ccc', fontSize: '1.2rem', position: 'relative' }}
          >
            🔔
            {unread > 0 && (
              <span style={{
                position: 'absolute', top: '-4px', right: '-6px',
                background: '#e74c3c', color: '#fff', borderRadius: '50%',
                fontSize: '0.65rem', padding: '1px 5px', fontWeight: '700'
              }}>{unread}</span>
            )}
          </button>

          {showNotifs && (
            <div style={{
              position: 'absolute', right: 0, top: '2.2rem',
              background: '#fff', borderRadius: '10px', width: '340px',
              boxShadow: '0 8px 24px rgba(0,0,0,0.15)', zIndex: 200, padding: '1rem'
            }}>
              <div className="flex-between mb-1">
                <strong style={{ color: '#1a1a2e' }}>Notifications</strong>
                {unread > 0 && (
                  <button onClick={handleMarkAll} style={{ background: 'none', border: 'none', color: '#4e73df', cursor: 'pointer', fontSize: '0.8rem' }}>
                    Mark all read
                  </button>
                )}
              </div>
              {notifs.length === 0 ? (
                <p style={{ color: '#aaa', fontSize: '0.85rem', textAlign: 'center', padding: '1rem 0' }}>No notifications</p>
              ) : notifs.slice(0, 6).map(n => (
                <div
                  key={n._id}
                  className={`notif-item ${n.type} ${!n.isRead ? 'unread' : ''}`}
                  style={{ marginBottom: '0.5rem', padding: '0.7rem', fontSize: '0.82rem', cursor: 'pointer' }}
                  onClick={() => {
                    setShowNotifs(false);
                    navigate(`/notifications/${n._id}`);
                  }}
                >
                  {n.message}
                </div>
              ))}
            </div>
          )}
        </li>

        <li>
          <button className="btn-logout" onClick={handleLogout}>Logout</button>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
