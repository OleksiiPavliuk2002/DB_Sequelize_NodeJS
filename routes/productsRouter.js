const express = require('express');
const {
  getAllProducts,
  createProduct,
  getProductById,
  updateProduct,
  deleteProduct,
  checkProductId,
  checkProduct
} = require('../controllers/productsController');

const router = express.Router();

router.route('/')
  .get(getAllProducts)
  .post(checkProduct, createProduct);

router.route('/:id')
  .get(checkProductId, getProductById)
  .put(checkProductId, checkProduct, updateProduct)
  .delete(checkProductId, deleteProduct);

module.exports = router;
