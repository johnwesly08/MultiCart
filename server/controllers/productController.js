const Product = require('../models/Product');
const Category = require('../models/Category');

exports.createCategory = async (req, res) => {
  try {
    const { name, description } = req.body;
    const category = new Category({ name, description, tenantId: req.tenantId });
    await category.save();
    res.status(201).json(category);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.createProduct = async (req, res) => {
  try {
    const { name, description, price, stock, categoryId, images } = req.body;
    if (!categoryId) {
      return res.status(400).json({ message: 'Category ID is required to create a product' });
    }
    const product = new Product({ 
      name, description, price, stock, categoryId, images, tenantId: req.tenantId 
    });
    await product.save();
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find({ tenantId: req.tenantId }).populate('categoryId');
    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
