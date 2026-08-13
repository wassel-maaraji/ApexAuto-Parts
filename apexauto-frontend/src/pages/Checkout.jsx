import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Checkout = () => {
  const { cartItems, cartTotal } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    postalCode: '',
    cardNumber: '',
    expDate: '',
    cvv: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCheckout = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    // Here you would typically send the order to your backend API
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-slate-900 border border-slate-800 p-10 rounded-3xl shadow-2xl text-center max-w-lg w-full"
        >
          <div className="w-20 h-20 bg-green-500/10 border border-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl font-bold">
            ✓
          </div>
          <h2 className="text-3xl font-extrabold text-white mb-2">Order Confirmed!</h2>
          <p className="text-slate-400 mb-8 font-medium">Thank you for your purchase. Your high-performance auto parts are being prepped for express dispatch.</p>
          <Link 
            to="/shop" 
            className="w-full bg-blue-600 hover:bg-blue-500 text-white py-4 rounded-xl font-bold block transition-all shadow-lg shadow-blue-600/30"
          >
            Continue Shopping
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 md:p-12">
      <div className="container mx-auto max-w-5xl">
        <h1 className="text-4xl font-extrabold tracking-tight mb-8">Secure Checkout</h1>

        <form onSubmit={handleCheckout} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Side: Forms (Shipping & Payment) */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Shipping Information */}
            <div className="bg-slate-900 border border-slate-800 p-6 md:p-8 rounded-2xl shadow-xl">
              <h2 className="text-xl font-bold text-white mb-6 flex items-center">
                <span className="w-8 h-8 rounded-lg bg-blue-600/20 text-blue-400 flex items-center justify-center text-sm mr-3">1</span>
                Shipping Address
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input required type="text" name="fullName" placeholder="Full Name" value={formData.fullName} onChange={handleChange} 
                  className="bg-slate-950 border border-slate-800 text-white placeholder-slate-500 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 md:col-span-2" />
                <input required type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} 
                  className="bg-slate-950 border border-slate-800 text-white placeholder-slate-500 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 md:col-span-2" />
                <input required type="text" name="address" placeholder="Street Address" value={formData.address} onChange={handleChange} 
                  className="bg-slate-950 border border-slate-800 text-white placeholder-slate-500 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 md:col-span-2" />
                <input required type="text" name="city" placeholder="City" value={formData.city} onChange={handleChange} 
                  className="bg-slate-950 border border-slate-800 text-white placeholder-slate-500 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
                <input required type="text" name="postalCode" placeholder="Postal Code" value={formData.postalCode} onChange={handleChange} 
                  className="bg-slate-950 border border-slate-800 text-white placeholder-slate-500 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
            </div>

            {/* Payment Information */}
            <div className="bg-slate-900 border border-slate-800 p-6 md:p-8 rounded-2xl shadow-xl">
              <h2 className="text-xl font-bold text-white mb-6 flex items-center">
                <span className="w-8 h-8 rounded-lg bg-blue-600/20 text-blue-400 flex items-center justify-center text-sm mr-3">2</span>
                Payment Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input required type="text" name="cardNumber" placeholder="Card Number (4242 •••• ••••)" maxLength="19" value={formData.cardNumber} onChange={handleChange} 
                  className="bg-slate-950 border border-slate-800 text-white placeholder-slate-500 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 md:col-span-3" />
                <input required type="text" name="expDate" placeholder="MM / YY" maxLength="5" value={formData.expDate} onChange={handleChange} 
                  className="bg-slate-950 border border-slate-800 text-white placeholder-slate-500 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 md:col-span-2" />
                <input required type="password" name="cvv" placeholder="CVV" maxLength="4" value={formData.cvv} onChange={handleChange} 
                  className="bg-slate-950 border border-slate-800 text-white placeholder-slate-500 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
            </div>

          </div>

          {/* Right Side: Order Summary Sidebar */}
          <div className="bg-slate-900 border border-slate-800 p-6 md:p-8 rounded-2xl shadow-xl h-fit sticky top-24">
            <h2 className="text-xl font-bold text-white mb-6">Order Summary</h2>
            
            <div className="space-y-4 max-h-60 overflow-y-auto mb-6 pr-2">
              {cartItems.map(item => (
                <div key={item.id} className="flex justify-between items-center text-sm">
                  <span className="text-slate-400 line-clamp-1 mr-2">{item.partName} <strong className="text-white">x{item.quantity}</strong></span>
                  <span className="text-white font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-800 pt-4 space-y-3 text-slate-400 font-medium mb-6">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-white">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-green-400 font-bold">Free</span>
              </div>
            </div>
            
            <div className="border-t border-slate-800 pt-4 mb-8">
              <div className="flex justify-between items-end">
                <span className="text-lg font-bold text-white">Total</span>
                <span className="text-2xl font-extrabold text-blue-400">${cartTotal.toFixed(2)}</span>
              </div>
            </div>
            
            <motion.button 
              whileTap={{ scale: 0.98 }}
              type="submit" 
              className="w-full bg-blue-600 hover:bg-blue-500 text-white py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-blue-600/30"
            >
              Complete Order
            </motion.button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default Checkout;