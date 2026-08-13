import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Cart = () => {
  const { cartItems, removeFromCart, cartTotal } = useCart();

  // Modern Empty Cart State (Dark Theme)
  if (cartItems.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }}
        className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6"
      >
        <div className="bg-slate-900 border border-slate-800 p-10 rounded-3xl shadow-2xl flex flex-col items-center text-center max-w-md w-full">
          <div className="w-24 h-24 bg-blue-600/10 border border-blue-500/20 rounded-full flex items-center justify-center mb-6 text-blue-400">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <h2 className="text-3xl font-extrabold text-white mb-4">Your Cart is Empty</h2>
          <p className="text-slate-400 mb-8 font-medium">Looks like you haven't added any auto parts yet. Let's get your engine running!</p>
          <Link to="/shop" className="w-full bg-blue-600 hover:bg-blue-500 text-white px-6 py-4 rounded-xl font-bold transition-all shadow-lg shadow-blue-600/30">
            Return to Shop
          </Link>
        </div>
      </motion.div>
    );
  }

  // Modern Populated Cart State (Dark Theme)
  return (
    <div className="min-h-screen bg-slate-950 text-white p-4 md:p-8">
      <div className="container mx-auto max-w-6xl">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-4xl font-extrabold tracking-tight mb-8"
        >
          Shopping Cart
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Cart Items List */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item, index) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                key={item.id} 
                className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl p-4 sm:p-6 flex flex-col sm:flex-row items-center justify-between"
              >
                <div className="flex flex-col sm:flex-row items-center space-x-0 sm:space-x-6 w-full">
                  <div className="w-32 h-32 bg-slate-950 rounded-xl p-2 flex-shrink-0 mb-4 sm:mb-0 border border-slate-800">
                    <img src={item.imageUrl} alt={item.partName} className="w-full h-full object-cover rounded-lg" />
                  </div>
                  <div className="flex-grow text-center sm:text-left">
                    <h3 className="text-xl font-bold text-white mb-1">{item.partName}</h3>
                    <p className="text-sm text-slate-400 mb-4 line-clamp-1">{item.description}</p>
                    <div className="flex items-center justify-center sm:justify-start space-x-4">
                      <span className="bg-slate-950 border border-slate-800 text-slate-300 px-3 py-1 rounded-lg font-medium text-sm">
                        Qty: {item.quantity}
                      </span>
                      <span className="font-extrabold text-blue-400 text-lg">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
                
                {/* Modern Remove Button */}
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="mt-4 sm:mt-0 p-3 text-red-400 hover:bg-red-950/50 hover:text-red-300 rounded-xl transition-colors group"
                  title="Remove item"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </motion.div>
            ))}
          </div>

          {/* Right Column: Order Summary Sidebar */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl p-6 sm:p-8 h-fit sticky top-24"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6 text-slate-400 font-medium">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-white">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-green-400 font-bold">Free</span>
              </div>
              <div className="flex justify-between">
                <span>Taxes</span>
                <span className="text-white">Calculated at checkout</span>
              </div>
            </div>
            
            <div className="border-t border-slate-800 pt-6 mb-8">
              <div className="flex justify-between items-end">
                <span className="text-lg font-bold text-white">Total</span>
                <span className="text-3xl font-extrabold text-blue-400">${cartTotal.toFixed(2)}</span>
              </div>
            </div>
            
            {/* LINKED TO CHECKOUT */}
            <Link 
              to="/checkout"
              className="w-full block text-center bg-blue-600 hover:bg-blue-500 text-white py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-blue-600/30"
            >
              Proceed to Checkout
            </Link>
            
            <p className="text-center text-sm text-slate-500 mt-4 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              Secure Checkout
            </p>
          </motion.div>
          
        </div>
      </div>
    </div>
  );
};

export default Cart;