import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Store } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <nav className='bg-white shadow-md p-4 flex justify-between items-center px-8'>
      <Link to='/' className='text-2xl font-bold text-blue-600 flex items-center gap-2'>
        <Store size={28} /> MultiCart
      </Link>
      <div className='flex items-center gap-6'>
        <Link to='/cart' className='relative p-2 hover:bg-gray-100 rounded-full'>
          <ShoppingCart size={24} />
        </Link>
        {user ? (
          <div className='flex items-center gap-4'>
            {user.role === 'VendorAdmin' && (
              <Link to='/admin' className='bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition'>
                Dashboard
              </Link>
            )}
            <Link to='/profile' className='p-2 hover:bg-gray-100 rounded-full'>
              <User size={24} />
            </Link>
            <button onClick={() => { logout(); navigate('/login'); }} className='p-2 hover:bg-gray-100 rounded-full text-red-500'>
              <LogOut size={24} />
            </button>
          </div>
        ) : (
          <Link to='/login' className='bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition'>
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
