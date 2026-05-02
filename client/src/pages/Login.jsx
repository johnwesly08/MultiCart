import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-100 p-4'>
      <div className='bg-white p-8 rounded-xl shadow-lg w-full max-w-md'>
        <h2 className='text-3xl font-bold text-center mb-6 text-gray-800'>Welcome Back</h2>
        {error && <div className='bg-red-100 text-red-600 p-3 rounded-lg mb-4 text-sm'>{error}</div>}
        <form onSubmit={handleSubmit} className='space-y-4'>
          <div>
            <label className='block text-sm font-medium text-gray-700'>Email</label>
            <input type='email' value={email} onChange={e => setEmail(e.target.value)} className='w-full p-3 border border-gray-300 rounded-lg mt-1 focus:ring-2 focus:ring-blue-500 outline-none' required />
          </div>
          <div>
            <label className='block text-sm font-medium text-gray-700'>Password</label>
            <input type='password' value={password} onChange={e => setPassword(e.target.value)} className='w-full p-3 border border-gray-300 rounded-lg mt-1 focus:ring-2 focus:ring-blue-500 outline-none' required />
          </div>
          <button type='submit' className='w-full bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-700 transition'>Login</button>
        </form>
        <p className='text-center mt-6 text-gray-600'>Don't have an account? <Link to='/register' className='text-blue-600 font-medium'>Sign Up</Link></p>
      </div>
    </div>
  );
};

export default Login;
