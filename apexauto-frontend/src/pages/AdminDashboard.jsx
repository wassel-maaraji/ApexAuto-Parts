import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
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
        setProducts(products.filter(product => product.id !== id)); // Remove from screen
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
      setNewProduct({ partName: '', description: '', price: '', stockQuantity: '', imageUrl: '' }); // Reset form
      fetchProducts(); // Refresh the list
    } catch (err) {
      console.error('Failed to add product', err);
      alert(err.response?.data?.message || 'Error adding product');
    }
  };

  if (!user || user.role !== 'admin') return null;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="container mx-auto max-w-6xl">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-8">Admin Dashboard</h1>

        {/* ADD PRODUCT FORM */}
        <div className="bg-white p-6 rounded-xl shadow-md mb-8 border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Add New Part</h2>
          <form onSubmit={handleAddProduct} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input required type="text" placeholder="Part Name" className="border p-3 rounded-lg"
              value={newProduct.partName} onChange={e => setNewProduct({...newProduct, partName: e.target.value})} />
            <input required type="number" placeholder="Price" className="border p-3 rounded-lg"
              value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} />
            <input type="number" placeholder="Stock Quantity" className="border p-3 rounded-lg"
              value={newProduct.stockQuantity} onChange={e => setNewProduct({...newProduct, stockQuantity: e.target.value})} />
            <input type="text" placeholder="Image URL" className="border p-3 rounded-lg"
              value={newProduct.imageUrl} onChange={e => setNewProduct({...newProduct, imageUrl: e.target.value})} />
            <textarea placeholder="Description" className="border p-3 rounded-lg md:col-span-2" rows="2"
              value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})}></textarea>
            
            <button type="submit" className="bg-blue-600 text-white font-bold py-3 rounded-lg md:col-span-2 hover:bg-blue-700">
              Publish Product
            </button>
          </form>
        </div>

        {/* INVENTORY LIST */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100 text-gray-700">
                <th className="p-4 border-b">ID</th>
                <th className="p-4 border-b">Part Name</th>
                <th className="p-4 border-b">Price</th>
                <th className="p-4 border-b">Stock</th>
                <th className="p-4 border-b text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(product => (
                <tr key={product.id} className="hover:bg-gray-50 border-b last:border-0">
                  <td className="p-4">{product.id}</td>
                  <td className="p-4 font-bold text-gray-800">{product.partName}</td>
                  <td className="p-4 text-blue-600 font-bold">${product.price.toFixed(2)}</td>
                  <td className="p-4">{product.stockQuantity}</td>
                  <td className="p-4 text-right space-x-3">
                    {/* Placeholder for Update logic */}
                    <button onClick={() => alert('Update logic goes here!')} className="text-blue-500 hover:text-blue-700 font-medium">Edit</button>
                    <button onClick={() => handleDelete(product.id)} className="text-red-500 hover:text-red-700 font-medium">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;