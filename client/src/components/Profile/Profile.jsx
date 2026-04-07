import { useEffect, useState } from 'react';
import { getProfile, updateProfile } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const SUGGESTED_SKILLS = ['Python', 'JavaScript', 'React', 'Node.js', 'SQL', 'Java', 'C++', 'Machine Learning', 'MongoDB', 'Git', 'Docker', 'AWS', 'Figma', 'Excel', 'TensorFlow'];
const SUGGESTED_ROLES = ['SDE', 'Data Analyst', 'ML Engineer', 'Frontend Developer', 'Backend Developer', 'Full Stack', 'UI/UX Designer', 'DevOps', 'Product Manager'];

const Profile = () => {
  const { user: authUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: '', skills: [], preferredRoles: [] });
  const [skillInput, setSkillInput] = useState('');
  const [roleInput, setRoleInput] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => { fetchProfile(); }, []);

  const fetchProfile = async () => {
    try {
      const { data } = await getProfile();
      setProfile(data);
      setForm({ name: data.name, skills: data.skills || [], preferredRoles: data.preferredRoles || [] });
    } catch (err) {
      console.error(err);
    }
  };

  const addSkill = (skill) => {
    const s = skill.trim();
    if (s && !form.skills.includes(s)) {
      setForm(prev => ({ ...prev, skills: [...prev.skills, s] }));
    }
    setSkillInput('');
  };

  const removeSkill = (skill) => setForm(prev => ({ ...prev, skills: prev.skills.filter(s => s !== skill) }));

  const addRole = (role) => {
    const r = role.trim();
    if (r && !form.preferredRoles.includes(r)) {
      setForm(prev => ({ ...prev, preferredRoles: [...prev.preferredRoles, r] }));
    }
    setRoleInput('');
  };

  const removeRole = (role) => setForm(prev => ({ ...prev, preferredRoles: prev.preferredRoles.filter(r => r !== role) }));

  const handleSave = async () => {
    setLoading(true);
    try {
      await updateProfile(form);
      setSuccess('Profile updated successfully! ✅');
      setEditing(false);
      fetchProfile();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!profile) return <div className="page"><div className="empty-state"><p>Loading profile...</p></div></div>;

  const initials = profile.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

  return (
    <div className="page">
      <div className="page-header">
        <h1>👤 My Profile</h1>
        {!editing && (
          <button className="btn btn-primary" onClick={() => setEditing(true)}>Edit Profile</button>
        )}
      </div>

      {success && <p className="success-msg">{success}</p>}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1.5rem' }}>
        {/* Left: Avatar & Info */}
        <div className="card" style={{ textAlign: 'center', alignSelf: 'start' }}>
          <div className="avatar" style={{ margin: '0 auto 1rem' }}>{initials}</div>
          <h2 style={{ fontSize: '1.2rem' }}>{profile.name}</h2>
          <p style={{ color: '#888', fontSize: '0.88rem', margin: '0.3rem 0' }}>{profile.email}</p>
          <hr className="divider" />
          <div style={{ fontSize: '0.85rem', color: '#555' }}>
            <p>📅 Member since {new Date(profile.createdAt).toLocaleDateString()}</p>
            <p style={{ marginTop: '0.5rem' }}>🔥 Streak: <strong>{profile.applicationStreak || 0} days</strong></p>
          </div>
        </div>

        {/* Right: Edit Form or View */}
        <div className="card">
          {editing ? (
            <>
              <h3 style={{ marginBottom: '1.2rem' }}>Edit Your Profile</h3>

              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                />
              </div>

              {/* Skills */}
              <div className="form-group">
                <label>Skills</label>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <input
                    type="text"
                    placeholder="Add a skill and press Enter"
                    value={skillInput}
                    onChange={e => setSkillInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addSkill(skillInput))}
                    style={{ flex: 1 }}
                  />
                  <button className="btn btn-secondary" onClick={() => addSkill(skillInput)} type="button">Add</button>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.7rem' }}>
                  {SUGGESTED_SKILLS.filter(s => !form.skills.includes(s)).map(s => (
                    <span
                      key={s}
                      onClick={() => addSkill(s)}
                      style={{ background: '#f0f2f5', padding: '0.2rem 0.6rem', borderRadius: '20px', fontSize: '0.78rem', cursor: 'pointer', color: '#555' }}
                    >
                      + {s}
                    </span>
                  ))}
                </div>
                <div className="tags-input-container" style={{ marginTop: '0.7rem' }}>
                  {form.skills.map(s => (
                    <span key={s} className="tag-item">
                      {s}
                      <button onClick={() => removeSkill(s)}>×</button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Preferred Roles */}
              <div className="form-group">
                <label>Preferred Roles</label>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <input
                    type="text"
                    placeholder="Add a role and press Enter"
                    value={roleInput}
                    onChange={e => setRoleInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addRole(roleInput))}
                    style={{ flex: 1 }}
                  />
                  <button className="btn btn-secondary" onClick={() => addRole(roleInput)} type="button">Add</button>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.7rem' }}>
                  {SUGGESTED_ROLES.filter(r => !form.preferredRoles.includes(r)).map(r => (
                    <span
                      key={r}
                      onClick={() => addRole(r)}
                      style={{ background: '#f0f2f5', padding: '0.2rem 0.6rem', borderRadius: '20px', fontSize: '0.78rem', cursor: 'pointer', color: '#555' }}
                    >
                      + {r}
                    </span>
                  ))}
                </div>
                <div className="tags-input-container" style={{ marginTop: '0.7rem' }}>
                  {form.preferredRoles.map(r => (
                    <span key={r} className="tag-item" style={{ background: '#f3e8ff', color: '#7e22ce' }}>
                      {r}
                      <button onClick={() => removeRole(r)} style={{ color: '#7e22ce' }}>×</button>
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.7rem' }}>
                <button className="btn btn-primary" onClick={handleSave} disabled={loading}>
                  {loading ? 'Saving...' : 'Save Changes'}
                </button>
                <button className="btn btn-secondary" onClick={() => setEditing(false)}>Cancel</button>
              </div>
            </>
          ) : (
            <>
              <h3 style={{ marginBottom: '1.2rem' }}>Profile Details</h3>

              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ fontWeight: 600, color: '#555', fontSize: '0.85rem', display: 'block', marginBottom: '0.5rem' }}>SKILLS</label>
                {profile.skills?.length > 0 ? (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {profile.skills.map(s => <span key={s} className="skill-tag">{s}</span>)}
                  </div>
                ) : (
                  <p style={{ color: '#aaa', fontSize: '0.88rem' }}>No skills added yet. Edit your profile to add skills.</p>
                )}
              </div>

              <div>
                <label style={{ fontWeight: 600, color: '#555', fontSize: '0.85rem', display: 'block', marginBottom: '0.5rem' }}>PREFERRED ROLES</label>
                {profile.preferredRoles?.length > 0 ? (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {profile.preferredRoles.map(r => (
                      <span key={r} className="tag-item" style={{ background: '#f3e8ff', color: '#7e22ce' }}>{r}</span>
                    ))}
                  </div>
                ) : (
                  <p style={{ color: '#aaa', fontSize: '0.88rem' }}>No preferred roles added yet.</p>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
