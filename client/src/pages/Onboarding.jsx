import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Onboarding = () => {
  const [formData, setFormData] = useState({ storeName: '', domain: '' });
  const [error, setError] = useState('');
  const { updateUserInfo } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await axios.post('http://localhost:5000/api/tenants/create', formData, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      updateUserInfo({ tenantId: res.data.store._id });
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.message || 'Onboarding failed');
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f3f4f6', padding: '1rem' }}>
      <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '0.75rem', boxShadow: '0 4px 15px rgba(0,0,0,0.1)', width: '100%', maxWidth: '400px' }}>
        <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '1.5rem', color: '#1f2937' }}>Set Up Your Store</h2>
        {error && <div style={{ backgroundColor: '#fee2e2', color: '#dc2626', padding: '0.75rem', borderRadius: '0.5rem', marginBottom: '1rem', fontSize: '0.875rem' }}>{error}</div>}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151' }}>Store Name</label>
            <input 
              type='text' 
              value={formData.storeName} 
              onChange={e => setFormData({...formData, storeName: e.target.value})} 
              style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '0.5rem', marginTop: '0.25rem' }} 
              required 
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151' }}>Store Domain (e.g. my-shop.com)</label>
            <input 
              type='text' 
              value={formData.domain} 
              onChange={e => setFormData({...formData, domain: e.target.value})} 
              style={{ width: '100%', padding: '0.75rem', border: '1px solid #d1d5db', borderRadius: '0.5rem', marginTop: '0.25rem' }} 
              required 
            />
          </div>
          <button type='submit' style={{ width: '100%', backgroundColor: '#2563eb', color: 'white', padding: '0.75rem', borderRadius: '0.5rem', fontWeight: '600', cursor: 'pointer', border: 'none' }}>
            Create Store
          </button>
        </form>
      </div>
    </div>
  );
};

export default Onboarding;
