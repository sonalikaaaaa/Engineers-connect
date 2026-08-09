import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { getEngineers, addEngineer, updateEngineer, deleteEngineer } from '../api/api';
//import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const [engineers, setEngineers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: '', skill: '', location: '' });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchEngineers();
  }, []);

  const fetchEngineers = async () => {
    setLoading(true);
    try {
      const res = await getEngineers();
      setEngineers(res.data);
    } catch (err) {
      alert('Failed to fetch engineers');
    }
    setLoading(false);
  };

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleAddOrUpdate = async e => {
    e.preventDefault();
    try {
      if (editId) {
        await updateEngineer(editId, {
          name: form.name,
          skill: form.skill,
          location: form.location,
        });
        setEditId(null);
      } else {
        await addEngineer({
          name: form.name,
          skill: form.skill,
          location: form.location,
        });
      }
      setForm({ name: '', skill: '', location: '' });
      fetchEngineers();
    } catch (err) {
      alert('Operation failed');
    }
  };

  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };


  const handleEdit = engineer => {
    setEditId(engineer.EngineerID);
    setForm({ name: engineer.Name, skill: engineer.Skill, location: engineer.Location });
  };

  const handleDelete = async id => {
    if (window.confirm('Delete this engineer?')) {
      try {
        await deleteEngineer(id);
        fetchEngineers();
      } catch {
        alert('Delete failed');
      }
    }
  };

  if (!user || user.role !== 'admin') {
    return <p>Access denied. Admins only.</p>;
  }

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ padding: '1rem' }}>
      <h2>Admin Dashboard</h2>
      <button onClick={handleLogout}>Logout</button>
      <form onSubmit={handleAddOrUpdate} style={{ marginBottom: '1rem' }}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          name="skill"
          placeholder="Skill"
          value={form.skill}
          onChange={handleChange}
          required
        />
        <input
          name="location"
          placeholder="Location"
          value={form.location}
          onChange={handleChange}
          required
        />
        <button type="submit">{editId ? 'Update Engineer' : 'Add Engineer'}</button>
        {editId && <button onClick={() => { setEditId(null); setForm({ name: '', skill: '', location: '' }); }} type="button">Cancel</button>}
      </form>

      <ul>
        {engineers.map(e => (
          <li key={e.EngineerID}>
            <strong>{e.Name}</strong> — Skill: {e.Skill}, Location: {e.Location}{' '}
            <button onClick={() => handleEdit(e)}>Edit</button>{' '}
            <button onClick={() => handleDelete(e.EngineerID)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdminDashboard;
