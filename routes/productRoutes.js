const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

//Get/products endpoint to retrieve all products
router.get('/', productController.getAllProducts);

//Get/products/:id endpoint to retrieve a single product
router.get('/:id', productController.getProductById);

//Post/products endpoint to create a new product
router.post('/', productController.createProduct);

//Put/products/:id endpoint to update an existing product
router.put('/:id', productController.updateProduct);

module.exports = router;