import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { CartContext } from '../context/CartContext';

const Storefront = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);
  const { tenantId } = useParams();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/products?tenantId=${tenantId}`);
        setProducts(res.data);
      } catch (err) {
        console.error('Error fetching products', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [tenantId]);

  if (loading) return <div className='flex h-screen items-center justify-center'>Loading Store...</div>;

  return (
    <div className='min-h-screen bg-gray-50'>
      <div className='bg-white p-8 shadow-sm border-b text-center'>
        <h1 className='text-4xl font-bold text-gray-800'>Store #{tenantId}</h1>
        <p className='text-gray-500 mt-2'>Welcome to our amazing collection of products!</p>
      </div>
      
      <div className='max-w-7xl mx-auto p-8 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6'>
        {products.length > 0 ? products.map(p => (
          <div key={p._id} className='bg-white p-4 rounded-xl shadow-sm border hover:shadow-md transition'>
            <div className='h-48 bg-gray-200 rounded-lg mb-4 flex items-center justify-center text-gray-400'>Image Placeholder</div>
            <h3 className='font-bold text-lg text-gray-800'>{p.name}</h3>
            <p className='text-sm text-gray-500 mb-4 line-clamp-2'>{p.description}</p>
            <div className='flex justify-between items-center'>
              <span className='text-xl font-bold text-blue-600'>${p.price}</span>
              <button 
                onClick={() => addToCart(p)}
                className='bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition flex items-center gap-2 text-sm'
              >
                <ShoppingCart size={16} /> Add to Cart
              </button>
            </div>
          </div>
        )) : (
          <div className='col-span-full text-center py-20 text-gray-500'>No products found in this store.</div>
        )}
      </div>
    </div>
  );
};

export default Storefront;
