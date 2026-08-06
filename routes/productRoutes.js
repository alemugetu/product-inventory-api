const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

//Get/products endpoint to retrieve all products
router.get('/', productController.getAllProducts);


//   Special Query & Aggregated Routes (Must be declared before /:id)
router.get('/search', productController.searchProducts);
router.get('/low-stock', productController.getLowStock);
router.get('/value', productController.getTotalValue);
router.get('/category/:category', productController.getByCategory);
router.get('/price/:maxPrice', productController.getByPrice);


// Parametric Routes (/:id)router.get('/:id', productController.getProductById);
router.post('/', productController.createProduct);
router.put('/:id', productController.updateProduct);
router.delete('/:id', productController.deleteProduct);
router.patch('/:id', productController.patchProduct);



module.exports = router;