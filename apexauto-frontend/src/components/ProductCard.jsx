import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext'; // Import the custom hook

const ProductCard = ({ product }) => {
  const { addToCart } = useCart(); // Destructure the function from context

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col"
    >
      <div className="h-48 overflow-hidden bg-gray-100 flex items-center justify-center">
        <img
          src={product.imageUrl}
          alt={product.partName}
          className="w-full h-full object-cover"
          onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=No+Image' }} 
        />
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-1">{product.partName}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-grow">
          {product.description}
        </p>
        
        <div className="flex justify-between items-center mt-auto">
          <span className="text-2xl font-extrabold text-blue-600">
            ${product.price.toFixed(2)}
          </span>
          <button 
            onClick={() => addToCart(product)} // Attach the function here
            className="bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors font-medium active:scale-95"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;