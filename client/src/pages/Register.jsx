import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'Customer' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await axios.post('http://localhost:5000/api/auth/register', formData);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-100 p-4'>
      <div className='bg-white p-8 rounded-xl shadow-lg w-full max-w-md'>
        <h2 className='text-3xl font-bold text-center mb-6 text-gray-800'>Create Account</h2>
        {error && <div className='bg-red-100 text-red-600 p-3 rounded-lg mb-4 text-sm'>{error}</div>}
        <form onSubmit={handleSubmit} className='space-y-4'>
          <div>
            <label className='block text-sm font-medium text-gray-700'>Full Name</label>
            <input type='text' value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className='w-full p-3 border border-gray-300 rounded-lg mt-1 focus:ring-2 focus:ring-blue-500 outline-none' required />
          </div>
          <div>
            <label className='block text-sm font-medium text-gray-700'>Email</label>
            <input type='email' value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className='w-full p-3 border border-gray-300 rounded-lg mt-1 focus:ring-2 focus:ring-blue-500 outline-none' required />
          </div>
          <div>
            <label className='block text-sm font-medium text-gray-700'>Password</label>
            <input type='password' value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} className='w-full p-3 border border-gray-300 rounded-lg mt-1 focus:ring-2 focus:ring-blue-500 outline-none' required />
          </div>
          <div>
            <label className='block text-sm font-medium text-gray-700'>Role</label>
            <select value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} className='w-full p-3 border border-gray-300 rounded-lg mt-1 outline-none'>
              <option value='Customer'>Customer</option>
              <option value='VendorAdmin'>Vendor Administrator</option>
            </select>
          </div>
          <button type='submit' className='w-full bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-700 transition'>Sign Up</button>
        </form>
        <p className='text-center mt-6 text-gray-600'>Already have an account? <Link to='/login' className='text-blue-600 font-medium'>Login</Link></p>
      </div>
    </div>
  );
};

export default Register;
