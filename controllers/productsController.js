const Product = require("../models/productModel");

exports.checkProductId = async (req, res, next) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({
        status: 'fail',
        message: 'Invalid products id'
      });
    }
    next();
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

exports.checkProduct = async (req, res, next) => {
  if (!req.body.title || req.body.title.trim() === '') {
    return res.status(400).json({
      status: 'fail',
      message: 'Title is required'
    });
  }
  next();
};

exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.findAll();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

exports.createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    await product.update(req.body);
    res.status(200).json({
      title: product.title,
      price: product.price,
      description: product.description
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    await product.destroy();
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};
