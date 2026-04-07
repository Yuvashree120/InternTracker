import { useEffect, useState } from 'react';
import { getMyApplications, updateAppStatus, deleteApplication } from '../../services/api';

const COLUMNS = ['Applied', 'Interview', 'Rejected', 'Selected'];
const COL_CLASSES = { Applied: 'applied', Interview: 'interview', Rejected: 'rejected', Selected: 'selected' };

const ApplicationTracker = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('kanban'); // 'kanban' | 'table'
  const [dragOver, setDragOver] = useState(null);

  useEffect(() => { fetchApps(); }, []);

  const fetchApps = async () => {
    try {
      const { data } = await getMyApplications();
      setApplications(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDragStart = (e, appId) => e.dataTransfer.setData('appId', appId);
  const handleDragOver = (e, col) => { e.preventDefault(); setDragOver(col); };
  const handleDragLeave = () => setDragOver(null);

  const handleDrop = async (e, newStatus) => {
    setDragOver(null);
    const appId = e.dataTransfer.getData('appId');
    const app = applications.find(a => a._id === appId);
    if (!app || app.status === newStatus) return;

    // Optimistic update
    setApplications(prev => prev.map(a => a._id === appId ? { ...a, status: newStatus } : a));
    try {
      await updateAppStatus(appId, newStatus);
    } catch {
      fetchApps(); // revert on error
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Remove this application?')) return;
    await deleteApplication(id);
    setApplications(prev => prev.filter(a => a._id !== id));
  };

  const statusColor = { Applied: '#4e73df', Interview: '#f6c23e', Rejected: '#e74a3b', Selected: '#1cc88a' };

  if (loading) return <div className="page"><div className="empty-state"><p>Loading...</p></div></div>;

  return (
    <div className="page">
      <div className="page-header">
        <h1>📊 Application Tracker</h1>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className={`btn ${view === 'kanban' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setView('kanban')}>Kanban</button>
          <button className={`btn ${view === 'table' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setView('table')}>Table</button>
        </div>
      </div>

      <p style={{ color: '#888', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
        {applications.length} total applications · Drag cards to update status
      </p>

      {applications.length === 0 ? (
        <div className="empty-state">
          <p style={{ fontSize: '2rem' }}>📭</p>
          <p>No applications yet. Browse internships and start applying!</p>
        </div>
      ) : view === 'kanban' ? (
        // ── Kanban View ──
        <div className="kanban-board">
          {COLUMNS.map(col => (
            <div
              key={col}
              className={`kanban-column ${COL_CLASSES[col]} ${dragOver === col ? 'drop-zone-active' : ''}`}
              onDragOver={(e) => handleDragOver(e, col)}
              onDragLeave={handleDragLeave}
              onDrop={(e) => handleDrop(e, col)}
            >
              <h3>{col} <span style={{ fontWeight: 400, color: '#888' }}>({applications.filter(a => a.status === col).length})</span></h3>

              {applications.filter(a => a.status === col).map(app => (
                <div
                  key={app._id}
                  className="kanban-card"
                  draggable
                  onDragStart={(e) => handleDragStart(e, app._id)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <h4>{app.internship?.title || 'Untitled'}</h4>
                    <button
                      onClick={() => handleDelete(app._id)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ccc', fontSize: '0.9rem' }}
                      title="Remove"
                    >✕</button>
                  </div>
                  <p>{app.internship?.company}</p>
                  {app.internship?.type && (
                    <span style={{ fontSize: '0.75rem', color: '#888' }}>📍 {app.internship.type}</span>
                  )}
                  {app.resume && (
                    <p style={{ fontSize: '0.75rem', color: '#aaa', marginTop: '0.3rem' }}>📄 {app.resume.tag}</p>
                  )}
                  <p style={{ fontSize: '0.75rem', color: '#bbb', marginTop: '0.3rem' }}>
                    {new Date(app.appliedDate).toLocaleDateString()}
                  </p>
                </div>
              ))}

              {applications.filter(a => a.status === col).length === 0 && (
                <p style={{ color: '#bbb', fontSize: '0.82rem', textAlign: 'center', marginTop: '1rem' }}>
                  Drop cards here
                </p>
              )}
            </div>
          ))}
        </div>
      ) : (
        // ── Table View ──
        <div className="card" style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ background: '#f8f9fc', textAlign: 'left' }}>
                {['Position', 'Company', 'Type', 'Resume', 'Date', 'Status', ''].map(h => (
                  <th key={h} style={{ padding: '0.8rem 1rem', borderBottom: '2px solid #eee', fontWeight: 600, color: '#555' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {applications.map(app => (
                <tr key={app._id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                  <td style={{ padding: '0.8rem 1rem', fontWeight: 600 }}>{app.internship?.title}</td>
                  <td style={{ padding: '0.8rem 1rem', color: '#4e73df' }}>{app.internship?.company}</td>
                  <td style={{ padding: '0.8rem 1rem' }}>{app.internship?.type}</td>
                  <td style={{ padding: '0.8rem 1rem', color: '#888' }}>{app.resume?.tag || '—'}</td>
                  <td style={{ padding: '0.8rem 1rem', color: '#888' }}>{new Date(app.appliedDate).toLocaleDateString()}</td>
                  <td style={{ padding: '0.8rem 1rem' }}>
                    <select
                      value={app.status}
                      onChange={async (e) => {
                        await updateAppStatus(app._id, e.target.value);
                        setApplications(prev => prev.map(a => a._id === app._id ? { ...a, status: e.target.value } : a));
                      }}
                      style={{ border: `2px solid ${statusColor[app.status]}`, borderRadius: '6px', padding: '0.25rem 0.5rem', color: statusColor[app.status], fontWeight: 600, background: '#fff' }}
                    >
                      {COLUMNS.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </td>
                  <td style={{ padding: '0.8rem 1rem' }}>
                    <button className="btn btn-danger" style={{ padding: '0.3rem 0.7rem', fontSize: '0.8rem' }} onClick={() => handleDelete(app._id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ApplicationTracker;
