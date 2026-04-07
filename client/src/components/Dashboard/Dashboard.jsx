import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  PieChart, Pie, Cell, Tooltip, BarChart, Bar,
  XAxis, YAxis, Legend, ResponsiveContainer
} from 'recharts';
import { getAnalytics, getRecommendations, getMyApplications } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const COLORS = ['#4e73df', '#f6c23e', '#e74a3b', '#1cc88a'];

const Dashboard = () => {
  const { user } = useAuth();
  const [analytics, setAnalytics] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [recentApps, setRecentApps] = useState([]);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [a, r, apps] = await Promise.all([
          getAnalytics(),
          getRecommendations(),
          getMyApplications(),
        ]);
        setAnalytics(a.data);
        setRecommendations(r.data.slice(0, 3));
        setRecentApps(apps.data.slice(0, 5));
      } catch (err) {
        console.error(err);
      }
    };
    fetchAll();
  }, []);

  const pieData = analytics ? [
    { name: 'Applied', value: analytics.total - analytics.selected - analytics.interviews - analytics.rejected },
    { name: 'Interview', value: analytics.interviews },
    { name: 'Rejected', value: analytics.rejected },
    { name: 'Selected', value: analytics.selected },
  ] : [];

  const barData = analytics ? [
    { name: 'Success Rate', value: parseFloat(analytics.successRate) },
    { name: 'Interview Rate', value: parseFloat(analytics.interviewRate) },
  ] : [];

  const statusColor = { Applied: '#4e73df', Interview: '#f6c23e', Rejected: '#e74a3b', Selected: '#1cc88a' };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>👋 Hello, {user?.name?.split(' ')[0]}!</h1>
          <p style={{ color: '#888', marginTop: '0.3rem' }}>Here's your internship tracker overview</p>
        </div>
        <Link to="/internships" className="btn btn-primary">Browse Internships</Link>
      </div>

      {/* Stats Cards */}
      {analytics && (
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value">{analytics.total}</div>
            <div className="stat-label">Total Applications</div>
          </div>
          <div className="stat-card">
            <div className="stat-value" style={{ color: '#f6c23e' }}>{analytics.interviews}</div>
            <div className="stat-label">Interviews</div>
          </div>
          <div className="stat-card">
            <div className="stat-value" style={{ color: '#1cc88a' }}>{analytics.selected}</div>
            <div className="stat-label">Selected</div>
          </div>
          <div className="stat-card">
            <div className="stat-value" style={{ color: '#e74a3b' }}>{analytics.successRate}%</div>
            <div className="stat-label">Success Rate</div>
          </div>
          <div className="stat-card">
            <div className="stat-value" style={{ color: '#f6c23e' }}>🔥 {analytics.streak}</div>
            <div className="stat-label">Day Streak</div>
          </div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
        {/* Pie Chart */}
        <div className="card">
          <h3 style={{ marginBottom: '1rem' }}>Application Breakdown</h3>
          {analytics && analytics.total > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, value }) => value > 0 ? `${name}: ${value}` : ''}>
                  {pieData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="empty-state"><p>No applications yet. Start applying! 🚀</p></div>
          )}
        </div>

        {/* Bar Chart */}
        <div className="card">
          <h3 style={{ marginBottom: '1rem' }}>Conversion Rates (%)</h3>
          {analytics && analytics.total > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={barData}>
                <XAxis dataKey="name" />
                <YAxis domain={[0, 100]} />
                <Tooltip formatter={(v) => `${v}%`} />
                <Bar dataKey="value" fill="#4e73df" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="empty-state"><p>Apply to internships to see stats</p></div>
          )}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        {/* Recent Applications */}
        <div className="card">
          <div className="flex-between mb-1">
            <h3>Recent Applications</h3>
            <Link to="/tracker" className="link" style={{ fontSize: '0.85rem' }}>View all →</Link>
          </div>
          {recentApps.length === 0 ? (
            <div className="empty-state"><p>No applications yet</p></div>
          ) : recentApps.map(app => (
            <div key={app._id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px solid #f0f0f0', fontSize: '0.88rem' }}>
              <div>
                <strong>{app.internship?.title}</strong>
                <div style={{ color: '#888', fontSize: '0.8rem' }}>{app.internship?.company}</div>
              </div>
              <span style={{
                background: statusColor[app.status] + '20',
                color: statusColor[app.status],
                padding: '0.2rem 0.7rem',
                borderRadius: '20px',
                fontSize: '0.78rem',
                fontWeight: 600,
                height: 'fit-content'
              }}>{app.status}</span>
            </div>
          ))}
        </div>

        {/* Recommendations */}
        <div className="card">
          <div className="flex-between mb-1">
            <h3>Recommended For You</h3>
            <Link to="/internships" className="link" style={{ fontSize: '0.85rem' }}>See all →</Link>
          </div>
          {recommendations.length === 0 ? (
            <div className="empty-state"><p>Add skills to your profile to get recommendations</p></div>
          ) : recommendations.map(intern => (
            <div key={intern._id} style={{ padding: '0.7rem 0', borderBottom: '1px solid #f0f0f0' }}>
              <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{intern.title}</div>
              <div style={{ color: '#4e73df', fontSize: '0.82rem' }}>{intern.company} · {intern.type}</div>
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginTop: '0.3rem' }}>
                {intern.skillsRequired?.slice(0, 3).map(s => (
                  <span key={s} className="skill-tag">{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
