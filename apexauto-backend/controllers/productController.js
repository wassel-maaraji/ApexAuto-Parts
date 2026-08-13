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
export const getProductById = async (req, res) => {
  try {
    const product = await PRODUCT.findByPk(req.params.id);
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    
    res.status(200).json(product);
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ message: 'Server Error: Could not fetch product' });
  }}
  export const createProduct = async (req, res) => {
  try {
    const { partName, description, price, stockQuantity, imageUrl } = req.body;

    //  validation: Ensure required fields are provided
    if (!partName || !price) {
      return res.status(400).json({ message: 'partName and price are required fields.' });
    }

    const newProduct = await PRODUCT.create({
      partName,
      description,
      price,
      stockQuantity: stockQuantity || 0, // Fallback to 0 if not provided
      imageUrl
    });

    res.status(201).json({ message: 'Product created successfully', product: newProduct });
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ message: 'Server Error: Could not create product' });
  }
};

// PUT: Update an existing product
export const updateProduct = async (req, res) => {
  try {
    const productId = req.params.id;
    const { partName, description, price, stockQuantity, imageUrl } = req.body;

    const product = await PRODUCT.findByPk(productId);
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Update the product with new values, or keep the existing ones if not provided
    await product.update({
      partName: partName || product.partName,
      description: description !== undefined ? description : product.description,
      price: price || product.price,
      stockQuantity: stockQuantity !== undefined ? stockQuantity : product.stockQuantity,
      imageUrl: imageUrl !== undefined ? imageUrl : product.imageUrl
    });

    res.status(200).json({ message: 'Product updated successfully', product });
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ message: 'Server Error: Could not update product' });
  }
};

// DELETE: Delete a product
export const deleteProduct = async (req, res) => {
  try {
    const productId = req.params.id;
    const product = await PRODUCT.findByPk(productId);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    await product.destroy();
    res.status(200).json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ message: 'Server Error: Could not delete product' });
  }
};