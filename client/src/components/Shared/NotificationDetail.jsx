import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getNotificationById } from '../../services/api';

const NotificationDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [notification, setNotification] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchNotif = async () => {
      try {
        const { data } = await getNotificationById(id);
        setNotification(data);
      } catch (err) {
        setError('Notification not found or access denied.');
      } finally {
        setLoading(false);
      }
    };
    fetchNotif();
  }, [id]);

  if (loading) return <div className="page"><div className="empty-state">Loading message...</div></div>;
  if (error) return <div className="page"><div className="error-msg">{error}</div><button className="btn btn-secondary mt-2" onClick={() => navigate(-1)}>Go Back</button></div>;

  const iconMap = {
    deadline: '⏰',
    new_internship: '🆕',
    inactivity: '👋',
    status_update: '📈'
  };

  return (
    <div className="page" style={{ maxWidth: '600px' }}>
      <button className="btn btn-secondary mb-1" onClick={() => navigate(-1)} style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}>
        &larr; Back
      </button>
      
      <div className={`card notif-detail-card ${notification.type}`}>
        <div className="flex-between mb-1">
          <span className="notif-detail-icon">{iconMap[notification.type] || '🔔'}</span>
          <span style={{ fontSize: '0.8rem', color: '#888' }}>
            {new Date(notification.createdAt).toLocaleString()}
          </span>
        </div>
        
        <h2 style={{ marginBottom: '1.5rem', color: '#1a1a2e', fontSize: '1.4rem' }}>Notification Details</h2>
        
        <div className="notif-message-box">
          <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#333' }}>
            {notification.message}
          </p>
        </div>

        <div className="divider" />
        
        <div style={{ textAlign: 'center' }}>
          <button className="btn btn-primary" onClick={() => navigate('/dashboard')}>
            Go to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotificationDetail;
