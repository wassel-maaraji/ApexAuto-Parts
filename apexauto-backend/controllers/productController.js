import PRODUCT from '../models/Products.js';

// Get all products from the database
export const getAllProducts = async (req, res) => {
  try {
    const products = await PRODUCT.findAll();
    res.status(200).json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ message: 'Server Error: Could not fetch products' });
  }
};