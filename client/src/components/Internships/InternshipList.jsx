import { useEffect, useState } from 'react';
import { getInternships, bookmarkInternship, getBookmarks, getResumes, addApplication } from '../../services/api';

const InternshipList = () => {
  const [internships, setInternships] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [resumes, setResumes] = useState([]);
  const [filters, setFilters] = useState({ search: '', role: '', location: '', skills: '' });
  const [loading, setLoading] = useState(true);
  const [applyModal, setApplyModal] = useState(null); // internship being applied to
  const [selectedResume, setSelectedResume] = useState('');
  const [applyNote, setApplyNote] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [intRes, bmRes, rvRes] = await Promise.all([
        getInternships(),
        getBookmarks(),
        getResumes(),
      ]);
      setInternships(intRes.data);
      setBookmarks(bmRes.data.map(b => b._id));
      setResumes(rvRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    setLoading(true);
    try {
      const { data } = await getInternships(filters);
      setInternships(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleBookmark = async (id) => {
    const { data } = await bookmarkInternship(id);
    if (data.isBookmarked) {
      setBookmarks(prev => [...prev, id]);
    } else {
      setBookmarks(prev => prev.filter(b => b !== id));
    }
  };

  const handleApply = async () => {
    try {
      await addApplication({ internshipId: applyModal._id, resumeId: selectedResume, notes: applyNote });
      setSuccess(`Applied to ${applyModal.title} successfully! 🎉`);
      setApplyModal(null);
      setSelectedResume('');
      setApplyNote('');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error(err);
    }
  };

  const typeClass = { Remote: 'badge-remote', 'On-site': 'badge-onsite', Hybrid: 'badge-hybrid' };

  const deadlineDays = (deadline) => {
    if (!deadline) return null;
    const days = Math.ceil((new Date(deadline) - new Date()) / (1000 * 60 * 60 * 24));
    return days;
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>🔍 Internship Listings</h1>
        <span style={{ color: '#888', fontSize: '0.9rem' }}>{internships.length} listings found</span>
      </div>

      {success && <p className="success-msg">{success}</p>}

      {/* Filters */}
      <div className="filters-bar">
        <div className="form-group">
          <input
            placeholder="Search by title or company..."
            value={filters.search}
            onChange={e => setFilters({ ...filters, search: e.target.value })}
            style={{ minWidth: '220px' }}
          />
        </div>
        <div className="form-group">
          <input
            placeholder="Role (e.g. SDE, Data Analyst)"
            value={filters.role}
            onChange={e => setFilters({ ...filters, role: e.target.value })}
          />
        </div>
        <div className="form-group">
          <select value={filters.location} onChange={e => setFilters({ ...filters, location: e.target.value })}>
            <option value="">All Locations</option>
            <option value="Remote">Remote</option>
            <option value="On-site">On-site</option>
            <option value="Hybrid">Hybrid</option>
          </select>
        </div>
        <div className="form-group">
          <input
            placeholder="Skills (e.g. Python,React)"
            value={filters.skills}
            onChange={e => setFilters({ ...filters, skills: e.target.value })}
          />
        </div>
        <button className="btn btn-primary" onClick={handleSearch}>Search</button>
        <button className="btn btn-secondary" onClick={() => { setFilters({ search: '', role: '', location: '', skills: '' }); fetchData(); }}>Reset</button>
      </div>

      {loading ? (
        <div className="empty-state"><p>Loading internships...</p></div>
      ) : internships.length === 0 ? (
        <div className="empty-state"><p>No internships found. Try adjusting your filters.</p></div>
      ) : (
        <div className="internship-grid">
          {internships.map(intern => {
            const days = deadlineDays(intern.deadline);
            const isBookmarked = bookmarks.includes(intern._id);
            return (
              <div key={intern._id} className="internship-card">
                <div className="flex-between">
                  <h3>{intern.title}</h3>
                  <button
                    onClick={() => handleBookmark(intern._id)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem' }}
                    title={isBookmarked ? 'Remove bookmark' : 'Bookmark'}
                  >
                    {isBookmarked ? '🔖' : '🏷️'}
                  </button>
                </div>

                <div className="company">{intern.company}</div>
                <div className="meta">
                  📍 {intern.location} &nbsp;|&nbsp; 💰 {intern.stipend || 'Unpaid'} &nbsp;|&nbsp; 🗓 {intern.duration || 'N/A'}
                </div>

                <span className={`badge ${typeClass[intern.type] || 'badge-remote'}`}>{intern.type}</span>
                {intern.role && <span className="badge" style={{ background: '#f3e8ff', color: '#7e22ce', marginLeft: '0.4rem' }}>{intern.role}</span>}

                <div className="skills">
                  {intern.skillsRequired?.map(s => <span key={s} className="skill-tag">{s}</span>)}
                </div>

                {days !== null && (
                  <p style={{ fontSize: '0.8rem', color: days <= 3 ? '#e74c3c' : '#888', marginBottom: '0.7rem' }}>
                    {days <= 0 ? '🚨 Deadline today!' : `⏰ Deadline in ${days} day(s)`}
                  </p>
                )}

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button className="btn btn-primary" style={{ flex: 1, padding: '0.5rem' }} onClick={() => setApplyModal(intern)}>
                    Apply
                  </button>
                  {intern.applyLink && (
                    <a href={intern.applyLink} target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ flex: 1, padding: '0.5rem', textAlign: 'center', textDecoration: 'none' }}>
                      View
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Apply Modal */}
      {applyModal && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 300
        }}>
          <div className="card" style={{ width: '420px', maxWidth: '90vw' }}>
            <h3 style={{ marginBottom: '1rem' }}>Apply to {applyModal.title}</h3>
            <p style={{ color: '#888', marginBottom: '1rem', fontSize: '0.9rem' }}>{applyModal.company}</p>

            <div className="form-group">
              <label>Select Resume (optional)</label>
              <select value={selectedResume} onChange={e => setSelectedResume(e.target.value)}>
                <option value="">No resume selected</option>
                {resumes.map(r => <option key={r._id} value={r._id}>{r.filename} ({r.tag})</option>)}
              </select>
            </div>

            <div className="form-group">
              <label>Notes</label>
              <textarea
                rows={3} placeholder="Any notes about this application..."
                value={applyNote} onChange={e => setApplyNote(e.target.value)}
                style={{ resize: 'vertical' }}
              />
            </div>

            <div style={{ display: 'flex', gap: '0.7rem' }}>
              <button className="btn btn-primary" style={{ flex: 1 }} onClick={handleApply}>Confirm Apply</button>
              <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setApplyModal(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InternshipList;
