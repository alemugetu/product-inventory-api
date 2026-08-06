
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

module.exports = {
    validateProductInput,
    getAllProducts
    
};