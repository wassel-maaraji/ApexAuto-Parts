import express from 'express';
import { getAllProducts } from '../controllers/productController.js';

const router = express.Router();

// Define the GET route for all products
router.get('/', getAllProducts);

export default router;