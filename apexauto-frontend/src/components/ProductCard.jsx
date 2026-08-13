import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { user } = useAuth();

  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden flex flex-col group"
    >
      <div className="h-52 bg-slate-950 overflow-hidden relative flex items-center justify-center">
        <img
          src={product.imageUrl}
          alt={product.partName}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
          onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=ApexAuto+Part' }} 
        />
        <div className="absolute top-3 right-3 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-full border border-slate-800 text-xs font-bold text-slate-300">
          Qty: {product.stockQuantity}
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-white mb-2 line-clamp-1">{product.partName}</h3>
        <p className="text-slate-400 text-sm mb-6 line-clamp-2 flex-grow">
          {product.description}
        </p>
        
        <div className="flex justify-between items-center mt-auto pt-4 border-t border-slate-800/80">
          <span className="text-2xl font-extrabold text-blue-400">
            ${product.price.toFixed(2)}
          </span>
          
          {/* Admins don't need to add items to cart, only normal users */}
          {user?.role !== 'admin' && (
            <motion.button 
              whileTap={{ scale: 0.95 }}
              onClick={() => addToCart(product)}
              className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2.5 rounded-xl transition-all font-bold text-sm shadow-lg shadow-blue-600/20"
            >
              Add to Cart
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;