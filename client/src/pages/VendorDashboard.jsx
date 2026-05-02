import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Package, Plus, Trash2, LayoutDashboard, ShoppingBag, Settings, Tag, CheckCircle, Clock, Truck } from 'lucide-react';

const VendorDashboard = () => {
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [orders, setOrders] = useState([]);
  const [productForm, setProductForm] = useState({ name: '', description: '', price: '', stock: '', categoryId: '' });
  const [categoryForm, setCategoryForm] = useState({ name: '', description: '' });
  const [settingsForm, setSettingsForm] = useState({ storeName: '', domain: '' });

  useEffect(() => {
    if (user && user.tenantId) {
      fetchProducts();
      fetchCategories();
      fetchOrders();
    }
  }, [user]);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/products?tenantId=${user.tenantId}`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      setProducts(res.data);
    } catch (err) {
      console.error('Error fetching products', err);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/products/categories?tenantId=${user.tenantId}`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      setCategories(res.data);
    } catch (err) {
      console.error('Error fetching categories', err);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/orders/vendor`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'x-tenant-id': user.tenantId
        }
      });
      setOrders(res.data);
    } catch (err) {
      console.error('Error fetching orders', err);
    }
  };

  const handleAddCategory = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/products/category', categoryForm, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}`, 'x-tenant-id': user.tenantId }
      });
      setCategoryForm({ name: '', description: '' });
      fetchCategories();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add category');
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/products/product', productForm, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}`, 'x-tenant-id': user.tenantId }
      });
      setProductForm({ name: '', description: '', price: '', stock: '', categoryId: '' });
      fetchProducts();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add product');
    }
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      await axios.patch(`http://localhost:5000/api/orders/${orderId}/status`, { status: newStatus }, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'x-tenant-id': user.tenantId
        }
      });
      fetchOrders();
    } catch (err) {
      alert('Failed to update order status');
    }
  };

  const handleUpdateSettings = async (e) => {
    e.preventDefault();
    try {
      await axios.patch(`http://localhost:5000/api/store/${user.tenantId}/settings`, settingsForm, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'x-tenant-id': user.tenantId
        }
      });
      alert('Store settings updated!');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update settings');
    }
  };

  return (
    <div className='flex min-h-screen bg-gray-50'>
      <aside className='w-64 bg-slate-900 text-white p-6 space-y-8'>
        <h2 className='text-xl font-bold flex items-center gap-2'><LayoutDashboard /> Store Admin</h2>
        <nav className='space-y-2'>
          <button onClick={() => setActiveTab('products')} className={`w-full flex items-center gap-3 p-3 rounded-lg transition ${activeTab === 'products' ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 text-gray-400'}`}>
            <Package size={20} /> Products
          </button>
          <button onClick={() => setActiveTab('categories')} className={`w-full flex items-center gap-3 p-3 rounded-lg transition ${activeTab === 'categories' ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 text-gray-400'}`}>
            <Tag size={20} /> Categories
          </button>
          <button onClick={() => setActiveTab('orders')} className={`w-full flex items-center gap-3 p-3 rounded-lg transition ${activeTab === 'orders' ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 text-gray-400'}`}>
            <ShoppingBag size={20} /> Orders
          </button>
          <button onClick={() => setActiveTab('settings')} className={`w-full flex items-center gap-3 p-3 rounded-lg transition ${activeTab === 'settings' ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 text-gray-400'}`}>
            <Settings size={20} /> Store Settings
          </button>
        </nav>
      </aside>

      <main className='flex-1 p-8'>
        {activeTab === 'products' && (
          <div>
            <div className='flex justify-between items-center mb-8'>
              <h1 className='text-3xl font-bold text-gray-800'>Product Management</h1>
            </div>

            <form onSubmit={handleAddProduct} className='bg-white p-6 rounded-xl shadow-sm mb-8 grid grid-cols-2 gap-4'>
              <input type='text' placeholder='Product Name' value={productForm.name} onChange={e => setProductForm({...productForm, name: e.target.value})} className='p-2 border rounded' required />
              <input type='number' placeholder='Price' value={productForm.price} onChange={e => setProductForm({...productForm, price: e.target.value})} className='p-2 border rounded' required />
              <input type='number' placeholder='Stock' value={productForm.stock} onChange={e => setProductForm({...productForm, stock: e.target.value})} className='p-2 border rounded' required />
              <select value={productForm.categoryId} onChange={e => setProductForm({...productForm, categoryId: e.target.value})} className='p-2 border rounded' required>
                <option value=''>Select Category</option>
                {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
              </select>
              <textarea placeholder='Description' value={productForm.description} onChange={e => setProductForm({...productForm, description: e.target.value})} className='p-2 border rounded col-span-2' required />
              <button type='submit' className='bg-green-600 text-white p-2 rounded hover:bg-green-700 transition col-span-2'>Save Product</button>
            </form>

            <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
              {products.map(p => (
                <div key={p._id} className='bg-white p-4 rounded-xl shadow-sm border flex justify-between items-center'>
                  <div>
                    <h3 className='font-bold text-gray-800'>{p.name}</h3>
                    <p className='text-sm text-gray-500'>${p.price} | Stock: {p.stock}</p>
                  </div>
                  <button className='text-red-500 p-2 hover:bg-red-50 rounded-full transition'><Trash2 size={20} /></button>
                </div>
              ))}
            </div>
          </div>
        )}
        {activeTab === 'categories' && (
          <div>
            <h1 className='text-3xl font-bold text-gray-800 mb-8'>Category Management</h1>
            <form onSubmit={handleAddCategory} className='bg-white p-6 rounded-xl shadow-sm mb-8 flex gap-4'>
              <input type='text' placeholder='Category Name' value={categoryForm.name} onChange={e => setCategoryForm({...categoryForm, name: e.target.value})} className='p-2 border rounded flex-1' required />
              <input type='text' placeholder='Description' value={categoryForm.description} onChange={e => setCategoryForm({...categoryForm, description: e => setCategoryForm({...categoryForm, description: e.target.value})})} className='p-2 border rounded flex-1' />
              <button type='submit' className='bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition'>Add Category</button>
            </form>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
              {categories.map(c => (
                <div key={c._id} className='bg-white p-4 rounded-xl shadow-sm border flex justify-between items-center'>
                  <div>
                    <h3 className='font-bold text-gray-800'>{c.name}</h3>
                    <p className='text-sm text-gray-500'>{c.description}</p>
                  </div>
                  <button className='text-red-500 p-2 hover:bg-red-50 rounded-full transition'><Trash2 size={20} /></button>
                </div>
              ))}
            </div>
          </div>
        )}
        {activeTab === 'orders' && (
          <div>
            <h1 className='text-3xl font-bold text-gray-800 mb-8'>Order Management</h1>
            <div className='bg-white rounded-xl shadow-sm border overflow-hidden'>
              <table className='w-full text-left'>
                <thead className='bg-gray-100 text-gray-600 text-sm uppercase'>
                  <tr>
                    <th className='p-4'>Order ID</th>
                    <th className='p-4'>Customer</th>
                    <th className='p-4'>Total</th>
                    <th className='p-4'>Status</th>
                    <th className='p-4'>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.length > 0 ? orders.map(o => (
                    <tr key={o._id} className='border-t hover:bg-gray-50 transition'>
                      <td className='p-4 text-sm font-mono'>{o._id}</td>
                      <td className='p-4'>{o.customerId?.name || 'Guest'}</td>
                      <td className='p-4 font-bold'>${o.totalAmount}</td>
                      <td className='p-4'>
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${o.status === 'Delivered' ? 'bg-green-100 text-green-700' : o.status === 'Shipped' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'}`}>
                          {o.status}
                        </span>
                      </td>
                      <td className='p-4'>
                        <select
                          className='p-1 border rounded text-sm'
                          value={o.status}
                          onChange={e => updateOrderStatus(o._id, e.target.value)}
                        >
                          <option value='Pending'>Pending</option>
                          <option value='Shipped'>Shipped</option>
                          <option value='Delivered'>Delivered</option>
                          <option value='Cancelled'>Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan='5' className='p-10 text-center text-gray-500'>No orders found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
        {activeTab === 'settings' && (
          <div>
            <h1 className='text-3xl font-bold text-gray-800 mb-8'>Store Settings</h1>
            <form onSubmit={handleUpdateSettings} className='bg-white p-6 rounded-xl shadow-sm border max-w-2xl space-y-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700'>Store Name</label>
                <input type='text' value={settingsForm.storeName} onChange={e => setSettingsForm({...settingsForm, storeName: e.target.value})} className='w-full p-3 border border-gray-300 rounded-lg mt-1 focus:ring-2 focus:ring-blue-500 outline-none' required />
              </div>
              <div>
                <label className='block text-sm font-medium text-gray-700'>Store Domain</label>
                <input type='text' value={settingsForm.domain} onChange={e => setSettingsForm({...setSettingsForm, domain: e.target.value})} className='w-full p-3 border border-gray-300 rounded-lg mt-1 focus:ring-2 focus:ring-blue-500 outline-none' />
              </div>
              <button type='submit' className='bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition'>
                Save Changes
              </button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
};

export default VendorDashboard;
