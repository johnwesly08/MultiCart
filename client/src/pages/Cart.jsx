import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { ShoppingBag, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cart, removeFromCart, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleCheckout = async () => {
    if (!user) {
      alert('Please login to checkout');
      return navigate('/login');
    }
    if (cart.length === 0) return alert('Cart is empty');

    try {
      // Note: In a real multi-tenant app, the cart might contain items from different stores.
      // For simplicity, we assume a single-tenant checkout or handle it per tenant.
      const tenantId = cart[0]?.tenantId; 
      await axios.post('http://localhost:5000/api/orders/checkout', {
        items: cart,
        totalAmount: total,
        shippingAddress: 'Default Address'
      }, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}`, 'x-tenant-id': tenantId }
      });
      clearCart();
      alert('Order placed successfully!');
      navigate('/');
    } catch {
      alert('Checkout failed');
    }
  };

  return (
    <div className='min-h-screen bg-gray-50 p-8'>
      <div className='max-w-4xl mx-auto'>
        <h1 className='text-3xl font-bold mb-8 flex items-center gap-3'><ShoppingBag /> Your Shopping Cart</h1>
        
        {cart.length === 0 ? (
          <div className='text-center py-20 text-gray-500'>Your cart is empty.</div>
        ) : (
          <div className='bg-white rounded-xl shadow-sm border overflow-hidden'>
            <div className='p-6 space-y-4'>
              {cart.map(item => (
                <div key={item._id} className='flex justify-between items-center p-4 border-b last:border-0'>
                  <div>
                    <h3 className='font-bold text-gray-800'>{item.name}</h3>
                    <p className='text-sm text-gray-500'>${item.price} x {item.quantity}</p>
                  </div>
                  <button onClick={() => removeFromCart(item._id)} className='text-red-500 p-2 hover:bg-red-50 rounded-full transition'>
                    <Trash2 size={20} />
                  </button>
                </div>
              ))}
            </div>
            <div className='p-6 bg-gray-50 border-t flex justify-between items-center'>
              <div>
                <span className='text-gray-600 mr-2'>Total:</span>
                <span className='text-2xl font-bold text-gray-800'>${total.toFixed(2)}</span>
              </div>
              <button onClick={handleCheckout} className='bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition'>
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
