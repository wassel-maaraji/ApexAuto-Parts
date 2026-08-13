import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Navbar = () => {
  const { cartCount } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-gray-900 text-white p-4 shadow-xl sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600 hover:opacity-80 transition-opacity">
          ApexAuto Parts
        </Link>
        
        <div className="flex space-x-6 lg:space-x-8 items-center font-medium">
          <Link to="/" className="hover:text-blue-400 transition-colors hidden sm:block">Home</Link>
          <Link to="/shop" className="hover:text-blue-400 transition-colors">Shop</Link>
          
          {/* Show Cart ONLY if logged in as a normal user */}
          {user?.role === 'user' && (
            <Link to="/cart" className="relative hover:text-blue-400 transition-colors flex items-center">
              <span className="mr-1 hidden sm:block">Cart</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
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
          )}

          {/* Show Dashboard ONLY if logged in as an admin */}
          {user?.role === 'admin' && (
            <Link to="/admin" className="text-yellow-400 hover:text-yellow-300 font-bold transition-colors">
              Dashboard
            </Link>
          )}

          {/* Authentication Section */}
          <div className="border-l border-gray-700 pl-6 flex items-center space-x-4">
            {user ? (
              <>
                <span className="text-sm text-gray-300 hidden md:block">
                  Hi, <span className="text-white font-bold">{user.name}</span>
                  {user.role === 'admin' && <span className="ml-2 bg-yellow-500 text-gray-900 text-xs px-2 py-1 rounded">Admin</span>}
                </span>
                <button 
                  onClick={handleLogout}
                  className="bg-gray-800 hover:bg-red-600 px-4 py-2 rounded-lg text-sm font-bold transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login" className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg text-sm font-bold transition-colors shadow-lg shadow-blue-600/30">
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;