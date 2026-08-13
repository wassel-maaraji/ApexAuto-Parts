import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../services/api';

const AdminDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  
  // New Product Form State
  const [newProduct, setNewProduct] = useState({ partName: '', description: '', price: '', stockQuantity: '', imageUrl: '' });

  // Security Check: Kick out non-admins
  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/shop');
    }
  }, [user, navigate]);

  // Fetch Inventory
  const fetchProducts = async () => {
    try {
      const response = await api.get('/products');
      setProducts(response.data);
    } catch (err) {
      console.error('Failed to fetch products', err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle Delete
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this part?")) {
      try {
        await api.delete(`/products/${id}`);
        setProducts(products.filter(product => product.id !== id));
      } catch (err) {
        console.error('Failed to delete product', err);
        alert(err.response?.data?.message || 'Error deleting product');
      }
    }
  };

  // Handle Add Product
  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      await api.post('/products', newProduct);
      setNewProduct({ partName: '', description: '', price: '', stockQuantity: '', imageUrl: '' });
      fetchProducts();
    } catch (err) {
      console.error('Failed to add product', err);
      alert(err.response?.data?.message || 'Error adding product');
    }
  };

  if (!user || user.role !== 'admin') return null;

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 md:p-12">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-10">
          <h1 className="text-4xl font-extrabold tracking-tight mb-2">Admin Dashboard</h1>
          <p className="text-slate-400 font-medium">Manage catalog inventory, pricing, and system records.</p>
        </div>

        {/* ADD PRODUCT FORM */}
        <div className="bg-slate-900 border border-slate-800 p-6 md:p-8 rounded-2xl shadow-xl mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">Publish New Hardware Component</h2>
          <form onSubmit={handleAddProduct} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input 
              required 
              type="text" 
              placeholder="Part Name (e.g. Turbocharger Kit)" 
              className="bg-slate-950 border border-slate-800 text-white placeholder-slate-500 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              value={newProduct.partName} 
              onChange={e => setNewProduct({...newProduct, partName: e.target.value})} 
            />
            <input 
              required 
              type="number" 
              step="0.01"
              placeholder="Price ($ USD)" 
              className="bg-slate-950 border border-slate-800 text-white placeholder-slate-500 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              value={newProduct.price} 
              onChange={e => setNewProduct({...newProduct, price: e.target.value})} 
            />
            <input 
              type="number" 
              placeholder="Stock Quantity" 
              className="bg-slate-950 border border-slate-800 text-white placeholder-slate-500 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              value={newProduct.stockQuantity} 
              onChange={e => setNewProduct({...newProduct, stockQuantity: e.target.value})} 
            />
            <input 
              type="text" 
              placeholder="Image URL" 
              className="bg-slate-950 border border-slate-800 text-white placeholder-slate-500 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              value={newProduct.imageUrl} 
              onChange={e => setNewProduct({...newProduct, imageUrl: e.target.value})} 
            />
            <textarea 
              placeholder="Detailed description of the automotive component..." 
              className="bg-slate-950 border border-slate-800 text-white placeholder-slate-500 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all md:col-span-2" 
              rows="3"
              value={newProduct.description} 
              onChange={e => setNewProduct({...newProduct, description: e.target.value})}
            ></textarea>
            
            <motion.button 
              whileTap={{ scale: 0.98 }}
              type="submit" 
              className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl md:col-span-2 shadow-lg shadow-blue-600/30 transition-all text-lg"
            >
              Publish Product
            </motion.button>
          </form>
        </div>

        {/* INVENTORY TABLE */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden">
          <div className="p-6 border-b border-slate-800">
            <h2 className="text-xl font-bold text-white">Active Inventory Management</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-950/50 text-slate-400 text-sm border-b border-slate-800">
                  <th className="p-4 pl-6">ID</th>
                  <th className="p-4">Part Name</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Stock</th>
                  <th className="p-4 pr-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {products.map(product => (
                  <tr key={product.id} className="hover:bg-slate-800/50 transition-colors">
                    <td className="p-4 pl-6 text-slate-400 font-mono">#{product.id}</td>
                    <td className="p-4 font-bold text-white">{product.partName}</td>
                    <td className="p-4 text-blue-400 font-extrabold">${product.price.toFixed(2)}</td>
                    <td className="p-4 text-slate-300">{product.stockQuantity} units</td>
                    <td className="p-4 pr-6 text-right space-x-4">
                      <button onClick={() => alert('Update logic goes here!')} className="text-blue-400 hover:text-blue-300 font-medium transition-colors">Edit</button>
                      <button onClick={() => handleDelete(product.id)} className="text-red-400 hover:text-red-300 font-medium transition-colors">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;