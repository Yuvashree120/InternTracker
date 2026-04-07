import { useEffect, useState } from 'react';
import { uploadResume, getResumes, deleteResume } from '../../services/api';

const ResumeUpload = () => {
  const [resumes, setResumes] = useState([]);
  const [file, setFile] = useState(null);
  const [tag, setTag] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => { fetchResumes(); }, []);

  const fetchResumes = async () => {
    try {
      const { data } = await getResumes();
      setResumes(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return setError('Please select a PDF file.');
    setLoading(true);
    setError('');
    try {
      const formData = new FormData();
      formData.append('resume', file);
      formData.append('tag', tag || 'General');
      await uploadResume(formData);
      setSuccess('Resume uploaded successfully! ✅');
      setFile(null);
      setTag('');
      e.target.reset();
      fetchResumes();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Upload failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this resume?')) return;
    await deleteResume(id);
    setResumes(prev => prev.filter(r => r._id !== id));
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>📄 Resume Manager</h1>
      </div>

      {/* Upload Form */}
      <div className="card" style={{ maxWidth: '520px', marginBottom: '2rem' }}>
        <h3 style={{ marginBottom: '1.2rem' }}>Upload New Resume</h3>

        {success && <p className="success-msg">{success}</p>}
        {error && <p className="error-msg">{error}</p>}

        <form onSubmit={handleUpload}>
          <div className="form-group">
            <label>PDF File</label>
            <input
              type="file"
              accept=".pdf"
              onChange={e => setFile(e.target.files[0])}
              required
            />
            <small style={{ color: '#aaa', fontSize: '0.78rem' }}>Only PDF files are accepted.</small>
          </div>

          <div className="form-group">
            <label>Tag / Label</label>
            <input
              type="text"
              placeholder="e.g. SDE Resume, Data Science, Frontend"
              value={tag}
              onChange={e => setTag(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading ? 'Uploading...' : '⬆️ Upload Resume'}
          </button>
        </form>
      </div>

      {/* Resume List */}
      <h3 style={{ marginBottom: '1rem' }}>My Resumes ({resumes.length})</h3>

      {resumes.length === 0 ? (
        <div className="empty-state">
          <p style={{ fontSize: '2rem' }}>📭</p>
          <p>No resumes uploaded yet. Upload your first resume above!</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
          {resumes.map(resume => (
            <div key={resume._id} className="card" style={{ borderLeft: '4px solid #4e73df' }}>
              <div className="flex-between">
                <div>
                  <div style={{ fontSize: '1.5rem', marginBottom: '0.3rem' }}>📄</div>
                  <strong style={{ fontSize: '0.9rem', wordBreak: 'break-word' }}>{resume.filename}</strong>
                  <div style={{ marginTop: '0.4rem' }}>
                    <span className="skill-tag">{resume.tag}</span>
                  </div>
                  <div style={{ color: '#aaa', fontSize: '0.78rem', marginTop: '0.5rem' }}>
                    Uploaded: {new Date(resume.createdAt).toLocaleDateString()}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                <a
                  href={resume.fileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                  style={{ flex: 1, textAlign: 'center', textDecoration: 'none', padding: '0.5rem', fontSize: '0.85rem' }}
                >
                  View
                </a>
                <button
                  className="btn btn-danger"
                  style={{ flex: 1, padding: '0.5rem', fontSize: '0.85rem' }}
                  onClick={() => handleDelete(resume._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ResumeUpload;
