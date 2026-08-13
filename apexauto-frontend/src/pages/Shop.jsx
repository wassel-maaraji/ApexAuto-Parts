import { useState, useEffect } from 'react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';

const Shop = () => {
  // State to hold your database parts, loading status, and errors
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // useEffect runs the moment the component mounts to the screen
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // This hits http://localhost:3000/api/products
        const response = await api.get('/products'); 
        setProducts(response.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching products:", err);
        setError("Failed to load inventory. Is the backend server running?");
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // What to show while waiting for the database
  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gray-50">
        <div className="text-2xl font-bold text-blue-500 animate-pulse">Loading Inventory...</div>
      </div>
    );
  }

  // What to show if the server is off or crashes
  if (error) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gray-50">
        <div className="text-xl font-bold text-red-500 bg-red-100 p-6 rounded-lg">{error}</div>
      </div>
    );
  }

  // The actual shop UI once data is successfully loaded
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="container mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Our Parts Inventory</h1>
        <p className="text-gray-600 mb-8 font-medium">Showing {products.length} available parts</p>
        
        {/* CSS Grid to create a responsive, evenly spaced layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Shop;