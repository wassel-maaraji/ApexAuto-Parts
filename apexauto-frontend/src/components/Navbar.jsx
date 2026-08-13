import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';

const Navbar = () => {
  const { cartCount } = useCart(); // Get the total number of items

  return (
    <nav className="bg-gray-900 text-white p-4 shadow-xl sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600 hover:opacity-80 transition-opacity">
          ApexAuto Parts
        </Link>
        <div className="flex space-x-8 items-center font-medium">
          <Link to="/" className="hover:text-blue-400 transition-colors">Home</Link>
          <Link to="/shop" className="hover:text-blue-400 transition-colors">Shop</Link>
          
          {/* Cart Link with Dynamic Bubble */}
          <Link to="/cart" className="relative hover:text-blue-400 transition-colors flex items-center">
            <span className="mr-1">Cart</span>
            {/* SVG Cart Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            
            {/* The Notification Bubble */}
            {cartCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-2 -right-3 bg-blue-600 text-white text-xs font-bold px-2 py-0.5 rounded-full shadow-md"
              >
                {cartCount}
              </motion.span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;