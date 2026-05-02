import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import VendorDashboard from './pages/VendorDashboard';
import Storefront from './pages/Storefront';
import Cart from './pages/Cart';
import Onboarding from './pages/Onboarding';
import Profile from './pages/Profile';
import ProtectedRoute from './components/ProtectedRoute';

const App = () => {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Navbar />
          <Routes>
            <Route path='/login' element={<Login />} />
            <Route path='/register' element={<Register />} />
            <Route path='/cart' element={<Cart />} />
            <Route path='/store/:tenantId' element={<Storefront />} />
            <Route path='/onboarding' element={
              <ProtectedRoute allowedRoles={['VendorAdmin', 'Customer']}>
                <Onboarding />
              </ProtectedRoute>
            } />
            <Route path='/admin' element={
              <ProtectedRoute allowedRoles={['VendorAdmin']}>
                <VendorDashboard />
              </ProtectedRoute>
            } />
            <Route path='/profile' element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            } />
            <Route path='/' element={<div className='p-10 text-center text-2xl'>Welcome to MultiCart! Use /store/tenant-id to browse a store.</div>} />
          </Routes>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
};

export default App;
