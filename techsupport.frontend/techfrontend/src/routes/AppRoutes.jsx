/*import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import Login from '../pages/Login';
import AdminDashboard from '../pages/AdminDashboard';

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/login" element={<Login />} />
    <Route path="/admin" element={<AdminDashboard />} />
  </Routes>
);

export default AppRoutes;
*/
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register'; // Missing in your snippet
import EngineerList from '../pages/EngineerList'; // Add this!
import AdminDashboard from '../pages/AdminDashboard';
import OurTeam from '../pages/OurTeam';

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />   {/* Missing in your snippet */}
    <Route path="/engineers" element={<EngineerList />} /> {/* Add this */}
    <Route path="/admin" element={<AdminDashboard />} />
    <Route path="/our-team" element={<OurTeam />} />
  </Routes>
);

export default AppRoutes;
