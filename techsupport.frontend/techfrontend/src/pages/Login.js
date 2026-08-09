/*import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../api/api';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    try {
      const res = await loginUser({ username: form.username, password: form.password });
      login(res.data.token); // save token in context and localStorage
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: 'auto', padding: '1rem' }}>
      <h2>Login</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Username</label><br />
          <input name="username" value={form.username} onChange={handleChange} className='auth-input' required />
        </div>
        <div>
          <label>Password</label><br />
          <input type="password" name="password" value={form.password} onChange={handleChange} className='auth-input' required />
        </div>
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;
*/
/*
import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser } from '../api/api';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    try {
      const res = await loginUser({ username: form.username, password: form.password });
      login(res.data.token);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: 'auto', padding: '1rem' }}>
      <h2>Admin Login</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Username</label><br />
          <input name="username" value={form.username} onChange={handleChange} className='auth-input' required />
        </div>
        <div>
          <label>Password</label><br />
          <input type="password" name="password" value={form.password} onChange={handleChange} className='auth-input' required />
        </div>
        <button type="submit">Login</button>
      </form>
      <p style={{ marginTop: '1rem' }}>
        New admin? <Link to="/register">Register here</Link>
      </p>
    </div>
  );
};

export default Login;
*/
/*
import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { loginUser } from '../api/api';
import { jwtDecode } from 'jwt-decode';

const Login = () => {
  const { login } = useContext(AuthContext);
  const [form, setForm] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  /*const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await loginUser(form); // call backend login
      login(res.data); // save user in context

      // ✅ redirect based on role
      if (res.data.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } catch (err) {
      alert('Login failed');
    }
  };
  
 const handleSubmit = async e => {
  e.preventDefault();
  try {
    const res = await loginUser(form); // call backend login
    login(res.data.token); // ✅ pass only the token

    // ✅ redirect based on role (decoded inside AuthContext)
    const decoded = jwtDecode(res.data.token);
    if (decoded.role === 'admin') {
      navigate('/admin');
    } else {
      navigate('/');
    }
  } catch (err) {
    alert('Login failed');
  }
};


  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        required
      />
      <input
        type="password"
        name="password"
        placeholder="Password"
        value={form.password}
        onChange={handleChange}
        required
      />
      <button type="submit">Login</button>
    </form>
  );
};

export default Login;
*/
import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { loginUser } from '../api/api'; // API call
import { jwtDecode } from 'jwt-decode';

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await loginUser(form); // backend returns { token: "..." }
      login(res.data.token);

      const decoded = jwtDecode(res.data.token);
      if (decoded.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } catch (err) {
      alert('Login failed');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="username"
        placeholder="Username"
        value={form.username}
        onChange={e => setForm({ ...form, username: e.target.value })}
        required
      />
      <input
        type="password"
        name="password"
        placeholder="Password"
        value={form.password}
        onChange={e => setForm({ ...form, password: e.target.value })}
        required
      />
      <button type="submit">Login</button>
    </form>
  );
};

export default Login;
