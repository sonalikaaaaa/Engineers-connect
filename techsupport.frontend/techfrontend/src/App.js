/*import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import EngineerList from './pages/EngineerList';
import AdminDashboard from './pages/AdminDashboard';

import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <div style={{ padding: '1rem' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/engineers" element={<EngineerList />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
*/
/*
import React from 'react';
import { BrowserRouter } from 'react-router-dom'; // ✅ This is what you should import
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import AppRoutes from './routes/AppRoutes';
import './styles/GlobalBackground.css';


function App() {
  return (
    <AuthProvider>
      <BrowserRouter> { ✅ Use BrowserRouter here }
        <Navbar />
        <div style={{ padding: '1rem' }}>
          <AppRoutes />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
*/
/*
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import EngineerList from './pages/EngineerList';
import Login from './pages/Login';
import Register from './pages/Register';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
    <BrowserRouter>
      <Routes>
        {/* Root "/" goes to EngineerList }
        <Route path="/" element={<EngineerList />} />

        {/* /admin redirects to /login }
        <Route path="/admin" element={<Navigate to="/login" replace />} />

        {/* /login and /register routes }
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Redirect any unknown routes to "/" }
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
*/

// src/App.js
/*
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import EngineerList from './pages/EngineerList';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard'; // ✅ Import here
import { AuthProvider } from './context/AuthContext';
import OurTeam from './pages/OurTeam';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Root "/" goes to EngineerList }
          <Route path="/" element={<EngineerList />} />

          {/* Admin Dashboard only accessible if logged in }
          <Route path="/admin" element={<AdminDashboard />} />

          {/* /login and /register routes }
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/our-team" element={<OurTeam />} />

          {/* Redirect any unknown routes to "/" }
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
*/
// src/App.js
/*
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

import EngineerList from './pages/EngineerList';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import OurTeam from './pages/OurTeam';
import PrivateRoute from './components/PrivateRoute';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public routes }
          <Route path="/" element={<EngineerList />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/our-team" element={<OurTeam />} />

          {/* Admin route (protected) }
          <Route
            path="/admin"
            element={
              <PrivateRoute adminOnly={true}>
                <AdminDashboard />
              </PrivateRoute>
            }
          />

          {/* Redirect unknown routes to home }
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
*/
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import EngineerList from './pages/EngineerList';
import AdminDashboard from './pages/AdminDashboard';
import AdminRoute from './components/AdminRoute';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<EngineerList />} />
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
