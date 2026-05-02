import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const [user, setUser] = useState({ name: '', email: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          navigate('/login');
          return;
        }
        const res = await axios.get('http://localhost:5000/api/users/profile', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        setUser(res.data);
      } catch (err) {
        console.error('Error fetching profile:', err);
        setError('Failed to load profile data.');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [navigate]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const token = localStorage.getItem('token');
      await axios.patch('http://localhost:5000/api/users/profile', user, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      alert('Profile updated successfully!');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile');
    }
  };

  if (loading) return <div className='flex h-screen items-center justify-center font-sans'>Loading Profile...</div>;
  if (error && !user.name) return <div className='flex h-screen items-center justify-center flex-col gap-4'>
    <p className='text-red-500'>{error}</p>
    <button onClick={() => navigate('/login')} className='bg-blue-600 text-white px-4 py-2 rounded'>Go to Login</button>
  </div>;

  return (
    <div className='min-h-screen bg-gray-50 flex items-center justify-center p-4 font-sans'>
      <div className='bg-white p-8 rounded-xl shadow-lg w-full max-w-md'>
        <h2 className='text-2xl font-bold text-center mb-6 text-gray-800'>My Profile</h2>
        {error && <div className='bg-red-100 text-red-600 p-3 rounded-lg mb-4 text-sm'>{error}</div>}
        <form onSubmit={handleUpdate} className='space-y-4'>
          <div>
            <label className='block text-sm font-medium text-gray-700'>Full Name</label>
            <input type='text' value={user.name || ''} onChange={e => setUser({...user, name: e.target.value})} className='w-full p-3 border border-gray-300 rounded-lg mt-1 focus:ring-2 focus:ring-blue-500 outline-none' required />
          </div>
          <div>
            <label className='block text-sm font-medium text-gray-700'>Email Address</label>
            <input type='email' value={user.email || ''} onChange={e => setUser({...user, email: e.target.value})} className='w-full p-3 border border-gray-300 rounded-lg mt-1 focus:ring-2 focus:ring-blue-500 outline-none' required />
          </div>
          <button type='submit' className='w-full bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-700 transition'>
            Update Profile
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
