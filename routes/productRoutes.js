const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

//Get/products endpoint to retrieve all products
router.get('/', productController.getAllProducts);

//Get/products/:id endpoint to retrieve a single product
router.get('/:id', productController.getProductById);

module.exports = router;