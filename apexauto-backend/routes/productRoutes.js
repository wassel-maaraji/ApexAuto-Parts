// routes/productRoutes.js
import express from 'express';
import { 
  getAllProducts, 
  getProductById, 
  createProduct, 
  updateProduct, 
  deleteProduct 
} from '../controllers/productController.js';
import { protect, admin } from '../middleware/authMiddleware.js'; // Import middleware

const router = express.Router();

// Public routes (Anyone can view products)
router.get('/', getAllProducts);
router.get('/:id', getProductById);

// Protected Admin routes (Must be logged in AND be an admin)
router.post('/', protect, admin, createProduct);
router.put('/:id', protect, admin, updateProduct);
router.delete('/:id', protect, admin, deleteProduct);

export default router;