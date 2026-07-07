const Product = require('../models/Product');

// @desc    Fetch all products
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res) => {
  try {
    const { category, search } = req.query;
    let query = {};
    
    if (category) {
      query.category = category;
    }
    
    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }

    const products = await Product.find(query).populate('farmer', 'name email');
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Add a product
// @route   POST /api/products
// @access  Private/Farmer
const addProduct = async (req, res) => {
  try {
    const { name, price, quantity, category } = req.body;
    let image = 'no-photo.jpg';

    if (req.file) {
      image = req.file.path.replace(/\\/g, '/'); // Normalize path
    }

    if (!name || !price || !quantity || !category) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    const product = new Product({
      name,
      price,
      quantity,
      category,
      image,
      farmer: req.user._id
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    console.error("Add Product Error:", error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getProducts,
  addProduct
};
