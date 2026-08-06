
const products = require('../data/products');

//input validation helper based on the product schema 
const validateProductInput = (data)=> {
    if (!data || typeof data !== 'object'|| Object.keys(data).length === 0 ){
        return false;
    }
    if (typeof data.price !== 'number' || data.price <= 0) {
        return false;
    }
    if(typeof data.quantity !== 'number' || data.quantity < 0) {
        return false;
    }
    if (!data.category || typeof data.category !== 'string' || data.category.trim() === '') {
        return false;
    }
    return true;
}
// Controller function to get all products
const getAllProducts = (req, res) =>{
    res.status(200).json(products);
};

//Get a single product by ID
const getProductById = (req, res) => {
  const productId = parseInt(req.params.id, 10);

  // Check for valid numeric ID
  if (isNaN(productId)) {
    return res.status(400).json({ message: "Invalid product ID format" });
  }

  const product = products.find((p) => p.id === productId);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.status(200).json(product);
};

module.exports = {
    validateProductInput,
    getAllProducts,
    getProductById
};
  