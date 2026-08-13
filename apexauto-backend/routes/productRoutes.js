// routes/productRoutes.js
import express from 'express';
import { 
  getAllProducts, 
  getProductById, 
  createProduct, 
  updateProduct, 
  deleteProduct 
} from '../controllers/productController.js';

const router = express.Router();

// GET routes for retrieving data
router.get('/', getAllProducts);
router.get('/:id', getProductById);

// POST route for creating new data
router.post('/', createProduct);

// PUT route for updating existing data by ID
router.put('/:id', updateProduct);

// DELETE route for removing data by ID
router.delete('/:id', deleteProduct);

export default router;