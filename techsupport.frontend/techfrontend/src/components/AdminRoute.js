// src/components/AdminRoute.js
import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const AdminRoute = ({ children }) => {
  const { user } = useContext(AuthContext);

  if (!user) {
    return <Navigate to="/login" />; // not logged in → login
  }

  if (user.role !== 'admin') {
    return <Navigate to="/" />; // not admin → home
  }

  return children; // ✅ admin → show page
};

export default AdminRoute;
