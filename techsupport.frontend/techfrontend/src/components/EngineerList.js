/*import React, { useEffect, useState } from 'react';
import { getEngineers } from '../api/api';

const EngineerList = () => {
  const [engineers, setEngineers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchEngineers() {
      try {
        const res = await getEngineers();
        setEngineers(res.data);
      } catch (err) {
        alert('Failed to fetch engineers');
      }
      setLoading(false);
    }
    fetchEngineers();
  }, []);

  if (loading) return <p>Loading engineers...</p>;

  return (
    <div style={{ padding: '1rem' }}>
      <h2>Engineers List</h2>
      {engineers.length === 0 ? (
        <p>No engineers found.</p>
      ) : (
        <ul>
          {engineers.map(e => (
            <li key={e.EngineerID}>
              <strong>{e.Name}</strong> — Skill: {e.Skill}, Location: {e.Location}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default EngineerList;*/
// EngineerList.js
import React, { useEffect, useState, useContext } from 'react';
import { getEngineers, deleteEngineer } from '../api/api';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const EngineerList = () => {
  const [engineers, setEngineers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const fetchEngineers = async () => {
    try {
      const res = await getEngineers();
      setEngineers(res.data);
    } catch (err) {
      alert('Failed to fetch engineers');
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this engineer?')) return;
    try {
      await deleteEngineer(id);
      fetchEngineers(); // Refresh list
    } catch (err) {
      alert('Delete failed');
    }
  };

  useEffect(() => {
    fetchEngineers();
  }, []);

  if (loading) return <p>Loading engineers...</p>;

  return (
    <div style={{ padding: '1rem' }}>
      <h2>Engineers List</h2>

      {/* Only admins can add new engineers */}
      {user?.role === 'admin' && (
        <button onClick={() => navigate('/add-engineer')}>Add Engineer</button>
      )}

      {engineers.length === 0 ? (
        <p>No engineers found.</p>
      ) : (
        <ul>
          {engineers.map(e => (
            <li key={e.EngineerID}>
              <strong>{e.Name}</strong> — Skill: {e.Skill}, Location: {e.Location}

              {/* Show edit/delete only for admins */}
              {user?.role === 'admin' && (
                <>
                  <button onClick={() => navigate(`/edit-engineer/${e.EngineerID}`)} style={{ marginLeft: '1rem' }}>Edit</button>
                  <button onClick={() => handleDelete(e.EngineerID)} style={{ marginLeft: '0.5rem', color: 'red' }}>Delete</button>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default EngineerList;

