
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

// @route   DELETE /products/:id
// @access  Public
const deleteProduct = (req, res) => {
  const productId = parseInt(req.params.id, 10);

  if (isNaN(productId)) {
    return res.status(400).json({ message: "Invalid product ID format" });
  }

  const index = products.findIndex((p) => p.id === productId);

  if (index === -1) {
    return res.status(404).json({ message: "Product not found" });
  }

  // Remove the product from array
  products.splice(index, 1);

  res.status(200).json({ message: "Product deleted successfully" });
};

// @desc    Partially update a product by ID
// @route   PATCH /products/:id
// @access  Public
const patchProduct = (req, res) => {
  const productId = parseInt(req.params.id, 10);

  if (isNaN(productId)) {
    return res.status(400).json({ message: "Invalid product ID format" });
  }

  const index = products.findIndex((p) => p.id === productId);

  if (index === -1) {
    return res.status(404).json({ message: "Product not found" });
  }

  const { name, price, quantity, category } = req.body;

  // Validate only the fields that are provided
  if (name !== undefined && (typeof name !== 'string' || name.trim() === '')) {
    return res.status(400).json({ message: "Validation failed" });
  }
  if (price !== undefined && (typeof price !== 'number' || price <= 0)) {
    return res.status(400).json({ message: "Validation failed" });
  }
  if (quantity !== undefined && (typeof quantity !== 'number' || quantity < 0)) {
    return res.status(400).json({ message: "Validation failed" });
  }
  if (category !== undefined && (typeof category !== 'string' || category.trim() === '')) {
    return res.status(400).json({ message: "Validation failed" });
  }

  // Update only supplied fields
  const currentProduct = products[index];
  products[index] = {
    ...currentProduct,
    ...(name !== undefined && { name: name.trim() }),
    ...(price !== undefined && { price }),
    ...(quantity !== undefined && { quantity }),
    ...(category !== undefined && { category: category.trim() })
  };

  res.status(200).json(products[index]);
}

// @desc    Search products by name query
// @route   GET /products/search?name=laptop
// @access  Public
const searchProducts = (req, res) => {
  const { name } = req.query;

  if (!name) {
    return res.status(400).json({ message: "Search term 'name' is required" });
  }

  const results = products.filter((p) =>
    p.name.toLowerCase().includes(name.toLowerCase().trim())
  );

  res.status(200).json(results);
};

// @desc    Filter products by category
// @route   GET /products/category/:category
// @access  Public
const getByCategory = (req, res) => {
  const categoryParam = req.params.category.toLowerCase().trim();

  const results = products.filter(
    (p) => p.category.toLowerCase() === categoryParam
  );

  res.status(200).json(results);
};

// @desc    Get products under a certain price
// @route   GET /products/price/:maxPrice
// @access  Public
const getByPrice = (req, res) => {
  const maxPrice = parseFloat(req.params.maxPrice);

  if (isNaN(maxPrice) || maxPrice <= 0) {
    return res.status(400).json({ message: "Invalid price parameter" });
  }

  const results = products.filter((p) => p.price < maxPrice);

  res.status(200).json(results);
};

// @desc    Get low stock products (quantity < 5)
// @route   GET /products/low-stock
// @access  Public
const getLowStock = (req, res) => {
  const results = products.filter((p) => p.quantity < 5);

  res.status(200).json(results);
};

// @desc    Calculate total inventory value (sum of price * quantity)
// @route   GET /products/value
// @access  Public
const getTotalValue = (req, res) => {
  const totalInventoryValue = products.reduce((acc, item) => {
    return acc + item.price * item.quantity;
  }, 0);

  res.status(200).json({ totalInventoryValue });
};


module.exports = {
    validateProductInput,
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
    patchProduct,
    searchProducts,
    getByCategory,
    getByPrice,
    getLowStock,
    getTotalValue
}
  