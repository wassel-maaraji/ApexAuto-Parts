import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import api from '../services/api';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);

  // Fetch a few products for the showcase section
  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const response = await api.get('/products');
        setFeaturedProducts(response.data.slice(0, 3)); // Grab first 3 items
      } catch (err) {
        console.error("Error loading featured products", err);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden">
      
      {/* HERO SECTION */}
      <section className="relative pt-20 pb-32 px-6 flex flex-col items-center text-center">
        {/* Glow effect background */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full pointer-events-none"></div>

        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/20 px-4 py-2 rounded-full text-blue-400 text-sm font-semibold mb-6 backdrop-blur-md"
        >
          <span>⚡ Next-Gen Automotive Engineering</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight max-w-4xl mb-6 leading-tight"
        >
          Engineered for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">Peak Performance</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-slate-400 max-w-2xl mb-10 font-medium"
        >
          Equip your vehicle with precision-crafted components. Uncompromising quality, brutal durability, and lightning-fast dispatch.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 w-full justify-center max-w-md"
        >
          <Link 
            to="/shop" 
            className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-blue-600/30 transition-all text-center hover:scale-[1.02] active:scale-95"
          >
            Explore Catalog
          </Link>
          <Link 
            to="/shop" 
            className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 px-8 py-4 rounded-xl font-bold text-lg transition-all text-center hover:text-white"
          >
            View Deals
          </Link>
        </motion.div>
      </section>

      {/* TRUST PERKS BAR */}
      <section className="border-y border-slate-900 bg-slate-900/40 backdrop-blur-md py-10 px-6">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start space-x-4">
            <div className="w-12 h-12 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-xl">🚀</div>
            <div>
              <h4 className="font-bold text-white">Express Dispatch</h4>
              <p className="text-slate-400 text-sm">Same-day processing on core parts</p>
            </div>
          </div>
          <div className="flex items-center justify-center md:justify-start space-x-4">
            <div className="w-12 h-12 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-xl">🛡️</div>
            <div>
              <h4 className="font-bold text-white">Certified OEM Quality</h4>
              <p className="text-slate-400 text-sm">Rigorously stress-tested inventory</p>
            </div>
          </div>
          <div className="flex items-center justify-center md:justify-start space-x-4">
            <div className="w-12 h-12 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-xl">💬</div>
            <div>
              <h4 className="font-bold text-white">Expert Engineering Support</h4>
              <p className="text-slate-400 text-sm">Assistance straight from technicians</p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED INVENTORY PREVIEW */}
      <section className="py-24 px-6 container mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2">Featured Hardware</h2>
            <p className="text-slate-400">Hand-picked high-demand components currently in stock.</p>
          </div>
          <Link to="/shop" className="text-blue-400 hover:text-blue-300 font-bold flex items-center space-x-1 group">
            <span>View All</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
            <motion.div 
              key={product.id}
              whileHover={{ y: -8 }}
              className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col group"
            >
              <div className="h-56 bg-slate-950 overflow-hidden relative">
                <img 
                  src={product.imageUrl} 
                  alt={product.partName} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=ApexAuto+Part' }}
                />
                <div className="absolute top-4 right-4 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full border border-slate-800 text-xs font-bold text-blue-400">
                  In Stock
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-white mb-2 line-clamp-1">{product.partName}</h3>
                <p className="text-slate-400 text-sm mb-6 line-clamp-2 flex-grow">{product.description}</p>
                
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-800/80">
                  <span className="text-2xl font-extrabold text-blue-400">${product.price.toFixed(2)}</span>
                  <Link 
                    to="/shop" 
                    className="bg-blue-600/10 border border-blue-500/30 text-blue-400 hover:bg-blue-600 hover:text-white px-4 py-2 rounded-xl text-sm font-bold transition-all"
                  >
                    Inspect Part
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Home;