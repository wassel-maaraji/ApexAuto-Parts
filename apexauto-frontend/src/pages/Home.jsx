import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center max-w-3xl"
      >
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6">
          Premium Auto Parts for <span className="text-blue-600">Peak Performance</span>
        </h1>
        <p className="text-xl text-gray-600 mb-10">
          Find exactly what you need to keep your engine running smoothly. High-quality parts, fast shipping, and expert support.
        </p>
        
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link 
            to="/shop" 
            className="bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-bold shadow-lg hover:bg-blue-700 transition-colors"
          >
            Explore the Catalog
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Home;