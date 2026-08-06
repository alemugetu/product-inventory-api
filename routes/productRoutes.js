const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

//Get/products endpoint to retrieve all products
router.get('/', productController.getAllProducts);

module.exports = router;