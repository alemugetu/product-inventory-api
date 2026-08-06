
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

// Create a new product
const createProduct = (req, res) => {
  const { name, price, quantity, category } = req.body;

  // Validate input
  if (!validateProductInput({ name, price, quantity, category })) {
    return res.status(400).json({ message: "Invalid product data" });
  }

  // Auto-generate ID (Find highest ID and add 1, or start at 1 if empty)
  const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;

  const newProduct = {
    id: newId,
    name: name.trim(),
    price,
    quantity,
    category: category.trim()
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
};

// Update an existing product by ID
const updateProduct = (req, res) => {
  const productId = parseInt(req.params.id, 10);

  if (isNaN(productId)) {
    return res.status(400).json({ message: "Invalid product ID format" });
  }

  // Find index of the product to update
  const index = products.findIndex((p) => p.id === productId);

  if (index === -1) {
    return res.status(404).json({ message: "Product not found" });
  }

  const { name, price, quantity, category } = req.body;

  // Validate request body
  if (!validateProductInput({ name, price, quantity, category })) {
    return res.status(400).json({ message: "Validation failed" });
  }

  // Update product fields
  products[index] = {
    id: productId,
    name: name.trim(),
    price,
    quantity,
    category: category.trim()
  };

  res.status(200).json(products[index]);
};


module.exports = {
    validateProductInput,
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct
}
  