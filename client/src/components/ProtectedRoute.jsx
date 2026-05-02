import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();

  if (loading) return <div className='flex h-screen items-center justify-center'>Loading...</div>;
  if (!user) return <Navigate to='/login' />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to='/' />;
  
  // Only redirect to onboarding if the user is a VendorAdmin without a store 
  // AND they are NOT already on the onboarding page.
  if (user.role === 'VendorAdmin' && !user.tenantId && location.pathname !== '/onboarding') {
    return <Navigate to='/onboarding' />;
  }

  return children;
};

export default ProtectedRoute;
